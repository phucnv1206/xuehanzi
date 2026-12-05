import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles, Volume2 } from 'lucide-react';
import type { VocabWord } from '../../types';
import { speakChinese, stopSpeaking } from '../../utils/tts';
import { shuffleArray, type QuestionResult } from './quizHelpers';

interface MatchingRoundProps {
  words: VocabWord[];
  onPairResult: (word: VocabWord, isCorrect: boolean) => void;
  onMismatch?: () => void;
  onCompleteAll: (results: QuestionResult[]) => void;
  onRoundChange?: (roundIndex: number, totalRounds: number) => void;
}

const ROUND_SIZE = 6;

function splitIntoRounds(words: VocabWord[]): VocabWord[][] {
  if (words.length <= ROUND_SIZE) return [words];
  const rounds: VocabWord[][] = [];
  for (let i = 0; i < words.length; i += ROUND_SIZE) {
    rounds.push(words.slice(i, i + ROUND_SIZE));
  }
  // Avoid a trailing 1-pair round by rebalancing last two rounds
  if (rounds.length >= 2 && rounds[rounds.length - 1].length === 1) {
    const prev = rounds[rounds.length - 2];
    const last = rounds[rounds.length - 1];
    const moved = prev.pop();
    if (moved) last.unshift(moved);
  }
  return rounds;
}

export default function MatchingRound({
  words,
  onPairResult,
  onMismatch,
  onCompleteAll,
  onRoundChange,
}: MatchingRoundProps) {
  const rounds = useMemo(() => splitIntoRounds(words), [words]);
  const [roundIdx, setRoundIdx] = useState(0);

  const currentRoundWords = rounds[roundIdx] ?? [];

  const [leftCards, setLeftCards] = useState<VocabWord[]>([]);
  const [rightCards, setRightCards] = useState<VocabWord[]>([]);

  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [selectedRightId, setSelectedRightId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<Set<string>>(() => new Set());
  const [wrongPair, setWrongPair] = useState<{ leftId: string; rightId: string } | null>(null);
  const [roundWrongAttempts, setRoundWrongAttempts] = useState(0);

  const hadMistakeIdsRef = useRef<Set<string>>(new Set());
  const allResultsRef = useRef<QuestionResult[]>([]);
  const wrongTimerRef = useRef<number | null>(null);

  // Initialize shuffled columns whenever round changes
  useEffect(() => {
    setLeftCards(shuffleArray(currentRoundWords));
    setRightCards(shuffleArray(currentRoundWords));
    setSelectedLeftId(null);
    setSelectedRightId(null);
    setMatchedIds(new Set());
    setWrongPair(null);
    setRoundWrongAttempts(0);
    hadMistakeIdsRef.current = new Set();
    onRoundChange?.(roundIdx, rounds.length);

    return () => {
      if (wrongTimerRef.current !== null) {
        window.clearTimeout(wrongTimerRef.current);
      }
      stopSpeaking();
    };
  }, [roundIdx, currentRoundWords, rounds.length, onRoundChange]);

  const isRoundComplete =
    currentRoundWords.length > 0 && matchedIds.size === currentRoundWords.length;
  const isLastRound = roundIdx >= rounds.length - 1;

  const evaluatePair = useCallback(
    (leftId: string, rightId: string) => {
      if (leftId === rightId) {
        const matchedWord = currentRoundWords.find((w) => w.id === leftId);
        setMatchedIds((prev) => {
          const next = new Set(prev);
          next.add(leftId);
          return next;
        });
        setSelectedLeftId(null);
        setSelectedRightId(null);
        setWrongPair(null);

        if (matchedWord) {
          const isCleanMatch = !hadMistakeIdsRef.current.has(matchedWord.id);
          allResultsRef.current.push({
            kind: 'vocab',
            word: matchedWord,
            mode: 'matching',
            isCorrect: isCleanMatch,
            mistakes: isCleanMatch ? 0 : 1,
          });
          onPairResult(matchedWord, isCleanMatch);
        }
      } else {
        hadMistakeIdsRef.current.add(leftId);
        setRoundWrongAttempts((c) => c + 1);
        setWrongPair({ leftId, rightId });
        onMismatch?.();

        if (wrongTimerRef.current !== null) {
          window.clearTimeout(wrongTimerRef.current);
        }
        wrongTimerRef.current = window.setTimeout(() => {
          setWrongPair(null);
          setSelectedLeftId(null);
          setSelectedRightId(null);
        }, 480);
      }
    },
    [currentRoundWords, onPairResult, onMismatch]
  );

  const handleClickLeft = (id: string) => {
    if (matchedIds.has(id) || wrongPair !== null) return;
    if (selectedLeftId === id) {
      setSelectedLeftId(null);
      return;
    }
    if (selectedRightId !== null) {
      setSelectedLeftId(id);
      evaluatePair(id, selectedRightId);
    } else {
      setSelectedLeftId(id);
    }
  };

  const handleClickRight = (id: string) => {
    if (matchedIds.has(id) || wrongPair !== null) return;
    if (selectedRightId === id) {
      setSelectedRightId(null);
      return;
    }
    if (selectedLeftId !== null) {
      setSelectedRightId(id);
      evaluatePair(selectedLeftId, id);
    } else {
      setSelectedRightId(id);
    }
  };

  const handleNextRound = useCallback(() => {
    if (isLastRound) {
      onCompleteAll([...allResultsRef.current]);
    } else {
      setRoundIdx((i) => i + 1);
    }
  }, [isLastRound, onCompleteAll]);

  // Enter shortcut when round is complete
  useEffect(() => {
    if (!isRoundComplete) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleNextRound();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isRoundComplete, handleNextRound]);

  const totalAttempts = matchedIds.size + roundWrongAttempts;
  const roundAccuracy =
    totalAttempts > 0 ? Math.round((matchedIds.size / totalAttempts) * 100) : 100;

  return (
    <div className="rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-xs sm:p-7">
      {/* Round Header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#F0ECE6] pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C83E37]/10 px-3 py-1 text-xs font-bold text-[#C83E37]">
            Vòng {roundIdx + 1} / {rounds.length}
          </span>
          <p className="mt-1.5 text-sm text-[#57534E]">
            Chọn một thẻ <strong>Hán tự</strong> bên trái và ghép với thẻ{' '}
            <strong>Nghĩa / Pinyin</strong> tương ứng bên phải.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs font-semibold">
          <div className="rounded-lg border border-[#E7E5E4] bg-[#FAF8F5] px-3 py-1.5 text-[#1C1917]">
            Đã ghép:{' '}
            <span className="text-[#15803D]">
              {matchedIds.size}/{currentRoundWords.length}
            </span>
          </div>
          <div className="rounded-lg border border-[#E7E5E4] bg-[#FAF8F5] px-3 py-1.5 text-[#1C1917]">
            Chính xác: <span className="text-[#C83E37]">{roundAccuracy}%</span>
          </div>
        </div>
      </div>

      {/* Two Matching Columns */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Left: Hanzi Cards */}
        <div className="space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#78716C]">
            Hán tự
          </p>
          {leftCards.map((w) => {
            const isMatched = matchedIds.has(w.id);
            const isSelected = selectedLeftId === w.id;
            const isWrong = wrongPair?.leftId === w.id;

            let style =
              'border-[#E7E5E4] bg-[#FAF8F5]/70 hover:border-[#C83E37]/50 hover:bg-white cursor-pointer';
            if (isMatched) {
              style =
                'border-[#15803D]/30 bg-[#15803D]/[0.07] text-[#15803D] opacity-65 cursor-default';
            } else if (isWrong) {
              style = 'border-[#C83E37] bg-[#C83E37]/15 ring-2 ring-[#C83E37]/25';
            } else if (isSelected) {
              style = 'border-[#C83E37] bg-[#C83E37]/[0.06] ring-2 ring-[#C83E37]/20';
            }

            return (
              <div
                key={w.id}
                role="button"
                tabIndex={isMatched ? -1 : 0}
                onClick={() => handleClickLeft(w.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleClickLeft(w.id);
                  }
                }}
                className={`flex min-h-[68px] items-center justify-between rounded-xl border-2 px-4 py-3 transition-all select-none ${style}`}
              >
                <div className="flex items-center gap-3">
                  {isMatched && <CheckCircle2 className="h-5 w-5 shrink-0 text-[#15803D]" />}
                  <span className="font-kai text-2xl font-bold text-[#1C1917] sm:text-3xl">
                    {w.hanzi}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakChinese(w.hanzi);
                  }}
                  className="cursor-pointer rounded-lg p-2 text-[#78716C] transition hover:bg-white hover:text-[#C83E37]"
                  title="Nghe phát âm"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Right: Meaning & Pinyin Cards */}
        <div className="space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#78716C]">
            Nghĩa tiếng Việt &amp; Pinyin
          </p>
          {rightCards.map((w) => {
            const isMatched = matchedIds.has(w.id);
            const isSelected = selectedRightId === w.id;
            const isWrong = wrongPair?.rightId === w.id;

            let style =
              'border-[#E7E5E4] bg-[#FAF8F5]/70 hover:border-[#C83E37]/50 hover:bg-white cursor-pointer';
            if (isMatched) {
              style =
                'border-[#15803D]/30 bg-[#15803D]/[0.07] opacity-65 cursor-default';
            } else if (isWrong) {
              style = 'border-[#C83E37] bg-[#C83E37]/15 ring-2 ring-[#C83E37]/25';
            } else if (isSelected) {
              style = 'border-[#C83E37] bg-[#C83E37]/[0.06] ring-2 ring-[#C83E37]/20';
            }

            return (
              <button
                key={w.id}
                type="button"
                disabled={isMatched}
                onClick={() => handleClickRight(w.id)}
                className={`flex min-h-[68px] w-full items-center justify-between gap-2 rounded-xl border-2 px-4 py-3 text-left transition-all ${style}`}
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#1C1917] sm:text-base">{w.meaningVi}</p>
                  <p className="mt-0.5 text-xs font-medium text-[#C83E37]">{w.pinyin}</p>
                </div>
                {isMatched && <CheckCircle2 className="h-5 w-5 shrink-0 text-[#15803D]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Round Complete Banner */}
      {isRoundComplete && (
        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border-2 border-[#15803D]/30 bg-[#15803D]/[0.05] p-5 sm:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#15803D] text-white">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-base font-bold text-[#15803D]">
                Hoàn thành vòng {roundIdx + 1}!
              </p>
              <p className="text-xs text-[#57534E]">
                Độ chính xác vòng này: <strong>{roundAccuracy}%</strong> (ghép nhầm{' '}
                <strong>{roundWrongAttempts}</strong> lần).
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleNextRound}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#C83E37] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#A9322C]"
          >
            <span>{isLastRound ? 'Xem kết quả tổng kết' : `Sang vòng ${roundIdx + 2}`}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
