import { useEffect, useState } from 'react';
import {
  ArrowDownToLine,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Heart,
  RefreshCw,
  Scale,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { useAnimatedVisibility } from '../../hooks/useAnimatedVisibility';
import { getActiveSeasonFromTheme } from '../../config/seasonalConfig';
import { useSettingsStore } from '../../store/useSettingsStore';
import SeasonalLogo from './SeasonalLogo';

interface AboutLicenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartUpdate?: (info: UpdateCheckResult) => void;
}

const GITHUB_REPO_URL = 'https://github.com/phucnv1206/xuehanzi';

const MIT_LICENSE_TEXT = `MIT License

Copyright (c) 2026 XueHanzi Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`;

const THIRD_PARTY_CREDITS: { name: string; role: string; license: string }[] = [
  {
    name: 'Hanzi Writer',
    role: 'Mô phỏng nét viết & chấm nét Khải thư',
    license: 'MIT',
  },
  {
    name: 'MakeMeAHanzi',
    role: 'Dữ liệu thứ tự nét & cấu trúc chữ Hán (offline)',
    license: 'ARPHIC / LGPL',
  },
  {
    name: 'React & Electron',
    role:
      typeof window !== 'undefined' && window.xuehanziPlatform?.isMac
        ? 'Giao diện ứng dụng & nền tảng macOS Desktop'
        : 'Giao diện ứng dụng & nền tảng Windows Desktop',
    license: 'MIT',
  },
  {
    name: 'Lucide Icons',
    role: 'Hệ thống biểu tượng giao diện',
    license: 'ISC',
  },
  {
    name: 'Google Fonts',
    role: 'Be Vietnam Pro, Noto Serif SC, Ma Shan Zheng, Liu Jian Mao Cao, Long Cang',
    license: 'OFL 1.1',
  },
];

export default function AboutLicenseModal({
  isOpen,
  onClose,
  onStartUpdate,
}: AboutLicenseModalProps) {
  const { settings } = useSettingsStore();
  const activeSeason = getActiveSeasonFromTheme(settings.theme);
  const isInkWash = settings.theme === 'ink-wash';
  const [showFullMit, setShowFullMit] = useState(false);
  const [checking, setChecking] = useState(false);
  const [checkResult, setCheckResult] = useState<UpdateCheckResult | null>(
    null,
  );
  const { shouldRender, isClosing } = useAnimatedVisibility(isOpen, 200);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!shouldRender) return null;

  const hasDesktopUpdater = Boolean(window.xuehanziUpdater);

  const handleCheckUpdate = async () => {
    const updater = window.xuehanziUpdater;
    if (!updater || checking) return;
    setChecking(true);
    try {
      const res = await updater.checkForUpdate();
      setCheckResult(res);
    } catch {
      setCheckResult({
        status: 'error',
        currentVersion: __APP_VERSION__,
        latestVersion: __APP_VERSION__,
        releaseUrl: `${GITHUB_REPO_URL}/releases`,
        releaseNotes: '',
        downloadUrl: '',
        assetName: '',
        assetSize: 0,
        asarUrl: '',
        asarName: '',
        canHotUpdate: false,
        error: 'Không thể kết nối máy chủ cập nhật (kiểm tra kết nối mạng).',
      });
    } finally {
      setChecking(false);
    }
  };

  const handleTriggerUpdate = () => {
    if (!checkResult) return;
    if (onStartUpdate) {
      onStartUpdate(checkResult);
    } else if (window.xuehanziUpdater) {
      window.xuehanziUpdater.openReleasesPage(checkResult.releaseUrl);
    }
  };

  const handleOpenGitHub = (url = GITHUB_REPO_URL) => {
    if (window.xuehanziUpdater) {
      window.xuehanziUpdater.openReleasesPage(url);
    } else {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-stone-950/45 backdrop-blur-xs p-4 ${
        isClosing ? 'xhz-backdrop-out pointer-events-none' : 'xhz-backdrop-in'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-license-title"
      onClick={onClose}
    >
      <div
        className={`w-full max-w-xl max-h-[88vh] bg-white rounded-3xl border border-[#E7E2DA] shadow-xl flex flex-col overflow-hidden ${
          isClosing ? 'xhz-modal-pop-out' : 'xhz-modal-pop-in'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 bg-[#FAF8F5] border-b border-[#E7E2DA] flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <SeasonalLogo season={activeSeason} inkWash={isInkWash} size="lg" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2
                  id="about-license-title"
                  className="text-lg font-bold text-[#1C1917]"
                >
                  Thông tin &amp; Giấy phép
                </h2>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-red-50 text-[#C83E37] border border-red-200">
                  v{__APP_VERSION__}
                </span>
              </div>
              <p className="text-xs text-stone-500 mt-0.5">
                XueHanzi (学汉字) — Ứng dụng học tiếng Trung HSK 3.0 (Cấp 1–9),
                Bài khóa, Đời sống, Luyện đọc &amp; Thư pháp Khải / Hành thư
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ"
            className="p-1.5 rounded-xl text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-4 text-sm">
          {/* Developer, Update & GitHub Section */}
          <section className="rounded-2xl bg-white border border-[#E7E2DA] p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#F0ECE6] text-xs">
              <div className="inline-flex items-center gap-1.5 text-stone-600">
                <User className="w-3.5 h-3.5 text-[#C83E37]" />
                <span>Người phát triển:</span>
                <strong className="font-bold text-[#1C1917]">phucnv126</strong>
              </div>
              <button
                type="button"
                onClick={() => handleOpenGitHub(GITHUB_REPO_URL)}
                className="inline-flex items-center gap-1.5 font-semibold text-stone-700 hover:text-[#C83E37] transition-colors cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>github.com/phucnv1206/xuehanzi</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-stone-500">
                Phiên bản hiện tại: <strong className="text-[#1C1917]">v{__APP_VERSION__}</strong>
              </span>

              {hasDesktopUpdater && (
                <button
                  type="button"
                  disabled={checking}
                  onClick={handleCheckUpdate}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF8F5] hover:bg-red-50 text-[#1C1917] hover:text-[#C83E37] border border-[#E7E2DA] hover:border-[#C83E37]/40 text-xs font-semibold transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${checking ? 'animate-spin' : ''}`}
                  />
                  <span>
                    {checking ? 'Đang kiểm tra...' : 'Kiểm tra cập nhật'}
                  </span>
                </button>
              )}
            </div>

            {checkResult && (
              <div className="pt-1 border-t border-[#F0ECE6] flex flex-wrap items-center justify-between gap-2 text-xs">
                {checkResult.status === 'up-to-date' && (
                  <span className="inline-flex items-center gap-1.5 text-[#15803D] font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Đang ở bản mới nhất v{checkResult.currentVersion}</span>
                  </span>
                )}

                {checkResult.status === 'available' && (
                  <>
                    <span className="font-semibold text-[#C83E37]">
                      Có bản mới v{checkResult.latestVersion}
                    </span>
                    <button
                      type="button"
                      onClick={handleTriggerUpdate}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#C83E37] hover:bg-[#A9322C] text-white font-semibold transition-colors cursor-pointer"
                    >
                      <ArrowDownToLine className="w-3.5 h-3.5" />
                      <span>Cập nhật</span>
                    </button>
                  </>
                )}

                {checkResult.status === 'error' && (
                  <div className="flex flex-wrap items-center justify-between gap-2 w-full">
                    <span className="text-stone-500">
                      Không thể kiểm tra cập nhật (đang ngoại tuyến hoặc GitHub
                      tạm bận).
                    </span>
                    <button
                      type="button"
                      onClick={() => handleOpenGitHub(checkResult.releaseUrl)}
                      className="text-[#C83E37] font-semibold hover:underline cursor-pointer"
                    >
                      Mở Releases →
                    </button>
                  </div>
                )}
              </div>
            )}
          </section>

          {/* MIT License Section */}
          <section className="rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[#1C1917] font-bold">
                <Scale className="w-4 h-4 text-[#C83E37]" />
                <span>Giấy phép mã nguồn mở MIT</span>
              </div>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-emerald-50 text-[#15803D] border border-emerald-200">
                MIT License
              </span>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              XueHanzi được phát hành theo <strong>Giấy phép MIT</strong>: bạn
              hoàn toàn{' '}
              <strong>
                miễn phí sử dụng, chia sẻ cho bạn bè, chỉnh sửa và mở rộng
              </strong>{' '}
              (kể cả dùng AI agent để nâng cấp thêm bài học, âm thanh hoặc tính
              năng mới), chỉ cần giữ lại thông báo bản quyền &amp; giấy phép
              gốc.
            </p>

            <button
              type="button"
              onClick={() => setShowFullMit((prev) => !prev)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#C83E37] hover:underline cursor-pointer"
            >
              {showFullMit ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5" />
                  <span>Thu gọn toàn văn MIT License</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-3.5 h-3.5" />
                  <span>Xem toàn văn MIT License</span>
                </>
              )}
            </button>

            {showFullMit && (
              <pre className="mt-2 p-3 rounded-xl bg-white border border-[#E7E2DA] text-[11px] text-stone-600 font-mono whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto">
                {MIT_LICENSE_TEXT}
              </pre>
            )}
          </section>

          {/* Privacy Section */}
          <section className="rounded-2xl bg-emerald-50/70 border border-emerald-200/80 p-4 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="text-xs font-bold text-[#15803D] uppercase tracking-wide">
                Quyền riêng tư · 100% cục bộ
              </h3>
              <p className="text-xs text-emerald-950/90 leading-relaxed">
                Toàn bộ tiến độ học tập, lịch ôn SRS, ngữ pháp, bài đọc và lịch
                sử kiểm tra được lưu{' '}
                <strong>100% cục bộ trên máy của bạn</strong> (
                <code className="text-[11px] bg-white/80 px-1 py-0.5 rounded">
                  {typeof window !== 'undefined' && window.xuehanziPlatform?.isMac
                    ? '~/Library/Application Support/XueHanzi'
                    : '%APPDATA%\\XueHanzi'}
                </code>
                ), tuyệt đối không thu thập hay gửi dữ liệu cá nhân ra ngoài.
              </p>
            </div>
          </section>

          {/* Open Source Credits */}
          <section className="space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#1C1917] uppercase tracking-wide">
              <Heart className="w-3.5 h-3.5 text-[#C83E37]" />
              <span>Nguồn mở &amp; Ghi công</span>
            </div>
            <div className="divide-y divide-[#F0ECE6] rounded-2xl border border-[#E7E2DA] overflow-hidden bg-white">
              {THIRD_PARTY_CREDITS.map((item) => (
                <div
                  key={item.name}
                  className="px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-[#1C1917]">{item.name}</p>
                    <p className="text-[11px] text-stone-500">{item.role}</p>
                  </div>
                  <span className="shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-md bg-stone-100 text-stone-600">
                    {item.license}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-[#FAF8F5] border-t border-[#E7E2DA] flex items-center justify-between gap-3">
          <span className="text-[11px] text-stone-500">
            Copyright © 2026 phucnv126 · XueHanzi Contributors
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-[#C83E37] hover:bg-[#A9322C] text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
}
