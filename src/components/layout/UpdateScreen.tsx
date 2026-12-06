import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Circle,
  ExternalLink,
  Loader2,
  RotateCw,
  ShieldCheck,
  Zap,
} from 'lucide-react';

interface UpdateScreenProps {
  updateInfo: UpdateCheckResult | null;
  onClose: () => void;
}

function formatMbVi(bytes: number): string {
  if (!bytes || bytes <= 0) return '0,0';
  return (bytes / (1024 * 1024)).toFixed(1).replace('.', ',');
}

export default function UpdateScreen({
  updateInfo,
  onClose,
}: UpdateScreenProps) {
  const [attempt, setAttempt] = useState(0);
  const [progress, setProgress] = useState<UpdateProgressPayload>(() => ({
    stage: 'downloading',
    mode: updateInfo?.canHotUpdate ? 'asar' : 'installer',
    percent: 0,
    transferred: 0,
    total: 0,
    message: 'Đang kết nối máy chủ cập nhật...',
  }));
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!updateInfo) return;
    const updater = window.xuehanziUpdater;
    if (!updater) {
      setErrorMessage('Tính năng tự động cập nhật chỉ khả dụng trên ứng dụng Windows.');
      setProgress((prev) => ({ ...prev, stage: 'error' }));
      return;
    }

    let cancelled = false;
    const initialMode: UpdateMode = updateInfo.canHotUpdate
      ? 'asar'
      : 'installer';

    setErrorMessage(null);
    setProgress({
      stage: 'downloading',
      mode: initialMode,
      percent: 0,
      transferred: 0,
      total:
        initialMode === 'asar'
          ? (updateInfo.asarSize ?? 0)
          : (updateInfo.assetSize ?? 0),
      message:
        initialMode === 'asar'
          ? 'Đang tải gói cập nhật nhanh...'
          : 'Đang tải bộ cài đặt bản mới...',
    });

    const unsubscribe = updater.onDownloadProgress((payload) => {
      if (cancelled) return;
      setProgress(payload);
      if (payload.stage === 'error' && payload.message) {
        setErrorMessage(payload.message);
      }
    });

    updater
      .downloadAndInstall({
        downloadUrl: updateInfo.downloadUrl,
        assetName: updateInfo.assetName,
        asarUrl: updateInfo.asarUrl,
        asarName: updateInfo.asarName,
        latestVersion: updateInfo.latestVersion,
      })
      .then((res) => {
        if (cancelled) return;
        if (!res.ok) {
          const msg = res.error || 'Không thể tải hoặc áp dụng bản cập nhật.';
          setErrorMessage(msg);
          setProgress((prev) => ({
            ...prev,
            stage: 'error',
            message: msg,
          }));
        }
      })
      .catch((err) => {
        if (cancelled) return;
        const msg =
          err instanceof Error
            ? err.message
            : 'Đã xảy ra lỗi trong quá trình cập nhật.';
        setErrorMessage(msg);
        setProgress((prev) => ({
          ...prev,
          stage: 'error',
          message: msg,
        }));
      });

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, [updateInfo, attempt]);

  if (!updateInfo) return null;

  const isError = progress.stage === 'error' || Boolean(errorMessage);
  const step1Done =
    progress.stage === 'applying' || progress.stage === 'restarting';
  const step2Active = progress.stage === 'applying';
  const step2Done = progress.stage === 'restarting';
  const step3Active = progress.stage === 'restarting';

  const handleOpenGitHub = () => {
    const url =
      updateInfo.releaseUrl ||
      'https://github.com/phucnv1206/xuehanzi/releases';
    if (window.xuehanziUpdater) {
      window.xuehanziUpdater.openReleasesPage(url);
    } else {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div
      className="fixed inset-0 z-[110] bg-[#FAF8F5]/95 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="update-screen-title"
    >
      <div className="w-full max-w-md bg-white rounded-3xl border border-[#E7E2DA] shadow-xl p-6 sm:p-7 space-y-5">
        {/* Header: Seal + Title + Version & Mode Pills */}
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="w-16 h-16 rounded-2xl bg-[#C83E37] text-white flex items-center justify-center shadow-md">
            <span className="font-kai text-3xl font-bold leading-none">学</span>
          </div>

          <div className="space-y-1.5">
            <h2
              id="update-screen-title"
              className="text-xl font-bold text-[#1C1917] tracking-tight"
            >
              {isError ? 'Cập nhật chưa hoàn tất' : 'Đang cập nhật XueHanzi'}
            </h2>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-50 text-[#C83E37] border border-red-200">
                v{updateInfo.currentVersion} → v{updateInfo.latestVersion}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#FAF8F5] text-stone-600 border border-[#E7E2DA]">
                {progress.mode === 'asar' ? (
                  <>
                    <Zap className="w-3 h-3 text-[#C83E37]" />
                    <span>
                      {updateInfo.asarSize && updateInfo.asarSize > 0
                        ? `Cập nhật nhanh (~${formatMbVi(updateInfo.asarSize)} MB)`
                        : 'Cập nhật nhanh'}
                    </span>
                  </>
                ) : (
                  <span>Cập nhật bộ cài</span>
                )}
              </span>
            </div>
          </div>
        </div>

        {/* Progress Bar + MB Counter */}
        {!isError && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-medium text-stone-600">
              <span className="truncate pr-2">{progress.message}</span>
              <span className="shrink-0 font-semibold text-[#1C1917]">
                {progress.total > 0
                  ? `${formatMbVi(progress.transferred)} / ${formatMbVi(progress.total)} MB · ${progress.percent}%`
                  : `${progress.percent}%`}
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-[#F0ECE6] overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#C83E37] to-[#E05A52] rounded-full transition-all duration-200"
                style={{ width: `${Math.max(4, progress.percent)}%` }}
              />
            </div>
          </div>
        )}

        {/* Live 3-Step Checklist */}
        <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] p-4 space-y-3">
          {/* Step 1 */}
          <div className="flex items-center gap-3 text-sm">
            {step1Done ? (
              <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
            ) : !isError ? (
              <Loader2 className="w-4 h-4 text-[#C83E37] animate-spin shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-[#C83E37] shrink-0" />
            )}
            <span
              className={
                step1Done
                  ? 'text-[#15803D] font-medium'
                  : 'text-[#1C1917] font-semibold'
              }
            >
              Tải gói cập nhật mới
            </span>
          </div>

          {/* Step 2 */}
          <div className="flex items-center gap-3 text-sm">
            {step2Done ? (
              <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
            ) : step2Active ? (
              <Loader2 className="w-4 h-4 text-[#C83E37] animate-spin shrink-0" />
            ) : (
              <Circle className="w-4 h-4 text-stone-300 shrink-0" />
            )}
            <span
              className={
                step2Done
                  ? 'text-[#15803D] font-medium'
                  : step2Active
                    ? 'text-[#1C1917] font-semibold'
                    : 'text-stone-400'
              }
            >
              Áp dụng bản cập nhật
            </span>
          </div>

          {/* Step 3 */}
          <div className="flex items-center gap-3 text-sm">
            {step3Active ? (
              <Loader2 className="w-4 h-4 text-[#C83E37] animate-spin shrink-0" />
            ) : (
              <Circle className="w-4 h-4 text-stone-300 shrink-0" />
            )}
            <span
              className={
                step3Active
                  ? 'text-[#1C1917] font-semibold'
                  : 'text-stone-400'
              }
            >
              Khởi động lại XueHanzi
            </span>
          </div>
        </div>

        {/* Reassuring Data Preservation Banner */}
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200/80 px-4 py-3 flex items-center gap-2.5 text-xs text-[#15803D] font-medium">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>
            Toàn bộ tiến độ học &amp; dữ liệu cá nhân được bảo toàn 100%
          </span>
        </div>

        {/* Clean Error Recovery State */}
        {isError && (
          <div className="space-y-3 pt-1">
            <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-[#C83E37] leading-relaxed">
              {errorMessage ||
                'Không thể hoàn tất cập nhật. Vui lòng kiểm tra kết nối mạng hoặc tải trực tiếp từ GitHub.'}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FAF8F5] hover:bg-stone-100 border border-[#E7E2DA] text-xs font-semibold text-stone-700 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Quay lại ứng dụng</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleOpenGitHub}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-stone-50 border border-[#E7E2DA] text-xs font-semibold text-[#1C1917] transition-colors cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Mở GitHub</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAttempt((n) => n + 1)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#C83E37] hover:bg-[#A9322C] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Thử lại</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
