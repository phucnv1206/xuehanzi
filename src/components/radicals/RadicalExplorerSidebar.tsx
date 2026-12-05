import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import type { RadicalGroup } from '../../types';
import { useProgressStore } from '../../store/useProgressStore';
import { normalizeSearchText } from '../writing/utils';

interface RadicalExplorerSidebarProps {
  groups: RadicalGroup[];
  selectedKey: string;
  onSelectGroup: (key: string) => void;
}

export default function RadicalExplorerSidebar({
  groups,
  selectedKey,
  onSelectGroup,
}: RadicalExplorerSidebarProps) {
  const { getWordStatus } = useProgressStore();
  const [query, setQuery] = useState('');

  const filteredGroups = useMemo(() => {
    const raw = query.trim();
    if (!raw) return groups;
    const norm = normalizeSearchText(raw);

    return groups.filter((g) => {
      if (g.symbol.includes(raw)) return true;
      if (g.variants.some((v) => v.includes(raw))) return true;
      if (normalizeSearchText(g.nameVi).includes(norm)) return true;
      if (normalizeSearchText(g.meaningVi).includes(norm)) return true;
      if (g.chars.some((c) => c.char.includes(raw))) return true;
      return false;
    });
  }, [groups, query]);

  return (
    <aside className="flex flex-col rounded-2xl border border-[#E7E0D6] bg-white shadow-xs lg:sticky lg:top-20 lg:h-[calc(100vh-7.5rem)]">
      {/* Header & Search */}
      <div className="space-y-2.5 border-b border-[#EFE9E1] bg-[#FAF8F5]/70 p-3.5 rounded-t-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wide text-[#1C1917]">
            Danh sách Bộ thủ
          </h2>
          <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-stone-600 ring-1 ring-[#E7E0D6]">
            {filteredGroups.length}/{groups.length} bộ
          </span>
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm bộ thủ (氵, Thủy, nước, 好...)"
            className="w-full rounded-xl border border-[#DDD5C9] bg-white py-2 pl-9 pr-8 text-sm text-[#1C1917] placeholder:text-stone-400 focus:border-[#C83E37] focus:outline-none focus:ring-2 focus:ring-[#C83E37]/15"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Xóa tìm kiếm bộ thủ"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-stone-400 hover:bg-stone-200/70 hover:text-stone-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Scrollable radical list */}
      <div className="max-h-80 flex-1 overflow-y-auto p-2 lg:max-h-none">
        {filteredGroups.length === 0 ? (
          <div className="px-4 py-10 text-center">
            <p className="text-sm font-medium text-stone-600">
              Không tìm thấy bộ thủ phù hợp
            </p>
            <p className="mt-1 text-xs text-stone-400">
              Thử nhập tên Hán-Việt (vd: Thủy, Nhân, Ngôn) hoặc nghĩa tiếng Việt.
            </p>
          </div>
        ) : (
          <ul className="space-y-1.5">
            {filteredGroups.map((group) => {
              const isSelected = group.key === selectedKey;
              const totalWords = group.words.length;
              let masteredCount = 0;
              for (const w of group.words) {
                if (getWordStatus(w.id) === 'mastered') masteredCount += 1;
              }
              const pct =
                totalWords > 0
                  ? Math.round((masteredCount / totalWords) * 100)
                  : 0;

              return (
                <li key={group.key}>
                  <button
                    type="button"
                    onClick={() => onSelectGroup(group.key)}
                    className={`flex w-full items-center gap-3 rounded-xl border p-2.5 text-left transition ${
                      isSelected
                        ? 'border-[#C83E37] bg-[#C83E37]/[0.06] shadow-2xs'
                        : 'border-transparent hover:border-[#EAE3D9] hover:bg-[#FAF8F5]'
                    }`}
                  >
                    {/* Radical glyph seal */}
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition ${
                        isSelected
                          ? 'border-[#C83E37] bg-[#C83E37] text-white'
                          : 'border-[#E7E0D6] bg-[#FAF8F5] text-[#1C1917]'
                      }`}
                    >
                      <span className="font-kai text-2xl font-bold leading-none" lang="zh-Hans">
                        {group.symbol}
                      </span>
                    </div>

                    {/* Meta + Progress */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1.5">
                        <div className="flex min-w-0 items-baseline gap-1.5">
                          <span
                            className={`truncate text-sm font-bold ${
                              isSelected ? 'text-[#C83E37]' : 'text-[#1C1917]'
                            }`}
                          >
                            {group.nameVi}
                          </span>
                          {group.variants.length > 1 && (
                            <span className="font-kai shrink-0 text-[11px] text-stone-400">
                              ({group.variants.join(' · ')})
                            </span>
                          )}
                        </div>
                        <span className="shrink-0 rounded-md bg-stone-100 px-1.5 py-0.5 text-[10px] font-semibold text-stone-600">
                          {totalWords} từ
                        </span>
                      </div>

                      <p className="mt-0.5 truncate text-xs text-stone-500">
                        {group.meaningVi}
                      </p>

                      {/* Mastery bar */}
                      <div className="mt-1.5 flex items-center gap-2">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#EFE9E1]">
                          <div
                            className="h-full rounded-full bg-[#15803D] transition-all duration-300"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="shrink-0 text-[10px] font-medium text-stone-500">
                          {masteredCount}/{totalWords}
                        </span>
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </aside>
  );
}
