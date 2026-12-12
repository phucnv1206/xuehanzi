import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  HelpCircle,
  Loader2,
  Mic,
  MicOff,
  Square,
  Turtle,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { VocabWord } from '../../types';
import {
  encodeBlobTo16kMonoWavDetailed,
  extractCjkChars,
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
  saveSpeechModelId,
} from '../../utils/micDevice';
import { speakChinese, stopSpeaking } from '../../utils/tts';
import PronunciationBreakdownPanel from '../speaking/PronunciationBreakdownPanel';
import SpeechModelQuickPicker from '../speaking/SpeechModelQuickPicker';
import FeedbackCard from './FeedbackCard';
import { formatTimer, formatWordBadge } from './quizHelpers';

interface SpeakingQuestionProps {
  word: VocabWord;
  promptMode: 'read' | 'vi-to-zh';
  targetKind: 'word' | 'sentence';
  defaultShowPinyin: boolean;
  isLast: boolean;
  onAnswer: (isCorrect: boolean, userAnswerLabel: string) => void;
  onNext: () => void;
}

const loadSavedModelId = loadSavedSpeechModelId;
const saveModelId = saveSpeechModelId;

export default function SpeakingQuestion({
  word,
  promptMode,
  targetKind,
  defaultShowPinyin,
  isLast,
  onAnswer,
  onNext,
}: SpeakingQuestionProps) {
  const isViToZh = promptMode === 'vi-to-zh';
  const passThreshold = isViToZh ? 70 : 75;
  const isSentence =
    targetKind === 'sentence' &&
    Boolean(word.example?.hanzi) &&
    Boolean(word.example?.meaningVi?.trim());
  const targetZh = isSentence ? word.example.hanzi : word.hanzi;
  const targetPinyin = isSentence ? word.example.pinyin : word.pinyin;
  const targetVi = isSentence ? word.example.meaningVi : word.meaningVi;
  const expectedCharCount = extractCjkChars(targetZh).length;

  const isSpeechAvailable =
    typeof window !== 'undefined' && Boolean(window.xuehanziSpeech);

  // Hint toggles
  const [showPinyin, setShowPinyin] = useState(defaultShowPinyin);
  const [showMeaning, setShowMeaning] = useState(true);

  // Whisper model readiness & 1-click setup state
  const [isCheckingStatus, setIsCheckingStatus] = useState(isSpeechAvailable);
  const [speechStatus, setSpeechStatus] = useState<SpeechStatusResult | null>(null);
  const [activeModel, setActiveModel] = useState<SpeechModelId>(loadSavedModelId);
  const [isSettingUp, setIsSettingUp] = useState(false);
  const [setupProgress, setSetupProgress] = useState<SpeechSetupProgressPayload | null>(null);

  // Recording, transcription & evaluation state
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSec, setRecordingSec] = useState(0);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [transcribeProgress, setTranscribeProgress] =
    useState<SpeechTranscribeProgressPayload | null>(null);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [submittedLabel, setSubmittedLabel] = useState('');
  const [heardText, setHeardText] = useState('');
  const [scoreResult, setScoreResult] = useState<SpeechScoreResult | null>(null);

  // Resource refs
  const mountedRef = useRef(true);
  const questionTokenRef = useRef(0);
  const activeModelRef = useRef<SpeechModelId>(activeModel);
  activeModelRef.current = activeModel;
  const targetZhRef = useRef(targetZh);
  targetZhRef.current = targetZh;
  const targetPinyinRef = useRef(targetPinyin);
  targetPinyinRef.current = targetPinyin;
  const passThresholdRef = useRef(passThreshold);
  passThresholdRef.current = passThreshold;

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerIntervalRef = useRef<number | null>(null);
  const recStartMsRef = useRef(0);
  const recordedUrlRef = useRef<string | null>(null);

  const isModelReady = Boolean(
    speechStatus &&
      speechStatus.engineInstalled &&
      speechStatus.installedModels.length > 0 &&
      speechStatus.installedModels.includes(activeModel)
  );

  const releaseRecordingResources = useCallback(() => {
    if (timerIntervalRef.current !== null) {
      window.clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
    const rec = mediaRecorderRef.current;
    if (rec) {
      rec.ondataavailable = null;
      rec.onstop = null;
      if (rec.state !== 'inactive') {
        try {
          rec.stop();
        } catch {
          // ignore
        }
      }
      mediaRecorderRef.current = null;
    }
    if (mediaStreamRef.current) {
      for (const track of mediaStreamRef.current.getTracks()) {
        try {
          track.stop();
        } catch {
          // ignore
        }
      }
      mediaStreamRef.current = null;
    }
    audioChunksRef.current = [];
  }, []);

  const revokeRecordedUrl = useCallback(() => {
    if (recordedUrlRef.current) {
      try {
        URL.revokeObjectURL(recordedUrlRef.current);
      } catch {
        // ignore
      }
      recordedUrlRef.current = null;
    }
    setRecordedUrl(null);
  }, []);

  const refreshSpeechStatus = useCallback(async () => {
    if (!window.xuehanziSpeech) {
      setIsCheckingStatus(false);
      return;
    }
    try {
      const st = await window.xuehanziSpeech.getStatus();
      if (!mountedRef.current) return;
      setSpeechStatus(st);
      if (st.engineInstalled && st.installedModels.length > 0) {
        if (!st.installedModels.includes(activeModelRef.current)) {
          const preferred: SpeechModelId = st.installedModels.includes('sense-voice')
            ? 'sense-voice'
            : st.installedModels[0];
          setActiveModel(preferred);
          activeModelRef.current = preferred;
          saveModelId(preferred);
        }
      }
    } catch {
      // ignore status lookup failure
    } finally {
      if (mountedRef.current) {
        setIsCheckingStatus(false);
      }
    }
  }, []);

  // Mount: check Whisper readiness + subscribe to IPC progress
  useEffect(() => {
    mountedRef.current = true;
    void refreshSpeechStatus();

    const unsubSetup = window.xuehanziSpeech?.onSetupProgress((payload) => {
      if (!mountedRef.current) return;
      setSetupProgress(payload);
    });
    const unsubTranscribe = window.xuehanziSpeech?.onTranscribeProgress((payload) => {
      if (!mountedRef.current) return;
      setTranscribeProgress(payload);
    });
    const unsubCfg = onSpeechConfigChanged(() => {
      if (!mountedRef.current) return;
      const saved = loadSavedSpeechModelId();
      setActiveModel(saved);
      activeModelRef.current = saved;
      void refreshSpeechStatus();
    });

    return () => {
      mountedRef.current = false;
      unsubSetup?.();
      unsubTranscribe?.();
      unsubCfg();
    };
  }, [refreshSpeechStatus]);

  // Reset per-question state and strictly clean up on question change & unmount
  useEffect(() => {
    questionTokenRef.current += 1;

    setShowPinyin(defaultShowPinyin);
    setShowMeaning(true);
    setIsRecording(false);
    setRecordingSec(0);
    setIsTranscribing(false);
    setTranscribeProgress(null);
    setErrorMsg(null);
    setSubmitted(false);
    setIsCorrect(false);
    setSubmittedLabel('');
    setHeardText('');
    setScoreResult(null);
    revokeRecordedUrl();

    return () => {
      questionTokenRef.current += 1;
      releaseRecordingResources();
      if (recordedUrlRef.current) {
        try {
          URL.revokeObjectURL(recordedUrlRef.current);
        } catch {
          // ignore
        }
        recordedUrlRef.current = null;
      }
      stopSpeaking();
      window.xuehanziSpeech?.cancel().catch(() => {});
    };
  }, [
    word.id,
    promptMode,
    targetKind,
    defaultShowPinyin,
    releaseRecordingResources,
    revokeRecordedUrl,
  ]);

  // Press Enter to move to next question AFTER answer is evaluated
  useEffect(() => {
    if (!submitted) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Enter') return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'BUTTON' || tag === 'AUDIO' || tag === 'INPUT') return;
      e.preventDefault();
      onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [submitted, onNext]);

  const handleInstallModel = async (
    modelId: SpeechModelId = 'sense-voice',
    upgradeEngine = false,
  ) => {
    if (!window.xuehanziSpeech || isSettingUp) return;
    setErrorMsg(null);
    setIsSettingUp(true);
    setSetupProgress({
      stage: 'downloading-engine',
      percent: 0,
      transferred: 0,
      total: 0,
      message: upgradeEngine
        ? 'Đang cập nhật bộ xử lý Sherpa-ONNX...'
        : `Đang chuẩn bị tải bộ nhận diện ${modelId === 'paraformer-zh' ? 'Paraformer-zh' : 'SenseVoice'}...`,
    });

    try {
      const res = await window.xuehanziSpeech.setup(
        upgradeEngine ? undefined : modelId,
        upgradeEngine ? { upgradeEngine: true } : undefined,
      );
      if (!mountedRef.current) return;
      if (!res.ok) {
        if (res.error && res.error !== 'Đã hủy tải xuống.') {
          setErrorMsg(res.error);
        } else if (!res.error) {
          setErrorMsg('Không thể tải bộ nhận diện. Vui lòng kiểm tra kết nối mạng và thử lại.');
        }
      } else {
        if (!upgradeEngine) {
          setActiveModel(modelId);
          activeModelRef.current = modelId;
          saveModelId(modelId);
        }
        await refreshSpeechStatus();
        notifySpeechConfigChanged();
      }
    } catch {
      if (mountedRef.current) {
        setErrorMsg('Đã xảy ra lỗi khi tải bộ nhận diện. Vui lòng thử lại.');
      }
    } finally {
      if (mountedRef.current) {
        setIsSettingUp(false);
        setSetupProgress(null);
      }
    }
  };

  const handleCancelSpeechWork = async () => {
    if (!window.xuehanziSpeech) return;
    await window.xuehanziSpeech.cancel().catch(() => {});
    if (!mountedRef.current) return;
    setIsTranscribing(false);
    setIsSettingUp(false);
    setSetupProgress(null);
    setTranscribeProgress(null);
  };

  const transcribeAndScore = async (blob: Blob, elapsedSec: number, token: number) => {
    if (!window.xuehanziSpeech) {
      setErrorMsg('Tính năng nhận diện giọng nói chỉ khả dụng trên ứng dụng XueHanzi Desktop.');
      return;
    }

    setIsTranscribing(true);
    setErrorMsg(null);
    setTranscribeProgress({
      percent: 5,
      message: 'Đang xử lý âm thanh...',
    });

    try {
      const { wav: wavBytes, pcm, sampleRate, quality } =
        await encodeBlobTo16kMonoWavDetailed(blob, 300);
      if (!mountedRef.current || token !== questionTokenRef.current) return;

      if (quality.snrHint === 'silent') {
        setErrorMsg(
          'Không nghe thấy tiếng nói từ micro. Hãy kiểm tra Micro đầu vào hoặc nói gần mic hơn.',
        );
        return;
      }

      const res = await window.xuehanziSpeech.transcribe(wavBytes, activeModelRef.current);
      if (!mountedRef.current || token !== questionTokenRef.current) return;

      if (!res.ok) {
        if (res.error && res.error !== 'Đã hủy nhận diện.') {
          setErrorMsg(res.error);
        }
        return;
      }

      const normalized = normalizeSimplifiedChinese(res.text || '').trim();
      const scored = scoreChineseSpeechWithPronunciation({
        expectedText: targetZhRef.current,
        expectedPinyin: targetPinyinRef.current,
        spokenRawText: normalized,
        recordingSeconds: elapsedSec,
        pcm,
        sampleRate,
        asrTokens: res.tokens,
        asrTimestamps: res.timestamps,
      });
      const passed = scored.accuracy >= passThresholdRef.current;
      const summaryLabel = normalized
        ? `${scored.accuracy}% · ${normalized}`
        : `${scored.accuracy}% · (Chưa nghe rõ)`;

      setHeardText(normalized);
      setScoreResult(scored);
      setSubmitted(true);
      setIsCorrect(passed);
      setSubmittedLabel(summaryLabel);
      onAnswer(passed, summaryLabel);
    } catch (err) {
      if (!mountedRef.current || token !== questionTokenRef.current) return;
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Không thể xử lý bản ghi âm. Vui lòng thử ghi lại.'
      );
    } finally {
      if (mountedRef.current && token === questionTokenRef.current) {
        setIsTranscribing(false);
        setTranscribeProgress(null);
      }
    }
  };

  const handleStartRecording = async () => {
    if (submitted || isRecording || isTranscribing || isSettingUp || !isModelReady) return;

    stopSpeaking();
    setErrorMsg(null);
    revokeRecordedUrl();

    const token = questionTokenRef.current;

    try {
      const stream = await acquireOptimizedMicStream();

      if (!mountedRef.current || token !== questionTokenRef.current) {
        stream.getTracks().forEach((t) => {
          try {
            t.stop();
          } catch {
            // ignore
          }
        });
        return;
      }

      mediaStreamRef.current = stream;
      const { recorder, mimeType: chosenMime } =
        createOptimizedMediaRecorder(stream);

      audioChunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          audioChunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = () => {
        const chunks = audioChunksRef.current;
        const elapsedSec = Math.max(0.5, (Date.now() - recStartMsRef.current) / 1000);
        const blob = new Blob(chunks, { type: chosenMime || 'audio/webm' });

        releaseRecordingResources();

        if (!mountedRef.current || token !== questionTokenRef.current) return;
        setIsRecording(false);

        if (blob.size < 600) {
          setErrorMsg('Đoạn ghi âm quá ngắn. Hãy bấm micro và đọc rõ ràng rồi bấm Dừng.');
          return;
        }

        const url = URL.createObjectURL(blob);
        recordedUrlRef.current = url;
        setRecordedUrl(url);
        void transcribeAndScore(blob, elapsedSec, token);
      };

      mediaRecorderRef.current = recorder;
      recStartMsRef.current = Date.now();
      setRecordingSec(0);
      setIsRecording(true);
      recorder.start(500);

      timerIntervalRef.current = window.setInterval(() => {
        setRecordingSec(Math.floor((Date.now() - recStartMsRef.current) / 1000));
      }, 250);
    } catch (err) {
      releaseRecordingResources();
      if (!mountedRef.current || token !== questionTokenRef.current) return;
      setIsRecording(false);
      setErrorMsg(
        err instanceof Error && err.name === 'NotAllowedError'
          ? window.xuehanziPlatform?.isMac
            ? 'Chưa được cấp quyền micro. Vui lòng bật quyền Micro trong System Settings → Privacy & Security → Microphone.'
            : 'Chưa được cấp quyền micro. Vui lòng bật quyền Micro trong cài đặt Windows.'
          : 'Không tìm thấy micro hoặc không thể mở ghi âm.'
      );
    }
  };

  const handleStopRecording = () => {
    const rec = mediaRecorderRef.current;
    if (rec && rec.state !== 'inactive') {
      rec.stop();
    }
  };

  const handleAbortRecording = () => {
    releaseRecordingResources();
    setIsRecording(false);
    setRecordingSec(0);
  };

  const handleSkip = () => {
    if (submitted || isRecording || isTranscribing) return;
    stopSpeaking();
    setSubmitted(true);
    setIsCorrect(false);
    setSubmittedLabel('(Bỏ qua)');
    setScoreResult(null);
    setHeardText('');
    onAnswer(false, '(Bỏ qua)');
  };

  return (
    <div className="rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-xs sm:p-7">
      {/* Prompt Header & Target Content */}
      <div className="flex flex-col items-center text-center">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="rounded-full border border-[#C83E37]/25 bg-[#C83E37]/[0.06] px-3 py-1 text-xs font-bold text-[#C83E37]">
            {isViToZh
              ? isSentence
                ? 'Nhìn tiếng Việt → Nói câu tiếng Trung'
                : 'Nhìn tiếng Việt → Nói từ tiếng Trung'
              : isSentence
                ? 'Đọc to câu ví dụ'
                : 'Đọc to từ vựng'}
          </span>
          <span className="rounded-full border border-[#E7E5E4] bg-[#FAF8F5] px-3 py-1 text-xs font-medium text-[#78716C]">
            {formatWordBadge(word)}
          </span>
          {isViToZh && !submitted && expectedCharCount > 0 && (
            <span className="rounded-full border border-[#E7E5E4] bg-white px-3 py-1 text-xs font-medium text-[#57534E]">
              {!isSentence && word.pos ? `${word.pos} · ` : ''}
              {expectedCharCount} chữ Hán
            </span>
          )}
        </div>

        {isViToZh ? (
          <>
            {/* Vietnamese Prompt (Chinese hidden until answered) */}
            <p className="mt-5 max-w-2xl text-2xl font-bold leading-snug text-[#1C1917] sm:text-3xl">
              {targetVi}
            </p>

            {/* Optional Pinyin Hint before answering */}
            {!submitted && showPinyin && targetPinyin && (
              <p className="mt-3 rounded-xl border border-[#C83E37]/20 bg-[#C83E37]/[0.04] px-4 py-1.5 text-base font-semibold text-[#C83E37] sm:text-lg">
                {targetPinyin}
              </p>
            )}

            {/* Revealed Chinese + Pinyin after answering */}
            {submitted && (
              <div className="mt-4 w-full max-w-2xl rounded-2xl border border-[#E7E5E4] bg-[#FAF8F5] px-5 py-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-[#78716C]">
                  Đáp án tiếng Trung chuẩn
                </p>
                <p
                  className={`font-kai mt-1.5 font-bold tracking-wide text-[#1C1917] ${
                    isSentence ? 'text-2xl leading-relaxed sm:text-3xl' : 'text-4xl sm:text-5xl'
                  }`}
                >
                  {targetZh}
                </p>
                {targetPinyin && (
                  <p className="mt-1.5 text-base font-semibold text-[#C83E37]">
                    {targetPinyin}
                  </p>
                )}
              </div>
            )}

            {/* Controls for vi-to-zh: Pinyin hint toggle before answering; Native TTS after answering */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {!submitted && targetPinyin && (
                <button
                  type="button"
                  onClick={() => setShowPinyin((v) => !v)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2 text-xs font-semibold text-[#57534E] transition hover:border-[#C83E37]/40 hover:bg-[#FAF8F5] hover:text-[#C83E37]"
                >
                  {showPinyin ? (
                    <EyeOff className="h-3.5 w-3.5" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
                  )}
                  <span>{showPinyin ? 'Ẩn gợi ý Pinyin' : 'Gợi ý Pinyin'}</span>
                </button>
              )}

              {submitted && (
                <>
                  <button
                    type="button"
                    onClick={() => speakChinese(targetZh, 1)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-[#FAF8F5] px-3.5 py-2 text-xs font-semibold text-[#1C1917] transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
                    title="Nghe phát âm mẫu tốc độ chuẩn 1x"
                  >
                    <Volume2 className="h-4 w-4 text-[#C83E37]" />
                    <span>Nghe mẫu (1x)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => speakChinese(targetZh, 0.7)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-[#FAF8F5] px-3.5 py-2 text-xs font-semibold text-[#57534E] transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
                    title="Nghe phát âm mẫu chậm 0.7x"
                  >
                    <Turtle className="h-4 w-4 text-[#D97706]" />
                    <span>Chậm (0.7x)</span>
                  </button>
                </>
              )}
            </div>
          </>
        ) : (
          <>
            <p
              className={`font-kai mt-5 font-bold tracking-wide text-[#1C1917] ${
                isSentence
                  ? 'max-w-2xl text-2xl leading-relaxed sm:text-3xl'
                  : 'text-5xl sm:text-6xl'
              }`}
            >
              {targetZh}
            </p>

            {/* Optional Pinyin Hint */}
            {showPinyin && targetPinyin && (
              <p className="mt-2.5 text-base font-semibold text-[#C83E37] sm:text-lg">
                {targetPinyin}
              </p>
            )}

            {/* Optional Vietnamese Meaning */}
            {showMeaning && targetVi && (
              <p className="mt-2 max-w-xl text-sm font-medium text-[#57534E] sm:text-base">
                {targetVi}
              </p>
            )}

            {/* Native TTS Controls (1x & 0.7x) + Hint Toggles */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                disabled={isRecording}
                onClick={() => speakChinese(targetZh, 1)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-[#FAF8F5] px-3.5 py-2 text-xs font-semibold text-[#1C1917] transition hover:border-[#C83E37]/40 hover:text-[#C83E37] disabled:cursor-not-allowed disabled:opacity-50"
                title="Nghe phát âm mẫu tốc độ chuẩn 1x"
              >
                <Volume2 className="h-4 w-4 text-[#C83E37]" />
                <span>Nghe mẫu (1x)</span>
              </button>

              <button
                type="button"
                disabled={isRecording}
                onClick={() => speakChinese(targetZh, 0.7)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-[#FAF8F5] px-3.5 py-2 text-xs font-semibold text-[#57534E] transition hover:border-[#C83E37]/40 hover:text-[#C83E37] disabled:cursor-not-allowed disabled:opacity-50"
                title="Nghe phát âm mẫu chậm 0.7x"
              >
                <Turtle className="h-4 w-4 text-[#D97706]" />
                <span>Chậm (0.7x)</span>
              </button>

              <button
                type="button"
                onClick={() => setShowPinyin((v) => !v)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-3 py-2 text-xs font-medium text-[#57534E] transition hover:border-[#D6D3D1] hover:bg-[#FAF8F5] hover:text-[#1C1917]"
              >
                {showPinyin ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                <span>{showPinyin ? 'Ẩn Pinyin' : 'Hiện Pinyin'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowMeaning((v) => !v)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-3 py-2 text-xs font-medium text-[#57534E] transition hover:border-[#D6D3D1] hover:bg-[#FAF8F5] hover:text-[#1C1917]"
              >
                {showMeaning ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                <span>{showMeaning ? 'Ẩn nghĩa' : 'Hiện nghĩa'}</span>
              </button>
            </div>
          </>
        )}
      </div>

      {/* Main Recording / Setup Area (before submission) */}
      {!submitted && (
        <div className="mx-auto mt-6 max-w-xl">
          {!isSpeechAvailable ? (
            <div className="rounded-2xl border border-[#E7E5E4] bg-[#FAF8F5] p-5 text-center">
              <p className="text-sm font-semibold text-[#1C1917]">
                Tính năng luyện nói chỉ khả dụng trên ứng dụng XueHanzi Desktop.
              </p>
              <button
                type="button"
                onClick={handleSkip}
                className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#D6D3D1] bg-white px-4 py-2 text-xs font-semibold text-[#57534E] transition hover:text-[#1C1917]"
              >
                <HelpCircle className="h-4 w-4" />
                <span>Bỏ qua câu này</span>
              </button>
            </div>
          ) : isCheckingStatus ? (
            <div className="flex items-center justify-center gap-2 rounded-2xl border border-[#E7E5E4] bg-[#FAF8F5] p-6 text-sm text-[#57534E]">
              <Loader2 className="h-4 w-4 animate-spin text-[#C83E37]" />
              <span>Đang kiểm tra bộ nhận diện giọng nói...</span>
            </div>
          ) : !isModelReady ? (
            /* Unified 2-Model Offline Setup Inside Quiz Card */
            <div className="space-y-3">
              <SpeechModelQuickPicker
                status={speechStatus}
                activeModel={activeModel}
                isSettingUp={isSettingUp}
                setupProgress={
                  isSettingUp && setupProgress
                    ? { percent: setupProgress.percent, message: setupProgress.message }
                    : null
                }
                onSelectModel={(id) => {
                  setActiveModel(id);
                  activeModelRef.current = id;
                }}
                onInstallModel={(id) => void handleInstallModel(id, false)}
                onUpgradeEngine={() => void handleInstallModel(activeModelRef.current, true)}
                compact
              />

              <div className="flex flex-wrap items-center justify-center gap-2">
                {isSettingUp && (
                  <button
                    type="button"
                    onClick={handleCancelSpeechWork}
                    className="cursor-pointer rounded-xl border border-[#E7E5E4] bg-white px-4 py-2 text-xs font-semibold text-[#57534E] transition hover:text-[#C83E37]"
                  >
                    Hủy tải
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleSkip}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-4 py-2 text-xs font-semibold text-[#57534E] transition hover:text-[#1C1917]"
                >
                  <HelpCircle className="h-4 w-4" />
                  <span>Bỏ qua câu này</span>
                </button>
              </div>

              {errorMsg && (
                <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-left text-xs text-red-700">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}
            </div>
          ) : (
            /* Big Mic Record Studio */
            <div className="space-y-3">
              <SpeechModelQuickPicker
                status={speechStatus}
                activeModel={activeModel}
                isSettingUp={isSettingUp || isRecording || isTranscribing}
                setupProgress={
                  isSettingUp && setupProgress
                    ? { percent: setupProgress.percent, message: setupProgress.message }
                    : null
                }
                onSelectModel={(id) => {
                  setActiveModel(id);
                  activeModelRef.current = id;
                }}
                onInstallModel={(id) => void handleInstallModel(id, false)}
                onUpgradeEngine={() => void handleInstallModel(activeModelRef.current, true)}
                compact
              />

              <div className="rounded-2xl border border-[#E7E5E4] bg-[#FAF8F5] p-6 text-center space-y-4">
              <div className="flex flex-col items-center justify-center gap-3">
                {!isRecording ? (
                  <button
                    type="button"
                    disabled={isTranscribing}
                    onClick={handleStartRecording}
                    className="inline-flex cursor-pointer items-center gap-3 rounded-2xl bg-[#C83E37] px-8 py-4 text-base font-bold text-white shadow-md transition hover:bg-[#A9322C] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Mic className="h-6 w-6" />
                    <span>Bấm để nói</span>
                  </button>
                ) : (
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleStopRecording}
                      className="inline-flex cursor-pointer items-center gap-2.5 rounded-2xl bg-[#C83E37] px-7 py-4 text-base font-bold text-white shadow-md ring-4 ring-[#C83E37]/25 animate-pulse transition hover:bg-[#A9322C]"
                    >
                      <Square className="h-4 w-4 fill-current" />
                      <span>Dừng &amp; Chấm điểm</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleAbortRecording}
                      title="Hủy lượt ghi âm này"
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-2xl border border-[#D6D3D1] bg-white px-4 py-4 text-xs font-semibold text-[#57534E] transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
                    >
                      <MicOff className="h-4 w-4" />
                      <span>Hủy</span>
                    </button>
                  </div>
                )}

                {isRecording && (
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-mono font-bold text-[#C83E37] border border-[#C83E37]/25">
                    <span className="h-2 w-2 rounded-full bg-[#C83E37] animate-ping" />
                    <Clock className="h-3.5 w-3.5" />
                    <span>{formatTimer(recordingSec)}</span>
                  </div>
                )}

                {!isRecording && !isTranscribing && (
                  <p className="text-xs text-[#78716C]">
                    {isViToZh ? (
                      <>
                        Bấm nút micro, nói bằng tiếng Trung rồi bấm{' '}
                        <strong>Dừng &amp; Chấm điểm</strong> (đạt từ {passThreshold}% trở lên là
                        đúng).
                      </>
                    ) : (
                      <>
                        Bấm nút micro, đọc rõ nội dung phía trên rồi bấm{' '}
                        <strong>Dừng &amp; Chấm điểm</strong> (đạt từ {passThreshold}% trở lên là
                        đúng).
                      </>
                    )}
                  </p>
                )}
              </div>

              {/* Transcribing Progress Bar */}
              {isTranscribing && (
                <div className="mx-auto max-w-md space-y-2 rounded-xl border border-[#D97706]/30 bg-white p-3.5 text-left">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-2 font-semibold text-[#1C1917]">
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-[#C83E37]" />
                      <span>{transcribeProgress?.message || 'Đang nhận diện và chấm phát âm...'}</span>
                    </span>
                    <button
                      type="button"
                      onClick={handleCancelSpeechWork}
                      className="cursor-pointer rounded-md border border-[#E7E5E4] bg-[#FAF8F5] px-2.5 py-0.5 text-xs font-medium text-[#57534E] transition hover:text-[#C83E37]"
                    >
                      Hủy
                    </button>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#F0ECE6]">
                    <div
                      className="h-full rounded-full bg-[#C83E37] transition-all duration-300"
                      style={{
                        width: `${Math.max(10, transcribeProgress?.percent ?? 15)}%`,
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Error Banner */}
              {errorMsg && (
                <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-left text-xs text-red-700">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Secondary Skip Action */}
              {!isRecording && !isTranscribing && (
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={handleSkip}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-4 py-2 text-xs font-medium text-[#57534E] transition hover:border-[#D6D3D1] hover:text-[#1C1917]"
                  >
                    <HelpCircle className="h-3.5 w-3.5" />
                    <span>Bỏ qua câu này</span>
                  </button>
                </div>
              )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Detailed Pronunciation Evaluation (after scoring) */}
      {submitted && scoreResult && (
        <div className="mx-auto mt-6 max-w-2xl rounded-2xl border border-[#E7E5E4] bg-[#FAF8F5] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl font-extrabold text-lg ${
                  isCorrect
                    ? 'bg-[#15803D]/15 text-[#15803D]'
                    : 'bg-[#C83E37]/15 text-[#C83E37]'
                }`}
              >
                {scoreResult.accuracy}%
              </div>
              <div>
                <p
                  className={`flex items-center gap-1.5 text-sm font-bold ${
                    isCorrect ? 'text-[#15803D]' : 'text-[#C83E37]'
                  }`}
                >
                  {isCorrect ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <XCircle className="h-4 w-4" />
                  )}
                  <span>
                    {scoreResult.accuracy >= 90
                      ? 'Phát âm rất chuẩn!'
                      : isCorrect
                        ? 'Đạt yêu cầu!'
                        : `Chưa đạt (cần từ ${passThreshold}% trở lên)`}
                  </span>
                </p>
                <p className="text-xs text-[#78716C]">
                  Đúng {scoreResult.correctCount + scoreResult.homophoneCount}/{scoreResult.totalExpectedChars} chữ Hán
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold">
              <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-[#15803D] border border-emerald-200/70">
                Đúng: {scoreResult.correctCount + scoreResult.homophoneCount}
              </span>
              <span className="rounded-lg bg-red-50 px-2.5 py-1 text-[#C83E37] border border-red-200/70">
                Nhầm: {scoreResult.substitutedCount}
              </span>
              <span className="rounded-lg bg-amber-50 px-2.5 py-1 text-[#D97706] border border-amber-200/70">
                Thiếu: {scoreResult.missingCount}
              </span>
            </div>
          </div>

          {/* Character-by-character Color Diff */}
          <div className="rounded-xl border border-[#E7E5E4] bg-white p-3.5">
            <div className="flex flex-wrap items-end justify-center gap-y-2 text-2xl font-kai leading-loose">
              {scoreResult.tokens.map((tok, idx) => {
                if (tok.status === 'punctuation') {
                  return (
                    <span key={idx} className="mr-0.5 text-[#A8A29E]">
                      {tok.expected}
                    </span>
                  );
                }
                if (tok.status === 'correct') {
                  return (
                    <span key={idx} className="px-0.5 font-bold text-[#15803D]">
                      {tok.expected}
                    </span>
                  );
                }
                if (tok.status === 'homophone') {
                  return (
                    <span
                      key={idx}
                      title={`Đồng âm chuẩn (nghe được: ${tok.heard})`}
                      className="px-0.5 font-bold text-teal-700 underline decoration-dotted decoration-teal-400"
                    >
                      {tok.expected}
                    </span>
                  );
                }
                if (tok.status === 'tone-mismatch') {
                  return (
                    <span
                      key={idx}
                      title={`Đúng âm, lệch thanh điệu (${tok.expectedPinyin || tok.expected} ≠ ${tok.heardPinyin || tok.heard})`}
                      className="mx-0.5 inline-flex flex-col items-center rounded-md bg-orange-100/80 px-1.5 py-0.5 font-bold leading-tight text-orange-700"
                    >
                      <span>{tok.expected}</span>
                      <span className="text-[11px] font-medium text-orange-600">
                        {tok.heardPinyin || tok.heard}
                      </span>
                    </span>
                  );
                }
                if (tok.status === 'substituted') {
                  return (
                    <span
                      key={idx}
                      title={`Hệ thống nghe như: ${tok.heard}`}
                      className="mx-0.5 inline-flex flex-col items-center rounded-md bg-red-100/80 px-1.5 py-0.5 font-bold leading-tight text-[#C83E37]"
                    >
                      <span>{tok.expected}</span>
                      <span className="text-[11px] font-normal text-red-600">
                        {tok.heard}
                      </span>
                    </span>
                  );
                }
                return (
                  <span
                    key={idx}
                    title="Chưa nghe thấy chữ này"
                    className="mx-0.5 rounded-md border-b-2 border-dashed border-amber-500 bg-amber-100/70 px-1 font-bold text-amber-700"
                  >
                    {tok.expected}
                  </span>
                );
              })}
            </div>

            {/* Color Legend */}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-3 border-t border-[#F0ECE6] pt-2.5 text-[11px] text-[#78716C]">
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-[#15803D]" />
                Đúng
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-teal-600" />
                Đồng âm chuẩn
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-orange-500" />
                Lệch thanh điệu
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-[#C83E37]" />
                Đọc nhầm (chữ nghe được ở dưới)
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-amber-500" />
                Bỏ sót
              </span>
            </div>
          </div>

          {/* Heard Text + User Audio Playback */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E7E5E4] bg-white p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#78716C]">
                Hệ thống nghe được
              </p>
              <p className="font-kai mt-1 text-base font-medium text-[#1C1917]">
                {heardText || '(Không nhận diện được giọng nói)'}
              </p>
            </div>

            {recordedUrl && (
              <div className="rounded-xl border border-[#E7E5E4] bg-white p-3">
                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#78716C]">
                  Nghe lại giọng của bạn
                </p>
                <audio controls src={recordedUrl} className="h-9 w-full" />
              </div>
            )}
          </div>

          {scoreResult.pronunciation && (
            <PronunciationBreakdownPanel
              report={scoreResult.pronunciation}
              compact
            />
          )}
        </div>
      )}

      {/* Standard Quiz Feedback Card */}
      {submitted && (
        <FeedbackCard
          word={word}
          isCorrect={isCorrect}
          userAnswerLabel={submittedLabel}
          note={
            scoreResult
              ? `Độ chính xác: ${scoreResult.accuracy}% (${
                  isCorrect ? 'Đạt chuẩn phát âm' : `Cần từ ${passThreshold}% trở lên`
                })`
              : 'Đã bỏ qua câu luyện nói này.'
          }
          isLast={isLast}
          onNext={onNext}
        />
      )}
    </div>
  );
}
