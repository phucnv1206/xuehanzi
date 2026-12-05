import { useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Volume2,
} from 'lucide-react';
import type { SpecialWordNote } from '../../types';
import { speakChinese } from '../../utils/tts';

interface SpecialNotesCardProps {
  notes: SpecialWordNote[];
  /** When true (e.g. inside compact word cards), starts collapsed behind a clear badge toggle */
  compact?: boolean;
}

function getKindMeta(kind: SpecialWordNote['kind']): {
  badge: string;
  badgeClass: string;
} {
  if (kind === 'polyphone') {
    return {
      badge: 'Đa âm · 多音字',
      badgeClass: 'bg-[#C83E37]/12 text-[#C83E37] ring-1 ring-[#C83E37]/25',
    };
  }
  if (kind === 'polysemy') {
    return {
      badge: 'Đa nghĩa · 多义词',
      badgeClass: 'bg-[#D97706]/12 text-[#B45309] ring-1 ring-[#D97706]/30',
    };
  }
  return {
    badge: 'Đa âm & Đa nghĩa',
    badgeClass: 'bg-purple-100 text-purple-800 ring-1 ring-purple-200',
  };
}

/** Extract leading Chinese characters from an example like "银行 (yínháng - ngân hàng)" for TTS */
function extractExampleChinese(example: string): string {
  const match = example.match(/[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]+/g);
  return match ? match.join('') : example;
}

export default function SpecialNotesCard({
  notes,
  compact = false,
}: SpecialNotesCardProps) {
  const [expanded, setExpanded] = useState(!compact);

  if (!notes || notes.length === 0) return null;

  if (compact && !expanded) {
    const primary = notes[0];
    const meta = getKindMeta(primary.kind);
    return (
      <div className="mt-2.5">
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-[#D97706]/35 bg-[#D97706]/[0.07] px-2.5 py-1.5 text-left text-xs transition hover:bg-[#D97706]/15"
        >
          <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#D97706]" />
          <span className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${meta.badgeClass}`}>
            {meta.badge}
          </span>
          <span className="font-semibold text-[#9A5204]">
            {primary.titleVi}
            {notes.length > 1 ? ` (+${notes.length - 1} lưu ý)` : ''}
          </span>
          <ChevronDown className="h-3.5 w-3.5 text-[#B45309]" />
        </button>
      </div>
    );
  }

  return (
    <section
      className={`rounded-2xl border border-[#D97706]/35 bg-[#FFFBF2] ${
        compact ? 'mt-2.5 p-3' : 'p-4 shadow-xs'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#D97706]/15 text-[#B45309]">
            <AlertTriangle className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-[#9A5204] sm:text-sm">
              Lưu ý Đa âm / Đa nghĩa — Tránh nhầm lẫn
            </h3>
            {!compact && (
              <p className="text-[11px] text-amber-800/80">
                Chữ / từ này có nhiều cách đọc hoặc nhiều nét nghĩa khác nhau tùy ngữ cảnh
              </p>
            )}
          </div>
        </div>

        {compact && (
          <button
            type="button"
            onClick={() => setExpanded(false)}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-[#9A5204] hover:bg-[#D97706]/10"
          >
            Thu gọn
            <ChevronUp className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <div className="mt-3 space-y-3">
        {notes.map((note) => {
          const meta = getKindMeta(note.kind);
          return (
            <div
              key={note.key}
              className="rounded-xl border border-[#F0DFC0] bg-white p-3"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="font-kai rounded-lg bg-[#FAF8F5] px-2 py-0.5 text-base font-bold text-[#1C1917] ring-1 ring-[#E7E0D6]"
                    lang="zh-Hans"
                  >
                    {note.key}
                  </span>
                  <span className="text-xs font-bold text-[#1C1917]">
                    {note.titleVi}
                  </span>
                </div>
                <span
                  className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${meta.badgeClass}`}
                >
                  {meta.badge}
                </span>
              </div>

              {/* Readings list */}
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {note.readings.map((reading, idx) => (
                  <div
                    key={`${note.key}-${idx}`}
                    className="rounded-lg border border-[#EFE9E1] bg-[#FAF8F5]/85 p-2.5"
                  >
                    <div className="flex items-baseline gap-2">
                      <span className="inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#C83E37]/12 text-[10px] font-bold text-[#C83E37]">
                        {idx + 1}
                      </span>
                      <span className="text-xs font-bold text-[#C83E37]">
                        {reading.pinyin}
                      </span>
                      <span className="text-xs font-medium text-[#1C1917]">
                        — {reading.meaningVi}
                      </span>
                    </div>

                    {reading.examples.length > 0 && (
                      <div className="mt-1.5 flex flex-wrap gap-1.5 pl-6">
                        {reading.examples.map((ex, exIdx) => (
                          <button
                            key={exIdx}
                            type="button"
                            onClick={() => speakChinese(extractExampleChinese(ex))}
                            title="Bấm để nghe phát âm ví dụ"
                            className="inline-flex items-center gap-1 rounded-md border border-[#E7E0D6] bg-white px-2 py-0.5 text-[11px] text-stone-700 transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
                          >
                            <Volume2 className="h-3 w-3 shrink-0 opacity-60" />
                            <span>{ex}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Distinction memory tip */}
              {note.tipVi && (
                <div className="mt-2.5 flex items-start gap-1.5 rounded-lg bg-[#D97706]/[0.07] px-2.5 py-1.5 text-[11px] leading-relaxed text-[#854D0E]">
                  <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D97706]" />
                  <span>
                    <strong>Mẹo phân biệt:</strong> {note.tipVi}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
