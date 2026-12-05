import { useEffect, useRef, useState } from 'react';
import { Check, Flame, Sparkles } from 'lucide-react';
import { useSettingsStore } from '../../store/useSettingsStore';
import { playStreakChime } from '../../utils/soundEffects';

interface DailyStreakCelebrationProps {
  isOpen: boolean;
  previousStreak: number;
  newStreak: number;
  isNewDay: boolean;
  onClose: () => void;
}

const AUTO_DISMISS_MS = 3200;

export default function DailyStreakCelebration({
  isOpen,
  previousStreak,
  newStreak,
  isNewDay,
  onClose,
}: DailyStreakCelebrationProps) {
  const { settings } = useSettingsStore();
  const [displayStreak, setDisplayStreak] = useState(previousStreak);
  const [ticked, setTicked] = useState(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const clickSoundRef = useRef(settings.clickSound);
  clickSoundRef.current = settings.clickSound;

  useEffect(() => {
    if (!isOpen) return;

    setDisplayStreak(previousStreak);
    setTicked(false);

    if (clickSoundRef.current !== 'off') {
      playStreakChime();
    }

    const tickTimer = window.setTimeout(() => {
      setDisplayStreak(newStreak);
      setTicked(true);
    }, 420);

    const closeTimer = window.setTimeout(() => {
      onCloseRef.current();
    }, AUTO_DISMISS_MS);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseRef.current();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(tickTimer);
      window.clearTimeout(closeTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, previousStreak, newStreak]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center pt-20 sm:pt-24 px-4 bg-stone-950/20 backdrop-blur-[1px]"
      role="status"
      aria-live="polite"
      onClick={onClose}
    >
      <div
        className="xh-streak-enter w-full max-w-sm rounded-2xl bg-white border border-amber-200 shadow-2xl p-5 text-center space-y-3 cursor-pointer select-none"
        onClick={onClose}
      >
        {/* Glowing Animated Flame + Emerald Checkmark Badge */}
        <div className="relative mx-auto w-20 h-20 flex items-center justify-center">
          <span
            className="xh-flame-ring absolute inset-0 rounded-full bg-amber-400/25"
            aria-hidden="true"
          />
          <span
            className="xh-flame-ring-delayed absolute inset-1.5 rounded-full bg-[#C83E37]/20"
            aria-hidden="true"
          />
          <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-amber-100 via-orange-100 to-red-100 border border-amber-300/80 flex items-center justify-center shadow-sm">
            <Flame className="xh-flame-flicker w-9 h-9 fill-amber-500 text-[#C83E37]" />
          </div>

          {/* Animated Emerald Tick Badge */}
          <span className="xh-tick-draw absolute -right-0.5 -bottom-0.5 w-7 h-7 rounded-full bg-[#15803D] text-white border-2 border-white shadow-md flex items-center justify-center">
            <Check className="w-4 h-4 stroke-[3]" />
          </span>
        </div>

        {/* Animated Counter Headline */}
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200/80 text-[#D97706] text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isNewDay ? '+1 ngày điểm danh' : 'Chuỗi học tập'}</span>
          </div>

          <h3 className="text-lg font-extrabold text-[#1C1917] leading-snug">
            Chuỗi{' '}
            <span
              className={`inline-block text-[#C83E37] tabular-nums ${
                ticked ? 'xh-streak-pop' : ''
              }`}
            >
              {displayStreak}
            </span>{' '}
            ngày liên tiếp!
          </h3>

          <p className="text-xs text-stone-500 leading-relaxed">
            Điểm danh hôm nay thành công! Giữ vững phong độ nhé.
          </p>
        </div>

        <p className="text-[11px] text-stone-400">
          Chạm bất kỳ đâu để đóng
        </p>
      </div>
    </div>
  );
}
