export default function InkWashBackdrop({ active }: { active: boolean }) {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed pointer-events-none inset-0 overflow-hidden z-0 select-none"
    >
      {/* 1. Subtle Xuan paper fiber grain */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.042] mix-blend-multiply"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="xhz-xuan-paper-grain" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.72"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>
        <rect width="100%" height="100%" filter="url(#xhz-xuan-paper-grain)" />
      </svg>

      {/* 2. Ultra-delicate diffused ink-wash clouds (top-left & top-right) */}
      <svg
        viewBox="0 0 1440 520"
        preserveAspectRatio="xMidYMin slice"
        className="absolute top-0 inset-x-0 w-full h-[48vh] min-h-[260px] max-h-[520px]"
      >
        <defs>
          <radialGradient id="xhz-cloud-tl" cx="38%" cy="35%" r="58%">
            <stop offset="0%" stopColor="#1B1917" stopOpacity="0.105" />
            <stop offset="48%" stopColor="#3F3E3A" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#3F3E3A" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="xhz-cloud-tr" cx="62%" cy="34%" r="54%">
            <stop offset="0%" stopColor="#26282B" stopOpacity="0.085" />
            <stop offset="50%" stopColor="#4B4D50" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#4B4D50" stopOpacity="0" />
          </radialGradient>
          <filter id="xhz-ink-cloud-blur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="24" />
          </filter>
        </defs>

        <g filter="url(#xhz-ink-cloud-blur)">
          {/* Top-left organic ink-mist cloud */}
          <path
            d="M-60,-20 C90,-10 250,15 360,72 C455,120 420,210 290,224 C170,236 60,210 -60,245 Z"
            fill="url(#xhz-cloud-tl)"
          />
          <ellipse cx="145" cy="96" rx="190" ry="74" fill="url(#xhz-cloud-tl)" opacity="0.7" />

          {/* Top-right delicate ink-mist cloud */}
          <path
            d="M1500,-15 C1355,-5 1215,24 1110,82 C1025,130 1055,204 1175,212 C1290,220 1395,186 1500,220 Z"
            fill="url(#xhz-cloud-tr)"
          />
          <ellipse cx="1295" cy="110" rx="170" ry="66" fill="url(#xhz-cloud-tr)" opacity="0.65" />
        </g>
      </svg>

      {/* 3. Layered minimalist Shan-Shui ink mountains along bottom 140px */}
      <div className="absolute bottom-0 inset-x-0 h-[144px] w-full">
        <svg
          viewBox="0 0 1440 144"
          preserveAspectRatio="none"
          className="h-full w-full block"
        >
          <defs>
            <linearGradient id="xhz-mt-far" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B3D40" stopOpacity="0.11" />
              <stop offset="68%" stopColor="#3B3D40" stopOpacity="0.045" />
              <stop offset="100%" stopColor="#F3EEE3" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="xhz-mt-mid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#262523" stopOpacity="0.135" />
              <stop offset="72%" stopColor="#262523" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#F3EEE3" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="xhz-mt-near" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B1917" stopOpacity="0.12" />
              <stop offset="85%" stopColor="#1B1917" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#1B1917" stopOpacity="0.01" />
            </linearGradient>
            <linearGradient id="xhz-mt-mist" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#F3EEE3" stopOpacity="0" />
              <stop offset="28%" stopColor="#FAF7F0" stopOpacity="0.62" />
              <stop offset="56%" stopColor="#FAF7F0" stopOpacity="0.34" />
              <stop offset="82%" stopColor="#FAF7F0" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#F3EEE3" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Far misty peaks */}
          <path
            d="M0,144 L0,96 C92,82 156,42 248,50 C338,58 392,92 496,86 C588,80 652,32 748,40 C844,48 910,88 1018,76 C1116,64 1188,24 1296,38 C1362,46 1404,70 1440,66 L1440,144 Z"
            fill="url(#xhz-mt-far)"
          />

          {/* Drifting valley mist ribbon */}
          <g className="xhz-ink-mist-drift">
            <ellipse cx="420" cy="96" rx="340" ry="18" fill="url(#xhz-mt-mist)" />
            <ellipse cx="1060" cy="90" rx="320" ry="16" fill="url(#xhz-mt-mist)" />
          </g>

          {/* Mid ink ridge */}
          <path
            d="M0,144 L0,114 C112,92 198,66 306,80 C412,94 494,114 608,100 C704,88 776,62 882,76 C978,88 1064,112 1172,96 C1268,82 1352,66 1440,86 L1440,144 Z"
            fill="url(#xhz-mt-mid)"
          />

          {/* Near foreground ink contour */}
          <path
            d="M0,144 L0,126 C140,108 242,118 380,128 C520,138 644,116 786,124 C928,132 1054,114 1204,120 C1308,124 1384,114 1440,118 L1440,144 Z"
            fill="url(#xhz-mt-near)"
          />
        </svg>
      </div>

      {/* 4. Minimalist ink bamboo branch swaying softly in the right 2xl gutter */}
      <div className="hidden 2xl:block absolute right-0 top-[14%] w-36 h-[420px]">
        <svg
          viewBox="0 0 150 420"
          className="h-full w-full overflow-visible xhz-bamboo-sway"
        >
          {/* Main slender ink culm */}
          <g fill="none" strokeLinecap="round">
            <path
              d="M148,412 C136,348 124,284 114,220 C105,164 96,108 86,52"
              stroke="#24221F"
              strokeWidth="2.8"
              opacity="0.22"
            />
            {/* Bamboo joint nodes */}
            <path d="M126,320 L137,316" stroke="#1B1917" strokeWidth="2.2" opacity="0.28" />
            <path d="M111,232 L122,229" stroke="#1B1917" strokeWidth="2" opacity="0.28" />
            <path d="M98,148 L108,145" stroke="#1B1917" strokeWidth="1.8" opacity="0.26" />
            <path d="M85,72 L94,70" stroke="#1B1917" strokeWidth="1.6" opacity="0.24" />

            {/* Side twigs */}
            <path
              d="M116,230 C94,212 72,196 46,188"
              stroke="#2C2925"
              strokeWidth="1.4"
              opacity="0.2"
            />
            <path
              d="M102,147 C82,126 60,112 36,104"
              stroke="#2C2925"
              strokeWidth="1.3"
              opacity="0.2"
            />
            <path
              d="M90,72 C74,56 58,44 40,36"
              stroke="#2C2925"
              strokeWidth="1.1"
              opacity="0.18"
            />
          </g>

          {/* Tapered calligraphy bamboo leaves */}
          <g fill="#22201D">
            {/* Lower cluster */}
            <path
              d="M72,198 C50,194 28,202 10,214 C30,212 52,208 72,198 Z"
              opacity="0.21"
            />
            <path
              d="M62,194 C42,178 24,174 8,176 C24,184 42,192 62,194 Z"
              opacity="0.16"
            />
            <path
              d="M84,206 C64,216 48,232 38,248 C56,236 72,222 84,206 Z"
              opacity="0.18"
            />

            {/* Middle cluster */}
            <path
              d="M58,116 C38,108 18,112 2,122 C22,122 40,122 58,116 Z"
              opacity="0.22"
            />
            <path
              d="M68,122 C46,126 30,140 18,154 C36,144 54,134 68,122 Z"
              opacity="0.17"
            />
            <path
              d="M52,110 C38,94 24,84 12,80 C24,92 38,104 52,110 Z"
              opacity="0.15"
            />

            {/* Upper cluster */}
            <path
              d="M56,48 C38,38 22,38 8,44 C24,48 40,50 56,48 Z"
              opacity="0.19"
            />
            <path
              d="M64,56 C46,58 32,68 22,80 C38,72 52,64 64,56 Z"
              opacity="0.15"
            />
            <path
              d="M84,50 C74,30 68,16 66,4 C76,18 82,34 84,50 Z"
              opacity="0.16"
            />
          </g>
        </svg>
      </div>

      {/* 5. Tiny subtle red artist-seal watermark (水墨) in bottom-left 2xl gutter */}
      <div className="hidden 2xl:flex fixed left-5 bottom-6 flex-col items-center justify-center opacity-[0.34]">
        <div className="relative w-7 h-12 rounded-[4px] border-[1.5px] border-[#B8332A] bg-[#B8332A]/[0.05] flex flex-col items-center justify-center gap-0.5 shadow-[inset_0_0_0_1.5px_rgba(243,238,227,0.75)]">
          <span className="font-kai text-[13px] leading-none font-bold text-[#B8332A]">
            水
          </span>
          <span className="font-kai text-[13px] leading-none font-bold text-[#B8332A]">
            墨
          </span>
        </div>
      </div>
    </div>
  );
}
