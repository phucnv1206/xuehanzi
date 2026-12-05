import { useEffect, useRef } from 'react';
import { useSettingsStore } from '../../store/useSettingsStore';
import { playQuizResultFanfare } from '../../utils/soundEffects';

export interface QuizResultMascotProps {
  accuracy: number;
  score?: number;
  total?: number;
  compact?: boolean;
}

type ScoreTier = 'legend' | 'excellent' | 'good' | 'wobbly' | 'crisis';

interface TierMeta {
  tier: ScoreTier;
  badgeText: string;
  titleVi: string;
  subtitleVi: string;
  ringClass: string;
  badgeClass: string;
  titleClass: string;
}

function getTierMeta(accuracy: number): TierMeta {
  if (accuracy >= 95) {
    return {
      tier: 'legend',
      badgeText: '👑 Thần đồng Hán tự',
      titleVi: 'Huyền thoại! Đỉnh nóc kịch trần!',
      subtitleVi: 'Trí nhớ siêu phàm — không câu hỏi nào làm khó được bạn!',
      ringClass: 'border-amber-400 bg-gradient-to-br from-amber-50 via-yellow-50 to-emerald-50',
      badgeClass: 'bg-amber-100 text-amber-800 border-amber-300',
      titleClass: 'text-[#15803D]',
    };
  }
  if (accuracy >= 80) {
    return {
      tier: 'excellent',
      badgeText: '🌟 Xuất sắc',
      titleVi: 'Phong độ quá đỉnh luôn!',
      subtitleVi: 'Nắm chắc kiến thức rồi, thêm chút xíu nữa là trọn điểm 100%!',
      ringClass: 'border-[#15803D]/50 bg-[#15803D]/[0.06]',
      badgeClass: 'bg-[#15803D]/15 text-[#15803D] border-[#15803D]/30',
      titleClass: 'text-[#15803D]',
    };
  }
  if (accuracy >= 60) {
    return {
      tier: 'good',
      badgeText: '👍 Khá ổn áp',
      titleVi: 'Khá ổn rồi đấy, cố thêm chút nữa!',
      subtitleVi: 'Bạn đã vượt qua phần lớn câu hỏi — ôn nhẹ các câu sai là vững ngay!',
      ringClass: 'border-[#D97706]/50 bg-[#D97706]/[0.07]',
      badgeClass: 'bg-[#D97706]/15 text-[#B45309] border-[#D97706]/30',
      titleClass: 'text-[#B45309]',
    };
  }
  if (accuracy >= 40) {
    return {
      tier: 'wobbly',
      badgeText: '😅 Hơi toang nhẹ',
      titleVi: 'Hơi toang nhẹ rồi — bình tĩnh gỡ nào!',
      subtitleVi: 'Còn vài từ hơi lơ mơ, bấm làm lại ngay các câu sai để nhớ sâu hơn nhé!',
      ringClass: 'border-orange-400 bg-orange-50',
      badgeClass: 'bg-orange-100 text-orange-800 border-orange-300',
      titleClass: 'text-orange-700',
    };
  }
  return {
    tier: 'crisis',
    badgeText: '⚡ Cần cứu gấp!',
    titleVi: 'Sét đánh ngang tai! Đừng nản nhé!',
    subtitleVi: 'Sai hôm nay để nhớ cả đời — xem lại đáp án bên dưới rồi phục thù ngay nào!',
    ringClass: 'border-[#C83E37]/60 bg-[#C83E37]/[0.07]',
    badgeClass: 'bg-[#C83E37]/15 text-[#C83E37] border-[#C83E37]/30',
    titleClass: 'text-[#C83E37]',
  };
}

function MascotFaceSvg({ tier, size }: { tier: ScoreTier; size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      className={tier === 'crisis' || tier === 'wobbly' ? 'animate-quiz-shake' : 'animate-quiz-mascot-bounce'}
    >
      {/* Cute Baozi/Scholar head */}
      <circle
        cx="48"
        cy="52"
        r="34"
        fill={
          tier === 'legend'
            ? '#FEF3C7'
            : tier === 'excellent'
              ? '#ECFDF5'
              : tier === 'good'
                ? '#FFFBEB'
                : tier === 'wobbly'
                  ? '#FFF7ED'
                  : '#FEF2F2'
        }
        stroke="#1C1917"
        strokeWidth="3"
      />

      {/* Top accessory per tier */}
      {tier === 'legend' && (
        <path
          d="M28 24 L34 10 L48 18 L62 10 L68 24 Z"
          fill="#F59E0B"
          stroke="#B45309"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      )}
      {tier === 'excellent' && (
        <>
          <circle cx="20" cy="24" r="4" fill="#F59E0B" />
          <circle cx="78" cy="22" r="5" fill="#15803D" />
          <path d="M78 13 L78 31 M69 22 L87 22" stroke="#15803D" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {tier === 'wobbly' && (
        <path
          d="M74 26 C79 34 79 40 74 42 C69 40 69 34 74 26 Z"
          fill="#38BDF8"
          stroke="#0284C7"
          strokeWidth="2"
        />
      )}
      {tier === 'crisis' && (
        <path
          d="M54 4 L40 20 L49 20 L38 34 L58 16 L49 16 Z"
          fill="#FACC15"
          stroke="#C83E37"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}

      {/* Rosy cheeks */}
      <ellipse cx="30" cy="59" rx="5.5" ry="3.2" fill="#FCA5A5" opacity="0.7" />
      <ellipse cx="66" cy="59" rx="5.5" ry="3.2" fill="#FCA5A5" opacity="0.7" />

      {/* Eyes + Mouth by tier */}
      {tier === 'legend' && (
        <>
          {/* Star eyes */}
          <path d="M36 42 L38 47 L43 49 L38 51 L36 56 L34 51 L29 49 L34 47 Z" fill="#D97706" />
          <path d="M60 42 L62 47 L67 49 L62 51 L60 56 L58 51 L53 49 L58 47 Z" fill="#D97706" />
          <path d="M36 62 Q48 75 60 62 Z" fill="#C83E37" stroke="#1C1917" strokeWidth="2.5" strokeLinejoin="round" />
        </>
      )}

      {tier === 'excellent' && (
        <>
          {/* Happy curved eyes */}
          <path d="M30 49 Q36 42 42 49" stroke="#1C1917" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M54 49 Q60 42 66 49" stroke="#1C1917" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M38 61 Q48 72 58 61" stroke="#1C1917" strokeWidth="3.2" strokeLinecap="round" />
        </>
      )}

      {tier === 'good' && (
        <>
          <circle cx="36" cy="48" r="3.6" fill="#1C1917" />
          <circle cx="60" cy="48" r="3.6" fill="#1C1917" />
          <path d="M40 63 Q49 69 58 61" stroke="#1C1917" strokeWidth="3" strokeLinecap="round" />
        </>
      )}

      {tier === 'wobbly' && (
        <>
          <circle cx="36" cy="48" r="4.2" fill="white" stroke="#1C1917" strokeWidth="2.6" />
          <circle cx="36" cy="48" r="1.8" fill="#1C1917" />
          <circle cx="60" cy="48" r="4.2" fill="white" stroke="#1C1917" strokeWidth="2.6" />
          <circle cx="60" cy="48" r="1.8" fill="#1C1917" />
          <path d="M38 66 Q43 62 48 66 Q53 70 58 66" stroke="#1C1917" strokeWidth="2.8" strokeLinecap="round" />
        </>
      )}

      {tier === 'crisis' && (
        <>
          {/* Dizzy X / spiral eyes */}
          <path d="M31 44 L41 54 M41 44 L31 54" stroke="#C83E37" strokeWidth="3" strokeLinecap="round" />
          <path d="M55 44 L65 54 M65 44 L55 54" stroke="#C83E37" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="48" cy="66" rx="7" ry="5.5" fill="#1C1917" />
        </>
      )}
    </svg>
  );
}

export default function QuizResultMascot({
  accuracy,
  score,
  total,
  compact = false,
}: QuizResultMascotProps) {
  const { settings } = useSettingsStore();
  const playedRef = useRef(false);
  const meta = getTierMeta(accuracy);

  useEffect(() => {
    if (playedRef.current) return;
    playedRef.current = true;
    if (settings.quizFxSound) {
      playQuizResultFanfare(accuracy);
    }
  }, [accuracy, settings.quizFxSound]);

  return (
    <div
      className={`animate-quiz-pop-in flex flex-col items-center gap-3 rounded-2xl border-2 p-4 text-center sm:flex-row sm:text-left ${meta.ringClass} ${
        compact ? 'sm:p-4' : 'sm:p-5'
      }`}
    >
      <div className="shrink-0">
        <MascotFaceSvg tier={meta.tier} size={compact ? 72 : 88} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
          <span
            className={`rounded-full border px-3 py-0.5 text-xs font-extrabold ${meta.badgeClass}`}
          >
            {meta.badgeText}
          </span>
          {score !== undefined && total !== undefined && (
            <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-xs font-bold text-[#1C1917] border border-[#E7E5E4]">
              {score}/{total} ({accuracy}%)
            </span>
          )}
        </div>
        <h2
          className={`mt-1.5 font-extrabold ${meta.titleClass} ${
            compact ? 'text-lg' : 'text-xl sm:text-2xl'
          }`}
        >
          {meta.titleVi}
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-[#57534E] sm:text-sm">
          {meta.subtitleVi}
        </p>
      </div>
    </div>
  );
}
