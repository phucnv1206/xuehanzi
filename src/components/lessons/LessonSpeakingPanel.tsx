import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FileText,
  Gauge,
  Languages,
  Loader2,
  MessageSquareText,
  Mic,
  Play,
  RotateCcw,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import type { CourseDialogueLine } from '../../types';
import { speakChineseTracked, stopSpeaking } from '../../utils/tts';
import {
  encodeBlobTo16kMonoWavDetailed,
  normalizeSimplifiedChinese,
  scoreChineseSpeechWithPronunciation,
  type SpeechScoreResult,
} from '../../utils/speechScoring';
import PronunciationBreakdownPanel from '../speaking/PronunciationBreakdownPanel';
import SpeechModelQuickPicker from '../speaking/SpeechModelQuickPicker';

export type LessonSpeakingScope = 'line' | 'full';

interface LessonSpeakingPanelProps {
  lessonId: string;
  titleZh: string;
  titlePinyin: string;
  titleVi: string;
  dialogue: CourseDialogueLine[];
  initialScope?: LessonSpeakingScope;
  initialLineIndex?: number;
  onClose?: () => void;
}

import {
  acquireOptimizedMicStream,
  createOptimizedMediaRecorder,
  loadSavedSpeechModelId,
  notifySpeechConfigChanged,
  onSpeechConfigChanged,
  pickPreferredInstalledModel,
  saveSpeechModelId,
} from '../../utils/micDevice';

const SPEAKER_COLORS = [
  'bg-red-50 text-[#C83E37] border-red-200',
  'bg-sky-50 text-sky-700 border-sky-200',
  'bg-emerald-50 text-emerald-700 border-emerald-200',
  'bg-amber-50 text-amber-700 border-amber-200',
];

const getPreferredModel = pickPreferredInstalledModel;

function formatTimer(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function LessonSpeakingPanel({
  lessonId,
  titleZh,
  titlePinyin,
  titleVi,
  dialogue,
  initialScope = 'line',
  initialLineIndex = 0,
  onClose,
}: LessonSpeakingPanelProps) {
  const safeInitialIdx =
    dialogue.length > 0
      ? Math.min(Math.max(0, initialLineIndex), dialogue.length - 1)
      : 0;

  const [scope, setScope] = useState<LessonSpeakingScope>(initialScope);
  const [lineIndex, setLineIndex] = useState<number>(safeInitialIdx);
  const [showPinyin, setShowPinyin] = useState(true);
  const [showVi, setShowVi] = useState(true);

  // Offline Chinese ASR speech engine state
  const [speechStatus, setSpeechStatus] = useState<SpeechStatusResult | null>(
    null,
  );
  const [engineReady, setEngineReady] = useState<boolean | null>(null);
  const [activeModel, setActiveModel] = useState<SpeechModelId>('sense-voice');
  const [isSettingUp, setIsSettingUp] = useState(false);
  const [setupPct, setSetupPct] = useState(0);
  const [setupMsg, setSetupMsg] = useState('');

  // Sample TTS playback state
  const [isPlayingSample, setIsPlayingSample] = useState(false);
  const [sampleRatePlaying, setSampleRatePlaying] = useState<number | null>(
    null,
  );
  const [sampleActiveIdx, setSampleActiveIdx] = useState<number | null>(null);

  // Recording & scoring state
  const [isRecording, setIsRecording] = useState(false);
  const [recSec, setRecSec] = useState(0);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [transcribePct, setTranscribePct] = useState(0);
  const [transcribeMsg, setTranscribeMsg] = useState('');
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [scoreResult, setScoreResult] = useState<SpeechScoreResult | null>(
    null,
  );
  const [heardText, setHeardText] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Best accuracy per line & full dialogue for the current session
  const [lineBestScores, setLineBestScores] = useState<Record<number, number>>(
    {},
  );
  const [fullBestScore, setFullBestScore] = useState<number | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const startMsRef = useRef<number>(0);
  const recordedUrlRef = useRef<string | null>(null);
  const sampleRunRef = useRef<number>(0);
  const cancelSampleRef = useRef<(() => void) | null>(null);
  const sessionGenRef = useRef<number>(0);
  const mountedRef = useRef<boolean>(true);

  const speakerIndexMap = useMemo(() => {
    const map = new Map<string, number>();
    for (const line of dialogue) {
      if (line.speaker && !map.has(line.speaker)) {
        map.set(line.speaker, map.size);
      }
    }
    return map;
  }, [dialogue]);

  const currentLine = dialogue[lineIndex] ?? dialogue[0] ?? null;

  const targetZh = useMemo(() => {
    if (scope === 'full') {
      return dialogue
        .map((l) => l.zh.trim())
        .filter(Boolean)
        .join('\n');
    }
    return currentLine?.zh.trim() ?? '';
  }, [scope, dialogue, currentLine]);

  const targetPinyin = useMemo(() => {
    if (scope === 'full') {
      return dialogue
        .map((l) => l.pinyin.trim())
        .filter(Boolean)
        .join(' ');
    }
    return currentLine?.pinyin.trim() ?? '';
  }, [scope, dialogue, currentLine]);

  const targetZhRef = useRef(targetZh);
  targetZhRef.current = targetZh;
  const targetPinyinRef = useRef(targetPinyin);
  targetPinyinRef.current = targetPinyin;

  const activeModelRef = useRef(activeModel);
  activeModelRef.current = activeModel;

  const scopeRef = useRef(scope);
  scopeRef.current = scope;

  const lineIndexRef = useRef(lineIndex);
  lineIndexRef.current = lineIndex;

  const isElectronSpeechAvailable =
    typeof window !== 'undefined' && Boolean(window.xuehanziSpeech);

  const stopSamplePlayback = useCallback(() => {
    sampleRunRef.current += 1;
    cancelSampleRef.current?.();
    cancelSampleRef.current = null;
    stopSpeaking();
    if (mountedRef.current) {
      setIsPlayingSample(false);
      setSampleRatePlaying(null);
      setSampleActiveIdx(null);
    }
  }, []);

  const cleanupMedia = useCallback((abortRecorder = false) => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    const rec = mediaRecorderRef.current;
    if (rec) {
      if (abortRecorder) {
        rec.ondataavailable = null;
        rec.onstop = null;
        if (rec.state !== 'inactive') {
          try {
            rec.stop();
          } catch {
            // ignore
          }
        }
      }
      mediaRecorderRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => {
        try {
          track.stop();
        } catch {
          // ignore
        }
      });
      mediaStreamRef.current = null;
    }
    chunksRef.current = [];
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
  }, []);

  const clearResult = useCallback(() => {
    revokeRecordedUrl();
    setRecordedUrl(null);
    setScoreResult(null);
    setHeardText('');
    setErrorMsg(null);
    setRecSec(0);
    setTranscribePct(0);
    setTranscribeMsg('');
  }, [revokeRecordedUrl]);

  const cancelActiveSession = useCallback(() => {
    sessionGenRef.current += 1;
    stopSamplePlayback();
    cleanupMedia(true);
    setIsRecording(false);
    setIsTranscribing(false);
    setTranscribePct(0);
    setTranscribeMsg('');
    window.xuehanziSpeech?.cancel().catch(() => {});
  }, [cleanupMedia, stopSamplePlayback]);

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

  // Init & strict unmount cleanup
  useEffect(() => {
    mountedRef.current = true;
    void refreshSpeechStatus();

    const unsubSetup = window.xuehanziSpeech?.onSetupProgress((p) => {
      if (!mountedRef.current) return;
      setSetupPct(p.percent);
      setSetupMsg(p.message);
    });

    const unsubTranscribe = window.xuehanziSpeech?.onTranscribeProgress((p) => {
      if (!mountedRef.current) return;
      setTranscribePct(p.percent);
      setTranscribeMsg(p.message);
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
      sessionGenRef.current += 1;
      sampleRunRef.current += 1;
      unsubSetup?.();
      unsubTranscribe?.();
      unsubCfg();
      cancelSampleRef.current?.();
      cancelSampleRef.current = null;
      stopSpeaking();
      cleanupMedia(true);
      revokeRecordedUrl();
      window.xuehanziSpeech?.cancel().catch(() => {});
    };
  }, [cleanupMedia, refreshSpeechStatus, revokeRecordedUrl]);

  const prevLessonIdRef = useRef(lessonId);

  // Reset cleanly if lessonId changes while mounted
  useEffect(() => {
    if (prevLessonIdRef.current === lessonId) return;
    prevLessonIdRef.current = lessonId;
    cancelActiveSession();
    clearResult();
    setLineBestScores({});
    setFullBestScore(null);
    setLineIndex(safeInitialIdx);
    setScope(initialScope);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId]);

  const handleSwitchScope = (nextScope: LessonSpeakingScope) => {
    if (nextScope === scope) return;
    cancelActiveSession();
    clearResult();
    setScope(nextScope);
  };

  const handleSelectLine = (nextIdx: number) => {
    if (nextIdx < 0 || nextIdx >= dialogue.length) return;
    cancelActiveSession();
    clearResult();
    setLineIndex(nextIdx);
  };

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
        : 'Đang chuẩn bị tải bộ nhận diện giọng nói...',
    );
    try {
      const res = await window.xuehanziSpeech.setup(
        upgradeEngine ? undefined : modelId,
        upgradeEngine ? { upgradeEngine: true } : undefined,
      );
      if (!mountedRef.current) return;
      if (!res.ok) {
        if (res.error && res.error !== 'Đã hủy tải.') {
          setErrorMsg(res.error);
        }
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

  const handlePlaySample = async (rate: number) => {
    if (isPlayingSample && sampleRatePlaying === rate) {
      stopSamplePlayback();
      return;
    }

    stopSamplePlayback();
    const runId = ++sampleRunRef.current;

    const linesToSpeak =
      scope === 'full'
        ? dialogue.map((l, idx) => ({ idx, text: l.zh.trim() })).filter((x) => x.text)
        : currentLine?.zh.trim()
          ? [{ idx: lineIndex, text: currentLine.zh.trim() }]
          : [];

    if (linesToSpeak.length === 0) return;

    setIsPlayingSample(true);
    setSampleRatePlaying(rate);

    for (let i = 0; i < linesToSpeak.length; i += 1) {
      if (sampleRunRef.current !== runId || !mountedRef.current) break;
      setSampleActiveIdx(linesToSpeak[i].idx);
      await new Promise<void>((resolve) => {
        cancelSampleRef.current = speakChineseTracked(
          linesToSpeak[i].text,
          rate,
          () => resolve(),
          () => resolve(),
        );
      });
      if (sampleRunRef.current !== runId || !mountedRef.current) break;
      if (i + 1 < linesToSpeak.length) {
        await new Promise((resolve) => window.setTimeout(resolve, 240));
      }
    }

    if (sampleRunRef.current === runId && mountedRef.current) {
      cancelSampleRef.current = null;
      setIsPlayingSample(false);
      setSampleRatePlaying(null);
      setSampleActiveIdx(null);
    }
  };

  const handleStartRecording = async () => {
    if (isRecording || isTranscribing || !engineReady) return;
    stopSamplePlayback();
    clearResult();

    const gen = ++sessionGenRef.current;

    try {
      const stream = await acquireOptimizedMicStream();

      if (!mountedRef.current || sessionGenRef.current !== gen) {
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
      const { recorder: rec, mimeType: mime } =
        createOptimizedMediaRecorder(stream);

      chunksRef.current = [];
      rec.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunksRef.current.push(ev.data);
      };

      rec.onstop = async () => {
        const elapsed = Math.max(0.4, (Date.now() - startMsRef.current) / 1000);
        const blob = new Blob(chunksRef.current, {
          type: mime || 'audio/webm',
        });
        cleanupMedia(false);

        if (!mountedRef.current || sessionGenRef.current !== gen) return;
        setIsRecording(false);

        if (blob.size < 450) {
          setErrorMsg(
            'Đoạn ghi âm quá ngắn. Hãy đọc rõ câu tiếng Trung rồi bấm Dừng.',
          );
          return;
        }

        const url = URL.createObjectURL(blob);
        if (!mountedRef.current || sessionGenRef.current !== gen) {
          URL.revokeObjectURL(url);
          return;
        }
        revokeRecordedUrl();
        recordedUrlRef.current = url;
        setRecordedUrl(url);

        if (!window.xuehanziSpeech) return;
        setIsTranscribing(true);
        setTranscribePct(5);
        setTranscribeMsg('Đang phân tích giọng đọc...');
        setErrorMsg(null);

        try {
          const padMs = scopeRef.current === 'full' ? 240 : 300;
          const { wav, pcm, sampleRate, quality } =
            await encodeBlobTo16kMonoWavDetailed(
              blob,
              padMs,
            );
          if (!mountedRef.current || sessionGenRef.current !== gen) return;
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
          if (!mountedRef.current || sessionGenRef.current !== gen) return;

          if (!res.ok) {
            if (res.error && res.error !== 'Đã hủy nhận diện.') {
              setErrorMsg(res.error);
            }
            return;
          }

          const spoken = normalizeSimplifiedChinese(res.text || '');
          const scored = scoreChineseSpeechWithPronunciation({
            expectedText: targetZhRef.current,
            expectedPinyin: targetPinyinRef.current,
            spokenRawText: spoken,
            recordingSeconds: elapsed,
            pcm,
            sampleRate,
            asrTokens: res.tokens,
            asrTimestamps: res.timestamps,
          });
          setHeardText(spoken);
          setScoreResult(scored);

          if (scopeRef.current === 'full') {
            setFullBestScore((prev) =>
              prev === null ? scored.accuracy : Math.max(prev, scored.accuracy),
            );
          } else {
            const idx = lineIndexRef.current;
            setLineBestScores((prev) => ({
              ...prev,
              [idx]:
                prev[idx] === undefined
                  ? scored.accuracy
                  : Math.max(prev[idx], scored.accuracy),
            }));
          }
        } catch (err) {
          if (mountedRef.current && sessionGenRef.current === gen) {
            setErrorMsg(
              err instanceof Error
                ? err.message
                : 'Không thể xử lý bản ghi âm. Vui lòng thử ghi lại.',
            );
          }
        } finally {
          if (mountedRef.current && sessionGenRef.current === gen) {
            setIsTranscribing(false);
          }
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
      cleanupMedia(true);
      setIsRecording(false);
      setErrorMsg(
        err instanceof Error && err.name === 'NotAllowedError'
          ? window.xuehanziPlatform?.isMac
            ? 'Chưa được cấp quyền Micro trên macOS. Hãy bật quyền Micro cho XueHanzi trong System Settings → Privacy & Security → Microphone.'
            : 'Chưa được cấp quyền Micro trên Windows. Hãy bật quyền micro cho XueHanzi rồi thử lại.'
          : 'Không tìm thấy micro để ghi âm.',
      );
    }
  };

  const handleStopRecording = () => {
    const rec = mediaRecorderRef.current;
    if (rec && rec.state !== 'inactive') {
      rec.stop();
    }
  };

  const handleCancelTranscribing = () => {
    sessionGenRef.current += 1;
    setIsTranscribing(false);
    setTranscribePct(0);
    setTranscribeMsg('');
    window.xuehanziSpeech?.cancel().catch(() => {});
  };

  if (dialogue.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-[#E7E2DA] p-6 text-center text-sm text-stone-500">
        Bài học này chưa có hội thoại để luyện nói.
      </div>
    );
  }

  const practicedLinesCount = Object.keys(lineBestScores).length;

  return (
    <div className="bg-white rounded-2xl border border-[#E7E2DA] overflow-hidden shadow-xs">
      {/* Top Header */}
      <div className="px-4 sm:px-5 py-4 bg-[#FAF8F5] border-b border-[#E7E2DA] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#C83E37] text-white flex items-center justify-center shrink-0">
            <Mic className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-bold text-[#1C1917] truncate">
              Luyện nói bài khóa · {titleZh}
            </h3>
            <p className="text-xs text-stone-500 truncate">
              {titlePinyin} — {titleVi}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {practicedLinesCount > 0 && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-[#15803D] border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>
                Đã luyện {practicedLinesCount}/{dialogue.length} câu
              </span>
            </span>
          )}
          {fullBestScore !== null && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-sky-50 text-sky-700 border border-sky-200">
              Cả bài: {fullBestScore}%
            </span>
          )}
          {onClose && (
            <button
              type="button"
              onClick={() => {
                cancelActiveSession();
                onClose();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#E7E2DA] hover:bg-[#F5F1EB] text-xs font-semibold text-stone-700 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Xem bài khóa</span>
            </button>
          )}
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-5">
        {/* Mode Switcher (Per Line vs Full Dialogue) + Display Toggles */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="inline-flex bg-[#F5F1EB] p-1 rounded-xl border border-[#E7E2DA] self-start">
            <button
              type="button"
              onClick={() => handleSwitchScope('line')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                scope === 'line'
                  ? 'bg-white text-[#C83E37] shadow-xs'
                  : 'text-stone-600 hover:text-[#1C1917]'
              }`}
            >
              <MessageSquareText className="w-3.5 h-3.5" />
              <span>Từng câu hội thoại</span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchScope('full')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                scope === 'full'
                  ? 'bg-white text-[#C83E37] shadow-xs'
                  : 'text-stone-600 hover:text-[#1C1917]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Đọc liền cả bài ({dialogue.length} câu)</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowPinyin((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                showPinyin
                  ? 'bg-[#F5F1EB] text-[#1C1917] border-stone-300'
                  : 'bg-white text-stone-500 border-[#E7E2DA] hover:bg-[#FAF8F5]'
              }`}
            >
              <Languages className="w-3.5 h-3.5" />
              <span>{showPinyin ? 'Hiện Pinyin' : 'Ẩn Pinyin'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowVi((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                showVi
                  ? 'bg-[#F5F1EB] text-[#1C1917] border-stone-300'
                  : 'bg-white text-stone-500 border-[#E7E2DA] hover:bg-[#FAF8F5]'
              }`}
            >
              {showVi ? (
                <Eye className="w-3.5 h-3.5" />
              ) : (
                <EyeOff className="w-3.5 h-3.5" />
              )}
              <span>{showVi ? 'Hiện nghĩa' : 'Ẩn nghĩa'}</span>
            </button>
          </div>
        </div>

        {/* Line Selector Bar (only in 'line' mode) */}
        {scope === 'line' && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {dialogue.map((_, idx) => {
                const isSelected = idx === lineIndex;
                const best = lineBestScores[idx];
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectLine(idx)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#C83E37] text-white border-[#C83E37]'
                        : best !== undefined
                          ? best >= 80
                            ? 'bg-emerald-50 text-[#15803D] border-emerald-200 hover:bg-emerald-100'
                            : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                          : 'bg-[#FAF8F5] text-stone-600 border-[#E7E2DA] hover:bg-[#F5F1EB]'
                    }`}
                  >
                    <span>Câu {idx + 1}</span>
                    {best !== undefined && (
                      <span
                        className={`text-[10px] ${
                          isSelected ? 'text-red-100' : 'opacity-85'
                        }`}
                      >
                        · {best}%
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                disabled={lineIndex <= 0}
                onClick={() => handleSelectLine(lineIndex - 1)}
                title="Câu trước"
                className="w-8 h-8 rounded-lg bg-[#FAF8F5] hover:bg-[#F5F1EB] border border-[#E7E2DA] text-stone-600 flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={lineIndex >= dialogue.length - 1}
                onClick={() => handleSelectLine(lineIndex + 1)}
                title="Câu tiếp theo"
                className="w-8 h-8 rounded-lg bg-[#FAF8F5] hover:bg-[#F5F1EB] border border-[#E7E2DA] text-stone-600 flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Target Prompt Card */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] space-y-3">
          {scope === 'line' && currentLine ? (
            <div className="space-y-2 text-center">
              <div className="flex items-center justify-center gap-2">
                <span className="text-[11px] font-semibold text-stone-400">
                  Câu {lineIndex + 1} / {dialogue.length}
                </span>
                {currentLine.speaker && (
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                      SPEAKER_COLORS[
                        (speakerIndexMap.get(currentLine.speaker) ?? 0) %
                          SPEAKER_COLORS.length
                      ]
                    }`}
                  >
                    {currentLine.speaker}
                  </span>
                )}
              </div>

              <p className="font-kai text-2xl sm:text-3xl font-bold text-[#1C1917] leading-relaxed">
                {currentLine.zh}
              </p>

              {showPinyin && (
                <p className="text-sm sm:text-base font-medium text-[#C83E37]">
                  {currentLine.pinyin}
                </p>
              )}

              {showVi && (
                <p className="text-xs sm:text-sm text-stone-600">
                  {currentLine.vi}
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
              {dialogue.map((line, idx) => {
                const spkIdx = line.speaker
                  ? (speakerIndexMap.get(line.speaker) ?? 0)
                  : 0;
                const badgeClass =
                  SPEAKER_COLORS[spkIdx % SPEAKER_COLORS.length];
                const isSpeakingNow = isPlayingSample && sampleActiveIdx === idx;
                return (
                  <div
                    key={idx}
                    className={`p-3 rounded-xl border transition-colors ${
                      isSpeakingNow
                        ? 'bg-red-50/60 border-[#C83E37]'
                        : 'bg-white border-[#E7E2DA]/80'
                    }`}
                  >
                    <div className="flex items-baseline gap-2 flex-wrap">
                      {line.speaker && (
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border shrink-0 ${badgeClass}`}
                        >
                          {line.speaker}
                        </span>
                      )}
                      <p className="text-base sm:text-lg font-medium text-[#1C1917] leading-relaxed">
                        {line.zh}
                      </p>
                    </div>
                    {showPinyin && (
                      <p className="text-xs text-[#C83E37] font-medium mt-1">
                        {line.pinyin}
                      </p>
                    )}
                    {showVi && (
                      <p className="text-xs text-stone-500 mt-0.5">{line.vi}</p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Sample TTS Controls */}
          <div className="pt-2 border-t border-[#E7E2DA]/70 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => void handlePlaySample(1)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                isPlayingSample && sampleRatePlaying === 1
                  ? 'bg-stone-800 text-white border-stone-800'
                  : 'bg-white border-[#E7E2DA] text-stone-700 hover:text-[#C83E37] hover:border-[#C83E37]/40'
              }`}
            >
              {isPlayingSample && sampleRatePlaying === 1 ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span>Dừng nghe mẫu</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>
                    {scope === 'full' ? 'Nghe cả bài (1x)' : 'Nghe mẫu (1x)'}
                  </span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => void handlePlaySample(0.7)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                isPlayingSample && sampleRatePlaying === 0.7
                  ? 'bg-stone-800 text-white border-stone-800'
                  : 'bg-white border-[#E7E2DA] text-stone-600 hover:text-[#C83E37] hover:border-[#C83E37]/40'
              }`}
            >
              {isPlayingSample && sampleRatePlaying === 0.7 ? (
                <>
                  <Square className="w-3 h-3 fill-current" />
                  <span>Dừng nghe chậm</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3" />
                  <span>Chậm (0.7x)</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Engine Not Available / Install Prompt */}
        {!isElectronSpeechAvailable && (
          <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
            <span>
              Tính năng chấm điểm phát âm trực tiếp khả dụng trên ứng dụng
              XueHanzi Desktop.
            </span>
          </div>
        )}

        {isElectronSpeechAvailable && engineReady !== null && (
          <SpeechModelQuickPicker
            status={speechStatus}
            activeModel={activeModel}
            isSettingUp={isSettingUp}
            setupProgress={
              isSettingUp
                ? { percent: setupPct, message: setupMsg || 'Đang tải...' }
                : null
            }
            onSelectModel={(id) => {
              setActiveModel(id);
              activeModelRef.current = id;
            }}
            onInstallModel={(id) => void handleQuickInstall(id, false)}
            onUpgradeEngine={() => void handleQuickInstall(activeModel, true)}
          />
        )}

        {/* Record Controls */}
        {isElectronSpeechAvailable && engineReady && (
          <div className="flex flex-col items-center gap-2.5">
            {!isRecording ? (
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={isTranscribing}
                  onClick={() => void handleStartRecording()}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#C83E37] hover:bg-[#A9322C] text-white text-sm font-bold shadow-sm transition-all active:scale-95 cursor-pointer disabled:opacity-55"
                >
                  {isTranscribing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>
                        {transcribeMsg || 'Đang chấm phát âm...'}
                        {transcribePct > 0 ? ` (${transcribePct}%)` : ''}
                      </span>
                    </>
                  ) : (
                    <>
                      <Mic className="w-4 h-4" />
                      <span>
                        {scoreResult
                          ? 'Nói lại'
                          : scope === 'full'
                            ? 'Bấm để đọc cả bài'
                            : 'Bấm để nói câu này'}
                      </span>
                    </>
                  )}
                </button>

                {isTranscribing && (
                  <button
                    type="button"
                    onClick={handleCancelTranscribing}
                    className="inline-flex items-center gap-1 px-3 py-2.5 rounded-xl bg-[#F5F1EB] hover:bg-stone-200 text-stone-600 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Hủy</span>
                  </button>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={handleStopRecording}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#C83E37] text-white text-sm font-bold shadow-md ring-4 ring-red-200 animate-pulse cursor-pointer"
              >
                <Square className="w-4 h-4 fill-current" />
                <span>Dừng & Chấm điểm ({formatTimer(recSec)})</span>
              </button>
            )}

            <p className="text-[11px] text-stone-400 text-center">
              {scope === 'full'
                ? 'Đọc liền mạch các câu hội thoại ở trên với tốc độ tự nhiên rồi bấm Dừng.'
                : 'Đọc rõ từng chữ và thanh điệu rồi bấm Dừng để xem kết quả chi tiết.'}
            </p>
          </div>
        )}

        {/* Error Box */}
        {errorMsg && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Evaluation Result */}
        {scoreResult && !isTranscribing && (
          <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] space-y-4">
            {/* Score Summary Header */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 flex-wrap">
                <CheckCircle2
                  className={`w-6 h-6 shrink-0 ${
                    scoreResult.accuracy >= 85
                      ? 'text-[#15803D]'
                      : scoreResult.accuracy >= 60
                        ? 'text-[#D97706]'
                        : 'text-[#C83E37]'
                  }`}
                />
                <span className="text-2xl font-extrabold text-[#1C1917] tabular-nums">
                  {scoreResult.accuracy}%
                </span>
                <span className="text-xs sm:text-sm font-semibold text-stone-600">
                  {scoreResult.accuracy >= 95
                    ? 'Phát âm rất chuẩn!'
                    : scoreResult.accuracy >= 80
                      ? 'Khá tốt! Rất dễ hiểu.'
                      : scoreResult.accuracy >= 60
                        ? 'Gần chuẩn rồi, chú ý các chữ tô màu nhé!'
                        : 'Hãy nghe mẫu rồi đọc chậm và rõ thanh điệu hơn.'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {scope === 'line' && lineIndex < dialogue.length - 1 && (
                  <button
                    type="button"
                    onClick={() => handleSelectLine(lineIndex + 1)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#C83E37] hover:bg-[#A9322C] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <span>Câu tiếp theo</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={clearResult}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#E7E2DA] hover:bg-[#F5F1EB] text-xs font-medium text-stone-500 hover:text-stone-700 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Xóa</span>
                </button>
              </div>
            </div>

            {/* Compact Metrics */}
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
              <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E7E2DA] text-stone-600">
                Khớp: {scoreResult.correctCount + scoreResult.homophoneCount}/
                {scoreResult.totalExpectedChars} chữ
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E7E2DA] text-stone-600">
                Hoàn thành: {scoreResult.completion}%
              </span>
              {scoreResult.charsPerMinute > 0 && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#E7E2DA] text-stone-600">
                  <Gauge className="w-3 h-3 text-[#C83E37]" />
                  <span>{scoreResult.charsPerMinute} chữ/phút</span>
                </span>
              )}
            </div>

            {/* Character-by-character Diff */}
            <div className="p-3.5 rounded-xl bg-white border border-[#E7E2DA]">
              <div
                className={`flex flex-wrap items-end gap-y-2 gap-x-0.5 leading-snug ${
                  scope === 'full'
                    ? 'text-lg sm:text-xl justify-start'
                    : 'text-xl sm:text-2xl justify-center'
                }`}
              >
                {scoreResult.tokens.map((tok, i) => {
                  if (tok.status === 'punctuation') {
                    if (tok.expected === '\n') {
                      return <div key={i} className="basis-full h-1.5" />;
                    }
                    return (
                      <span key={i} className="text-stone-400">
                        {tok.expected}
                      </span>
                    );
                  }
                  if (tok.status === 'correct') {
                    return (
                      <span
                        key={i}
                        className="text-[#15803D] font-bold px-0.5"
                      >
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
                        title={`Đọc thành: ${tok.heard}`}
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
                      title="Bỏ sót chữ này"
                      className="px-1 rounded bg-amber-100/70 text-amber-700 border-b border-dashed border-amber-500"
                    >
                      {tok.expected}
                    </span>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="mt-3 pt-2.5 border-t border-[#F0ECE6] flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-stone-500">
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#15803D]" />
                  <span>Đúng ({scoreResult.correctCount})</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-teal-600" />
                  <span>Đồng âm ({scoreResult.homophoneCount})</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#C83E37]" />
                  <span>Đọc nhầm ({scoreResult.substitutedCount})</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  <span>Thiếu chữ ({scoreResult.missingCount})</span>
                </span>
              </div>
            </div>

            {/* Heard Transcript */}
            <div className="text-xs text-stone-500 leading-relaxed">
              <span className="font-semibold text-stone-600">Nghe được: </span>
              <span className="text-stone-700">
                {heardText || '(Không rõ tiếng)'}
              </span>
            </div>

            {/* User Recording Playback */}
            {recordedUrl && (
              <div className="space-y-1">
                <p className="text-[11px] font-semibold text-stone-500">
                  Nghe lại giọng đọc của bạn:
                </p>
                <audio controls src={recordedUrl} className="w-full h-9" />
              </div>
            )}

            {scoreResult.pronunciation && (
              <PronunciationBreakdownPanel
                report={scoreResult.pronunciation}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
