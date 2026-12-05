import { useCallback, useEffect, useRef, useState } from 'react';
import { Globe, Loader2, Volume2, WifiOff } from 'lucide-react';
import {
  detectDirection,
  getDictBridge,
  type DictDirection,
  type OnlineTranslateResult,
} from '../../utils/dictionary';
import { speakChinese } from '../../utils/tts';

interface OnlineTranslateCardProps {
  query: string;
  direction: DictDirection;
  hasExactOfflineMatch: boolean;
  onSearchQuery?: (q: string) => void;
  compact?: boolean;
}

export default function OnlineTranslateCard({
  query,
  direction,
  hasExactOfflineMatch,
  onSearchQuery,
  compact = false,
}: OnlineTranslateCardProps) {
  const trimmed = query.trim();
  const resolvedDirection: 'zh-vi' | 'vi-zh' =
    direction === 'auto' ? detectDirection(trimmed) : direction;

  const [result, setResult] = useState<OnlineTranslateResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [manualRequested, setManualRequested] = useState(false);
  const reqSeqRef = useRef(0);

  const runTranslate = useCallback(
    async (text: string, dir: 'zh-vi' | 'vi-zh') => {
      const bridge = getDictBridge();
      if (!bridge?.translate) {
        setErrorMsg('Chức năng dịch online chỉ khả dụng trên ứng dụng desktop.');
        setLoading(false);
        return;
      }

      const seq = ++reqSeqRef.current;
      setLoading(true);
      setErrorMsg(null);

      try {
        const res = await bridge.translate(text, dir);
        if (seq !== reqSeqRef.current) return;

        if (res?.ok && res.translated) {
          setResult({
            query: text,
            direction: dir,
            translated: res.translated,
            pinyin: res.pinyin,
          });
          setErrorMsg(null);
        } else {
          setResult(null);
          setErrorMsg(
            res?.error ||
              'Không thể dịch online — hãy kiểm tra kết nối mạng.',
          );
        }
      } catch {
        if (seq !== reqSeqRef.current) return;
        setResult(null);
        setErrorMsg('Không thể dịch online — hãy kiểm tra kết nối mạng.');
      } finally {
        if (seq === reqSeqRef.current) {
          setLoading(false);
        }
      }
    },
    [],
  );

  // Reset state & auto-trigger debounced 850ms when no exact offline match
  // (avoids firing mid-sentence requests that trigger upstream HTTP 429 limits)
  useEffect(() => {
    reqSeqRef.current += 1;
    setResult(null);
    setErrorMsg(null);
    setLoading(false);
    setManualRequested(false);

    if (!trimmed || hasExactOfflineMatch) return;
    if (trimmed.length < 2 && !/[\u4e00-\u9fff]/.test(trimmed)) return;

    const timer = window.setTimeout(() => {
      void runTranslate(trimmed, resolvedDirection);
    }, 850);

    return () => window.clearTimeout(timer);
  }, [trimmed, resolvedDirection, hasExactOfflineMatch, runTranslate]);

  if (!trimmed) return null;

  const chineseText =
    result?.direction === 'vi-zh' ? result.translated : result?.query;

  // When offline exact match exists and user hasn't clicked "Dịch online" yet,
  // render a compact trigger pill.
  if (hasExactOfflineMatch && !manualRequested && !result && !loading && !errorMsg) {
    return (
      <div className="flex items-center justify-between gap-2 rounded-xl border border-[#EDE8E0] bg-[#FAF8F5] px-3 py-2">
        <span className="text-[11px] text-stone-500 flex items-center gap-1.5">
          <Globe className="w-3.5 h-3.5 text-[#C83E37]" />
          <span>Muốn dịch cả câu hoặc tra mở rộng?</span>
        </span>
        <button
          type="button"
          onClick={() => {
            setManualRequested(true);
            void runTranslate(trimmed, resolvedDirection);
          }}
          className="shrink-0 rounded-lg border border-[#E7E2DA] bg-white hover:border-[#C83E37] hover:text-[#C83E37] px-2.5 py-1 text-xs font-semibold text-[#1C1917] transition-colors cursor-pointer"
        >
          Dịch online
        </button>
      </div>
    );
  }

  return (
    <div
      className={`rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] ${
        compact ? 'p-3 space-y-2' : 'p-3.5 space-y-2.5'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#C83E37]">
          <Globe className="w-3.5 h-3.5" />
          <span>
            Dịch online (
            {resolvedDirection === 'zh-vi' ? 'Trung → Việt' : 'Việt → Trung'})
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setManualRequested(true);
            void runTranslate(trimmed, resolvedDirection);
          }}
          disabled={loading}
          className="text-[11px] font-medium text-stone-500 hover:text-[#C83E37] disabled:opacity-40 cursor-pointer"
        >
          {loading ? 'Đang dịch...' : 'Dịch lại'}
        </button>
      </div>

      {loading && (
        <div className="flex items-center gap-2 text-xs text-stone-500 py-1">
          <Loader2 className="w-3.5 h-3.5 animate-spin text-[#C83E37]" />
          <span>Đang dịch trực tuyến...</span>
        </div>
      )}

      {!loading && result && (
        <div className="rounded-lg border border-[#E7E2DA] bg-white p-2.5 flex items-start justify-between gap-2.5">
          <div className="min-w-0 space-y-1">
            <p
              className={`font-semibold text-[#1C1917] leading-snug break-words ${
                result.direction === 'vi-zh' ? 'font-kai text-xl' : 'text-sm'
              }`}
            >
              {result.translated}
            </p>
            {result.pinyin && (
              <p className="text-xs text-[#C83E37]">{result.pinyin}</p>
            )}
            {onSearchQuery && result.direction === 'vi-zh' && (
              <button
                type="button"
                onClick={() => onSearchQuery(result.translated)}
                className="text-[11px] font-medium text-stone-500 hover:text-[#C83E37] underline underline-offset-2 cursor-pointer"
              >
                Tra chi tiết từ này →
              </button>
            )}
          </div>

          {chineseText && (
            <button
              type="button"
              onClick={() => speakChinese(chineseText)}
              className="shrink-0 rounded-lg border border-[#E7E2DA] bg-[#FAF8F5] hover:bg-[#F5F1EB] p-1.5 text-stone-600 hover:text-[#C83E37] transition-colors cursor-pointer"
              title="Phát âm"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      {!loading && errorMsg && (
        <div className="flex items-start gap-1.5 text-xs text-stone-500">
          <WifiOff className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-600" />
          <span>{errorMsg}</span>
        </div>
      )}
    </div>
  );
}
