import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mic,
  Play,
  RotateCcw,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import { speakChinese, stopSpeaking } from '../../utils/tts';
import {
  encodeBlobTo16kMonoWavDetailed,
  normalizeSimplifiedChinese,
  scoreChineseSpeechWithPronunciation,
  type SpeechScoreResult,
} from '../../utils/speechScoring';
import {
  acquireOptimizedMicStream,
  createOptimizedMediaRecorder,
  loadSavedSpeechModelId,
  notifySpeechConfigChanged,
  onSpeechConfigChanged,
  pickPreferredInstalledModel,
  saveSpeechModelId,
} from '../../utils/micDevice';
import PronunciationBreakdownPanel from '../speaking/PronunciationBreakdownPanel';
import SpeechModelQuickPicker from '../speaking/SpeechModelQuickPicker';
import type { VocabDisplayItem } from './VocabListView';

interface VocabSpeakingModalProps {
  word: VocabDisplayItem;
  onClose: () => void;
}

const getPreferredModel = pickPreferredInstalledModel;

export default function VocabSpeakingModal({
  word,
  onClose,
}: VocabSpeakingModalProps) {
  const hasExample = Boolean(word.example?.hanzi?.trim());
  const [targetType, setTargetType] = useState<'word' | 'example'>('word');

  const [speechStatus, setSpeechStatus] = useState<SpeechStatusResult | null>(
    null,
  );
  const [engineReady, setEngineReady] = useState<boolean | null>(null);
  const [activeModel, setActiveModel] = useState<SpeechModelId>('sense-voice');
  const [isSettingUp, setIsSettingUp] = useState(false);
  const [setupPct, setSetupPct] = useState(0);
  const [setupMsg, setSetupMsg] = useState('');

  const [isRecording, setIsRecording] = useState(false);
  const [recSec, setRecSec] = useState(0);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [scoreResult, setScoreResult] = useState<SpeechScoreResult | null>(
    null,
  );
  const [heardText, setHeardText] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const startMsRef = useRef<number>(0);
  const recordedUrlRef = useRef<string | null>(null);
  const mountedRef = useRef(true);

  const targetZh =
    targetType === 'example' && hasExample ? word.example.hanzi : word.hanzi;
  const targetPinyin =
    targetType === 'example' && hasExample ? word.example.pinyin : word.pinyin;
  const targetMeaning =
    targetType === 'example' && hasExample
      ? word.example.meaningVi
      : word.meaningVi;

  const targetZhRef = useRef(targetZh);
  targetZhRef.current = targetZh;
  const targetPinyinRef = useRef(targetPinyin);
  targetPinyinRef.current = targetPinyin;

  const activeModelRef = useRef(activeModel);
  activeModelRef.current = activeModel;

  const cleanupMedia = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => {
        try {
          t.stop();
        } catch {
          // ignore
        }
      });
      mediaStreamRef.current = null;
    }
    mediaRecorderRef.current = null;
    chunksRef.current = [];
  }, []);

  const clearResult = useCallback(() => {
    if (recordedUrlRef.current) {
      try {
        URL.revokeObjectURL(recordedUrlRef.current);
      } catch {
        // ignore
      }
      recordedUrlRef.current = null;
    }
    setRecordedUrl(null);
    setScoreResult(null);
    setHeardText('');
    setErrorMsg(null);
    setRecSec(0);
  }, []);

  const refreshSpeechStatus = useCallback(async () => {
    if (!window.xuehanziSpeech) {
      setEngineReady(false);
      return;
    }
    try {
      const st = await window.xuehanziSpeech.getStatus();
      if (!mountedRef.current) return;
      setSpeechStatus(st);
      const ready = st.engineInstalled && st.installedModels.length > 0;
      setEngineReady(ready);
      if (ready) {
        setActiveModel(getPreferredModel(st.installedModels));
      }
    } catch {
      if (mountedRef.current) setEngineReady(false);
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    void refreshSpeechStatus();

    const unsubSetup = window.xuehanziSpeech?.onSetupProgress((p) => {
      if (!mountedRef.current) return;
      setSetupPct(p.percent);
      setSetupMsg(p.message);
    });
    const unsubCfg = onSpeechConfigChanged(() => {
      if (!mountedRef.current) return;
      const saved = loadSavedSpeechModelId();
      setActiveModel(saved);
      activeModelRef.current = saved;
      void refreshSpeechStatus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      mountedRef.current = false;
      window.removeEventListener('keydown', onKeyDown);
      unsubSetup?.();
      unsubCfg();
      stopSpeaking();
      cleanupMedia();
      if (recordedUrlRef.current) {
        try {
          URL.revokeObjectURL(recordedUrlRef.current);
        } catch {
          // ignore
        }
        recordedUrlRef.current = null;
      }
      window.xuehanziSpeech?.cancel().catch(() => {});
    };
  }, [cleanupMedia, onClose, refreshSpeechStatus]);

  const handleQuickInstall = async (
    modelId: SpeechModelId = 'sense-voice',
    upgradeEngine = false,
  ) => {
    if (!window.xuehanziSpeech || isSettingUp) return;
    setErrorMsg(null);
    setIsSettingUp(true);
    setSetupPct(0);
    setSetupMsg(
      upgradeEngine
        ? 'Đang cập nhật bộ xử lý Sherpa-ONNX...'
        : 'Đang tải bộ nhận diện giọng nói...',
    );
    try {
      const res = await window.xuehanziSpeech.setup(
        upgradeEngine ? undefined : modelId,
        upgradeEngine ? { upgradeEngine: true } : undefined,
      );
      if (!mountedRef.current) return;
      if (!res.ok) {
        setErrorMsg(res.error || 'Không thể tải bộ nhận diện.');
      } else {
        if (!upgradeEngine) {
          setActiveModel(modelId);
          activeModelRef.current = modelId;
          saveSpeechModelId(modelId);
        }
        await refreshSpeechStatus();
        notifySpeechConfigChanged();
      }
    } finally {
      if (mountedRef.current) setIsSettingUp(false);
    }
  };

  const handleStart = async () => {
    if (isRecording || isTranscribing || !engineReady) return;
    stopSpeaking();
    clearResult();

    try {
      const stream = await acquireOptimizedMicStream();
      if (!mountedRef.current) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }

      mediaStreamRef.current = stream;
      const { recorder: rec, mimeType: mime } =
        createOptimizedMediaRecorder(stream);

      chunksRef.current = [];
      rec.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunksRef.current.push(ev.data);
      };

      rec.onstop = async () => {
        const elapsed = Math.max(0.4, (Date.now() - startMsRef.current) / 1000);
        const blob = new Blob(chunksRef.current, { type: mime || 'audio/webm' });
        cleanupMedia();
        if (!mountedRef.current) return;
        setIsRecording(false);

        if (blob.size < 400) {
          setErrorMsg('Đoạn ghi âm quá ngắn. Hãy nói rõ từ rồi bấm Dừng.');
          return;
        }

        const url = URL.createObjectURL(blob);
        recordedUrlRef.current = url;
        setRecordedUrl(url);

        if (!window.xuehanziSpeech) return;
        setIsTranscribing(true);
        setErrorMsg(null);
        try {
          const { wav, pcm, sampleRate, quality } =
            await encodeBlobTo16kMonoWavDetailed(
              blob,
              300,
            );
          if (!mountedRef.current) return;
          if (quality.snrHint === 'silent') {
            setErrorMsg(
              'Không nghe thấy tiếng nói từ micro. Hãy kiểm tra Micro đầu vào hoặc nói gần mic hơn.',
            );
            return;
          }
          const res = await window.xuehanziSpeech.transcribe(
            wav,
            activeModelRef.current,
          );
          if (!mountedRef.current) return;
          if (!res.ok) {
            if (res.error && res.error !== 'Đã hủy nhận diện.') {
              setErrorMsg(res.error);
            }
            return;
          }
          const spoken = normalizeSimplifiedChinese(res.text || '');
          setHeardText(spoken);
          setScoreResult(
            scoreChineseSpeechWithPronunciation({
              expectedText: targetZhRef.current,
              expectedPinyin: targetPinyinRef.current,
              spokenRawText: spoken,
              recordingSeconds: elapsed,
              pcm,
              sampleRate,
              asrTokens: res.tokens,
              asrTimestamps: res.timestamps,
            }),
          );
        } catch (err) {
          if (mountedRef.current) {
            setErrorMsg(
              err instanceof Error ? err.message : 'Lỗi xử lý giọng nói.',
            );
          }
        } finally {
          if (mountedRef.current) setIsTranscribing(false);
        }
      };

      mediaRecorderRef.current = rec;
      startMsRef.current = Date.now();
      setRecSec(0);
      setIsRecording(true);
      rec.start(500);
      timerRef.current = window.setInterval(() => {
        setRecSec(Math.floor((Date.now() - startMsRef.current) / 1000));
      }, 250);
    } catch (err) {
      cleanupMedia();
      setIsRecording(false);
      setErrorMsg(
        err instanceof Error && err.name === 'NotAllowedError'
          ? window.xuehanziPlatform?.isMac
            ? 'Chưa được cấp quyền Micro trên macOS (System Settings → Privacy & Security → Microphone).'
            : 'Chưa được cấp quyền Micro trên Windows.'
          : 'Không tìm thấy micro để ghi âm.',
      );
    }
  };

  const handleStop = () => {
    const rec = mediaRecorderRef.current;
    if (rec && rec.state !== 'inactive') {
      rec.stop();
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[80] h-screen w-screen bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-3xl border border-[#E7E2DA] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#F0ECE6] bg-[#FAF8F5]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#C83E37] text-white flex items-center justify-center">
              <Mic className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#1C1917]">
                Luyện phát âm từ vựng
              </h3>
              <p className="text-[11px] text-stone-500">
                Đọc rõ thanh điệu rồi bấm Dừng để chấm điểm
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="p-1.5 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-200/60 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Switch Word vs Example */}
          {hasExample && (
            <div className="inline-flex w-full bg-[#F5F1EB] p-1 rounded-xl border border-[#E7E2DA]">
              <button
                type="button"
                onClick={() => {
                  setTargetType('word');
                  clearResult();
                }}
                className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  targetType === 'word'
                    ? 'bg-white text-[#C83E37] shadow-xs'
                    : 'text-stone-600 hover:text-[#1C1917]'
                }`}
              >
                Đọc từ đơn
              </button>
              <button
                type="button"
                onClick={() => {
                  setTargetType('example');
                  clearResult();
                }}
                className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  targetType === 'example'
                    ? 'bg-white text-[#C83E37] shadow-xs'
                    : 'text-stone-600 hover:text-[#1C1917]'
                }`}
              >
                Đọc câu ví dụ
              </button>
            </div>
          )}

          {/* Target Display */}
          <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#EDE8E0] text-center space-y-1.5">
            <p
              className={`font-kai font-bold text-[#1C1917] leading-snug ${
                targetType === 'word' ? 'text-4xl' : 'text-xl'
              }`}
            >
              {targetZh}
            </p>
            <p className="text-sm font-semibold text-[#C83E37]">
              {targetPinyin}
            </p>
            <p className="text-xs text-stone-500">{targetMeaning}</p>

            <div className="pt-2 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => speakChinese(targetZh)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white border border-[#E7E2DA] text-stone-700 hover:text-[#C83E37] hover:border-[#C83E37]/40 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Nghe mẫu</span>
              </button>
              <button
                type="button"
                onClick={() => speakChinese(targetZh, 0.7)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-white border border-[#E7E2DA] text-stone-600 hover:text-[#C83E37] cursor-pointer"
              >
                <Play className="w-3 h-3" />
                <span>Chậm 0.7x</span>
              </button>
            </div>
          </div>

          {/* Unified 2-model picker + DSP toggle + OpenBLAS upgrade */}
          {engineReady !== null && (
            <SpeechModelQuickPicker
              compact
              status={speechStatus}
              activeModel={activeModel}
              isSettingUp={isSettingUp}
              setupProgress={
                isSettingUp ? { percent: setupPct, message: setupMsg } : null
              }
              onSelectModel={(id) => {
                setActiveModel(id);
                activeModelRef.current = id;
              }}
              onInstallModel={(id) => void handleQuickInstall(id, false)}
              onUpgradeEngine={() => void handleQuickInstall(activeModel, true)}
            />
          )}

          {/* Record Button */}
          {engineReady && (
            <div className="flex flex-col items-center gap-2.5">
              {!isRecording ? (
                <button
                  type="button"
                  disabled={isTranscribing}
                  onClick={handleStart}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#C83E37] hover:bg-[#A9322C] text-white text-sm font-bold shadow-sm transition-all active:scale-95 cursor-pointer disabled:opacity-50"
                >
                  {isTranscribing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Đang chấm phát âm...</span>
                    </>
                  ) : (
                    <>
                      <Mic className="w-4 h-4" />
                      <span>{scoreResult ? 'Nói lại' : 'Bấm để nói'}</span>
                    </>
                  )}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleStop}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#C83E37] text-white text-sm font-bold shadow-md ring-4 ring-red-200 animate-pulse cursor-pointer"
                >
                  <Square className="w-4 h-4 fill-current" />
                  <span>Dừng & Chấm ({recSec}s)</span>
                </button>
              )}
            </div>
          )}

          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Result */}
          {scoreResult && !isTranscribing && (
            <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    className={`w-5 h-5 ${
                      scoreResult.accuracy >= 85
                        ? 'text-[#15803D]'
                        : scoreResult.accuracy >= 60
                          ? 'text-[#D97706]'
                          : 'text-[#C83E37]'
                    }`}
                  />
                  <span className="text-xl font-extrabold text-[#1C1917]">
                    {scoreResult.accuracy}%
                  </span>
                  <span className="text-xs font-semibold text-stone-500">
                    {scoreResult.accuracy === 100
                      ? 'Phát âm chuẩn!'
                      : scoreResult.accuracy >= 70
                        ? 'Gần chuẩn rồi!'
                        : 'Thử đọc chậm & rõ thanh điệu hơn'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={clearResult}
                  className="text-xs text-stone-400 hover:text-stone-700 inline-flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Xóa</span>
                </button>
              </div>

              <div className="flex flex-wrap items-end justify-center gap-1 text-2xl py-1">
                {scoreResult.tokens.map((tok, i) => {
                  if (tok.status === 'punctuation') {
                    return (
                      <span key={i} className="text-stone-400">
                        {tok.expected}
                      </span>
                    );
                  }
                  if (tok.status === 'correct') {
                    return (
                      <span key={i} className="text-[#15803D] font-bold px-0.5">
                        {tok.expected}
                      </span>
                    );
                  }
                  if (tok.status === 'homophone') {
                    return (
                      <span
                        key={i}
                        title={`Đồng âm chuẩn (nghe: ${tok.heard})`}
                        className="text-teal-700 font-bold px-0.5 underline decoration-dotted decoration-teal-400"
                      >
                        {tok.expected}
                      </span>
                    );
                  }
                  if (tok.status === 'tone-mismatch') {
                    return (
                      <span
                        key={i}
                        title={`Đúng âm, lệch thanh điệu (${tok.expectedPinyin || tok.expected} ≠ ${tok.heardPinyin || tok.heard})`}
                        className="inline-flex flex-col items-center px-1 rounded bg-orange-100/80 text-orange-700 font-bold leading-tight"
                      >
                        <span>{tok.expected}</span>
                        <span className="text-[10px] font-medium text-orange-600">
                          {tok.heardPinyin || tok.heard}
                        </span>
                      </span>
                    );
                  }
                  if (tok.status === 'substituted') {
                    return (
                      <span
                        key={i}
                        className="inline-flex flex-col items-center px-1 rounded bg-red-100/80 text-[#C83E37] font-bold leading-tight"
                      >
                        <span>{tok.expected}</span>
                        <span className="text-[10px] font-normal text-red-500">
                          {tok.heard}
                        </span>
                      </span>
                    );
                  }
                  return (
                    <span
                      key={i}
                      className="px-1 rounded bg-amber-100/70 text-amber-700 border-b border-dashed border-amber-500"
                    >
                      {tok.expected}
                    </span>
                  );
                })}
              </div>

              <div className="text-xs text-stone-500 text-center">
                Nghe được:{' '}
                <span className="font-semibold text-stone-700">
                  {heardText || '(Không rõ tiếng)'}
                </span>
              </div>

              {recordedUrl && (
                <audio controls src={recordedUrl} className="w-full h-8" />
              )}

              {scoreResult.pronunciation && (
                <PronunciationBreakdownPanel
                  report={scoreResult.pronunciation}
                  compact
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
