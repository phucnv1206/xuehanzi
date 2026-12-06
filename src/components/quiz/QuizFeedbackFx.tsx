import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { useSettingsStore } from '../../store/useSettingsStore';
import {
  playCorrectFxSound,
  playWrongFxSound,
  type ResolvedCorrectFxStyle,
  type ResolvedWrongFxStyle,
} from '../../utils/soundEffects';

export interface QuizFeedbackEvent {
  id: number;
  isCorrect: boolean;
  combo?: number;
}

export interface QuizFeedbackFxProps {
  event: QuizFeedbackEvent | null;
}

const CORRECT_POOL: ResolvedCorrectFxStyle[] = ['confetti', 'stars', 'hearts', 'trophy'];
const WRONG_POOL: ResolvedWrongFxStyle[] = ['lightning', 'warning', 'explosion', 'freeze', 'shake'];

const CONFETTI_COLORS = [
  '#C83E37',
  '#15803D',
  '#D97706',
  '#2563EB',
  '#9333EA',
  '#EC4899',
  '#14B8A6',
  '#F59E0B',
];

const CORRECT_MESSAGES: Record<ResolvedCorrectFxStyle, string[]> = {
  confetti: ['Chuẩn không cần chỉnh!', 'Quá xịn luôn!', 'Chính xác tuyệt đối!'],
  stars: ['Tỏa sáng rực rỡ!', 'Đỉnh của chóp!', 'Sao sáng Hán tự!'],
  hearts: ['Yêu quá đi mất!', 'Chuẩn từng nét một!', 'Nhớ siêu chắc!'],
  trophy: ['Vô địch rồi!', 'Bất bại luôn!', 'Xuất thần quá!'],
};

const WRONG_MESSAGES: Record<ResolvedWrongFxStyle, string[]> = {
  lightning: ['Sét đánh ngang tai!', 'Ái chà! Lệch sóng rồi!', 'Chớp giật nhẹ!'],
  warning: ['CẢNH BÁO! SAI RỒI!', 'BÁO ĐỘNG ĐỎ!', 'HÚ CÒI CẤP CỨU!'],
  explosion: ['BÙM! Toang nhẹ rồi!', 'Nổ não nhẹ!', 'Ối! Trượt phát rồi!'],
  freeze: ['Đóng băng não!', 'Lạnh sống lưng!', 'Tạm đóng băng 1 giây!'],
  shake: ['Ối dồi ôi! Nhầm rồi!', 'Rung lắc nhẹ thôi!', 'Suýt nữa thì đúng!'],
};

interface ActiveFxState {
  eventId: number;
  isCorrect: boolean;
  style: ResolvedCorrectFxStyle | ResolvedWrongFxStyle;
  label: string;
  combo: number;
}

function pickNextRandom<T>(pool: readonly T[], last: T | null): T {
  const candidates = pool.length > 1 && last !== null ? pool.filter((x) => x !== last) : pool;
  return candidates[Math.floor(Math.random() * candidates.length)] ?? pool[0];
}

export default function QuizFeedbackFx({ event }: QuizFeedbackFxProps) {
  const { settings } = useSettingsStore();
  const [active, setActive] = useState<ActiveFxState | null>(null);

  const lastCorrectRef = useRef<ResolvedCorrectFxStyle | null>(null);
  const lastWrongRef = useRef<ResolvedWrongFxStyle | null>(null);
  const lastEventIdRef = useRef<number>(-1);

  useEffect(() => {
    if (!event || event.id === lastEventIdRef.current) return;
    lastEventIdRef.current = event.id;

    const pref = event.isCorrect ? settings.quizCorrectFx : settings.quizWrongFx;
    if (pref === 'none') {
      setActive(null);
      return;
    }

    let resolved: ResolvedCorrectFxStyle | ResolvedWrongFxStyle;
    let label: string;

    if (event.isCorrect) {
      const style: ResolvedCorrectFxStyle =
        pref === 'random'
          ? pickNextRandom(CORRECT_POOL, lastCorrectRef.current)
          : (pref as ResolvedCorrectFxStyle);
      lastCorrectRef.current = style;
      resolved = style;

      const msgs = CORRECT_MESSAGES[style];
      const baseMsg = msgs[event.id % msgs.length];
      label = event.combo && event.combo >= 3 ? `Combo x${event.combo}! ${baseMsg}` : baseMsg;

      if (settings.quizFxSound) {
        playCorrectFxSound(style);
      }
    } else {
      const style: ResolvedWrongFxStyle =
        pref === 'random'
          ? pickNextRandom(WRONG_POOL, lastWrongRef.current)
          : (pref as ResolvedWrongFxStyle);
      lastWrongRef.current = style;
      resolved = style;

      const msgs = WRONG_MESSAGES[style];
      label = msgs[event.id % msgs.length];

      if (settings.quizFxSound) {
        playWrongFxSound(style);
      }
    }

    setActive({
      eventId: event.id,
      isCorrect: event.isCorrect,
      style: resolved,
      label,
      combo: event.combo ?? 0,
    });

    const timer = window.setTimeout(() => {
      setActive((curr) => (curr && curr.eventId === event.id ? null : curr));
    }, 1200);

    return () => window.clearTimeout(timer);
  }, [event, settings.quizCorrectFx, settings.quizWrongFx, settings.quizFxSound]);

  // Deterministic full-screen particle layout per eventId
  const particles = useMemo(() => {
    if (!active) return [];
    const seed = active.eventId * 97 + 13;
    return Array.from({ length: 36 }, (_, i) => {
      const pseudo = ((seed + i * 37) % 100) / 100;
      const pseudo2 = ((seed + i * 53) % 100) / 100;
      const left = 2 + ((i * 2.75 + pseudo * 5.5) % 96);
      const dx = Math.round((pseudo - 0.5) * 220);
      const dyVh = Math.round(68 + pseudo2 * 40);
      const rot = Math.round((pseudo - 0.5) * 960);
      const delayMs = Math.round((i % 8) * 32);
      const size = 9 + (i % 5) * 2.5;
      const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
      return { i, left, dx, dyVh, rot, delayMs, size, color };
    });
  }, [active]);

  if (!active || typeof document === 'undefined') return null;

  return createPortal(
    <div
      key={active.eventId}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[95] h-screen w-screen overflow-hidden select-none"
    >
      {/* ===================== CORRECT EFFECTS ===================== */}
      {active.isCorrect && active.style === 'confetti' && (
        <>
          <div
            className="animate-quiz-screen-fade absolute inset-0"
            style={{
              boxShadow: 'inset 0 0 90px 18px rgba(21, 128, 61, 0.22)',
            }}
          />
          {particles.map((p) => (
            <span
              key={p.i}
              className="animate-quiz-confetti-fall absolute -top-2 rounded-xs"
              style={
                {
                  left: `${p.left}%`,
                  width: `${p.size}px`,
                  height: `${Math.round(p.size * 0.58)}px`,
                  backgroundColor: p.color,
                  animationDelay: `${p.delayMs}ms`,
                  '--confetti-dx': `${p.dx}px`,
                  '--confetti-dy': `${p.dyVh}vh`,
                  '--confetti-rot': `${p.rot}deg`,
                } as CSSProperties
              }
            />
          ))}
          <div className="flex h-full items-start justify-center pt-20">
            <div className="animate-quiz-pop-in flex items-center gap-2.5 rounded-2xl border-2 border-[#15803D]/35 bg-white/95 px-6 py-3.5 shadow-2xl backdrop-blur-xs">
              <span className="text-2xl">🎉</span>
              <span className="text-base font-extrabold text-[#15803D]">{active.label}</span>
            </div>
          </div>
        </>
      )}

      {active.isCorrect && active.style === 'stars' && (
        <>
          <div
            className="animate-quiz-screen-fade absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 25%, rgba(251, 191, 36, 0.24) 0%, rgba(251, 191, 36, 0.08) 45%, transparent 78%)',
              boxShadow: 'inset 0 0 85px 16px rgba(217, 119, 6, 0.22)',
            }}
          />
          {particles.slice(0, 26).map((p) => (
            <span
              key={p.i}
              className="animate-quiz-confetti-fall absolute -top-2 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.7)]"
              style={
                {
                  left: `${p.left}%`,
                  fontSize: `${p.size + 12}px`,
                  animationDelay: `${p.delayMs}ms`,
                  '--confetti-dx': `${p.dx}px`,
                  '--confetti-dy': `${p.dyVh}vh`,
                  '--confetti-rot': `${p.rot}deg`,
                } as CSSProperties
              }
            >
              ✦
            </span>
          ))}
          <div className="flex h-full items-start justify-center pt-20">
            <div className="animate-quiz-pop-in flex items-center gap-2.5 rounded-2xl border-2 border-[#D97706]/45 bg-gradient-to-r from-amber-50 to-yellow-50 px-6 py-3.5 shadow-2xl">
              <span className="text-2xl">⭐</span>
              <span className="text-base font-extrabold text-[#B45309]">{active.label}</span>
            </div>
          </div>
        </>
      )}

      {active.isCorrect && active.style === 'hearts' && (
        <>
          <div
            className="animate-quiz-screen-fade absolute inset-0"
            style={{
              boxShadow: 'inset 0 0 95px 18px rgba(244, 63, 94, 0.22)',
            }}
          />
          {particles.slice(0, 24).map((p) => (
            <span
              key={p.i}
              className="animate-quiz-confetti-fall absolute -top-2 drop-shadow-xs"
              style={
                {
                  left: `${p.left}%`,
                  fontSize: `${p.size + 12}px`,
                  animationDelay: `${p.delayMs}ms`,
                  '--confetti-dx': `${p.dx}px`,
                  '--confetti-dy': `${p.dyVh}vh`,
                  '--confetti-rot': `${Math.round(p.rot * 0.25)}deg`,
                } as CSSProperties
              }
            >
              {p.i % 3 === 0 ? '✨' : '💖'}
            </span>
          ))}
          <div className="flex h-full items-start justify-center pt-20">
            <div className="animate-quiz-pop-in flex items-center gap-2.5 rounded-2xl border-2 border-rose-300 bg-rose-50/95 px-6 py-3.5 shadow-2xl">
              <span className="text-2xl">💖</span>
              <span className="text-base font-extrabold text-rose-700">{active.label}</span>
            </div>
          </div>
        </>
      )}

      {active.isCorrect && active.style === 'trophy' && (
        <>
          <div
            className="animate-quiz-screen-fade absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 22%, rgba(250, 204, 21, 0.28) 0%, rgba(16, 185, 129, 0.12) 48%, transparent 80%)',
              boxShadow: 'inset 0 0 95px 20px rgba(217, 119, 6, 0.26)',
            }}
          />
          {particles.slice(0, 24).map((p) => (
            <span
              key={p.i}
              className="animate-quiz-confetti-fall absolute -top-2 drop-shadow-xs"
              style={
                {
                  left: `${p.left}%`,
                  fontSize: `${p.size + 10}px`,
                  animationDelay: `${p.delayMs}ms`,
                  '--confetti-dx': `${p.dx}px`,
                  '--confetti-dy': `${p.dyVh}vh`,
                  '--confetti-rot': `${p.rot}deg`,
                } as CSSProperties
              }
            >
              {p.i % 4 === 0 ? '🏆' : '✨'}
            </span>
          ))}
          <div className="flex h-full items-start justify-center pt-16">
            <div className="animate-quiz-pop-in flex items-center gap-3 rounded-2xl border-2 border-[#D97706]/55 bg-gradient-to-r from-amber-50 via-white to-emerald-50 px-6 py-3.5 shadow-2xl">
              <span className="animate-quiz-mascot-bounce inline-block text-3xl">🏆</span>
              <div>
                <p className="text-base font-extrabold text-[#15803D]">{active.label}</p>
                {active.combo >= 2 && (
                  <p className="text-xs font-bold text-[#B45309]">
                    Chuỗi {active.combo} câu đúng liên tiếp!
                  </p>
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {/* ===================== WRONG EFFECTS ===================== */}
      {!active.isCorrect && active.style === 'lightning' && (
        <>
          {/* Full-screen storm flash */}
          <div className="animate-quiz-lightning-flash absolute inset-0 bg-gradient-to-b from-indigo-100/85 via-violet-300/45 to-slate-950/45" />

          {/* Main full-height jagged SVG lightning bolt */}
          <svg
            viewBox="0 0 220 380"
            className="animate-quiz-lightning-flash absolute top-0 left-1/2 h-[92vh] w-auto -translate-x-1/2 drop-shadow-[0_0_28px_rgba(167,139,250,0.95)]"
            fill="none"
          >
            <path
              d="M128 0 L72 135 L118 135 L58 262 L106 262 L78 380 L166 218 L114 218 L168 96 L122 96 Z"
              fill="#FEF08A"
              stroke="#7C3AED"
              strokeWidth="5"
              strokeLinejoin="round"
            />
          </svg>

          {/* Secondary left & right electric streaks */}
          <svg
            viewBox="0 0 120 260"
            className="animate-quiz-lightning-flash absolute top-0 left-[18%] h-[62vh] w-auto opacity-65 drop-shadow-[0_0_18px_rgba(167,139,250,0.85)]"
            fill="none"
          >
            <path
              d="M72 0 L34 96 L64 96 L22 198 L58 198 L38 260 L98 148 L64 148 L96 64 L66 64 Z"
              fill="#FEF08A"
              stroke="#8B5CF6"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          </svg>
          <svg
            viewBox="0 0 120 260"
            className="animate-quiz-lightning-flash absolute top-0 right-[18%] h-[58vh] w-auto opacity-65 drop-shadow-[0_0_18px_rgba(167,139,250,0.85)]"
            fill="none"
          >
            <path
              d="M48 0 L86 96 L56 96 L98 198 L62 198 L82 260 L22 148 L56 148 L24 64 L54 64 Z"
              fill="#FEF08A"
              stroke="#8B5CF6"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          </svg>

          <div className="flex h-full items-start justify-center pt-20">
            <div className="animate-quiz-shake flex items-center gap-2.5 rounded-2xl border-2 border-violet-500 bg-slate-900/92 px-6 py-3.5 text-white shadow-2xl">
              <span className="text-2xl">⚡</span>
              <span className="text-base font-extrabold tracking-wide text-amber-300">
                {active.label}
              </span>
            </div>
          </div>
        </>
      )}

      {!active.isCorrect && active.style === 'warning' && (
        <>
          {/* Full-screen edge-to-edge emergency red strobe frame */}
          <div className="animate-quiz-warning-strobe absolute inset-0 border-[10px] border-red-600/75 bg-red-600/10" />
          <div className="flex h-full items-start justify-center pt-20">
            <div className="animate-quiz-shake flex items-center gap-2.5 rounded-2xl border-2 border-red-600 bg-red-600 px-6 py-3.5 text-white shadow-2xl">
              <span className="text-2xl">⚠️</span>
              <span className="text-base font-black tracking-wider uppercase">{active.label}</span>
            </div>
          </div>
        </>
      )}

      {!active.isCorrect && active.style === 'explosion' && (
        <>
          {/* Full-screen shockwave radial flash + expanding ring */}
          <div className="animate-quiz-lightning-flash absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(251,146,60,0.52)_0%,rgba(220,38,38,0.28)_48%,rgba(153,27,27,0.16)_100%)]" />
          <div className="animate-quiz-shockwave absolute top-1/2 left-1/2 h-[65vmin] w-[65vmin] rounded-full border-[10px] border-orange-400/75 shadow-[0_0_60px_rgba(249,115,22,0.75)]" />
          {particles.slice(0, 22).map((p) => (
            <span
              key={p.i}
              className="animate-quiz-confetti-fall absolute top-8 drop-shadow-xs"
              style={
                {
                  left: `${p.left}%`,
                  fontSize: `${p.size + 10}px`,
                  animationDelay: `${Math.round(p.delayMs * 0.5)}ms`,
                  '--confetti-dx': `${p.dx}px`,
                  '--confetti-dy': `${p.dyVh}vh`,
                  '--confetti-rot': `${p.rot}deg`,
                } as CSSProperties
              }
            >
              {p.i % 3 === 0 ? '🔥' : '💥'}
            </span>
          ))}
          <div className="flex h-full items-start justify-center pt-16">
            <div className="animate-quiz-shake relative flex items-center justify-center">
              <svg viewBox="0 0 260 150" className="h-40 w-72 drop-shadow-2xl">
                <polygon
                  points="130,6 154,36 196,18 188,56 244,62 204,92 232,130 176,118 156,146 130,122 104,146 84,118 28,130 56,92 16,62 72,56 64,18 106,36"
                  fill="#F97316"
                  stroke="#B91C1C"
                  strokeWidth="6"
                  strokeLinejoin="round"
                />
                <polygon
                  points="130,22 148,46 182,34 176,62 218,68 188,90 206,118 164,108 148,130 130,112 112,130 96,108 54,118 72,90 42,68 84,62 78,34 112,46"
                  fill="#FDE047"
                />
              </svg>
              <div className="absolute flex flex-col items-center text-center">
                <span className="text-2xl leading-none">💥</span>
                <span className="mt-1 text-sm font-black tracking-tight text-[#991B1B]">
                  {active.label}
                </span>
              </div>
            </div>
          </div>
        </>
      )}

      {!active.isCorrect && active.style === 'freeze' && (
        <>
          {/* Full-screen icy blue frost vignette locked edge-to-edge */}
          <div
            className="animate-quiz-screen-fade absolute inset-0 bg-sky-200/18"
            style={{
              boxShadow:
                'inset 0 0 120px 30px rgba(56, 189, 248, 0.62), inset 0 0 26px 6px rgba(186, 230, 253, 0.9)',
            }}
          />
          {particles.slice(0, 24).map((p) => (
            <span
              key={p.i}
              className="animate-quiz-confetti-fall absolute -top-2 text-sky-400 drop-shadow-[0_0_8px_rgba(56,189,248,0.75)]"
              style={
                {
                  left: `${p.left}%`,
                  fontSize: `${p.size + 12}px`,
                  animationDelay: `${p.delayMs}ms`,
                  '--confetti-dx': `${Math.round(p.dx * 0.55)}px`,
                  '--confetti-dy': `${p.dyVh}vh`,
                  '--confetti-rot': `${p.rot}deg`,
                } as CSSProperties
              }
            >
              ❄️
            </span>
          ))}
          <div className="flex h-full items-start justify-center pt-20">
            <div className="animate-quiz-shake flex items-center gap-2.5 rounded-2xl border-2 border-sky-400 bg-sky-50/95 px-6 py-3.5 shadow-2xl">
              <span className="text-2xl">🥶</span>
              <span className="text-base font-extrabold text-sky-800">{active.label}</span>
            </div>
          </div>
        </>
      )}

      {!active.isCorrect && active.style === 'shake' && (
        <>
          <div
            className="animate-quiz-screen-fade absolute inset-0"
            style={{
              boxShadow: 'inset 0 0 100px 22px rgba(200, 62, 55, 0.34)',
            }}
          />
          <div className="animate-quiz-shockwave absolute top-1/2 left-1/2 h-[55vmin] w-[55vmin] rounded-full border-8 border-[#C83E37]/45" />
          <div className="flex h-full items-start justify-center pt-20">
            <div className="animate-quiz-shake flex items-center gap-2.5 rounded-2xl border-2 border-[#C83E37] bg-white/95 px-6 py-3.5 shadow-2xl">
              <span className="text-2xl">😵‍💫</span>
              <span className="text-base font-extrabold text-[#C83E37]">{active.label}</span>
              <span className="text-xl">💫</span>
            </div>
          </div>
        </>
      )}
    </div>,
    document.body,
  );
}
