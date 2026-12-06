import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cpu,
  Download,
  Eye,
  EyeOff,
  FileText,
  Gauge,
  GraduationCap,
  Loader2,
  MessageSquareText,
  Mic,
  MicOff,
  Play,
  RotateCcw,
  Settings2,
  Shuffle,
  Sparkles,
  Square,
  Trash2,
  Volume2,
  X,
  Zap,
} from 'lucide-react';
import type { AppPage, HskLevel } from '../types';
import {
  DAILY_LIFE_WORDS,
  getHsk30WordsByLevel,
  getReadingByLevel,
} from '../data';
import { useProgressStore } from '../store/useProgressStore';
import {
  speakChinese,
  speakChineseTracked,
  stopSpeaking,
} from '../utils/tts';
import {
  encodeBlobTo16kMonoWavDetailed,
  extractCjkChars,
  normalizeSimplifiedChinese,
  scoreChineseSpeech,
  type AudioQualityReport,
  type SpeechScoreResult,
} from '../utils/speechScoring';
import {
  acquireOptimizedMicStream,
  createOptimizedMediaRecorder,
  getSavedMicDeviceId,
  isDspFilterEnabled,
  listAudioInputDevices,
  loadSavedSpeechModelId,
  pickPreferredInstalledModel,
  saveMicDeviceId,
  saveSpeechModelId,
  setDspFilterEnabled,
  type MicDeviceOption,
} from '../utils/micDevice';
import {
  SubViewTransition,
  useTransitionDirection,
} from '../components/layout/PageTransition';
import PronunciationGuidePanel from '../components/speaking/PronunciationGuidePanel';

interface SpeakingPageProps {
  onNavigate?: (page: AppPage) => void;
}

type SpeakingMode = 'passage' | 'sentence' | 'free' | 'guide';
type SentenceSource = 'hsk30' | 'daily';

const HSK_LEVELS: HskLevel[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];

function formatTimer(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function formatBytesMB(bytes: number): string {
  if (!bytes || bytes <= 0) return '0 MB';
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function SpeakingPage(_props: SpeakingPageProps) {
  const { targetHskLevel } = useProgressStore();
  const [mode, setMode] = useState<SpeakingMode>('passage');
  const [selectedLevel, setSelectedLevel] = useState<HskLevel>(
    () => targetHskLevel ?? 1,
  );
  const [sentenceSource, setSentenceSource] = useState<SentenceSource>('hsk30');
  const [sentenceScope, setSentenceScope] = useState<'word' | 'example'>('word');
  const [passageIdx, setPassageIdx] = useState(0);
  const [passageScope, setPassageScope] = useState<'full' | 'sentence'>('full');
  const [passageSentenceIdx, setPassageSentenceIdx] = useState(0);
  const [sentenceIdx, setSentenceIdx] = useState(0);
  const [freeReferenceText, setFreeReferenceText] = useState('');
  const [showPinyin, setShowPinyin] = useState(true);
  const [showMeaning, setShowMeaning] = useState(true);

  // Speech engine status & model management
  const [speechStatus, setSpeechStatus] = useState<SpeechStatusResult | null>(
    null,
  );
  const [selectedModel, setSelectedModel] = useState<SpeechModelId>(
    loadSavedSpeechModelId,
  );
  const [showModelPanel, setShowModelPanel] = useState(false);
  const [setupProgress, setSetupProgress] =
    useState<SpeechSetupProgressPayload | null>(null);
  const [isSettingUp, setIsSettingUp] = useState(false);

  // Audio DSP filter & Microphone device selection
  const [dspEnabled, setDspEnabled] = useState<boolean>(isDspFilterEnabled);
  const [micDevices, setMicDevices] = useState<MicDeviceOption[]>([]);
  const [selectedMicId, setSelectedMicId] = useState<string>(getSavedMicDeviceId);
  const [audioQuality, setAudioQuality] = useState<AudioQualityReport | null>(
    null,
  );

  // Recording & transcription state
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [transcribeProgress, setTranscribeProgress] =
    useState<SpeechTranscribeProgressPayload | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastTranscript, setLastTranscript] = useState<string>('');
  const [lastSegments, setLastSegments] = useState<SpeechSegment[]>([]);
  const [lastDurationMs, setLastDurationMs] = useState<number>(0);
  const [scoreResult, setScoreResult] = useState<SpeechScoreResult | null>(
    null,
  );
  const [showSegments, setShowSegments] = useState(false);
  const [isPlayingSample, setIsPlayingSample] = useState(false);

  // Audio/Media refs (strictly cleaned up on stop & unmount to keep RAM low)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const analyserCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const waveformCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const waveformRafRef = useRef<number | null>(null);
  const timerIntervalRef = useRef<number | null>(null);
  const recStartMsRef = useRef<number>(0);
  const recordedUrlRef = useRef<string | null>(null);
  const sampleStopRef = useRef<boolean>(false);
  const mountedRef = useRef<boolean>(true);

  const isElectronSpeechAvailable =
    typeof window !== 'undefined' && Boolean(window.xuehanziSpeech);

  // Derived practice datasets (lightweight memoized slices for selected level only)
  const passages = useMemo(
    () => getReadingByLevel(selectedLevel),
    [selectedLevel],
  );
  const currentPassage = passages[passageIdx] ?? passages[0] ?? null;

  const sentenceItems = useMemo(() => {
    if (sentenceSource === 'daily') {
      return DAILY_LIFE_WORDS.filter((w) => w.example?.hanzi).map((w) => ({
        id: w.id,
        badge: 'Đời sống',
        headword: w.hanzi,
        wordPinyin: w.pinyin,
        wordMeaning: w.meaningVi,
        zh: w.example.hanzi,
        pinyin: w.example.pinyin,
        vi: w.example.meaningVi,
      }));
    }
    return getHsk30WordsByLevel(selectedLevel)
      .filter((w) => w.example?.hanzi)
      .slice(0, 120)
      .map((w) => ({
        id: w.id,
        badge: `HSK ${w.level}`,
        headword: w.hanzi,
        wordPinyin: w.pinyin,
        wordMeaning: w.meaningVi,
        zh: w.example.hanzi,
        pinyin: w.example.pinyin,
        vi: w.example.meaningVi,
      }));
  }, [sentenceSource, selectedLevel]);

  const currentSentenceItem =
    sentenceItems[sentenceIdx] ?? sentenceItems[0] ?? null;

  // Compute the current expected target text for scoring
  const activeTarget = useMemo(() => {
    if (mode === 'passage' && currentPassage) {
      if (passageScope === 'sentence') {
        const s =
          currentPassage.sentences[passageSentenceIdx] ??
          currentPassage.sentences[0];
        return {
          zh: s?.zh ?? '',
          pinyin: s?.pinyin ?? '',
          vi: s?.vi ?? '',
          sentences: s ? [s] : [],
          charCount: extractCjkChars(s?.zh ?? '').length,
        };
      }
      const zh = currentPassage.sentences.map((s) => s.zh).join('\n');
      const pinyin = currentPassage.sentences.map((s) => s.pinyin).join('\n');
      const vi = currentPassage.sentences.map((s) => s.vi).join('\n');
      return {
        zh,
        pinyin,
        vi,
        sentences: currentPassage.sentences,
        charCount: extractCjkChars(zh).length,
      };
    }

    if (mode === 'sentence' && currentSentenceItem) {
      const zh =
        sentenceScope === 'word'
          ? currentSentenceItem.headword
          : currentSentenceItem.zh;
      const pinyin =
        sentenceScope === 'word'
          ? currentSentenceItem.wordPinyin
          : currentSentenceItem.pinyin;
      const vi =
        sentenceScope === 'word'
          ? currentSentenceItem.wordMeaning
          : currentSentenceItem.vi;
      return {
        zh,
        pinyin,
        vi,
        sentences: [{ zh, pinyin, vi }],
        charCount: extractCjkChars(zh).length,
      };
    }

    const trimmed = freeReferenceText.trim();
    return {
      zh: trimmed,
      pinyin: '',
      vi: '',
      sentences: trimmed ? [{ zh: trimmed, pinyin: '', vi: '' }] : [],
      charCount: extractCjkChars(trimmed).length,
    };
  }, [
    mode,
    currentPassage,
    passageScope,
    passageSentenceIdx,
    currentSentenceItem,
    sentenceScope,
    freeReferenceText,
  ]);

  const activeTargetZhRef = useRef(activeTarget.zh);
  activeTargetZhRef.current = activeTarget.zh;

  const selectedModelRef = useRef(selectedModel);
  selectedModelRef.current = selectedModel;

  const isSelectedModelReady = useMemo(() => {
    if (!speechStatus) return false;
    return (
      speechStatus.engineInstalled &&
      speechStatus.installedModels.includes(selectedModel)
    );
  }, [speechStatus, selectedModel]);

  const refreshStatus = useCallback(async () => {
    if (!window.xuehanziSpeech) return;
    try {
      const st = await window.xuehanziSpeech.getStatus();
      if (!mountedRef.current) return;
      setSpeechStatus(st);
      // Auto-select an already-installed model if current choice isn't installed
      if (
        st.engineInstalled &&
        st.installedModels.length > 0 &&
        !st.installedModels.includes(selectedModelRef.current)
      ) {
        const preferred = pickPreferredInstalledModel(st.installedModels);
        setSelectedModel(preferred);
        saveSpeechModelId(preferred);
      }
      if (
        !st.engineInstalled ||
        st.installedModels.length === 0 ||
        st.engineAccelerated === false
      ) {
        setShowModelPanel(true);
      }
    } catch {
      // ignore
    }
  }, []);

  const releaseRecordingResources = useCallback(() => {
    if (waveformRafRef.current !== null) {
      window.cancelAnimationFrame(waveformRafRef.current);
      waveformRafRef.current = null;
    }
    if (timerIntervalRef.current !== null) {
      window.clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
    if (analyserCtxRef.current) {
      analyserCtxRef.current.close().catch(() => {});
      analyserCtxRef.current = null;
      analyserRef.current = null;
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
    mediaRecorderRef.current = null;
    audioChunksRef.current = [];
  }, []);

  const revokeRecordedBlob = useCallback(() => {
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

  const clearEvaluation = useCallback(() => {
    revokeRecordedBlob();
    setLastTranscript('');
    setLastSegments([]);
    setLastDurationMs(0);
    setScoreResult(null);
    setAudioQuality(null);
    setErrorMsg(null);
    setTranscribeProgress(null);
    setRecordingSeconds(0);
    setShowSegments(false);
  }, [revokeRecordedBlob]);

  // Initial status load + mic list + IPC progress subscriptions + strict unmount cleanup
  useEffect(() => {
    mountedRef.current = true;
    refreshStatus();
    void listAudioInputDevices().then((list) => {
      if (mountedRef.current) setMicDevices(list);
    });

    const unsubSetup = window.xuehanziSpeech?.onSetupProgress((payload) => {
      if (!mountedRef.current) return;
      setSetupProgress(payload);
    });
    const unsubTranscribe = window.xuehanziSpeech?.onTranscribeProgress(
      (payload) => {
        if (!mountedRef.current) return;
        setTranscribeProgress(payload);
      },
    );

    return () => {
      mountedRef.current = false;
      sampleStopRef.current = true;
      stopSpeaking();
      unsubSetup?.();
      unsubTranscribe?.();
      releaseRecordingResources();
      if (recordedUrlRef.current) {
        try {
          URL.revokeObjectURL(recordedUrlRef.current);
        } catch {
          // ignore
        }
        recordedUrlRef.current = null;
      }
      // Kill any active Whisper child process immediately when leaving Speaking tab
      window.xuehanziSpeech?.cancel().catch(() => {});
    };
  }, [refreshStatus, releaseRecordingResources]);

  const handleSelectModel = (modelId: SpeechModelId) => {
    setSelectedModel(modelId);
    saveSpeechModelId(modelId);
  };

  const handleToggleDsp = () => {
    const next = !dspEnabled;
    setDspEnabled(next);
    setDspFilterEnabled(next);
  };

  const handleChangeMic = (deviceId: string) => {
    setSelectedMicId(deviceId);
    saveMicDeviceId(deviceId);
  };

  const handleUpgradeOpenBlas = async () => {
    if (!window.xuehanziSpeech || isSettingUp) return;
    setErrorMsg(null);
    setIsSettingUp(true);
    setSetupProgress({
      stage: 'downloading-engine',
      percent: 0,
      transferred: 0,
      total: 22 * 1024 * 1024,
      message: 'Đang tải bộ tăng tốc OpenBLAS (~21 MB)...',
    });
    try {
      const res = await window.xuehanziSpeech.setup(undefined, {
        upgradeEngine: true,
      });
      if (!mountedRef.current) return;
      if (!res.ok) {
        setErrorMsg(res.error || 'Nâng cấp bộ tăng tốc thất bại.');
      } else {
        await refreshStatus();
      }
    } finally {
      if (mountedRef.current) setIsSettingUp(false);
    }
  };

  const handleSetupModel = async (modelId: SpeechModelId) => {
    if (!window.xuehanziSpeech || isSettingUp) return;
    setErrorMsg(null);
    setIsSettingUp(true);
    setSetupProgress({
      stage: 'downloading-engine',
      percent: 0,
      transferred: 0,
      total: 0,
      message: 'Đang chuẩn bị tải xuống...',
    });

    try {
      const res = await window.xuehanziSpeech.setup(modelId);
      if (!mountedRef.current) return;
      if (!res.ok) {
        setErrorMsg(res.error || 'Tải bộ nhận diện thất bại.');
      } else {
        handleSelectModel(modelId);
        await refreshStatus();
        setShowModelPanel(false);
      }
    } finally {
      if (mountedRef.current) {
        setIsSettingUp(false);
      }
    }
  };

  const handleDeleteModel = async (modelId: SpeechModelId) => {
    if (!window.xuehanziSpeech) return;
    await window.xuehanziSpeech.deleteModel(modelId);
    await refreshStatus();
  };

  const handleCancelWork = async () => {
    if (!window.xuehanziSpeech) return;
    await window.xuehanziSpeech.cancel();
    setIsTranscribing(false);
    setIsSettingUp(false);
    setTranscribeProgress(null);
  };

  const drawWaveform = useCallback(() => {
    const canvas = waveformCanvasRef.current;
    const analyser = analyserRef.current;
    if (!canvas || !analyser) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const data = new Uint8Array(analyser.frequencyBinCount);
    let lastPaint = 0;

    const tick = (now: number) => {
      if (!analyserRef.current) return;
      waveformRafRef.current = window.requestAnimationFrame(tick);
      if (now - lastPaint < 33) return; // ~30 fps keeps CPU/GPU minimal
      lastPaint = now;

      analyser.getByteFrequencyData(data);
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const barCount = 36;
      const step = Math.max(1, Math.floor((data.length * 0.55) / barCount));
      const gap = 3;
      const barW = Math.max(2, (w - gap * (barCount - 1)) / barCount);

      for (let i = 0; i < barCount; i += 1) {
        const val = data[i * step] / 255;
        const barH = Math.max(4, val * (h - 6));
        const x = i * (barW + gap);
        const y = (h - barH) / 2;
        ctx.fillStyle =
          val > 0.55 ? '#C83E37' : val > 0.25 ? '#D97706' : '#A8A29E';
        ctx.beginPath();
        ctx.roundRect(x, y, barW, barH, 3);
        ctx.fill();
      }
    };

    waveformRafRef.current = window.requestAnimationFrame(tick);
  }, []);

  const handlePlaySample = (rate?: number) => {
    if (isPlayingSample) {
      sampleStopRef.current = true;
      stopSpeaking();
      setIsPlayingSample(false);
      return;
    }

    const sentences = activeTarget.sentences
      .map((s) => s.zh.trim())
      .filter(Boolean);
    if (sentences.length === 0) return;

    sampleStopRef.current = false;
    setIsPlayingSample(true);

    const playNext = (idx: number) => {
      if (sampleStopRef.current || !mountedRef.current || idx >= sentences.length) {
        if (mountedRef.current) setIsPlayingSample(false);
        return;
      }
      speakChineseTracked(
        sentences[idx],
        rate,
        () => {
          if (sampleStopRef.current || !mountedRef.current) return;
          window.setTimeout(() => playNext(idx + 1), 220);
        },
        () => {
          if (mountedRef.current) setIsPlayingSample(false);
        },
      );
    };

    playNext(0);
  };

  const transcribeRecordedBlob = async (blob: Blob, elapsedSec: number) => {
    if (!window.xuehanziSpeech) {
      setErrorMsg('Tính năng nhận diện giọng nói chỉ khả dụng trên ứng dụng XueHanzi Desktop.');
      return;
    }

    setIsTranscribing(true);
    setErrorMsg(null);
    setTranscribeProgress({
      percent: 4,
      message: dspEnabled
        ? 'Đang lọc nhiễu, tăng rõ âm giọng nói (DSP)...'
        : 'Đang chuẩn hóa âm thanh 16 kHz...',
    });

    try {
      const { wav: wavBytes, quality } = await encodeBlobTo16kMonoWavDetailed(
        blob,
        240,
        dspEnabled,
      );
      if (!mountedRef.current) return;
      setAudioQuality(quality);

      if (quality.snrHint === 'silent') {
        setErrorMsg(
          'Không phát hiện thấy tiếng nói trong bản ghi. Hãy kiểm tra Micro đầu vào hoặc nói gần mic hơn.',
        );
        return;
      }

      const res = await window.xuehanziSpeech.transcribe(
        wavBytes,
        selectedModelRef.current,
      );
      if (!mountedRef.current) return;

      if (!res.ok) {
        if (res.error && res.error !== 'Đã hủy nhận diện.') {
          setErrorMsg(res.error);
        }
        return;
      }

      const normalized = normalizeSimplifiedChinese(res.text || '');
      setLastTranscript(normalized);
      setLastSegments(res.segments || []);
      setLastDurationMs(res.durationMs || 0);

      const expected = activeTargetZhRef.current.trim();
      if (expected.length > 0) {
        const scored = scoreChineseSpeech(expected, normalized, elapsedSec);
        setScoreResult(scored);
      } else {
        setScoreResult(null);
      }
    } catch (err) {
      if (!mountedRef.current) return;
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Không thể xử lý bản ghi âm. Vui lòng thử ghi lại.',
      );
    } finally {
      if (mountedRef.current) {
        setIsTranscribing(false);
      }
    }
  };

  const handleStartRecording = async () => {
    if (isRecording || isTranscribing) return;
    if (!isSelectedModelReady) {
      setShowModelPanel(true);
      setErrorMsg('Vui lòng tải bộ nhận diện giọng nói (1 lần duy nhất) trước khi ghi âm.');
      return;
    }

    sampleStopRef.current = true;
    stopSpeaking();
    setIsPlayingSample(false);
    clearEvaluation();

    try {
      const stream = await acquireOptimizedMicStream();
      if (!mountedRef.current) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      // Refresh device labels now that microphone permission is granted
      void listAudioInputDevices().then((list) => {
        if (mountedRef.current && list.length > 0) setMicDevices(list);
      });

      mediaStreamRef.current = stream;

      // Setup lightweight analyser for live waveform
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.75;
      source.connect(analyser);
      analyserCtxRef.current = ctx;
      analyserRef.current = analyser;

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
        const elapsedSec = Math.max(
          0.5,
          (Date.now() - recStartMsRef.current) / 1000,
        );
        const blobType = chosenMime || 'audio/webm';
        const blob = new Blob(chunks, { type: blobType });
        releaseRecordingResources();

        if (!mountedRef.current) return;
        setIsRecording(false);

        if (blob.size < 600) {
          setErrorMsg('Đoạn ghi âm quá ngắn. Hãy giữ nói rõ rồi bấm Dừng.');
          return;
        }

        const url = URL.createObjectURL(blob);
        recordedUrlRef.current = url;
        setRecordedUrl(url);
        void transcribeRecordedBlob(blob, elapsedSec);
      };

      mediaRecorderRef.current = recorder;
      recStartMsRef.current = Date.now();
      setRecordingSeconds(0);
      setIsRecording(true);
      // 1-second timeslice keeps memory smooth during long multi-minute recordings
      recorder.start(1000);

      timerIntervalRef.current = window.setInterval(() => {
        setRecordingSeconds(
          Math.floor((Date.now() - recStartMsRef.current) / 1000),
        );
      }, 250);

      window.requestAnimationFrame(() => drawWaveform());
    } catch (err) {
      releaseRecordingResources();
      setIsRecording(false);
      setErrorMsg(
        err instanceof Error && err.name === 'NotAllowedError'
          ? 'Chưa được cấp quyền micro. Hãy kiểm tra cài đặt Micro trong Windows Settings.'
          : 'Không tìm thấy micro hoặc không thể mở ghi âm.',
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
    const rec = mediaRecorderRef.current;
    if (rec) {
      rec.onstop = null;
      if (rec.state !== 'inactive') {
        try {
          rec.stop();
        } catch {
          // ignore
        }
      }
    }
    releaseRecordingResources();
    setIsRecording(false);
    setRecordingSeconds(0);
  };

  const handleSwitchMode = (nextMode: SpeakingMode) => {
    if (nextMode === mode) return;
    if (isRecording) {
      handleAbortRecording();
    }
    if (isPlayingSample) {
      sampleStopRef.current = true;
      stopSpeaking();
      setIsPlayingSample(false);
    }
    if (isTranscribing) {
      window.xuehanziSpeech?.cancel().catch(() => {});
      setIsTranscribing(false);
    }
    setMode(nextMode);
    clearEvaluation();
  };

  const modeOrder =
    mode === 'passage' ? 0 : mode === 'sentence' ? 1 : mode === 'free' ? 2 : 3;
  const modeDirection = useTransitionDirection(modeOrder);

  const freeSpokenCount = useMemo(
    () => extractCjkChars(lastTranscript).length,
    [lastTranscript],
  );
  const freeCpm =
    recordingSeconds >= 1 && freeSpokenCount > 0
      ? Math.round((freeSpokenCount / recordingSeconds) * 60)
      : 0;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-red-50 text-[#C83E37] border border-red-200/70 mb-2">
            <Mic className="w-3 h-3" />
            <span>Whisper Offline · Hỗ trợ đoạn nói dài</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1C1917] tracking-tight">
            Phòng Luyện nói & Chấm phát âm
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            Ghi âm từ đơn, câu giao tiếp hoặc <strong>đọc liền cả đoạn văn dài nhiều phút</strong> · Chấm từng chữ Hán & thanh điệu đồng âm
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setShowModelPanel((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              isSelectedModelReady
                ? 'bg-emerald-50/90 text-[#15803D] border-emerald-200 hover:bg-emerald-100/70'
                : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100/70'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>
              {isSelectedModelReady
                ? `Whisper ${selectedModel.toUpperCase()} · Sẵn sàng`
                : 'Cài bộ nhận diện'}
            </span>
            <Settings2 className="w-3.5 h-3.5 opacity-70" />
          </button>
        </div>
      </div>

      {/* Offline Whisper Engine & Model Manager */}
      {showModelPanel && (
        <div className="bg-white rounded-2xl border border-[#E7E2DA] p-5 shadow-xs space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[#1C1917] flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#C83E37]" />
                Bộ nhận diện giọng nói tiếng Trung Offline (Whisper)
              </h2>
              <p className="text-xs text-stone-500 mt-1">
                Tải <strong>1 lần duy nhất</strong> vào bộ nhớ máy, dùng mãi mãi không cần mạng hay API key.
              </p>
            </div>
            {isSelectedModelReady && (
              <button
                type="button"
                onClick={() => setShowModelPanel(false)}
                className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 cursor-pointer"
                aria-label="Đóng bảng mô hình"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {!isElectronSpeechAvailable ? (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800">
              Tính năng Whisper offline cần chạy trên ứng dụng <strong>XueHanzi Desktop</strong>.
            </div>
          ) : (
            <>
              {/* Upgrade banner for existing non-OpenBLAS users */}
              {speechStatus?.engineInstalled &&
                speechStatus?.engineAccelerated === false && (
                  <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="text-xs text-amber-900 leading-relaxed">
                      <div className="font-bold flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-amber-600" />
                        <span>Có bản tăng tốc OpenBLAS & Giữ nóng phiên nói</span>
                      </div>
                      <p className="mt-0.5 text-amber-800">
                        Giúp mô hình <strong>Small</strong> và <strong>Large-v3 Turbo</strong> nhận diện nhanh hơn gấp nhiều lần mà vẫn giữ nguyên các mô hình bạn đã tải.
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={isSettingUp}
                      onClick={handleUpgradeOpenBlas}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#C83E37] hover:bg-[#A9322C] text-white text-xs font-semibold shrink-0 cursor-pointer disabled:opacity-50"
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>Nâng cấp ngay (~21 MB)</span>
                    </button>
                  </div>
                )}

              {/* Audio DSP Filter & Microphone Selector Bar */}
              <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EDE8E0] flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <button
                    type="button"
                    onClick={handleToggleDsp}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      dspEnabled
                        ? 'bg-emerald-50 text-[#15803D] border-emerald-200'
                        : 'bg-white text-stone-500 border-[#E7E2DA]'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>
                      Bộ lọc âm thanh DSP: {dspEnabled ? 'Đang bật' : 'Tắt'}
                    </span>
                  </button>
                  <span className="text-[11px] text-stone-500">
                    Cắt tiếng quạt/ù 85 Hz · Làm rõ phụ âm xì · Cắt khoảng lặng · Cân bằng âm lượng
                  </span>
                </div>

                {micDevices.length > 0 && (
                  <div className="flex items-center gap-2 shrink-0">
                    <label
                      htmlFor="xhz-mic-select"
                      className="text-[11px] font-semibold text-stone-500 whitespace-nowrap"
                    >
                      Micro:
                    </label>
                    <select
                      id="xhz-mic-select"
                      value={selectedMicId}
                      onChange={(e) => handleChangeMic(e.target.value)}
                      className="max-w-[230px] px-2.5 py-1.5 rounded-xl text-xs font-medium bg-white border border-[#E7E2DA] text-[#1C1917] focus:outline-none focus:border-[#C83E37]"
                    >
                      <option value="">Mặc định của Windows</option>
                      {micDevices.map((d) => (
                        <option key={d.deviceId} value={d.deviceId}>
                          {d.label}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {(speechStatus?.models ?? []).map((m) => {
                  const isActive = selectedModel === m.id;
                  const canUse = Boolean(speechStatus?.engineInstalled && m.installed);
                  return (
                    <div
                      key={m.id}
                      className={`p-4 rounded-xl border transition-all flex flex-col justify-between gap-3 ${
                        isActive
                          ? 'bg-red-50/40 border-[#C83E37] ring-2 ring-[#C83E37]/15'
                          : 'bg-[#FAF8F5] border-[#E7E2DA]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-[#1C1917]">
                            {m.name}
                          </span>
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white border border-[#E7E2DA] text-stone-600 shrink-0">
                            ~{m.sizeMB} MB
                          </span>
                        </div>
                        <p className="text-xs text-stone-500 mt-1.5 leading-relaxed">
                          {m.description}
                        </p>
                        {m.id === 'large-v3-turbo' && (
                          <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200/80 text-[11px] font-medium text-amber-800">
                            <Clock className="w-3 h-3 shrink-0 text-amber-600" />
                            <span>Lưu ý: bản chuẩn bản xứ xử lý khá lâu hơn so với bản Small</span>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        {canUse ? (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                handleSelectModel(m.id);
                                setShowModelPanel(false);
                              }}
                              className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                                isActive
                                  ? 'bg-[#15803D] text-white'
                                  : 'bg-white border border-[#E7E2DA] text-stone-700 hover:border-[#C83E37] hover:text-[#C83E37]'
                              }`}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>{isActive ? 'Đang dùng' : 'Chọn dùng'}</span>
                            </button>
                            <button
                              type="button"
                              disabled={isSettingUp || isTranscribing}
                              onClick={() => handleDeleteModel(m.id)}
                              title="Xóa mô hình này để giải phóng ổ cứng"
                              className="p-1.5 rounded-lg bg-white border border-[#E7E2DA] text-stone-500 hover:text-red-600 hover:border-red-200 cursor-pointer disabled:opacity-40"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            disabled={isSettingUp}
                            onClick={() => handleSetupModel(m.id)}
                            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#C83E37] hover:bg-[#A9322C] text-white transition-colors cursor-pointer disabled:opacity-50"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>
                              Tải & Cài (~
                              {speechStatus?.engineAccelerated
                                ? m.sizeMB
                                : m.sizeMB + 21}{' '}
                              MB)
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {isSettingUp && setupProgress && (
                <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E7E2DA] space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#1C1917] flex items-center gap-2">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-[#C83E37]" />
                      {setupProgress.message}
                    </span>
                    <div className="flex items-center gap-2">
                      {setupProgress.total > 0 && (
                        <span className="text-stone-500 font-mono">
                          {formatBytesMB(setupProgress.transferred)} /{' '}
                          {formatBytesMB(setupProgress.total)}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={handleCancelWork}
                        className="px-2 py-0.5 rounded-md bg-white border border-stone-200 text-stone-600 hover:text-red-600 cursor-pointer"
                      >
                        Hủy
                      </button>
                    </div>
                  </div>
                  <div className="h-2 rounded-full bg-stone-200 overflow-hidden">
                    <div
                      className="h-full bg-[#C83E37] transition-all duration-200"
                      style={{ width: `${Math.max(4, setupProgress.percent)}%` }}
                    />
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Mode Switcher */}
      <div
        data-tour="tour-speaking-modes"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
      >
        <button
          type="button"
          onClick={() => handleSwitchMode('passage')}
          className={`flex items-center gap-3 p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            mode === 'passage'
              ? 'bg-white border-[#C83E37] ring-2 ring-[#C83E37]/15 shadow-xs'
              : 'bg-white/75 border-[#E7E2DA] hover:bg-white'
          }`}
        >
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              mode === 'passage'
                ? 'bg-[#C83E37] text-white'
                : 'bg-red-50 text-[#C83E37]'
            }`}
          >
            <BookOpen className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold text-[#1C1917]">
              Đọc đoạn văn dài
            </div>
            <p className="text-xs text-stone-500 mt-0.5">
              176 bài đọc HSK 1–9 · Đọc cả đoạn hoặc từng câu
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => handleSwitchMode('sentence')}
          className={`flex items-center gap-3 p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            mode === 'sentence'
              ? 'bg-white border-indigo-600 ring-2 ring-indigo-600/15 shadow-xs'
              : 'bg-white/75 border-[#E7E2DA] hover:bg-white'
          }`}
        >
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              mode === 'sentence'
                ? 'bg-indigo-600 text-white'
                : 'bg-indigo-50 text-indigo-600'
            }`}
          >
            <MessageSquareText className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold text-[#1C1917]">
              Câu giao tiếp & Từ vựng
            </div>
            <p className="text-xs text-stone-500 mt-0.5">
              Luyện câu mẫu HSK 1–9 & 480 khẩu ngữ đời sống
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => handleSwitchMode('free')}
          className={`flex items-center gap-3 p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            mode === 'free'
              ? 'bg-white border-emerald-600 ring-2 ring-emerald-600/15 shadow-xs'
              : 'bg-white/75 border-[#E7E2DA] hover:bg-white'
          }`}
        >
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              mode === 'free'
                ? 'bg-emerald-600 text-white'
                : 'bg-emerald-50 text-emerald-700'
            }`}
          >
            <FileText className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold text-[#1C1917]">
              Nói tự do / Đoạn tự nhập
            </div>
            <p className="text-xs text-stone-500 mt-0.5">
              Nói tự do dài vài phút hoặc dán văn bản để chấm
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => handleSwitchMode('guide')}
          className={`flex items-center gap-3 p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            mode === 'guide'
              ? 'bg-white border-amber-600 ring-2 ring-amber-600/15 shadow-xs'
              : 'bg-white/75 border-[#E7E2DA] hover:bg-white'
          }`}
        >
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              mode === 'guide'
                ? 'bg-amber-600 text-white'
                : 'bg-amber-50 text-amber-700'
            }`}
          >
            <GraduationCap className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold text-[#1C1917]">
              Hướng dẫn phát âm
            </div>
            <p className="text-xs text-stone-500 mt-0.5">
              Thanh điệu, Thanh mẫu, Vận mẫu & Biến điệu
            </p>
          </div>
        </button>
      </div>

      {/* Main Content Area */}
      <SubViewTransition transitionKey={mode} direction={modeDirection}>
        {mode === 'guide' ? (
          <PronunciationGuidePanel
            selectedModel={selectedModel}
            isModelReady={isSelectedModelReady}
            onOpenModelPanel={() => setShowModelPanel(true)}
          />
        ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Column: Material Selector & Target Text */}
          <div className="lg:col-span-7 space-y-4">
            {/* Filter Controls */}
            {mode !== 'free' && (
              <div className="bg-white rounded-2xl border border-[#E7E2DA] p-4 space-y-3">
                {mode === 'sentence' && (
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSentenceSource('hsk30');
                          setSentenceIdx(0);
                          clearEvaluation();
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
                          sentenceSource === 'hsk30'
                            ? 'bg-[#C83E37] text-white border-[#C83E37]'
                            : 'bg-[#FAF8F5] text-stone-600 border-[#E7E2DA] hover:bg-stone-100'
                        }`}
                      >
                        Từ & Câu HSK 1–9
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSentenceSource('daily');
                          setSentenceIdx(0);
                          clearEvaluation();
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
                          sentenceSource === 'daily'
                            ? 'bg-[#C83E37] text-white border-[#C83E37]'
                            : 'bg-[#FAF8F5] text-stone-600 border-[#E7E2DA] hover:bg-stone-100'
                        }`}
                      >
                        Khẩu ngữ Đời sống (480)
                      </button>
                    </div>

                    <div className="inline-flex items-center bg-[#F5F1EB] p-1 rounded-xl border border-[#E7E2DA]">
                      <button
                        type="button"
                        onClick={() => {
                          setSentenceScope('word');
                          clearEvaluation();
                        }}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                          sentenceScope === 'word'
                            ? 'bg-white text-[#C83E37] shadow-xs'
                            : 'text-stone-600 hover:text-[#1C1917]'
                        }`}
                      >
                        Đọc từ đơn
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSentenceScope('example');
                          clearEvaluation();
                        }}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                          sentenceScope === 'example'
                            ? 'bg-white text-[#C83E37] shadow-xs'
                            : 'text-stone-600 hover:text-[#1C1917]'
                        }`}
                      >
                        Đọc câu ví dụ
                      </button>
                    </div>
                  </div>
                )}

                {(mode === 'passage' || sentenceSource === 'hsk30') && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    {HSK_LEVELS.map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => {
                          setSelectedLevel(lvl);
                          setPassageIdx(0);
                          setPassageSentenceIdx(0);
                          setSentenceIdx(0);
                          clearEvaluation();
                        }}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                          selectedLevel === lvl
                            ? 'bg-[#1C1917] text-white border-[#1C1917]'
                            : 'bg-[#FAF8F5] text-stone-600 border-[#E7E2DA] hover:bg-stone-100'
                        }`}
                      >
                        HSK {lvl}
                      </button>
                    ))}
                  </div>
                )}

                {mode === 'passage' && passages.length > 0 && (
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 pt-1">
                    <select
                      value={passageIdx}
                      onChange={(e) => {
                        setPassageIdx(Number(e.target.value));
                        setPassageSentenceIdx(0);
                        clearEvaluation();
                      }}
                      className="flex-1 px-3 py-2 rounded-xl text-xs font-medium bg-[#FAF8F5] border border-[#E7E2DA] text-[#1C1917] focus:outline-none focus:border-[#C83E37]"
                    >
                      {passages.map((p, idx) => (
                        <option key={p.id} value={idx}>
                          Bài {idx + 1}: {p.titleZh} — {p.titleVi} ({p.sentences.length} câu)
                        </option>
                      ))}
                    </select>

                    <div className="inline-flex items-center bg-[#F5F1EB] p-1 rounded-xl border border-[#E7E2DA] shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setPassageScope('full');
                          clearEvaluation();
                        }}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                          passageScope === 'full'
                            ? 'bg-white text-[#C83E37] shadow-xs'
                            : 'text-stone-600 hover:text-[#1C1917]'
                        }`}
                      >
                        Cả đoạn dài
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPassageScope('sentence');
                          setPassageSentenceIdx(0);
                          clearEvaluation();
                        }}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                          passageScope === 'sentence'
                            ? 'bg-white text-[#C83E37] shadow-xs'
                            : 'text-stone-600 hover:text-[#1C1917]'
                        }`}
                      >
                        Từng câu
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Target Reading / Speaking Card */}
            <div className="bg-white rounded-2xl border border-[#E7E2DA] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-stone-400">
                    {mode === 'free'
                      ? 'Văn bản mẫu (tùy chọn)'
                      : mode === 'passage'
                        ? `${currentPassage?.titleZh ?? ''} · ${activeTarget.charCount} chữ Hán`
                        : `${currentSentenceItem?.badge ?? ''} · ${currentSentenceItem?.headword ?? ''}`}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  {mode !== 'free' && (
                    <>
                      <button
                        type="button"
                        onClick={() => setShowPinyin((v) => !v)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border cursor-pointer ${
                          showPinyin
                            ? 'bg-red-50 text-[#C83E37] border-red-200'
                            : 'bg-[#FAF8F5] text-stone-500 border-[#E7E2DA]'
                        }`}
                      >
                        {showPinyin ? (
                          <Eye className="w-3 h-3" />
                        ) : (
                          <EyeOff className="w-3 h-3" />
                        )}
                        <span>Pinyin</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowMeaning((v) => !v)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border cursor-pointer ${
                          showMeaning
                            ? 'bg-stone-100 text-[#1C1917] border-stone-300'
                            : 'bg-[#FAF8F5] text-stone-500 border-[#E7E2DA]'
                        }`}
                      >
                        <span>Nghĩa</span>
                      </button>
                    </>
                  )}
                </div>
              </div>

              {mode === 'free' ? (
                <div className="space-y-2.5">
                  <textarea
                    value={freeReferenceText}
                    onChange={(e) => {
                      setFreeReferenceText(e.target.value);
                      setScoreResult(null);
                    }}
                    rows={5}
                    placeholder="Dán đoạn văn tiếng Trung bạn muốn tập đọc (dài bao nhiêu câu cũng được) để app chấm đúng/sai từng chữ — HOẶC để trống rồi bấm ghi âm để nói tự do và chuyển thành chữ Hán..."
                    className="w-full px-3.5 py-3 rounded-xl text-base leading-relaxed bg-[#FAF8F5] border border-[#E7E2DA] text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-[#C83E37] resize-y"
                  />
                  <div className="flex items-center justify-between text-xs text-stone-500">
                    <span>
                      {activeTarget.charCount > 0
                        ? `Đang có ${activeTarget.charCount} chữ Hán mẫu (sẽ chấm khớp từng chữ)`
                        : 'Đang ở chế độ Nói tự do (chuyển giọng nói thành chữ Hán)'}
                    </span>
                    {freeReferenceText.trim() && (
                      <button
                        type="button"
                        onClick={() => {
                          setFreeReferenceText('');
                          clearEvaluation();
                        }}
                        className="text-[#C83E37] hover:underline font-medium cursor-pointer"
                      >
                        Xóa văn bản
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                  {activeTarget.sentences.map((s, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EDE8E0] space-y-1.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-lg sm:text-xl font-semibold text-[#1C1917] leading-relaxed">
                          {s.zh}
                        </p>
                        <button
                          type="button"
                          onClick={() => speakChinese(s.zh)}
                          title="Nghe câu này"
                          className="p-1.5 rounded-lg bg-white border border-[#E7E2DA] text-stone-500 hover:text-[#C83E37] shrink-0 cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      {showPinyin && s.pinyin && (
                        <p className="text-xs sm:text-sm text-[#C83E37]/90 font-medium">
                          {s.pinyin}
                        </p>
                      )}
                      {showMeaning && s.vi && (
                        <p className="text-xs text-stone-500">{s.vi}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Sample Audio & Navigation Controls */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#F0ECE6]">
                <div className="flex flex-wrap items-center gap-2">
                  {activeTarget.charCount > 0 && (
                    <>
                      <button
                        type="button"
                        onClick={() => handlePlaySample()}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          isPlayingSample
                            ? 'bg-[#C83E37] text-white border-[#C83E37]'
                            : 'bg-[#FAF8F5] text-[#1C1917] border-[#E7E2DA] hover:border-[#C83E37] hover:text-[#C83E37]'
                        }`}
                      >
                        {isPlayingSample ? (
                          <Square className="w-3.5 h-3.5 fill-current" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5" />
                        )}
                        <span>
                          {isPlayingSample ? 'Dừng nghe mẫu' : 'Nghe giọng chuẩn'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handlePlaySample(0.7)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-[#FAF8F5] text-stone-600 border border-[#E7E2DA] hover:text-[#C83E37] cursor-pointer"
                      >
                        <Play className="w-3 h-3" />
                        <span>Chậm 0.7x</span>
                      </button>
                    </>
                  )}
                </div>

                {mode === 'passage' &&
                  passageScope === 'sentence' &&
                  currentPassage && (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={passageSentenceIdx <= 0}
                        onClick={() => {
                          setPassageSentenceIdx((i) => Math.max(0, i - 1));
                          clearEvaluation();
                        }}
                        className="p-1.5 rounded-lg bg-[#FAF8F5] border border-[#E7E2DA] text-stone-600 hover:text-[#C83E37] disabled:opacity-40 cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="text-xs font-semibold text-stone-600 px-1.5">
                        Câu {passageSentenceIdx + 1}/
                        {currentPassage.sentences.length}
                      </span>
                      <button
                        type="button"
                        disabled={
                          passageSentenceIdx >=
                          currentPassage.sentences.length - 1
                        }
                        onClick={() => {
                          setPassageSentenceIdx((i) =>
                            Math.min(currentPassage.sentences.length - 1, i + 1),
                          );
                          clearEvaluation();
                        }}
                        className="p-1.5 rounded-lg bg-[#FAF8F5] border border-[#E7E2DA] text-stone-600 hover:text-[#C83E37] disabled:opacity-40 cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                {mode === 'sentence' && sentenceItems.length > 0 && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setSentenceIdx(
                          Math.floor(Math.random() * sentenceItems.length),
                        );
                        clearEvaluation();
                      }}
                      title="Câu ngẫu nhiên"
                      className="p-1.5 rounded-lg bg-[#FAF8F5] border border-[#E7E2DA] text-stone-600 hover:text-[#C83E37] cursor-pointer"
                    >
                      <Shuffle className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={sentenceIdx <= 0}
                      onClick={() => {
                        setSentenceIdx((i) => Math.max(0, i - 1));
                        clearEvaluation();
                      }}
                      className="p-1.5 rounded-lg bg-[#FAF8F5] border border-[#E7E2DA] text-stone-600 hover:text-[#C83E37] disabled:opacity-40 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-semibold text-stone-600 px-1">
                      {sentenceIdx + 1}/{sentenceItems.length}
                    </span>
                    <button
                      type="button"
                      disabled={sentenceIdx >= sentenceItems.length - 1}
                      onClick={() => {
                        setSentenceIdx((i) =>
                          Math.min(sentenceItems.length - 1, i + 1),
                        );
                        clearEvaluation();
                      }}
                      className="p-1.5 rounded-lg bg-[#FAF8F5] border border-[#E7E2DA] text-stone-600 hover:text-[#C83E37] disabled:opacity-40 cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Recording Studio & Pronunciation Evaluation */}
          <div className="lg:col-span-5 space-y-4">
            <div
              data-tour="tour-speaking-studio"
              className="bg-white rounded-2xl border border-[#E7E2DA] p-5 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-[#1C1917] flex items-center gap-2">
                  <Mic className="w-4 h-4 text-[#C83E37]" />
                  Phòng thu & Chấm điểm
                </h2>
                <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-stone-500">
                  <Clock className="w-3.5 h-3.5" />
                  {formatTimer(recordingSeconds)}
                </span>
              </div>

              {/* Live Waveform / Studio Action Box */}
              <div className="rounded-2xl bg-[#FAF8F5] border border-[#EDE8E0] p-4 flex flex-col items-center gap-4">
                <canvas
                  ref={waveformCanvasRef}
                  width={320}
                  height={48}
                  className={`w-full max-w-[320px] h-12 transition-opacity ${
                    isRecording ? 'opacity-100' : 'opacity-25'
                  }`}
                />

                <div className="flex items-center gap-3">
                  {!isRecording ? (
                    <button
                      type="button"
                      disabled={isTranscribing || isSettingUp}
                      onClick={handleStartRecording}
                      className="inline-flex items-center gap-2.5 px-6 py-3 rounded-2xl bg-[#C83E37] hover:bg-[#A9322C] text-white text-sm font-bold shadow-sm transition-all active:scale-95 cursor-pointer disabled:opacity-50"
                    >
                      <Mic className="w-5 h-5" />
                      <span>
                        {recordedUrl ? 'Ghi âm lại' : 'Bắt đầu nói'}
                      </span>
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={handleStopRecording}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#C83E37] hover:bg-[#A9322C] text-white text-sm font-bold shadow-md ring-4 ring-red-200 animate-pulse cursor-pointer"
                      >
                        <Square className="w-4 h-4 fill-current" />
                        <span>Dừng & Chấm điểm</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleAbortRecording}
                        title="Hủy bản ghi này"
                        className="p-3 rounded-2xl bg-white border border-[#E7E2DA] text-stone-500 hover:text-red-600 cursor-pointer"
                      >
                        <MicOff className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>

                <p className="text-[11px] text-stone-500 text-center leading-relaxed">
                  {isRecording
                    ? 'Đang thu âm... Bạn có thể đọc chậm rãi cả đoạn dài nhiều câu, nói xong bấm "Dừng & Chấm điểm".'
                    : 'Hỗ trợ ghi âm dài liên tục (tới 10+ phút). Khuyên dùng Small (nhanh & chuẩn) hoặc Large-v3 Turbo (chuẩn bản xứ, xử lý lâu hơn).'}
                </p>
              </div>

              {/* Transcribing Progress */}
              {isTranscribing && (
                <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-amber-900 flex items-center gap-2">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-[#C83E37]" />
                      {transcribeProgress?.message || 'Đang nhận diện giọng nói...'}
                    </span>
                    <button
                      type="button"
                      onClick={handleCancelWork}
                      className="px-2 py-0.5 rounded-md bg-white border border-amber-200 text-amber-900 hover:text-red-600 cursor-pointer"
                    >
                      Hủy
                    </button>
                  </div>
                  <div className="h-2 rounded-full bg-amber-100 overflow-hidden">
                    <div
                      className="h-full bg-[#C83E37] transition-all duration-300"
                      style={{
                        width: `${Math.max(6, transcribeProgress?.percent ?? 10)}%`,
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Error Banner */}
              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* User Audio Playback */}
              {recordedUrl && !isRecording && (
                <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E7E2DA] space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-stone-500">
                      Nghe lại giọng ghi âm của bạn
                    </span>
                    <button
                      type="button"
                      onClick={clearEvaluation}
                      className="inline-flex items-center gap-1 text-[11px] text-stone-400 hover:text-red-600 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Xóa</span>
                    </button>
                  </div>
                  <audio
                    controls
                    src={recordedUrl}
                    className="w-full h-9"
                  />
                </div>
              )}
            </div>

            {/* Scored Result Card (Guided Passage / Sentence / Custom Reference) */}
            {scoreResult && !isTranscribing && (
              <div className="bg-white rounded-2xl border border-[#E7E2DA] p-5 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-stone-500">
                      Kết quả chấm phát âm
                    </div>
                    <div className="flex items-baseline gap-2 mt-0.5">
                      <span
                        className={`text-3xl font-extrabold ${
                          scoreResult.accuracy >= 85
                            ? 'text-[#15803D]'
                            : scoreResult.accuracy >= 60
                              ? 'text-[#D97706]'
                              : 'text-[#C83E37]'
                        }`}
                      >
                        {scoreResult.accuracy}%
                      </span>
                      <span className="text-xs font-semibold text-stone-500">
                        {scoreResult.accuracy >= 90
                          ? 'Xuất sắc!'
                          : scoreResult.accuracy >= 75
                            ? 'Khá tốt!'
                            : scoreResult.accuracy >= 55
                              ? 'Cần luyện thêm'
                              : 'Hãy nghe mẫu & đọc chậm hơn'}
                      </span>
                    </div>
                  </div>

                  <div className="text-right space-y-1">
                    <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF8F5] border border-[#E7E2DA] text-xs font-semibold text-stone-700">
                      <Gauge className="w-3.5 h-3.5 text-[#C83E37]" />
                      <span>{scoreResult.charsPerMinute} chữ/phút</span>
                    </div>
                    {lastDurationMs > 0 && (
                      <div className="text-[11px] text-stone-400">
                        Xử lý {(lastDurationMs / 1000).toFixed(1)}s
                      </div>
                    )}
                  </div>
                </div>

                {/* Audio Quality Hint (when mic was quiet or noisy) */}
                {audioQuality &&
                  (audioQuality.snrHint === 'quiet' ||
                    audioQuality.snrHint === 'noisy') && (
                    <div className="px-3 py-2 rounded-xl bg-amber-50/80 border border-amber-200/80 text-[11px] text-amber-900 flex items-center gap-2">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0 text-amber-600" />
                      <span>
                        {audioQuality.snrHint === 'quiet'
                          ? 'Âm lượng micro hơi nhỏ — hãy nói gần micro hơn hoặc đổi micro trong mục Cài đặt bộ nhận diện.'
                          : 'Phát hiện tiếng ồn nền khá lớn — hãy nói rõ sát micro để tăng độ chính xác.'}
                      </span>
                    </div>
                  )}

                {/* Mini Stats */}
                <div className="grid grid-cols-4 gap-2 text-center">
                  <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-200/70">
                    <div className="text-base font-bold text-[#15803D]">
                      {scoreResult.correctCount + scoreResult.homophoneCount}
                    </div>
                    <div className="text-[11px] text-emerald-800">Đúng</div>
                  </div>
                  <div className="p-2 rounded-xl bg-orange-50 border border-orange-200/70">
                    <div className="text-base font-bold text-orange-600">
                      {scoreResult.toneMismatchCount}
                    </div>
                    <div className="text-[11px] text-orange-800">Lệch thanh</div>
                  </div>
                  <div className="p-2 rounded-xl bg-red-50 border border-red-200/70">
                    <div className="text-base font-bold text-[#C83E37]">
                      {scoreResult.substitutedCount}
                    </div>
                    <div className="text-[11px] text-red-800">Đọc nhầm</div>
                  </div>
                  <div className="p-2 rounded-xl bg-amber-50 border border-amber-200/70">
                    <div className="text-base font-bold text-[#D97706]">
                      {scoreResult.missingCount}
                    </div>
                    <div className="text-[11px] text-amber-800">Bỏ sót</div>
                  </div>
                </div>

                {/* Character-by-character Color Diff */}
                <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EDE8E0] max-h-64 overflow-y-auto">
                  <div className="flex flex-wrap items-end gap-y-2 leading-loose text-lg">
                    {scoreResult.tokens.map((tok, idx) => {
                      if (tok.status === 'punctuation') {
                        if (tok.expected === '\n') {
                          return <div key={idx} className="w-full h-1" />;
                        }
                        return (
                          <span key={idx} className="text-stone-400 mr-0.5">
                            {tok.expected}
                          </span>
                        );
                      }
                      if (tok.status === 'correct') {
                        return (
                          <span
                            key={idx}
                            className="text-[#15803D] font-semibold px-0.5"
                          >
                            {tok.expected}
                          </span>
                        );
                      }
                      if (tok.status === 'homophone') {
                        return (
                          <span
                            key={idx}
                            title={`Đồng âm chuẩn (Whisper ghi: ${tok.heard})`}
                            className="text-teal-700 font-semibold px-0.5 underline decoration-dotted decoration-teal-400"
                          >
                            {tok.expected}
                          </span>
                        );
                      }
                      if (tok.status === 'tone-mismatch') {
                        const pyDiff =
                          tok.expectedPinyin && tok.heardPinyin
                            ? `${tok.expectedPinyin} ≠ ${tok.heardPinyin}`
                            : tok.heard;
                        return (
                          <span
                            key={idx}
                            title={`Đúng âm nhưng lệch thanh điệu (${pyDiff})`}
                            className="inline-flex flex-col items-center px-1 mx-0.5 rounded bg-orange-100/80 text-orange-700 font-semibold leading-tight"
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
                            key={idx}
                            title={`Bạn nói nghe như: ${tok.heard}`}
                            className="inline-flex flex-col items-center px-1 mx-0.5 rounded bg-red-100/80 text-[#C83E37] font-semibold leading-tight"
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
                          key={idx}
                          title="Chưa nghe thấy chữ này"
                          className="px-0.5 mx-0.5 rounded bg-amber-100/70 text-amber-700 border-b border-dashed border-amber-500"
                        >
                          {tok.expected}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Legend */}
                <div className="flex flex-wrap items-center gap-3 text-[11px] text-stone-500">
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#15803D]" />
                    Đúng
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-teal-600" />
                    Đồng âm chuẩn
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
                    Đúng âm · Lệch thanh điệu
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#C83E37]" />
                    Đọc nhầm
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    Bỏ sót
                  </span>
                </div>

                {/* Raw Recognized Transcript */}
                <div className="pt-3 border-t border-[#F0ECE6] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-stone-500">
                      Whisper nghe được ({scoreResult.totalSpokenChars} chữ):
                    </span>
                    {lastSegments.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setShowSegments((v) => !v)}
                        className="text-[11px] font-semibold text-[#C83E37] hover:underline cursor-pointer"
                      >
                        {showSegments
                          ? 'Ẩn mốc thời gian'
                          : `Xem ${lastSegments.length} phân đoạn`}
                      </button>
                    )}
                  </div>
                  <p className="text-sm text-stone-700 bg-[#FAF8F5] p-3 rounded-xl border border-[#EDE8E0] leading-relaxed">
                    {lastTranscript || '(Không nhận diện được tiếng nói)'}
                  </p>

                  {showSegments && lastSegments.length > 0 && (
                    <div className="space-y-1.5 max-h-44 overflow-y-auto">
                      {lastSegments.map((seg, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2 text-xs bg-white p-2 rounded-lg border border-[#EDE8E0]"
                        >
                          <span className="font-mono text-[10px] text-stone-400 shrink-0 mt-0.5">
                            {seg.from.slice(0, 8)}
                          </span>
                          <span className="text-stone-700">{seg.text}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Free-Speaking Transcript Result (when no reference text) */}
            {!scoreResult && lastTranscript && !isTranscribing && (
              <div className="bg-white rounded-2xl border border-[#E7E2DA] p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#1C1917] flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-emerald-600" />
                    Bản chép lời tiếng Trung
                  </h3>
                  <span className="text-xs font-semibold text-stone-500">
                    {freeSpokenCount} chữ · {freeCpm} chữ/phút
                  </span>
                </div>

                <p className="text-base text-[#1C1917] leading-relaxed bg-[#FAF8F5] p-3.5 rounded-xl border border-[#EDE8E0]">
                  {lastTranscript}
                </p>

                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => speakChinese(lastTranscript)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#FAF8F5] border border-[#E7E2DA] text-stone-700 hover:text-[#C83E37] cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Nghe giọng chuẩn đọc lại</span>
                  </button>
                  {lastSegments.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setShowSegments((v) => !v)}
                      className="text-xs font-semibold text-[#C83E37] hover:underline cursor-pointer"
                    >
                      {showSegments
                        ? 'Ẩn mốc thời gian'
                        : `Xem ${lastSegments.length} đoạn theo thời gian`}
                    </button>
                  )}
                </div>

                {showSegments && lastSegments.length > 0 && (
                  <div className="space-y-1.5 max-h-52 overflow-y-auto pt-1">
                    {lastSegments.map((seg, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 text-xs bg-[#FAF8F5] p-2.5 rounded-lg border border-[#EDE8E0]"
                      >
                        <span className="font-mono text-[10px] text-stone-400 shrink-0 mt-0.5">
                          {seg.from.slice(0, 8)} → {seg.to.slice(0, 8)}
                        </span>
                        <span className="text-stone-700">{seg.text}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
        )}
      </SubViewTransition>
    </div>
  );
}
