import { useMemo } from 'react';
import { Layers2 } from 'lucide-react';
import { getCharInfo } from '../../data';
import type { CharInfo } from '../../types';

interface CharEtymologyPanelProps {
  hanzi: string;
  compact?: boolean;
}

function extractUniqueCjk(text: string): string[] {
  const matches = text.match(/[\u3400-\u9FFF]/g) ?? [];
  return Array.from(new Set(matches));
}

export default function CharEtymologyPanel({
  hanzi,
  compact = false,
}: CharEtymologyPanelProps) {
  const entries = useMemo(() => {
    const chars = extractUniqueCjk(hanzi);
    return chars
      .map((ch) => getCharInfo(ch))
      .filter((info): info is CharInfo => Boolean(info));
  }, [hanzi]);

  if (entries.length === 0) return null;

  return (
    <div
      className={`rounded-xl bg-[#FAF8F5] border border-[#E7E2DA] ${
        compact ? 'p-3 space-y-2' : 'p-3.5 space-y-2.5'
      }`}
    >
      <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
        <Layers2 className="w-3.5 h-3.5 text-[#C83E37]" />
        <span>Chiết tự · Bộ thủ · Hán-Việt</span>
      </div>

      <div
        className={`grid gap-2 ${
          entries.length > 1 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
        }`}
      >
        {entries.map((info) => (
          <div
            key={info.char}
            className="flex items-start gap-2.5 p-2.5 rounded-lg bg-white border border-[#EDE8E0]"
          >
            <div className="shrink-0 w-10 h-10 rounded-lg bg-red-50/70 border border-red-100 flex items-center justify-center">
              <span className="font-kai text-2xl font-semibold text-[#1C1917] leading-none">
                {info.char}
              </span>
            </div>
            <div className="min-w-0 flex-1 space-y-0.5 text-xs">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-bold text-[#C83E37] tracking-wide">
                  {info.hanViet}
                </span>
                <span className="text-[11px] px-1.5 py-0.5 rounded bg-stone-100 text-stone-600 font-medium">
                  Bộ: {info.radical}
                </span>
              </div>
              <p className="text-[11px] text-stone-500">
                <span className="font-medium text-stone-700">Cấu tạo:</span>{' '}
                {info.components}
              </p>
              <p className="text-[11px] text-stone-600 leading-relaxed">
                {info.mnemonicVi}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
