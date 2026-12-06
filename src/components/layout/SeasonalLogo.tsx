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
    const chopSizeClass =
      size === 'xl'
        ? 'w-6 h-6 -bottom-1 -right-1'
        : size === 'lg'
          ? 'w-4 h-4 -bottom-0.5 -right-0.5'
          : size === 'md'
            ? 'w-3.5 h-3.5 -bottom-[2px] -right-[2px]'
            : 'w-3 h-3 -bottom-[2px] -right-[2px]';

    const inkGlyphClass =
      size === 'xl'
        ? 'text-[40px]'
        : size === 'lg'
          ? 'text-[23px]'
          : size === 'md'
            ? 'text-[17px]'
            : 'text-[15px]';

    return (
      <span
        className={`relative inline-flex items-center justify-center shrink-0 overflow-visible select-none ${box} ${className}`}
      >
        {/* Warm luminous Xuan paper badge with calligraphic black-ink Enso circle */}
        <span
          className={`relative flex h-full w-full items-center justify-center ${radius} bg-gradient-to-br from-[#FCF9F2] via-[#F7F3E9] to-[#EDE5D3] ring-1 ring-[#1F1E1C]/18 shadow-[0_2px_8px_rgba(24,23,22,0.12)]`}
        >
          {/* Delicate misty charcoal ink-wash aura behind character */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[14%] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(24, 23, 22, 0.14) 0%, rgba(44, 42, 39, 0.06) 52%, transparent 76%)',
            }}
          />

          {/* Hand-drawn organic black-ink Enso brush circle SVG */}
          <svg
            viewBox="0 0 48 48"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {/* Soft diluted outer ink-wash halo arc */}
            <path
              d="M12.2 10.6 C19.4 4.2 31.8 4.8 38.2 12.2 C44.2 19.2 43.8 31.2 36.8 37.8 C29.6 44.4 17.6 44.2 10.8 37.2 C4.4 30.6 4.4 18.6 10.8 12.2"
              fill="none"
              stroke="#1F1E1C"
              strokeWidth="4.6"
              strokeLinecap="round"
              opacity="0.11"
            />
            {/* Main expressive tapered Enso brush sweep */}
            <path
              d="M11.6 11.4 C17.8 5.2 29.8 4.4 37.2 10.8 C43.4 16.2 44.4 27.6 38.8 35.4 C33.2 43.2 20.8 44.8 12.4 39.2 C5.2 34.4 3.4 23.6 7.4 15.6 C8.4 13.6 9.8 12.2 11.4 11.6 C10.4 13.6 9.4 15.8 8.9 18.2 C7.4 25.0 9.6 32.8 15.2 36.6 C22.0 41.2 31.8 39.8 36.4 33.4 C40.8 27.2 40.0 17.6 34.6 13.0 C28.6 7.8 18.8 8.2 13.2 13.0 C12.2 13.8 10.8 12.2 11.6 11.4 Z"
              fill="#1F1E1C"
              opacity="0.9"
            />
            {/* Dry-brush feibai accent stroke along upper-right opening */}
            <path
              d="M14.2 9.4 C21.2 5.4 31.0 6.2 36.8 11.6"
              fill="none"
              stroke="#1F1E1C"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeDasharray="11 3 5 2"
              opacity="0.48"
            />
            {/* Secondary inner wet-ink whisper */}
            <path
              d="M39.4 25.4 C39.0 32.6 33.2 38.8 25.4 39.8"
              fill="none"
              stroke="#2C2A27"
              strokeWidth="1.0"
              strokeLinecap="round"
              opacity="0.34"
            />
          </svg>

          {/* Expressive pine-soot black calligraphy character 学 */}
          <span
            className={`relative z-10 font-kai font-bold leading-none text-[#181716] -translate-y-[0.5px] ${inkGlyphClass}`}
          >
            学
          </span>
        </span>

        {/* Miniature traditional vermilion artist chop seal (印) perched at bottom-right */}
        <svg
          viewBox="0 0 20 20"
          aria-hidden="true"
          className={`pointer-events-none absolute z-20 rounded-[3px] shadow-[0_1px_2px_rgba(24,23,22,0.28)] ring-[1.5px] ring-[#F7F3E9] ${chopSizeClass}`}
        >
          <rect x="0" y="0" width="20" height="20" rx="3" fill="#B8332A" />
          <rect
            x="2"
            y="2"
            width="16"
            height="16"
            rx="1.6"
            fill="none"
            stroke="#FAF6EE"
            strokeWidth="0.95"
            strokeOpacity="0.65"
          />
          <text
            x="10"
            y="14.2"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="700"
            fill="#FAF6EE"
            fontFamily="'KaiTi', 'STKaiti', 'BiauKai', serif"
          >
            印
          </text>
        </svg>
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
