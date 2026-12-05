import { Volume2 } from 'lucide-react';
import type { DictEntry } from '../../utils/dictionary';
import { speakChinese } from '../../utils/tts';

interface DictResultItemProps {
  entry: DictEntry;
  isSelected: boolean;
  onSelect: () => void;
  compact?: boolean;
}

export default function DictResultItem({
  entry,
  isSelected,
  onSelect,
  compact = false,
}: DictResultItemProps) {
  const badgeText =
    entry.source === 'hsk30'
      ? `HSK ${entry.level ?? 1}`
      : entry.source === 'daily-life'
        ? 'Đời sống'
        : 'Chữ đơn';

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
      className={`group flex items-start justify-between gap-2.5 rounded-xl border transition-all cursor-pointer ${
        compact ? 'px-3 py-2' : 'px-3.5 py-2.5'
      } ${
        isSelected
          ? 'border-[#C83E37] bg-[#C83E37]/5 shadow-2xs'
          : 'border-[#EDE8E0] bg-white hover:border-[#C83E37]/50 hover:bg-[#FAF8F5]'
      }`}
    >
      <div className="min-w-0 flex-1 space-y-0.5">
        <div className="flex flex-wrap items-baseline gap-2">
          <span
            className={`font-kai font-bold text-[#1C1917] leading-none ${
              compact ? 'text-xl' : 'text-2xl'
            } ${isSelected ? 'text-[#C83E37]' : ''}`}
          >
            {entry.hanzi}
          </span>
          {entry.pinyin && (
            <span className="text-xs font-medium text-[#C83E37]">
              {entry.pinyin}
            </span>
          )}
          <span className="ml-auto text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#F5F1EB] text-stone-600 border border-[#E7E2DA]">
            {badgeText}
          </span>
        </div>

        <p className="text-xs text-stone-600 line-clamp-1">{entry.meaningVi}</p>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          speakChinese(entry.hanzi);
        }}
        className="shrink-0 mt-0.5 rounded-lg border border-[#E7E2DA] bg-[#FAF8F5] hover:bg-white p-1.5 text-stone-500 hover:text-[#C83E37] transition-colors cursor-pointer"
        title={`Nghe phát âm ${entry.hanzi}`}
      >
        <Volume2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
