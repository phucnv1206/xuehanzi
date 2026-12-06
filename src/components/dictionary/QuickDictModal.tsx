import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  BookA,
  PenTool,
  Search,
  X,
} from 'lucide-react';
import {
  addDictHistory,
  hasExactDictMatch,
  loadDictHistory,
  searchDictionary,
  type DictDirection,
  type DictEntry,
} from '../../utils/dictionary';
import { useAnimatedVisibility } from '../../hooks/useAnimatedVisibility';
import DictionaryDetailPanel from './DictionaryDetailPanel';
import DictResultItem from './DictResultItem';
import HandwritingCanvas from './HandwritingCanvas';
import OnlineTranslateCard from './OnlineTranslateCard';

interface QuickDictModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenFullDictionary: (query: string) => void;
  onPracticeWriting?: (wordId: string) => void;
}

const DIRECTION_OPTIONS: { value: DictDirection; label: string }[] = [
  { value: 'auto', label: 'Tự động' },
  { value: 'zh-vi', label: 'Trung → Việt' },
  { value: 'vi-zh', label: 'Việt → Trung' },
];

export default function QuickDictModal({
  isOpen,
  onClose,
  onOpenFullDictionary,
  onPracticeWriting,
}: QuickDictModalProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [query, setQuery] = useState('');
  const [direction, setDirection] = useState<DictDirection>('auto');
  const [showHandwriting, setShowHandwriting] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [recentHistory, setRecentHistory] = useState<string[]>([]);
  const { shouldRender, isClosing } = useAnimatedVisibility(isOpen, 200);

  useEffect(() => {
    if (!isOpen) return;
    setRecentHistory(loadDictHistory().slice(0, 8));
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const trimmedQuery = query.trim();

  const results = useMemo(
    () => (shouldRender ? searchDictionary(trimmedQuery, direction, 25) : []),
    [shouldRender, trimmedQuery, direction],
  );

  const exactMatch = useMemo(
    () => hasExactDictMatch(trimmedQuery, results),
    [trimmedQuery, results],
  );

  const selectedEntry: DictEntry | undefined = useMemo(() => {
    if (results.length === 0) return undefined;
    if (selectedId) {
      const found = results.find((r) => r.id === selectedId);
      if (found) return found;
    }
    return results[0];
  }, [results, selectedId]);

  if (!shouldRender) return null;

  const handleOpenFull = () => {
    const targetQuery = trimmedQuery || selectedEntry?.hanzi || '';
    if (targetQuery) {
      addDictHistory(targetQuery);
    }
    onOpenFullDictionary(targetQuery);
    onClose();
  };

  const handleSelectChar = (ch: string) => {
    setQuery((prev) => `${prev}${ch}`);
    setSelectedId(null);
    inputRef.current?.focus();
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      className={`fixed inset-0 z-[75] h-screen w-screen flex items-start justify-center bg-stone-950/45 backdrop-blur-xs p-3 sm:p-6 pt-6 sm:pt-12 overflow-y-auto ${
        isClosing ? 'xhz-backdrop-out pointer-events-none' : 'xhz-backdrop-in'
      }`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Tra nhanh từ điển"
    >
      <div
        className={`w-full max-w-4xl rounded-2xl border border-[#E7E2DA] bg-[#FAF8F5] shadow-2xl overflow-hidden flex flex-col max-h-[88vh] ${
          isClosing ? 'xhz-modal-pop-out' : 'xhz-modal-pop-in'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Search Bar */}
        <div className="bg-white border-b border-[#E7E2DA] p-3.5 sm:p-4 space-y-2.5">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedId(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && trimmedQuery) {
                    setRecentHistory(addDictHistory(trimmedQuery).slice(0, 8));
                  }
                }}
                placeholder="Tra nhanh chữ Hán, Pinyin, tiếng Việt..."
                className="w-full rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] pl-9 pr-9 py-2 text-sm text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-[#C83E37] focus:bg-white transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setSelectedId(null);
                    inputRef.current?.focus();
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-stone-400 hover:text-[#1C1917] cursor-pointer"
                  aria-label="Xóa từ khóa"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowHandwriting((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                showHandwriting
                  ? 'bg-[#C83E37] text-white border-[#C83E37]'
                  : 'bg-[#FAF8F5] text-[#1C1917] border-[#E7E2DA] hover:border-[#C83E37] hover:text-[#C83E37]'
              }`}
            >
              <PenTool className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">✍️ Vẽ tay</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] p-2 text-stone-500 hover:text-[#1C1917] cursor-pointer"
              aria-label="Đóng cửa sổ tra nhanh"
              title="Đóng (Esc)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {DIRECTION_OPTIONS.map((opt) => {
                const active = direction === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setDirection(opt.value)}
                    className={`rounded-lg border px-2.5 py-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1C1917] text-white border-[#1C1917]'
                        : 'bg-[#FAF8F5] text-stone-600 border-[#E7E2DA] hover:text-[#1C1917]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleOpenFull}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#C83E37] hover:underline cursor-pointer"
            >
              <span>Mở trong Từ điển đầy đủ</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {showHandwriting && (
            <div className="pt-1">
              <HandwritingCanvas
                compact
                onSelectChar={handleSelectChar}
                onClose={() => setShowHandwriting(false)}
              />
            </div>
          )}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-3.5 sm:p-4">
          {trimmedQuery ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
              <div className="md:col-span-5 space-y-3">
                <OnlineTranslateCard
                  compact
                  query={trimmedQuery}
                  direction={direction}
                  hasExactOfflineMatch={exactMatch}
                  onSearchQuery={(q) => {
                    setQuery(q);
                    setSelectedId(null);
                  }}
                />

                {results.length > 0 ? (
                  <div className="space-y-1.5 max-h-[420px] overflow-y-auto pr-1">
                    {results.map((entry) => (
                      <DictResultItem
                        key={entry.id}
                        compact
                        entry={entry}
                        isSelected={selectedEntry?.id === entry.id}
                        onSelect={() => {
                          setSelectedId(entry.id);
                          setRecentHistory(
                            addDictHistory(trimmedQuery).slice(0, 8),
                          );
                        }}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-[#E7E2DA] bg-white p-4 text-center text-xs text-stone-500">
                    Không có kết quả khớp trong kho từ nội bộ.
                  </div>
                )}
              </div>

              <div className="md:col-span-7">
                {selectedEntry ? (
                  <DictionaryDetailPanel
                    compact
                    entry={selectedEntry}
                    onSelectQuery={(q) => {
                      setQuery(q);
                      setSelectedId(null);
                      setRecentHistory(addDictHistory(q).slice(0, 8));
                    }}
                    onPracticeWriting={
                      onPracticeWriting
                        ? (wordId) => {
                            onClose();
                            onPracticeWriting(wordId);
                          }
                        : undefined
                    }
                  />
                ) : (
                  <div className="rounded-2xl border border-[#E7E2DA] bg-white p-6 text-center text-xs text-stone-500">
                    Chọn một mục ở danh sách bên trái hoặc xem bản dịch online.
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-[#E7E2DA] bg-white p-6 text-center space-y-4">
              <div className="w-11 h-11 mx-auto rounded-xl bg-[#C83E37]/10 text-[#C83E37] flex items-center justify-center">
                <BookA className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold text-[#1C1917]">
                  Tra nhanh Trung ↔ Việt (Ctrl + K)
                </p>
                <p className="text-xs text-stone-500">
                  Nhập chữ Hán, Pinyin hoặc tiếng Việt — hỗ trợ viết tay & dịch
                  online.
                </p>
              </div>

              {recentHistory.length > 0 && (
                <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
                  {recentHistory.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setQuery(item);
                        setSelectedId(null);
                      }}
                      className="rounded-lg border border-[#E7E2DA] bg-[#FAF8F5] hover:border-[#C83E37] hover:text-[#C83E37] px-2.5 py-1 text-xs font-medium text-[#1C1917] cursor-pointer transition-colors"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
