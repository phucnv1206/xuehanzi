import { useEffect, useState } from 'react';
import { ArrowDownToLine, ExternalLink, Sparkles, X } from 'lucide-react';

function formatMb(bytes: number): string {
  if (!bytes || bytes <= 0) return '';
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function UpdateBanner() {
  const [updateInfo, setUpdateInfo] = useState<UpdateCheckResult | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [progress, setProgress] = useState<UpdateProgressPayload | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);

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

  useEffect(() => {
    const updater = window.xuehanziUpdater;
    if (!updater || !downloading) return;
    return updater.onDownloadProgress((payload) => {
      setProgress(payload);
    });
  }, [downloading]);

  if (!updateInfo || updateInfo.status !== 'available' || dismissed) {
    return null;
  }

  const handleUpdate = async () => {
    const updater = window.xuehanziUpdater;
    if (!updater) return;

    if (!updateInfo.downloadUrl) {
      await updater.openReleasesPage(updateInfo.releaseUrl);
      return;
    }

    setDownloading(true);
    setDownloadError(null);
    setProgress({ percent: 0, transferred: 0, total: updateInfo.assetSize });

    const res = await updater.downloadAndInstall(
      updateInfo.downloadUrl,
      updateInfo.assetName,
    );

    if (!res.ok) {
      setDownloading(false);
      setDownloadError(res.error || 'Không thể tải bản cập nhật.');
    }
  };

  const handleOpenGitHub = () => {
    window.xuehanziUpdater?.openReleasesPage(updateInfo.releaseUrl);
  };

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
        {!downloading && (
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Ẩn thông báo cập nhật"
            className="p-0.5 rounded-md text-stone-400 hover:text-[#1C1917] hover:bg-stone-100 transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {!downloading && !downloadError && (
        <div className="mt-2.5 flex items-center justify-between gap-2">
          <span className="text-[11px] text-stone-500">
            {updateInfo.assetSize > 0
              ? `Gói cài đặt · ${formatMb(updateInfo.assetSize)}`
              : 'Bản phát hành GitHub mới'}
          </span>
          <button
            type="button"
            onClick={handleUpdate}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#C83E37] hover:bg-[#A9322C] text-white font-semibold transition-colors cursor-pointer shrink-0"
          >
            <ArrowDownToLine className="w-3.5 h-3.5" />
            <span>Cập nhật</span>
          </button>
        </div>
      )}

      {downloading && (
        <div className="mt-2.5 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-medium text-stone-600">
            <span>Đang tải... {progress?.percent ?? 0}%</span>
            {progress && progress.total > 0 && (
              <span className="text-stone-400">
                {formatMb(progress.transferred)} / {formatMb(progress.total)}
              </span>
            )}
          </div>
          <div className="h-1.5 w-full rounded-full bg-[#F0ECE6] overflow-hidden">
            <div
              className="h-full bg-[#C83E37] transition-all duration-200"
              style={{ width: `${progress?.percent ?? 0}%` }}
            />
          </div>
        </div>
      )}

      {downloadError && (
        <div className="mt-2 space-y-2">
          <p className="text-[11px] text-[#C83E37] leading-snug">
            {downloadError}
          </p>
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={handleOpenGitHub}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF8F5] hover:bg-stone-100 border border-[#E7E2DA] text-[#1C1917] font-semibold transition-colors cursor-pointer"
            >
              <ExternalLink className="w-3 h-3" />
              <span>Mở GitHub</span>
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
