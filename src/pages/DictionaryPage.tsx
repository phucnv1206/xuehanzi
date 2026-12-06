import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookA,
  Clock,
  PenTool,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import DictionaryDetailPanel from '../components/dictionary/DictionaryDetailPanel';
import DictResultItem from '../components/dictionary/DictResultItem';
import HandwritingCanvas from '../components/dictionary/HandwritingCanvas';
import OnlineTranslateCard from '../components/dictionary/OnlineTranslateCard';
import {
  SubViewTransition,
  useTransitionDirection,
} from '../components/layout/PageTransition';
import {
  addDictHistory,
  clearDictHistory,
  hasExactDictMatch,
  loadDictHistory,
  searchDictionary,
  type DictDirection,
  type DictEntry,
} from '../utils/dictionary';

interface DictionaryPageProps {
  initialQuery?: string;
  onConsumeInitialQuery?: () => void;
  onPracticeWriting?: (wordId: string) => void;
}

const DIRECTION_OPTIONS: { value: DictDirection; label: string }[] = [
  { value: 'auto', label: 'Tự động' },
  { value: 'zh-vi', label: 'Trung → Việt' },
  { value: 'vi-zh', label: 'Việt → Trung' },
];

const POPULAR_QUERIES = [
  '你好',
  '谢谢',
  'trà sữa',
  'cà phê',
  '学习',
  '工作',
  '喜欢',
  'hạnh phúc',
];

export default function DictionaryPage({
  initialQuery,
  onConsumeInitialQuery,
  onPracticeWriting,
}: DictionaryPageProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [query, setQuery] = useState(initialQuery ?? '');
  const [direction, setDirection] = useState<DictDirection>('auto');
  const [showHandwriting, setShowHandwriting] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [history, setHistory] = useState<string[]>(() => loadDictHistory());

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (initialQuery && initialQuery.trim()) {
      setQuery(initialQuery);
      setHistory(addDictHistory(initialQuery));
      onConsumeInitialQuery?.();
    }
  }, [initialQuery, onConsumeInitialQuery]);

  const trimmedQuery = query.trim();

  const results = useMemo(
    () => searchDictionary(trimmedQuery, direction, 45),
    [trimmedQuery, direction],
  );

  const exactMatch = useMemo(
    () => hasExactDictMatch(trimmedQuery, results),
    [trimmedQuery, results],
  );

  // Keep selected entry synced with current search results
  const selectedEntry: DictEntry | undefined = useMemo(() => {
    if (results.length === 0) return undefined;
    if (selectedId) {
      const found = results.find((r) => r.id === selectedId);
      if (found) return found;
    }
    return results[0];
  }, [results, selectedId]);

  const selectedResultIndex = useMemo(() => {
    if (!selectedEntry) return -1;
    return results.findIndex((r) => r.id === selectedEntry.id);
  }, [results, selectedEntry]);

  const detailDirection = useTransitionDirection(selectedResultIndex + 1);

  const handleApplyQuery = (nextQuery: string, saveToHistory = true) => {
    setQuery(nextQuery);
    setSelectedId(null);
    if (saveToHistory && nextQuery.trim()) {
      setHistory(addDictHistory(nextQuery));
    }
  };

  const handleSelectResult = (entry: DictEntry) => {
    setSelectedId(entry.id);
    if (trimmedQuery) {
      setHistory(addDictHistory(trimmedQuery));
    }
  };

  const handleHandwritingChar = (ch: string) => {
    setQuery((prev) => `${prev}${ch}`);
    setSelectedId(null);
    inputRef.current?.focus();
  };

  const handleClearHistory = () => {
    clearDictHistory();
    setHistory([]);
  };

  return (
    <div className="space-y-5">
      {/* Search Header Card */}
      <div data-tour="tour-dict-search" className="rounded-2xl border border-[#E7E2DA] bg-white p-4 sm:p-5 shadow-sm space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-[#C83E37]/10 text-[#C83E37] flex items-center justify-center">
              <BookA className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-[#1C1917] leading-tight">
                Từ điển Trung – Việt
              </h1>
              <p className="text-xs text-stone-500">
                Tra cứu ngoại tuyến HSK 3.0, đời sống, chiết tự & viết tay chữ Hán
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-[#E7E2DA] bg-[#FAF8F5] px-2 py-1 text-[11px] font-medium text-stone-500">
              Tra nhanh mọi lúc: <kbd className="font-mono font-semibold text-[#1C1917]">Ctrl + K</kbd>
            </span>
          </div>
        </div>

        {/* Input Row */}
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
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
                  setHistory(addDictHistory(trimmedQuery));
                }
              }}
              placeholder="Nhập chữ Hán, Pinyin (vd: nihao, ni3) hoặc tiếng Việt (vd: trà sữa)..."
              className="w-full rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] pl-10 pr-10 py-2.5 text-sm text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-[#C83E37] focus:bg-white transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedId(null);
                  inputRef.current?.focus();
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-stone-400 hover:text-[#1C1917] hover:bg-[#F5F1EB] cursor-pointer"
                aria-label="Xóa từ khóa"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            data-tour="tour-dict-handwriting"
            type="button"
            onClick={() => setShowHandwriting((v) => !v)}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-all cursor-pointer shrink-0 ${
              showHandwriting
                ? 'bg-[#C83E37] text-white border-[#C83E37] shadow-xs'
                : 'bg-[#FAF8F5] text-[#1C1917] border-[#E7E2DA] hover:border-[#C83E37] hover:text-[#C83E37]'
            }`}
          >
            <PenTool className="w-4 h-4" />
            <span>✍️ Vẽ tay</span>
          </button>
        </div>

        {/* Direction Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-medium text-stone-500 mr-1">
            Chế độ tra:
          </span>
          {DIRECTION_OPTIONS.map((opt) => {
            const active = direction === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setDirection(opt.value)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1C1917] text-white border-[#1C1917]'
                    : 'bg-[#FAF8F5] text-stone-600 border-[#E7E2DA] hover:text-[#1C1917] hover:bg-white'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Collapsible Handwriting Canvas */}
        <SubViewTransition
          transitionKey={showHandwriting ? 'hw-open' : 'hw-closed'}
          direction={showHandwriting ? 'forward' : 'backward'}
        >
          {showHandwriting && (
            <div className="pt-1">
              <HandwritingCanvas
                onSelectChar={handleHandwritingChar}
                onClose={() => setShowHandwriting(false)}
              />
            </div>
          )}
        </SubViewTransition>
      </div>

      {/* 2-Column Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Results or History + Online Translate */}
        <div data-tour="tour-dict-results" className="lg:col-span-5 space-y-4">
          {trimmedQuery ? (
            <>
              <OnlineTranslateCard
                query={trimmedQuery}
                direction={direction}
                hasExactOfflineMatch={exactMatch}
                onSearchQuery={(q) => handleApplyQuery(q, true)}
              />

              <div className="rounded-2xl border border-[#E7E2DA] bg-white p-3.5 shadow-sm space-y-2.5">
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
                    Kết quả trong kho từ ({results.length})
                  </span>
                </div>

                {results.length > 0 ? (
                  <div className="space-y-2 max-h-[560px] overflow-y-auto pr-1">
                    {results.map((entry) => (
                      <DictResultItem
                        key={entry.id}
                        entry={entry}
                        isSelected={selectedEntry?.id === entry.id}
                        onSelect={() => handleSelectResult(entry)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-[#E7E2DA] bg-[#FAF8F5] px-4 py-6 text-center space-y-1.5">
                    <p className="text-sm font-medium text-[#1C1917]">
                      Chưa có từ khớp trong kho dữ liệu nội bộ
                    </p>
                    <p className="text-xs text-stone-500">
                      Hãy xem kết quả dịch online ở phía trên hoặc thử từ khóa
                      khác.
                    </p>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="rounded-2xl border border-[#E7E2DA] bg-white p-4 shadow-sm space-y-5">
              {/* Recent History */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-500">
                    <Clock className="w-3.5 h-3.5 text-[#C83E37]" />
                    <span>Lịch sử tra cứu</span>
                  </div>
                  {history.length > 0 && (
                    <button
                      type="button"
                      onClick={handleClearHistory}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-stone-500 hover:text-[#C83E37] cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Xóa</span>
                    </button>
                  )}
                </div>

                {history.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {history.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => handleApplyQuery(item, false)}
                        className="rounded-lg border border-[#E7E2DA] bg-[#FAF8F5] hover:border-[#C83E37] hover:text-[#C83E37] px-2.5 py-1 text-xs font-medium text-[#1C1917] transition-colors cursor-pointer"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-stone-500">
                    Các từ bạn vừa tra sẽ hiển thị tại đây để xem lại nhanh.
                  </p>
                )}
              </div>

              {/* Popular Suggestions */}
              <div className="space-y-2.5 pt-3 border-t border-[#EDE8E0]">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-500">
                  <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
                  <span>Gợi ý tra nhanh</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {POPULAR_QUERIES.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => handleApplyQuery(q, true)}
                      className="rounded-lg border border-[#E7E2DA] bg-[#FAF8F5] hover:border-[#C83E37] hover:text-[#C83E37] px-2.5 py-1 text-xs font-medium text-[#1C1917] transition-colors cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Detail Panel or Welcome State */}
        <div data-tour="tour-dict-detail" className="lg:col-span-7">
          <SubViewTransition
            transitionKey={selectedEntry?.id ?? 'empty'}
            direction={detailDirection}
          >
            {selectedEntry ? (
              <DictionaryDetailPanel
                entry={selectedEntry}
                onSelectQuery={(q) => handleApplyQuery(q, true)}
                onPracticeWriting={onPracticeWriting}
              />
            ) : (
              <div className="rounded-2xl border border-[#E7E2DA] bg-white p-8 shadow-sm text-center space-y-3">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-[#C83E37]/10 text-[#C83E37] flex items-center justify-center">
                  <BookA className="w-7 h-7" />
                </div>
                <h2 className="text-base font-bold text-[#1C1917]">
                  Tra cứu toàn diện Trung ↔ Việt
                </h2>
                <p className="text-xs text-stone-500 max-w-md mx-auto leading-relaxed">
                  Gõ chữ Hán, Pinyin không dấu (ví dụ <code className="px-1 py-0.5 rounded bg-[#FAF8F5] border border-[#E7E2DA]">nihao</code>),
                  Pinyin có số (<code className="px-1 py-0.5 rounded bg-[#FAF8F5] border border-[#E7E2DA]">ni3hao3</code>),
                  tiếng Việt không dấu (<code className="px-1 py-0.5 rounded bg-[#FAF8F5] border border-[#E7E2DA]">tra sua</code>),
                  hoặc bấm <strong>✍️ Vẽ tay</strong> để vẽ trực tiếp chữ Hán.
                </p>
              </div>
            )}
          </SubViewTransition>
        </div>
      </div>
    </div>
  );
}
