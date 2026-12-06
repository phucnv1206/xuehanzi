import { useId } from 'react';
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

const SNOWFLAKE_ANGLES = [0, 60, 120, 180, 240, 300] as const;
const MAI_PETAL_ANGLES = [0, 72, 144, 216, 288] as const;
const MAI_STAMEN_ANGLES = [18, 54, 90, 126, 162, 198, 234, 270, 306, 342] as const;

export default function SeasonalLogo({
  season = null,
  inkWash = false,
  size = 'md',
  className = '',
}: SeasonalLogoProps) {
  const uid = useId().replace(/:/g, '');
  const { box, radius, glyph } = SIZE_MAP[size];

  if (season === 'christmas') {
    const flakeGlyphClass =
      size === 'xl'
        ? 'text-[34px]'
        : size === 'lg'
          ? 'text-[20px]'
          : size === 'md'
            ? 'text-[15px]'
            : 'text-[13px]';

    const iceGradId = `xhz-flake-ice-${uid}`;
    const coreGradId = `xhz-flake-core-${uid}`;
    const armGradId = `xhz-flake-arm-${uid}`;

    return (
      <span
        className={`relative inline-flex items-center justify-center shrink-0 overflow-visible select-none ${box} ${className}`}
      >
        {/* Pure 6-pointed crystalline star snowflake SVG silhouette (NO square box) */}
        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible drop-shadow-[0_2px_5px_rgba(14,116,144,0.28)]"
        >
          <defs>
            <linearGradient id={armGradId} x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="48%" stopColor="#E0F2FE" />
              <stop offset="100%" stopColor="#7DD3FC" />
            </linearGradient>
            <radialGradient id={coreGradId} cx="42%" cy="34%" r="68%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="52%" stopColor="#E0F2FE" />
              <stop offset="86%" stopColor="#BAE6FD" />
              <stop offset="100%" stopColor="#7DD3FC" />
            </radialGradient>
            <linearGradient id={iceGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#0369A1" />
            </linearGradient>
          </defs>

          {/* 6 symmetric faceted crystalline snowflake arms */}
          {SNOWFLAKE_ANGLES.map((angle) => (
            <g key={angle} transform={`rotate(${angle} 50 50)`}>
              {/* Outer faceted crystal spear */}
              <polygon
                points="50,3 54.8,14 52.6,31 50,36 47.4,31 45.2,14"
                fill={`url(#${armGradId})`}
                stroke="#0284C7"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
              {/* Bright left crystal bevel facet */}
              <polygon
                points="50,4.8 47.2,14.2 48.6,30 50,34"
                fill="#FFFFFF"
                opacity="0.82"
              />
              {/* Upper frost V-chevron branches */}
              <path
                d="M50,15.5 L41.5,11.2 M50,15.5 L58.5,11.2"
                fill="none"
                stroke="#0284C7"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <path
                d="M50,15.5 L41.5,11.2 M50,15.5 L58.5,11.2"
                fill="none"
                stroke="#F0F9FF"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              {/* Lower frost V-chevron branches */}
              <path
                d="M50,24.5 L39.5,19.5 M50,24.5 L60.5,19.5"
                fill="none"
                stroke="#0284C7"
                strokeWidth="2.9"
                strokeLinecap="round"
              />
              <path
                d="M50,24.5 L39.5,19.5 M50,24.5 L60.5,19.5"
                fill="none"
                stroke="#E0F2FE"
                strokeWidth="1.55"
                strokeLinecap="round"
              />
              {/* Tiny crystal sparkle diamond at branch tip */}
              <polygon
                points="50,1.2 51.6,3.4 50,5.6 48.4,3.4"
                fill="#FFFFFF"
                opacity="0.95"
              />
            </g>
          ))}

          {/* Inter-arm frosted crystal starburst webbing */}
          <polygon
            points="50,25 57.5,37 71.6,37.5 64.5,50 71.6,62.5 57.5,63 50,75 42.5,63 28.4,62.5 35.5,50 28.4,37.5 42.5,37"
            fill="#E0F2FE"
            fillOpacity="0.72"
            stroke="#38BDF8"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />

          {/* Central hexagonal frosted ice crystal medallion */}
          <polygon
            points="50,26 70.8,38 70.8,62 50,74 29.2,62 29.2,38"
            fill={`url(#${coreGradId})`}
            stroke={`url(#${iceGradId})`}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Inner icy frost bevel highlight */}
          <polygon
            points="50,30 67.3,40 67.3,60 50,70 32.7,60 32.7,40"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.35"
            strokeOpacity="0.9"
            strokeLinejoin="round"
          />
        </svg>

        {/* Frozen icy calligraphy 学 centered inside the 6-pointed snowflake */}
        <span
          className={`relative z-10 font-kai font-bold leading-none text-[#0369A1] -translate-y-[0.5px] ${flakeGlyphClass}`}
          style={{
            textShadow:
              '0 0 4px rgba(255, 255, 255, 0.98), 0 1px 1px rgba(186, 230, 253, 0.95)',
          }}
        >
          学
        </span>
      </span>
    );
  }

  if (season === 'new-year' || season === 'lunar-new-year') {
    const isLunar = season === 'lunar-new-year';
    const maiGlyphClass =
      size === 'xl'
        ? 'text-[34px]'
        : size === 'lg'
          ? 'text-[20px]'
          : size === 'md'
            ? 'text-[15px]'
            : 'text-[13px]';

    const petalGradId = `xhz-mai-petal-${uid}`;
    const heartGradId = `xhz-mai-heart-${uid}`;

    return (
      <span
        className={`relative inline-flex items-center justify-center shrink-0 overflow-visible select-none ${box} ${className}`}
      >
        {/* Pure 5-petal blooming golden mai flower SVG silhouette (NO square box) */}
        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible drop-shadow-[0_2px_5px_rgba(180,83,9,0.28)]"
        >
          <defs>
            <radialGradient id={petalGradId} cx="50%" cy="62%" r="60%">
              <stop offset="0%" stopColor="#FFFDF2" />
              <stop offset="48%" stopColor={isLunar ? '#FEF08A' : '#FEF3C7'} />
              <stop offset="84%" stopColor={isLunar ? '#F59E0B' : '#FACC15'} />
              <stop offset="100%" stopColor={isLunar ? '#DC2626' : '#EAB308'} />
            </radialGradient>
            <radialGradient id={heartGradId} cx="46%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#FFFBEB" />
              <stop offset="68%" stopColor={isLunar ? '#FDE68A' : '#FEF3C7'} />
              <stop offset="100%" stopColor={isLunar ? '#F59E0B' : '#FACC15'} />
            </radialGradient>
          </defs>

          {/* Five lush overlapping rounded golden-ivory petals */}
          {MAI_PETAL_ANGLES.map((angle) => (
            <g key={angle} transform={`rotate(${angle} 50 50)`}>
              <path
                d="M50,47 C36,41 28,23 35.5,12.5 C41,4.8 59,4.8 64.5,12.5 C72,23 64,41 50,47 Z"
                fill={`url(#${petalGradId})`}
                stroke={isLunar ? '#B91C1C' : '#D97706'}
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              {/* Soft ivory-sunlit petal sheen */}
              <path
                d="M50,39 C43,32 40,21 44.5,15 C47.5,11.2 52.5,11.2 55.5,15 C60,21 57,32 50,39 Z"
                fill="#FFFFFF"
                opacity="0.34"
              />
              {/* Delicate golden petal vein */}
              <path
                d="M50,42 L50,20"
                fill="none"
                stroke={isLunar ? '#DC2626' : '#D97706'}
                strokeWidth="0.9"
                strokeLinecap="round"
                opacity="0.28"
              />
            </g>
          ))}

          {/* Warm golden stamen halo ring */}
          <circle
            cx="50"
            cy="50"
            r="23.5"
            fill={`url(#${heartGradId})`}
            stroke={isLunar ? '#DC2626' : '#D97706'}
            strokeWidth="1.4"
            strokeOpacity="0.72"
          />

          {/* Delicate radiating golden/vermilion stamen dots around the heart */}
          {MAI_STAMEN_ANGLES.map((angle) => (
            <g key={angle} transform={`rotate(${angle} 50 50)`}>
              <line
                x1="50"
                y1="30"
                x2="50"
                y2="24.5"
                stroke={isLunar ? '#B91C1C' : '#D97706'}
                strokeWidth="1.15"
                strokeLinecap="round"
                opacity="0.72"
              />
              <circle
                cx="50"
                cy="23.2"
                r="1.9"
                fill={isLunar ? '#EF4444' : '#F59E0B'}
                stroke="#FFFBEB"
                strokeWidth="0.55"
              />
            </g>
          ))}
        </svg>

        {/* Crisp calligraphy 学 in the heart of the golden mai blossom */}
        <span
          className={`relative z-10 font-kai font-bold leading-none -translate-y-[0.5px] ${
            isLunar ? 'text-[#991B1B]' : 'text-[#A62B1F]'
          } ${maiGlyphClass}`}
          style={{
            textShadow: '0 0 4px rgba(255, 251, 235, 0.95)',
          }}
        >
          学
        </span>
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
