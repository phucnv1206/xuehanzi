import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Mic,
  RotateCcw,
  SkipForward,
  Square,
  Turtle,
  Volume2,
  X,
} from 'lucide-react';
import type { HskLevel } from '../../types';
import {
  encodeBlobTo16kMonoWavDetailed,
  extractCjkChars,
  normalizeSimplifiedChinese,
  scoreChineseSpeechWithPronunciation,
  type SpeechAlignedToken,
  type SpeechScoreResult,
} from '../../utils/speechScoring';
import { speakChineseTracked, stopSpeaking } from '../../utils/tts';
import {
  acquireOptimizedMicStream,
  createOptimizedMediaRecorder,
  loadSavedSpeechModelId,
  notifySpeechConfigChanged,
  onSpeechConfigChanged,
  saveSpeechModelId,
} from '../../utils/micDevice';
import PronunciationBreakdownPanel from '../speaking/PronunciationBreakdownPanel';
import SpeechModelQuickPicker from '../speaking/SpeechModelQuickPicker';

export type SpeakingPromptType = 'word' | 'sentence' | 'passage';

export interface AssessmentSpeakingResult {
  passed: boolean;
  skipped: boolean;
  accuracy: number;
  transcript: string;
  scoreResult?: SpeechScoreResult;
  noteVi: string;
}

export interface AssessmentSpeakingCardProps {
  questionId: string;
  zh: string;
  pinyin: string;
  vi: string;
  level: HskLevel;
  promptType: SpeakingPromptType;
  passageTitleVi?: string;
  passThresholdPct?: number;
  answered: boolean;
  onComplete: (result: AssessmentSpeakingResult) => void;
}

const PROMPT_TYPE_LABELS: Record<SpeakingPromptType, string> = {
  word: 'Đọc từ vựng',
  sentence: 'Đọc câu',
  passage: 'Đọc đoạn văn',
};

const loadPreferredModelId = loadSavedSpeechModelId;

function formatTimer(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function renderDiffToken(token: SpeechAlignedToken, idx: number) {
  if (token.status === 'punctuation') {
    if (token.expected === '\n') {
      return <br key={idx} />;
    }
    return (
      <span key={idx} className="text-stone-400">
        {token.expected}
      </span>
    );
  }

  if (token.status === 'correct') {
    return (
      <span
        key={idx}
        className="text-[#15803D] bg-[#15803D]/10 rounded px-0.5 mx-[0.5px]"
        title={`Đọc chuẩn: ${token.expected}`}
      >
        {token.expected}
      </span>
    );
  }

  if (token.status === 'homophone') {
    return (
      <span
        key={idx}
        className="text-emerald-700 bg-emerald-500/12 border-b border-dashed border-emerald-500 rounded px-0.5 mx-[0.5px]"
        title={`Đồng âm đạt chuẩn (nghe ra "${token.heard ?? ''}")`}
      >
        {token.expected}
      </span>
    );
  }

  if (token.status === 'tone-mismatch') {
    return (
      <span
        key={idx}
        className="text-orange-700 bg-orange-100/80 rounded px-0.5 mx-[0.5px] underline decoration-orange-400"
        title={`Đúng âm, lệch thanh điệu (${token.expectedPinyin || token.expected} ≠ ${token.heardPinyin || token.heard})`}
      >
        {token.expected}
      </span>
    );
  }

  if (token.status === 'substituted') {
    return (
      <span
        key={idx}
        className="text-[#C83E37] bg-[#C83E37]/12 rounded px-0.5 mx-[0.5px] underline decoration-[#C83E37]/60"
        title={`Nghe nhầm thành "${token.heard ?? ''}"`}
      >
        {token.expected}
      </span>
    );
  }

  return (
    <span
      key={idx}
      className="text-[#C83E37]/75 bg-[#C83E37]/8 rounded px-0.5 mx-[0.5px] line-through decoration-[#C83E37]/60"
      title="Bị đọc thiếu chữ này"
    >
      {token.expected}
    </span>
  );
}

export default function AssessmentSpeakingCard({
  questionId,
  zh,
  pinyin,
  vi,
  level,
  promptType,
  passageTitleVi,
  passThresholdPct = 70,
  answered,
  onComplete,
}: AssessmentSpeakingCardProps) {
  const [speechStatus, setSpeechStatus] = useState<SpeechStatusResult | null>(null);
  const [statusLoading, setStatusLoading] = useState(true);
  const [activeModel, setActiveModel] = useState<SpeechModelId>(loadPreferredModelId);
  const [isSettingUp, setIsSettingUp] = useState(false);
  const [setupProgress, setSetupProgress] = useState<SpeechSetupProgressPayload | null>(null);

  const [showPinyin, setShowPinyin] = useState<boolean>(() => level <= 2);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [transcribeProgress, setTranscribeProgress] =
    useState<SpeechTranscribeProgressPayload | null>(null);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [scoreResult, setScoreResult] = useState<SpeechScoreResult | null>(null);
  const [lastTranscript, setLastTranscript] = useState('');
  const [wasSkipped, setWasSkipped] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPlayingSample, setIsPlayingSample] = useState(false);

  const mountedRef = useRef(true);
  const activeRunIdRef = useRef(0);
  const activeModelRef = useRef<SpeechModelId>(activeModel);
  activeModelRef.current = activeModel;
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const analyserCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const waveformCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const waveformRafRef = useRef<number | null>(null);
  const timerIntervalRef = useRef<number | null>(null);
  const recStartMsRef = useRef(0);
  const recordedUrlRef = useRef<string | null>(null);
  const sampleStopRef = useRef(false);
  const sampleTimerRef = useRef<number | null>(null);
  const isBusySpeechRef = useRef(false);
  isBusySpeechRef.current = isTranscribing || isSettingUp;

  const hasSpeechBridge =
    typeof window !== 'undefined' && Boolean(window.xuehanziSpeech);

  const isEngineReady = useMemo(() => {
    if (!speechStatus) return false;
    return (
      speechStatus.engineInstalled &&
      speechStatus.installedModels.length > 0 &&
      speechStatus.installedModels.includes(activeModel)
    );
  }, [speechStatus, activeModel]);

  const expectedCharCount = useMemo(() => extractCjkChars(zh).length, [zh]);

  const stopSamplePlayback = useCallback(() => {
    sampleStopRef.current = true;
    if (sampleTimerRef.current !== null) {
      window.clearTimeout(sampleTimerRef.current);
      sampleTimerRef.current = null;
    }
    stopSpeaking();
    if (mountedRef.current) {
      setIsPlayingSample(false);
    }
  }, []);

  const releaseRecordingResources = useCallback((abortRecorder = false) => {
    if (waveformRafRef.current !== null) {
      window.cancelAnimationFrame(waveformRafRef.current);
      waveformRafRef.current = null;
    }
    if (timerIntervalRef.current !== null) {
      window.clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
    if (abortRecorder && mediaRecorderRef.current) {
      try {
        mediaRecorderRef.current.ondataavailable = null;
        mediaRecorderRef.current.onstop = null;
        if (mediaRecorderRef.current.state !== 'inactive') {
          mediaRecorderRef.current.stop();
        }
      } catch {
        // ignore stop errors
      }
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
          // ignore track errors
        }
      }
      mediaStreamRef.current = null;
    }
    mediaRecorderRef.current = null;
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
    if (mountedRef.current) {
      setRecordedUrl(null);
    }
  }, []);

  const refreshStatus = useCallback(async () => {
    if (!window.xuehanziSpeech) {
      if (mountedRef.current) setStatusLoading(false);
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
          saveSpeechModelId(preferred);
        }
      }
    } catch {
      // ignore status check errors
    } finally {
      if (mountedRef.current) setStatusLoading(false);
    }
  }, []);

  // Subscribe to IPC progress + strict unmount cleanup
  useEffect(() => {
    mountedRef.current = true;
    void refreshStatus();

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
      void refreshStatus();
    });

    return () => {
      mountedRef.current = false;
      activeRunIdRef.current += 1;
      unsubSetup?.();
      unsubTranscribe?.();
      unsubCfg();
      stopSamplePlayback();
      releaseRecordingResources(true);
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
  }, [refreshStatus, releaseRecordingResources, stopSamplePlayback]);

  // Strict cleanup & state reset whenever question changes
  useEffect(() => {
    activeRunIdRef.current += 1;
    stopSamplePlayback();
    releaseRecordingResources(true);
    revokeRecordedUrl();
    if (isBusySpeechRef.current) {
      window.xuehanziSpeech?.cancel().catch(() => {});
    }

    setShowPinyin(level <= 2);
    setIsSettingUp(false);
    setSetupProgress(null);
    setIsRecording(false);
    setRecordingSeconds(0);
    setIsTranscribing(false);
    setTranscribeProgress(null);
    setScoreResult(null);
    setLastTranscript('');
    setWasSkipped(false);
    setErrorMsg(null);
  }, [questionId, level, releaseRecordingResources, revokeRecordedUrl, stopSamplePlayback]);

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
      if (now - lastPaint < 33) return;
      lastPaint = now;

      analyser.getByteFrequencyData(data);
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const barCount = 28;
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
        : `Đang chuẩn bị tải gói nhận diện ${modelId === 'paraformer-zh' ? 'Paraformer-zh' : 'SenseVoice'}...`,
    });

    try {
      const res = await window.xuehanziSpeech.setup(
        upgradeEngine ? undefined : modelId,
        upgradeEngine ? { upgradeEngine: true } : undefined,
      );
      if (!mountedRef.current) return;
      if (!res.ok) {
        setErrorMsg(
          res.error ||
            'Tải gói nhận diện thất bại. Bạn có thể thử lại hoặc bỏ qua câu này.',
        );
      } else {
        if (!upgradeEngine) {
          activeModelRef.current = modelId;
          setActiveModel(modelId);
          saveSpeechModelId(modelId);
        }
        await refreshStatus();
        notifySpeechConfigChanged();
      }
    } catch {
      if (mountedRef.current) {
        setErrorMsg(
          'Không thể tải gói nhận diện giọng nói lúc này. Bạn có thể bỏ qua câu này.',
        );
      }
    } finally {
      if (mountedRef.current) {
        setIsSettingUp(false);
        setSetupProgress(null);
      }
    }
  };

  const handleCancelSetupOrTranscribe = async () => {
    activeRunIdRef.current += 1;
    await window.xuehanziSpeech?.cancel().catch(() => {});
    if (!mountedRef.current) return;
    setIsSettingUp(false);
    setIsTranscribing(false);
    setTranscribeProgress(null);
    setSetupProgress(null);
  };

  const transcribeBlob = async (blob: Blob, elapsedSec: number, runId: number) => {
    if (!window.xuehanziSpeech) {
      setErrorMsg('Nhận diện giọng nói chỉ khả dụng trên ứng dụng XueHanzi Desktop.');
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
      if (!mountedRef.current || activeRunIdRef.current !== runId) return;

      if (quality.snrHint === 'silent') {
        setErrorMsg(
          'Không nghe thấy tiếng nói từ micro. Hãy kiểm tra Micro đầu vào hoặc nói gần mic hơn.',
        );
        return;
      }

      const res = await window.xuehanziSpeech.transcribe(wavBytes, activeModelRef.current);
      if (!mountedRef.current || activeRunIdRef.current !== runId) return;

      if (!res.ok) {
        if (res.error && res.error !== 'Đã hủy nhận diện.') {
          setErrorMsg(res.error);
        }
        return;
      }

      const normalized = normalizeSimplifiedChinese(res.text || '').trim();
      const scored = scoreChineseSpeechWithPronunciation({
        expectedText: zh,
        expectedPinyin: pinyin,
        spokenRawText: normalized,
        recordingSeconds: elapsedSec,
        pcm,
        sampleRate,
        asrTokens: res.tokens,
        asrTimestamps: res.timestamps,
      });

      if (scored.totalSpokenChars === 0) {
        setErrorMsg(
          'Chưa nghe rõ tiếng Trung trong bản ghi. Hãy kiểm tra micro và đọc rõ lại, hoặc bỏ qua câu này.',
        );
        return;
      }

      setLastTranscript(normalized);
      setScoreResult(scored);

      const passed = scored.accuracy >= passThresholdPct;
      const noteVi = passed
        ? `Đạt yêu cầu! Độ chính xác phát âm đạt ${scored.accuracy}% (${scored.correctCount + scored.homophoneCount}/${scored.totalExpectedChars} chữ chuẩn).`
        : `Độ chính xác đạt ${scored.accuracy}% (cần tối thiểu ${passThresholdPct}%). Hãy nghe lại phát âm mẫu bên trên để đối chiếu các chữ đánh dấu đỏ.`;

      onCompleteRef.current({
        passed,
        skipped: false,
        accuracy: scored.accuracy,
        transcript: normalized,
        scoreResult: scored,
        noteVi,
      });
    } catch (err) {
      if (!mountedRef.current || activeRunIdRef.current !== runId) return;
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Không thể chấm điểm bản ghi âm. Vui lòng thử đọc lại hoặc bỏ qua câu này.',
      );
    } finally {
      if (mountedRef.current && activeRunIdRef.current === runId) {
        setIsTranscribing(false);
      }
    }
  };

  const handleStartRecording = async () => {
    if (answered || isRecording || isTranscribing || isSettingUp) return;
    if (!isEngineReady) {
      setErrorMsg('Vui lòng tải bộ nhận diện giọng nói trước khi ghi âm, hoặc bấm bỏ qua câu này.');
      return;
    }

    stopSamplePlayback();
    revokeRecordedUrl();
    setErrorMsg(null);
    setScoreResult(null);
    setLastTranscript('');
    setTranscribeProgress(null);

    const runId = activeRunIdRef.current;

    try {
      const stream = await acquireOptimizedMicStream();

      if (!mountedRef.current || activeRunIdRef.current !== runId) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }

      mediaStreamRef.current = stream;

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
        const elapsedSec = Math.max(0.5, (Date.now() - recStartMsRef.current) / 1000);
        const blob = new Blob(chunks, { type: chosenMime || 'audio/webm' });
        releaseRecordingResources(false);

        if (!mountedRef.current || activeRunIdRef.current !== runId) return;
        setIsRecording(false);

        if (blob.size < 500) {
          setErrorMsg('Đoạn ghi âm quá ngắn. Hãy đọc trọn vẹn câu rồi bấm Dừng & Chấm điểm.');
          return;
        }

        const url = URL.createObjectURL(blob);
        recordedUrlRef.current = url;
        setRecordedUrl(url);
        void transcribeBlob(blob, elapsedSec, runId);
      };

      mediaRecorderRef.current = recorder;
      recStartMsRef.current = Date.now();
      setRecordingSeconds(0);
      setIsRecording(true);
      recorder.start(1000);

      timerIntervalRef.current = window.setInterval(() => {
        setRecordingSeconds(Math.floor((Date.now() - recStartMsRef.current) / 1000));
      }, 250);

      window.requestAnimationFrame(() => drawWaveform());
    } catch {
      releaseRecordingResources(false);
      if (!mountedRef.current) return;
      setIsRecording(false);
      setErrorMsg(
        'Không thể truy cập micro trên máy. Hãy kiểm tra quyền micro hoặc bấm "Bỏ qua câu nói này" bên dưới để tiếp tục bài thi.',
      );
    }
  };

  const handleStopRecording = () => {
    const rec = mediaRecorderRef.current;
    if (rec && rec.state !== 'inactive') {
      try {
        rec.stop();
      } catch {
        releaseRecordingResources(false);
        setIsRecording(false);
      }
    }
  };

  const handleSkipSpeaking = () => {
    if (answered) return;
    activeRunIdRef.current += 1;
    releaseRecordingResources(true);
    stopSamplePlayback();
    if (isBusySpeechRef.current) {
      window.xuehanziSpeech?.cancel().catch(() => {});
    }
    setIsRecording(false);
    setIsTranscribing(false);
    setWasSkipped(true);
    setErrorMsg(null);

    onCompleteRef.current({
      passed: false,
      skipped: true,
      accuracy: 0,
      transcript: '',
      noteVi:
        'Đã bỏ qua câu nói này (không tính điểm trừ). Bạn vẫn có thể nghe phát âm mẫu bên trên để tham khảo.',
    });
  };

  const handlePlaySample = (slow = false) => {
    if (isPlayingSample) {
      stopSamplePlayback();
      return;
    }

    const segments = zh
      .split(/\n+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (segments.length === 0) return;

    const rate = slow ? 0.72 : level <= 2 ? 0.85 : 0.95;
    sampleStopRef.current = false;
    setIsPlayingSample(true);

    const playAt = (idx: number) => {
      if (sampleStopRef.current || !mountedRef.current || idx >= segments.length) {
        if (mountedRef.current) setIsPlayingSample(false);
        return;
      }
      speakChineseTracked(
        segments[idx],
        rate,
        () => {
          if (sampleStopRef.current || !mountedRef.current) return;
          sampleTimerRef.current = window.setTimeout(() => playAt(idx + 1), 260);
        },
        () => {
          if (mountedRef.current) setIsPlayingSample(false);
        },
      );
    };

    playAt(0);
  };

  const promptFontClass =
    promptType === 'word'
      ? 'font-kai text-3xl sm:text-4xl font-bold tracking-wide'
      : promptType === 'sentence'
        ? 'font-kai text-xl sm:text-2xl font-bold leading-relaxed'
        : 'font-kai text-lg sm:text-xl font-semibold leading-loose whitespace-pre-line';

  return (
    <div className="space-y-4">
      {/* Prompt Card */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#C83E37]/10 text-[#C83E37]">
              {PROMPT_TYPE_LABELS[promptType]}
            </span>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-white border border-[#E7E2DA] text-stone-600">
              HSK {level} · {expectedCharCount} chữ
            </span>
            {passageTitleVi && (
              <span className="text-xs font-semibold text-stone-500 truncate max-w-[260px]">
                · {passageTitleVi}
              </span>
            )}
          </div>

          {pinyin.trim().length > 0 && (
            <button
              type="button"
              onClick={() => setShowPinyin((v) => !v)}
              className="px-2.5 py-1 rounded-lg bg-white border border-[#E7E2DA] hover:border-stone-400 text-[11px] font-semibold text-stone-600 inline-flex items-center gap-1 cursor-pointer"
            >
              {showPinyin ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {showPinyin ? 'Ẩn Pinyin' : 'Hiện Pinyin'}
            </button>
          )}
        </div>

        {/* Chinese Text (Switches to color-coded diff once scored) */}
        {scoreResult ? (
          <div className={`${promptFontClass} text-stone-900`}>
            {scoreResult.tokens.map((tok, idx) => renderDiffToken(tok, idx))}
          </div>
        ) : (
          <div className={`${promptFontClass} text-stone-900`}>{zh}</div>
        )}

        {showPinyin && pinyin.trim().length > 0 && (
          <div className="text-xs sm:text-sm text-[#D97706] font-medium whitespace-pre-line leading-relaxed">
            {pinyin}
          </div>
        )}

        {vi.trim().length > 0 && (
          <div className="text-xs sm:text-sm text-stone-600 whitespace-pre-line leading-relaxed pt-2 border-t border-[#E7E2DA]/80">
            <span className="font-semibold text-stone-500">Nghĩa: </span>
            {vi}
          </div>
        )}

        {/* Sample Audio Controls — Unlocked AFTER submitting or skipping */}
        {answered && (
          <div className="pt-2.5 border-t border-[#E7E2DA] flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handlePlaySample(false)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                isPlayingSample
                  ? 'bg-stone-800 text-white hover:bg-stone-900'
                  : 'bg-white border border-[#E7E2DA] hover:border-[#C83E37] text-stone-800 hover:text-[#C83E37]'
              }`}
            >
              {isPlayingSample ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" />
                  Dừng phát mẫu
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-[#C83E37]" />
                  Nghe phát âm mẫu
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => handlePlaySample(true)}
              className="px-3 py-2 rounded-xl bg-white border border-[#E7E2DA] hover:border-stone-400 text-stone-700 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Turtle className="w-3.5 h-3.5 text-[#D97706]" />
              Nghe chậm
            </button>
          </div>
        )}
      </div>

      {/* Interactive Controls Before Answer */}
      {!answered && (
        <div className="space-y-3">
          {statusLoading ? (
            <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] flex items-center justify-center gap-2 text-xs font-semibold text-stone-500">
              <Loader2 className="w-4 h-4 animate-spin text-[#C83E37]" />
              Đang kiểm tra bộ nhận diện giọng nói...
            </div>
          ) : !isEngineReady ? (
            /* Zero-blocker Graceful Fallback when Whisper isn't installed yet */
            <div className="space-y-3">
              {hasSpeechBridge ? (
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
              ) : (
                <div className="p-4 rounded-2xl bg-[#D97706]/8 border border-[#D97706]/25 flex items-start gap-2.5 text-xs sm:text-sm text-stone-700 leading-relaxed">
                  <AlertCircle className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-stone-900">
                      Tính năng chỉ khả dụng trên XueHanzi Desktop
                    </div>
                    <p className="mt-0.5">
                      Bạn có thể bỏ qua câu nói này mà không bị trừ điểm.
                    </p>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2">
                {isSettingUp && (
                  <button
                    type="button"
                    onClick={handleCancelSetupOrTranscribe}
                    className="px-3.5 py-2 rounded-xl bg-white border border-[#E7E2DA] hover:border-stone-400 text-stone-700 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    Hủy tải
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleSkipSpeaking}
                  className="px-4 py-2 rounded-xl bg-white border border-[#E7E2DA] hover:border-stone-400 text-stone-700 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <SkipForward className="w-4 h-4 text-stone-500" />
                  Bỏ qua câu nói này (không tính điểm trừ)
                </button>
              </div>
            </div>
          ) : (
            /* Ready-to-record Panel */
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

              <div className="p-4 rounded-2xl bg-white border border-[#E7E2DA] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  {!isRecording ? (
                    <button
                      type="button"
                      disabled={isTranscribing}
                      onClick={handleStartRecording}
                      className="px-5 py-2.5 rounded-xl bg-[#C83E37] hover:bg-[#A9322C] disabled:opacity-50 text-white text-sm font-semibold inline-flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
                    >
                      <Mic className="w-4 h-4" />
                      {errorMsg ? 'Ghi âm lại' : 'Bắt đầu ghi âm'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleStopRecording}
                      className="px-5 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-sm font-semibold inline-flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
                    >
                      <Square className="w-4 h-4 fill-current text-[#C83E37]" />
                      Dừng &amp; Chấm điểm
                    </button>
                  )}

                  {isRecording && (
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#C83E37]/10 text-[#C83E37] text-xs font-bold tabular-nums">
                      <span className="w-2 h-2 rounded-full bg-[#C83E37] animate-pulse" />
                      {formatTimer(recordingSeconds)}
                    </div>
                  )}
                </div>

                {!isRecording && !isTranscribing && (
                  <button
                    type="button"
                    onClick={handleSkipSpeaking}
                    className="px-3 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-600 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <SkipForward className="w-3.5 h-3.5" />
                    Bỏ qua câu nói này (không tính điểm trừ)
                  </button>
                )}
              </div>

              {/* Live Waveform while Recording */}
              {isRecording && (
                <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E7E2DA]">
                  <canvas
                    ref={waveformCanvasRef}
                    width={240}
                    height={36}
                    className="w-full max-w-[240px] h-9"
                  />
                  <span className="text-xs text-stone-500">
                    Đọc rõ ràng bằng tiếng Phổ thông, bấm Dừng khi xong.
                  </span>
                </div>
              )}

              {/* Transcribing Progress */}
              {isTranscribing && (
                <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E7E2DA] space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-stone-700">
                    <span className="inline-flex items-center gap-2">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-[#C83E37]" />
                      {transcribeProgress?.message || 'Đang nhận diện và chấm điểm phát âm...'}
                    </span>
                    <button
                      type="button"
                      onClick={handleCancelSetupOrTranscribe}
                      className="text-stone-500 hover:text-stone-800 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Hủy
                    </button>
                  </div>
                  <div className="h-1.5 rounded-full bg-stone-200 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#C83E37] transition-all duration-300"
                      style={{
                        width: `${Math.min(100, Math.max(8, transcribeProgress?.percent ?? 15))}%`,
                      }}
                    />
                  </div>
                </div>
              )}
              </div>
            </div>
          )}

          {/* Friendly Error Alert */}
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-[#C83E37]/8 border border-[#C83E37]/25 flex items-start gap-2.5 text-xs text-stone-700">
              <AlertCircle className="w-4 h-4 text-[#C83E37] shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>
      )}

      {/* Post-Submit Detailed Breakdown (Accuracy, Diff Legend, User Audio Playback) */}
      {answered && scoreResult && !wasSkipped && (
        <div className="p-4 rounded-2xl bg-white border border-[#E7E2DA] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold ${
                  scoreResult.accuracy >= passThresholdPct
                    ? 'bg-[#15803D]/12 text-[#15803D]'
                    : 'bg-[#C83E37]/12 text-[#C83E37]'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Độ chính xác: {scoreResult.accuracy}%
              </span>
              <span className="text-xs font-semibold text-stone-600">
                Đúng {scoreResult.correctCount + scoreResult.homophoneCount}/
                {scoreResult.totalExpectedChars} chữ
              </span>
              {scoreResult.charsPerMinute > 0 && (
                <span className="text-xs text-stone-500">
                  · Tốc độ {scoreResult.charsPerMinute} chữ/phút
                </span>
              )}
            </div>

            {/* Color Legend */}
            <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-stone-500">
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#15803D]" />
                Chuẩn
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Đồng âm
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-orange-500" />
                Lệch thanh
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#C83E37]" />
                Sai / Thiếu
              </span>
            </div>
          </div>

          {lastTranscript && (
            <div className="px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E7E2DA] text-xs text-stone-600">
              <span className="font-semibold text-stone-500">Hệ thống nghe được: </span>
              <span className="font-kai text-sm text-stone-900">{lastTranscript}</span>
            </div>
          )}

          {recordedUrl && (
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <span className="text-xs font-semibold text-stone-600 shrink-0">
                Bản ghi của bạn:
              </span>
              <audio
                controls
                src={recordedUrl}
                className="h-9 flex-1 min-w-[200px]"
              />
            </div>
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
  );
}
