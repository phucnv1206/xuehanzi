export default function InkWashBackdrop({ active }: { active: boolean }) {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#F4F0E6]"
    >
      {/* 1. Painted Chinese Shan-Shui ink-wash landscape (GPU-light, zero SVG filters) */}
      <img
        src="./assets/ink-wash-bg.jpg"
        alt=""
        decoding="async"
        draggable={false}
        className="w-full h-full object-cover object-center opacity-90 select-none"
      />

      {/* 2. Soft ivory-mist center vignette so edges stay vivid & central UI stays crystal clear */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 64% at 50% 54%, rgba(248, 245, 238, 0.52) 0%, rgba(248, 245, 238, 0.14) 68%, rgba(248, 245, 238, 0) 100%)',
        }}
      />

      {/* 3. Subtle vermilion artist chop seal (水墨) tucked in bottom-left 2xl margin */}
      <div className="hidden 2xl:block fixed left-5 bottom-6 opacity-[0.42]">
        <div className="w-7 h-12 rounded-[4px] border-[1.5px] border-[#B8332A] bg-[#F8F4EA]/75 flex flex-col items-center justify-center gap-0.5 shadow-[inset_0_0_0_1.5px_rgba(248,244,234,0.85)]">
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
