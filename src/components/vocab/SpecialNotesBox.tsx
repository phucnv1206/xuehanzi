import { Lightbulb, Sparkles } from 'lucide-react';
import type { SpecialWordNote } from '../../types';

interface SpecialNotesBoxProps {
  notes: SpecialWordNote[];
  compact?: boolean;
}

export function getSpecialKindLabel(kind: SpecialWordNote['kind']): string {
  if (kind === 'polyphone') return 'Đa âm';
  if (kind === 'polysemy') return 'Đa nghĩa';
  return 'Đa âm · Đa nghĩa';
}

export default function SpecialNotesBox({
  notes,
  compact = false,
}: SpecialNotesBoxProps) {
  if (notes.length === 0) return null;

  return (
    <div
      className={`rounded-xl bg-violet-50/75 border border-violet-200/90 ${
        compact ? 'p-3 space-y-2.5' : 'p-3.5 space-y-3'
      }`}
    >
      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-violet-800">
        <Sparkles className="w-3.5 h-3.5 text-violet-600" />
        <span>Ghi chú từ đặc biệt (Đa âm / Đa nghĩa)</span>
      </div>

      <div className="space-y-2.5">
        {notes.map((note) => (
          <div
            key={note.key}
            className="rounded-lg bg-white border border-violet-100 p-2.5 space-y-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <p className="text-xs font-bold text-[#1C1917]">{note.titleVi}</p>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-violet-100 text-violet-800">
                {getSpecialKindLabel(note.kind)}
              </span>
            </div>

            <div className="space-y-1.5">
              {note.readings.map((reading, idx) => (
                <div
                  key={idx}
                  className="text-xs bg-[#FAF8F5] rounded-md px-2.5 py-1.5 border border-[#EDE8E0]"
                >
                  <div className="flex flex-wrap items-baseline gap-1.5">
                    <span className="font-bold text-[#C83E37]">
                      {reading.pinyin}
                    </span>
                    <span className="text-stone-400">·</span>
                    <span className="font-medium text-[#1C1917]">
                      {reading.meaningVi}
                    </span>
                  </div>
                  {reading.examples.length > 0 && (
                    <p className="text-[11px] text-stone-600 mt-0.5">
                      VD: {reading.examples.join(' · ')}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {note.tipVi && (
              <div className="flex items-start gap-1.5 text-[11px] text-violet-900 bg-violet-50/70 rounded-md px-2.5 py-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-violet-600 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  <strong>Mẹo phân biệt:</strong> {note.tipVi}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
