import type { SeasonalEventId } from '../../config/seasonalConfig';

export interface SeasonalLogoProps {
  season?: SeasonalEventId | null;
  inkWash?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_MAP: Record<
  NonNullable<SeasonalLogoProps['size']>,
  { box: string; radius: string; glyph: string }
> = {
  sm: { box: 'w-8 h-8', radius: 'rounded-lg', glyph: 'text-base' },
  md: { box: 'w-9 h-9', radius: 'rounded-lg', glyph: 'text-lg' },
  lg: { box: 'w-12 h-12', radius: 'rounded-xl', glyph: 'text-2xl' },
  xl: { box: 'w-20 h-20', radius: 'rounded-2xl', glyph: 'text-4xl' },
};

export default function SeasonalLogo({
  season = null,
  inkWash = false,
  size = 'md',
  className = '',
}: SeasonalLogoProps) {
  const { box, radius, glyph } = SIZE_MAP[size];

  if (season === 'christmas') {
    return (
      <span
        className={`relative inline-flex items-center justify-center shrink-0 overflow-visible select-none ${box} ${className}`}
      >
        {/* Festive crimson-pine seal */}
        <span
          className={`relative flex h-full w-full items-center justify-center ${radius} bg-gradient-to-br from-[#C8282B] via-[#B41F24] to-[#165B33] ring-1 ring-[#FDE68A]/55 shadow-md shadow-[#991B1B]/25`}
        >
          {/* Subtle snow sparkle dots */}
          <svg
            viewBox="0 0 36 36"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <circle cx="7" cy="8" r="1.3" fill="#FFFFFF" opacity="0.85" />
            <circle cx="11.5" cy="5.5" r="0.8" fill="#FEF3C7" opacity="0.75" />
            <circle cx="29" cy="27" r="1.1" fill="#FFFFFF" opacity="0.7" />
          </svg>
          <span
            className={`font-kai font-bold leading-none text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.3)] ${glyph}`}
          >
            学
          </span>
        </span>

        {/* Tilted Santa hat perched on top-right corner */}
        <svg
          viewBox="0 0 40 36"
          aria-hidden="true"
          className="pointer-events-none absolute -top-[34%] -right-[26%] w-[78%] h-[72%] overflow-visible drop-shadow-[0_1px_2px_rgba(0,0,0,0.28)]"
        >
          {/* Red cap */}
          <path
            d="M6 21 C8 9, 20 3, 32 10 C28 12, 26 16, 28 21 L24 23 C18 19, 12 20, 6 21 Z"
            fill="#DC2626"
            stroke="#991B1B"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          {/* Cap highlight */}
          <path
            d="M11 16 C14 10, 20 8, 25 10"
            fill="none"
            stroke="#FCA5A5"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* White fur trim */}
          <path
            d="M4 21 C9 17.5, 19 18.5, 25 23.5 C26.2 24.5, 25.5 26.8, 23.6 26.8 C18.5 24, 10.5 23.5, 4.8 24.6 C3.2 24.8, 2.7 22, 4 21 Z"
            fill="#FFFFFF"
            stroke="#E5E7EB"
            strokeWidth="0.8"
          />
          {/* Fluffy pom-pom */}
          <circle
            cx="33.5"
            cy="12.5"
            r="4.2"
            fill="#FFFFFF"
            stroke="#E5E7EB"
            strokeWidth="0.9"
          />
        </svg>

        {/* Tiny holly leaf + red berries on bottom-left corner */}
        <svg
          viewBox="0 0 28 28"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[16%] -left-[16%] w-[46%] h-[46%] overflow-visible drop-shadow-[0_1px_1px_rgba(0,0,0,0.25)]"
        >
          <path
            d="M13 15 C8 11, 3 13, 3 17 C6 17, 7 20, 11 19 Z"
            fill="#15803D"
            stroke="#14532D"
            strokeWidth="0.9"
          />
          <path
            d="M14 16 C16 10, 21 10, 23 14 C20 15, 20 19, 16 20 Z"
            fill="#16A34A"
            stroke="#14532D"
            strokeWidth="0.9"
          />
          <circle cx="12.5" cy="17.2" r="2.3" fill="#EF4444" />
          <circle cx="15.8" cy="18.6" r="2.1" fill="#DC2626" />
          <circle cx="12" cy="16.5" r="0.6" fill="#FEE2E2" />
        </svg>
      </span>
    );
  }

  if (season === 'new-year') {
    return (
      <span
        className={`relative inline-flex items-center justify-center shrink-0 overflow-visible select-none ${box} ${className}`}
      >
        {/* Royal midnight-gold & crimson seal */}
        <span
          className={`relative flex h-full w-full items-center justify-center ${radius} bg-gradient-to-br from-[#1E1B4B] via-[#3B0F30] to-[#881337] ring-2 ring-[#F59E0B]/85 shadow-md shadow-[#F59E0B]/25`}
        >
          {/* Inner gold hairline */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-[2px] ${radius} border border-[#FDE68A]/35`}
          />
          <span
            className={`font-kai font-bold leading-none text-[#FEF3C7] drop-shadow-[0_1px_3px_rgba(245,158,11,0.55)] ${glyph}`}
          >
            学
          </span>
        </span>

        {/* Golden starburst fireworks crown on top */}
        <svg
          viewBox="0 0 48 24"
          aria-hidden="true"
          className="pointer-events-none absolute -top-[34%] left-1/2 -translate-x-1/2 w-[96%] h-[50%] overflow-visible drop-shadow-[0_1px_2px_rgba(245,158,11,0.5)]"
        >
          {/* Central starburst */}
          <g stroke="#FBBF24" strokeLinecap="round" strokeWidth="1.5">
            <line x1="24" y1="3" x2="24" y2="11" />
            <line x1="17" y1="6" x2="21.5" y2="12" />
            <line x1="31" y1="6" x2="26.5" y2="12" />
            <line x1="14" y1="12" x2="19.5" y2="14" />
            <line x1="34" y1="12" x2="28.5" y2="14" />
          </g>
          <circle cx="24" cy="13" r="2.2" fill="#FEF3C7" />
          {/* Side firework dots */}
          <circle cx="11" cy="9" r="1.4" fill="#FDE68A" />
          <circle cx="37" cy="9" r="1.4" fill="#FDE68A" />
          <circle cx="17" cy="4.5" r="1.1" fill="#F59E0B" />
          <circle cx="31" cy="4.5" r="1.1" fill="#F59E0B" />
          {/* Crown arc */}
          <path
            d="M12 18 Q24 13.5 36 18"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>

        {/* Subtle corner sparkle stars */}
        <svg
          viewBox="0 0 18 18"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[14%] -right-[14%] w-[36%] h-[36%] overflow-visible"
        >
          <path
            d="M9 1 L10.8 7.2 L17 9 L10.8 10.8 L9 17 L7.2 10.8 L1 9 L7.2 7.2 Z"
            fill="#FDE68A"
            stroke="#D97706"
            strokeWidth="0.6"
          />
        </svg>
      </span>
    );
  }

  if (season === 'lunar-new-year') {
    return (
      <span
        className={`relative inline-flex items-center justify-center shrink-0 overflow-visible select-none ${box} ${className}`}
      >
        {/* Imperial red lantern-accented seal */}
        <span
          className={`relative flex h-full w-full items-center justify-center ${radius} bg-gradient-to-br from-[#DC2626] via-[#B91C1C] to-[#7F1D1D] ring-2 ring-[#FBBF24]/90 shadow-md shadow-[#B91C1C]/30`}
        >
          {/* Auspicious gold corner trim */}
          <svg
            viewBox="0 0 36 36"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <path
              d="M4 11 V5.5 Q5.5 4 11 4"
              fill="none"
              stroke="#FDE68A"
              strokeWidth="1.3"
              strokeLinecap="round"
              opacity="0.85"
            />
            <path
              d="M32 25 V30.5 Q30.5 32 25 32"
              fill="none"
              stroke="#FDE68A"
              strokeWidth="1.3"
              strokeLinecap="round"
              opacity="0.85"
            />
          </svg>
          <span
            className={`font-kai font-bold leading-none text-[#FEF9C3] drop-shadow-[0_1px_2px_rgba(127,29,29,0.6)] ${glyph}`}
          >
            学
          </span>
        </span>

        {/* Delicate pink peach blossom on top-right corner */}
        <svg
          viewBox="0 0 28 28"
          aria-hidden="true"
          className="pointer-events-none absolute -top-[20%] -right-[20%] w-[52%] h-[52%] overflow-visible drop-shadow-[0_1px_2px_rgba(0,0,0,0.22)]"
        >
          <g fill="#FBCFE8" stroke="#EC4899" strokeWidth="0.7">
            <circle cx="14" cy="7.5" r="4.1" />
            <circle cx="20.2" cy="12" r="4.1" />
            <circle cx="17.8" cy="19.2" r="4.1" />
            <circle cx="10.2" cy="19.2" r="4.1" />
            <circle cx="7.8" cy="12" r="4.1" />
          </g>
          <circle cx="14" cy="14" r="2.6" fill="#FDE047" />
          <circle cx="13.2" cy="13.2" r="0.7" fill="#DC2626" />
          <circle cx="15" cy="14.5" r="0.6" fill="#DC2626" />
        </svg>

        {/* Tiny hanging gold tassel at bottom */}
        <svg
          viewBox="0 0 20 20"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[30%] left-1/2 -translate-x-1/2 w-[38%] h-[36%] overflow-visible"
        >
          <rect x="8.5" y="0" width="3" height="3.5" rx="1" fill="#F59E0B" />
          <circle cx="10" cy="5.2" r="2.1" fill="#FBBF24" stroke="#B45309" strokeWidth="0.7" />
          <path
            d="M8.4 7 L7 16 M10 7.2 L10 17.5 M11.6 7 L13 16"
            stroke="#FBBF24"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      </span>
    );
  }

  if (!season && inkWash) {
    return (
      <span
        className={`relative inline-flex items-center justify-center shrink-0 overflow-visible select-none ${box} ${className}`}
      >
        {/* Soft diffused ink-wash halo aura behind stone seal */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[18%] rounded-full bg-[radial-gradient(circle,rgba(27,25,23,0.20)_0%,rgba(27,25,23,0.06)_54%,transparent_78%)] blur-[2px]"
        />

        {/* Carved cinnabar stone seal (Ấn triện Thủy Mặc) */}
        <span
          className={`relative flex h-full w-full items-center justify-center ${radius} bg-gradient-to-br from-[#C43B31] via-[#B8332A] to-[#98261E] ring-1 ring-[#7E1F18]/50 shadow-sm shadow-[#1B1917]/20`}
        >
          {/* Organic stone-carved double inner border */}
          <svg
            viewBox="0 0 36 36"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {/* Outer carved groove */}
            <path
              d="M4.2 5.2 Q18 3.6 31.8 4.9 Q32.4 18 31.6 31.2 Q18 32.3 4.6 31.4 Q3.7 18 4.2 5.2 Z"
              fill="none"
              stroke="#FAF6EE"
              strokeWidth="1.05"
              strokeOpacity="0.62"
            />
            {/* Inner stone hairline with gentle chisel breaks */}
            <path
              d="M6.8 7.5 Q18 6.6 29.2 7.4 M29.3 9.2 Q29.7 18 29.1 28.6 M27.5 29.1 Q18 29.6 7.4 28.9 M6.9 27.1 Q6.5 18 7.0 9.4"
              fill="none"
              stroke="#FAF6EE"
              strokeWidth="0.7"
              strokeLinecap="round"
              strokeOpacity="0.42"
            />
            {/* Subtle aged-stone vermilion specks */}
            <circle cx="8.2" cy="8.4" r="0.65" fill="#FAF6EE" opacity="0.35" />
            <circle cx="28.1" cy="27.8" r="0.6" fill="#FAF6EE" opacity="0.3" />
          </svg>

          <span
            className={`font-kai font-bold leading-none text-[#FAF6EE] drop-shadow-[0_1px_1px_rgba(68,14,10,0.38)] ${glyph}`}
          >
            学
          </span>
        </span>
      </span>
    );
  }

  // Default classic cinnabar seal
  return (
    <span
      className={`relative inline-flex items-center justify-center shrink-0 overflow-visible select-none ${box} ${className}`}
    >
      <span
        className={`flex h-full w-full items-center justify-center ${radius} bg-[#C83E37] text-white shadow-sm`}
      >
        <span className={`font-kai font-bold leading-none ${glyph}`}>学</span>
      </span>
    </span>
  );
}
