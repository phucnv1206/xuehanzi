import { Sparkles, ArrowLeftRight } from 'lucide-react';
import GridBackground from './GridBackground';
import {
  CALLIGRAPHY_TIPS,
  XING_FONT_OPTIONS,
  type GridStyle,
  type XingFontKey,
} from './utils';

interface StyleComparePanelProps {
  character: string;
  selectedXingFont: XingFontKey;
  onSelectXingFont: (font: XingFontKey) => void;
  grid?: GridStyle;
}

export default function StyleComparePanel({
  character,
  selectedXingFont,
  onSelectXingFont,
  grid = 'mi',
}: StyleComparePanelProps) {
  const activeXing =
    XING_FONT_OPTIONS.find((f) => f.key === selectedXingFont) ??
    XING_FONT_OPTIONS[0];

  return (
    <section className="rounded-2xl border border-[#E7E0D6] bg-white p-5 shadow-xs">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#C83E37]/10 text-[#C83E37]">
            <ArrowLeftRight className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#1C1917]">
              So sánh Khải thư (楷书) ↔ Hành thư (行书)
            </h3>
            <p className="text-xs text-stone-500">
              Quan sát sự biến hóa nét bút và nhịp điệu giữa chữ chuẩn và thư pháp viết tay
            </p>
          </div>
        </div>

        {/* Quick switch between 3 Xing styles */}
        <div className="flex flex-wrap gap-1.5">
          {XING_FONT_OPTIONS.map((font) => {
            const active = font.key === selectedXingFont;
            return (
              <button
                key={font.key}
                type="button"
                onClick={() => onSelectXingFont(font.key)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  active
                    ? 'bg-[#C83E37] text-white shadow-xs'
                    : 'bg-[#FAF8F5] text-stone-600 hover:bg-stone-200/70'
                }`}
              >
                {font.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Side-by-side visual boxes */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Kai card */}
        <div className="flex flex-col items-center rounded-xl border border-[#EDE7DF] bg-[#FAF8F5] p-4">
          <div className="mb-2 flex w-full items-center justify-between">
            <span className="rounded-md bg-white px-2 py-0.5 text-xs font-semibold text-[#1C1917] shadow-2xs ring-1 ring-stone-200/70">
              Khải thư · 楷书
            </span>
            <span className="text-[11px] text-stone-500">Chuẩn mực, rõ nét</span>
          </div>
          <div className="relative flex h-44 w-44 items-center justify-center rounded-lg bg-white shadow-inner">
            <GridBackground grid={grid} />
            <span
              className="font-kai relative z-10 select-none text-[118px] leading-none text-[#1C1917]"
              lang="zh-Hans"
            >
              {character}
            </span>
          </div>
          <p className="mt-2.5 text-center text-xs text-stone-600">
            Mỗi nét tách biệt rõ ràng, kết cấu cân đối vuông vức — nền tảng ghi nhớ mặt chữ.
          </p>
        </div>

        {/* Xing card */}
        <div className="flex flex-col items-center rounded-xl border border-[#C83E37]/25 bg-[#FAF8F5] p-4">
          <div className="mb-2 flex w-full items-center justify-between">
            <span className="rounded-md bg-[#C83E37]/10 px-2 py-0.5 text-xs font-semibold text-[#C83E37]">
              {activeXing.label} · {activeXing.zhLabel}
            </span>
            <span className="text-[11px] text-stone-500">{activeXing.fontName}</span>
          </div>
          <div className="relative flex h-44 w-44 items-center justify-center rounded-lg bg-white shadow-inner">
            <GridBackground grid={grid} />
            <span
              className={`${activeXing.className} relative z-10 select-none text-[124px] leading-none text-[#1C1917]`}
              lang="zh-Hans"
            >
              {character}
            </span>
          </div>
          <p className="mt-2.5 text-center text-xs text-stone-600">
            {activeXing.description}
          </p>
        </div>
      </div>

      {/* All 3 Xing fonts strip */}
      <div className="mt-4 rounded-xl border border-[#EDE7DF] bg-[#FAF8F5]/70 p-3">
        <div className="mb-2 text-xs font-medium text-stone-500">
          3 phong cách Hành thư phổ biến (bấm để chọn làm mẫu nền):
        </div>
        <div className="grid grid-cols-3 gap-2">
          {XING_FONT_OPTIONS.map((font) => {
            const isSelected = font.key === selectedXingFont;
            return (
              <button
                key={font.key}
                type="button"
                onClick={() => onSelectXingFont(font.key)}
                className={`group flex flex-col items-center rounded-lg border p-2.5 transition ${
                  isSelected
                    ? 'border-[#C83E37] bg-white shadow-xs'
                    : 'border-stone-200/80 bg-white/60 hover:border-stone-300 hover:bg-white'
                }`}
              >
                <span
                  className={`${font.className} text-4xl leading-tight text-[#1C1917] transition-transform group-hover:scale-105`}
                  lang="zh-Hans"
                >
                  {character}
                </span>
                <span
                  className={`mt-1 text-xs font-medium ${
                    isSelected ? 'text-[#C83E37]' : 'text-stone-600'
                  }`}
                >
                  {font.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Concise Vietnamese calligraphy tips */}
      <div className="mt-4">
        <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-stone-500">
          <Sparkles className="h-3.5 w-3.5 text-[#D97706]" />
          Mẹo chuyển từ Khải thư sang Hành thư
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {CALLIGRAPHY_TIPS.map((tip) => (
            <div
              key={tip.zhTerm}
              className="rounded-xl border border-[#EFE9E1] bg-[#FAF8F5]/80 px-3 py-2.5"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-[#1C1917]">
                  {tip.title}
                </span>
                <span className="font-kai text-xs text-[#C83E37]">
                  {tip.zhTerm}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-stone-600">
                {tip.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
