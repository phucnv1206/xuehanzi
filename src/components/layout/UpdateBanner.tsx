import { useEffect, useState } from 'react';
import { ArrowDownToLine, Sparkles, X, Zap } from 'lucide-react';

interface UpdateBannerProps {
  onStartUpdate: (info: UpdateCheckResult) => void;
  isUpdating: boolean;
}

export default function UpdateBanner({
  onStartUpdate,
  isUpdating,
}: UpdateBannerProps) {
  const [updateInfo, setUpdateInfo] = useState<UpdateCheckResult | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const updater = window.xuehanziUpdater;
    if (!updater) return;

    let cancelled = false;
    const timer = window.setTimeout(() => {
      updater
        .checkForUpdate()
        .then((res) => {
          if (!cancelled && res.status === 'available') {
            setUpdateInfo(res);
          }
        })
        .catch(() => {
          // Silent background check: ignore offline/network errors
        });
    }, 2500);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  if (
    !updateInfo ||
    updateInfo.status !== 'available' ||
    dismissed ||
    isUpdating
  ) {
    return null;
  }

  return (
    <aside
      aria-live="polite"
      className="fixed bottom-16 md:bottom-12 right-3 z-40 w-72 rounded-2xl bg-white/95 backdrop-blur-md border border-[#E7D5D2] shadow-lg p-3.5 text-xs"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5 font-bold text-[#1C1917]">
          <Sparkles className="w-3.5 h-3.5 text-[#C83E37] shrink-0" />
          <span>Có bản mới v{updateInfo.latestVersion}</span>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Ẩn thông báo cập nhật"
          className="p-0.5 rounded-md text-stone-400 hover:text-[#1C1917] hover:bg-stone-100 transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="mt-2.5 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 text-[11px] text-stone-500">
          {updateInfo.canHotUpdate ? (
            <>
              <Zap className="w-3 h-3 text-[#C83E37]" />
              <span>Cập nhật nhanh (~6 MB)</span>
            </>
          ) : (
            <span>Bản phát hành GitHub mới</span>
          )}
        </span>
        <button
          type="button"
          onClick={() => onStartUpdate(updateInfo)}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#C83E37] hover:bg-[#A9322C] text-white font-semibold transition-colors cursor-pointer shrink-0"
        >
          <ArrowDownToLine className="w-3.5 h-3.5" />
          <span>Cập nhật</span>
        </button>
      </div>
    </aside>
  );
}
