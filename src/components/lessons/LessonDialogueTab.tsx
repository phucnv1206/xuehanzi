import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Languages,
  MessageSquareText,
  Mic,
  Square,
  Volume2,
} from 'lucide-react';
import type { CourseDialogueLine } from '../../types';
import {
  getDefaultSpeechRate,
  speakChinese,
  speakChineseTracked,
  stopSpeaking,
} from '../../utils/tts';
import LessonSpeakingPanel, {
  type LessonSpeakingScope,
} from './LessonSpeakingPanel';

interface LessonDialogueTabProps {
  lessonId: string;
  titleZh: string;
  titlePinyin: string;
  titleVi: string;
  dialogue: CourseDialogueLine[];
  onPrevStep: () => void;
  onNextStep: () => void;
}

const SPEAKER_COLORS = [
  'bg-red-50 text-[#C83E37] border-red-200',
  'bg-sky-50 text-sky-700 border-sky-200',
  'bg-emerald-50 text-emerald-700 border-emerald-200',
  'bg-amber-50 text-amber-700 border-amber-200',
];

export default function LessonDialogueTab({
  lessonId,
  titleZh,
  titlePinyin,
  titleVi,
  dialogue,
  onPrevStep,
  onNextStep,
}: LessonDialogueTabProps) {
  const [viewMode, setViewMode] = useState<'read' | 'speak'>('read');
  const [speakScope, setSpeakScope] = useState<LessonSpeakingScope>('line');
  const [speakLineIdx, setSpeakLineIdx] = useState<number>(0);
  const [speakNonce, setSpeakNonce] = useState<number>(0);

  const [showPinyin, setShowPinyin] = useState(true);
  const [showVi, setShowVi] = useState(true);
  const [peekedLines, setPeekedLines] = useState<Set<number>>(new Set());
  const [activeLineIdx, setActiveLineIdx] = useState<number | null>(null);
  const [isPlayingAll, setIsPlayingAll] = useState(false);

  const playRunRef = useRef(0);
  const cancelTrackedRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    playRunRef.current += 1;
    cancelTrackedRef.current?.();
    cancelTrackedRef.current = null;
    stopSpeaking();
    setIsPlayingAll(false);
    setActiveLineIdx(null);
    setViewMode('read');
    setSpeakScope('line');
    setSpeakLineIdx(0);
    setPeekedLines(new Set());
  }, [lessonId]);

  useEffect(() => {
    return () => {
      playRunRef.current += 1;
      cancelTrackedRef.current?.();
      cancelTrackedRef.current = null;
      stopSpeaking();
    };
  }, []);

  const speakerIndexMap = new Map<string, number>();
  for (const line of dialogue) {
    if (line.speaker && !speakerIndexMap.has(line.speaker)) {
      speakerIndexMap.set(line.speaker, speakerIndexMap.size);
    }
  }

  const handleStopAll = () => {
    playRunRef.current += 1;
    cancelTrackedRef.current?.();
    cancelTrackedRef.current = null;
    stopSpeaking();
    setIsPlayingAll(false);
    setActiveLineIdx(null);
  };

  const handlePlayAll = async () => {
    if (isPlayingAll) {
      handleStopAll();
      return;
    }

    const runId = ++playRunRef.current;
    setIsPlayingAll(true);

    for (let i = 0; i < dialogue.length; i++) {
      if (playRunRef.current !== runId) break;
      setActiveLineIdx(i);
      await new Promise<void>((resolve) => {
        cancelTrackedRef.current = speakChineseTracked(
          dialogue[i].zh,
          getDefaultSpeechRate(),
          () => resolve(),
          () => resolve(),
        );
      });
      if (playRunRef.current !== runId) break;
      await new Promise((resolve) => setTimeout(resolve, 260));
    }

    if (playRunRef.current === runId) {
      cancelTrackedRef.current = null;
      setIsPlayingAll(false);
      setActiveLineIdx(null);
    }
  };

  const handleSpeakLine = (idx: number, text: string) => {
    playRunRef.current += 1;
    setIsPlayingAll(false);
    setActiveLineIdx(idx);
    speakChinese(text);
  };

  const togglePeekLine = (idx: number) => {
    setPeekedLines((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const handleOpenSpeaking = (
    nextScope: LessonSpeakingScope,
    lineIdx = 0,
  ) => {
    handleStopAll();
    setSpeakScope(nextScope);
    setSpeakLineIdx(lineIdx);
    setSpeakNonce((n) => n + 1);
    setViewMode('speak');
  };

  return (
    <div className="space-y-5">
      {viewMode === 'speak' ? (
        <LessonSpeakingPanel
          key={`${lessonId}-${speakNonce}`}
          lessonId={lessonId}
          titleZh={titleZh}
          titlePinyin={titlePinyin}
          titleVi={titleVi}
          dialogue={dialogue}
          initialScope={speakScope}
          initialLineIndex={speakLineIdx}
          onClose={() => setViewMode('read')}
        />
      ) : (
        <>
          {/* Header & Controls */}
          <div className="bg-white rounded-2xl border border-[#E7E2DA] p-4 sm:p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 text-sky-700 flex items-center justify-center shrink-0">
                  <MessageSquareText className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#1C1917]">
                    Bài khóa · {titleZh}
                  </h2>
                  <p className="text-xs text-[#C83E37] font-medium">
                    {titlePinyin}
                  </p>
                  <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
                    {titleVi}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => handleOpenSpeaking('line', 0)}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-red-50/80 hover:bg-[#C83E37] text-[#C83E37] hover:text-white border border-red-200 hover:border-[#C83E37] transition-colors cursor-pointer"
                >
                  <Mic className="w-4 h-4" />
                  <span>Luyện nói bài khóa</span>
                </button>

                <button
                  type="button"
                  onClick={handlePlayAll}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isPlayingAll
                      ? 'bg-stone-800 hover:bg-stone-900 text-white'
                      : 'bg-[#C83E37] hover:bg-[#A9322C] text-white'
                  }`}
                >
                  {isPlayingAll ? (
                    <>
                      <Square className="w-4 h-4 fill-current" />
                      <span>Dừng đọc bài khóa</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4" />
                      <span>Nghe toàn bộ bài khóa</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Display Toggles */}
            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#E7E2DA]/70">
              <button
                type="button"
                onClick={() => setShowPinyin((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  showPinyin
                    ? 'bg-[#F5F1EB] text-[#1C1917] border-stone-300'
                    : 'bg-white text-stone-500 border-[#E7E2DA] hover:bg-[#FAF8F5]'
                }`}
              >
                <Languages className="w-3.5 h-3.5" />
                <span>{showPinyin ? 'Đang hiện Pinyin' : 'Đang ẩn Pinyin'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowVi((v) => !v);
                  setPeekedLines(new Set());
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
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
                <span>
                  {showVi ? 'Đang hiện nghĩa Việt' : 'Đang ẩn nghĩa Việt'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleOpenSpeaking('full', 0)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border bg-white text-stone-600 border-[#E7E2DA] hover:text-[#C83E37] hover:border-[#C83E37]/40 transition-colors cursor-pointer ml-auto"
              >
                <Mic className="w-3.5 h-3.5" />
                <span>Đọc liền cả bài ({dialogue.length} câu)</span>
              </button>
            </div>
          </div>

          {/* Dialogue Lines */}
          <div className="space-y-3">
            {dialogue.map((line, idx) => {
              const isActive = activeLineIdx === idx;
              const spkIdx = line.speaker
                ? (speakerIndexMap.get(line.speaker) ?? 0)
                : 0;
              const badgeClass =
                SPEAKER_COLORS[spkIdx % SPEAKER_COLORS.length];
              const isViVisible = showVi || peekedLines.has(idx);

              return (
                <div
                  key={idx}
                  className={`rounded-2xl border p-4 sm:p-5 transition-all ${
                    isActive
                      ? 'bg-red-50/40 border-[#C83E37] shadow-xs'
                      : 'bg-white border-[#E7E2DA] hover:border-stone-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1.5 flex-1 min-w-0">
                      {line.speaker && (
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${badgeClass}`}
                        >
                          {line.speaker}
                        </span>
                      )}

                      <p className="text-lg sm:text-xl font-medium text-[#1C1917] leading-relaxed">
                        {line.zh}
                      </p>

                      {showPinyin && (
                        <p className="text-xs sm:text-sm text-[#C83E37] font-medium">
                          {line.pinyin}
                        </p>
                      )}

                      {isViVisible ? (
                        <p className="text-xs sm:text-sm text-stone-600 pt-0.5">
                          {line.vi}
                        </p>
                      ) : (
                        <button
                          type="button"
                          onClick={() => togglePeekLine(idx)}
                          className="inline-flex items-center gap-1 text-xs text-stone-400 hover:text-[#C83E37] transition-colors cursor-pointer pt-0.5"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Xem nghĩa câu này</span>
                        </button>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {!showVi && peekedLines.has(idx) && (
                        <button
                          type="button"
                          onClick={() => togglePeekLine(idx)}
                          title="Ẩn nghĩa"
                          className="w-8 h-8 rounded-lg bg-[#F5F1EB] text-stone-500 hover:text-[#1C1917] flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <EyeOff className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleOpenSpeaking('line', idx)}
                        title="Luyện nói câu này"
                        aria-label={`Luyện nói câu ${idx + 1}`}
                        className="w-9 h-9 rounded-xl bg-red-50/80 hover:bg-[#C83E37] text-[#C83E37] hover:text-white border border-red-200/80 hover:border-[#C83E37] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Mic className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSpeakLine(idx, line.zh)}
                        title="Nghe câu này"
                        className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#C83E37] text-white'
                            : 'bg-[#F5F1EB] hover:bg-red-50 text-stone-600 hover:text-[#C83E37]'
                        }`}
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between pt-2">
        <button
          type="button"
          onClick={() => {
            handleStopAll();
            onPrevStep();
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E7E2DA] hover:bg-[#F5F1EB] text-stone-700 text-sm font-semibold transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại: Ngữ pháp</span>
        </button>

        <button
          type="button"
          onClick={() => {
            handleStopAll();
            onNextStep();
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C83E37] hover:bg-[#A9322C] text-white text-sm font-semibold shadow-xs transition-colors cursor-pointer"
        >
          <span>Tiếp tục: Kiểm tra cuối bài</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
