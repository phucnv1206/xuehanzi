import { useEffect, useState } from 'react';
import {
  ArrowDownToLine,
  CheckCircle2,
  Compass,
  Database,
  Info,
  Monitor,
  Palette,
  RefreshCw,
  RotateCcw,
  Scale,
  Trash2,
  Type,
  Volume2,
  X,
} from 'lucide-react';
import type { AppThemeId, FontScaleId } from '../../types';
import { useProgressStore } from '../../store/useProgressStore';
import { useSettingsStore } from '../../store/useSettingsStore';
import { speakChinese } from '../../utils/tts';

interface SettingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAbout: () => void;
  onStartUpdate: (info: UpdateCheckResult) => void;
  onReplayTour?: () => void;
}

const SPEECH_RATES = [0.6, 0.75, 0.9, 1.0, 1.2];

const THEME_OPTIONS: {
  id: AppThemeId;
  label: string;
  bgHex: string;
  cardHex: string;
  inkHex: string;
  borderHex: string;
}[] = [
  {
    id: 'paper',
    label: 'Giấy Tuyên',
    bgHex: '#FAF8F5',
    cardHex: '#FFFFFF',
    inkHex: '#1C1917',
    borderHex: '#E7E2DA',
  },
  {
    id: 'sepia',
    label: 'Giấy cổ',
    bgHex: '#F4ECD8',
    cardHex: '#FAF4E6',
    inkHex: '#2B2118',
    borderHex: '#E2D5BC',
  },
  {
    id: 'sage',
    label: 'Trà xanh',
    bgHex: '#EEF4EF',
    cardHex: '#F8FBF8',
    inkHex: '#1A261E',
    borderHex: '#D4E2D7',
  },
  {
    id: 'slate-dark',
    label: 'Ban đêm',
    bgHex: '#141416',
    cardHex: '#1E1E22',
    inkHex: '#F2EFE9',
    borderHex: '#303038',
  },
];

const FONT_SCALE_OPTIONS: { id: FontScaleId; label: string }[] = [
  { id: 'normal', label: 'Tiêu chuẩn' },
  { id: 'large', label: 'Lớn' },
];

export default function SettingsDrawer({
  isOpen,
  onClose,
  onOpenAbout,
  onStartUpdate,
  onReplayTour,
}: SettingsDrawerProps) {
  const { settings, updateSettings, resetSettings } = useSettingsStore();
  const { resetProgress } = useProgressStore();

  const [checkingUpdate, setCheckingUpdate] = useState(false);
  const [updateCheckResult, setUpdateCheckResult] =
    useState<UpdateCheckResult | null>(null);
  const [confirmResetProgress, setConfirmResetProgress] = useState(false);
  const [settingsResetNotice, setSettingsResetNotice] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setConfirmResetProgress(false);
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!settingsResetNotice) return;
    const timer = window.setTimeout(() => setSettingsResetNotice(false), 2000);
    return () => window.clearTimeout(timer);
  }, [settingsResetNotice]);

  if (!isOpen) return null;

  const hasDesktopUpdater = Boolean(window.xuehanziUpdater);
  const hasDesktopTray = Boolean(window.xuehanziTray);

  const handleCheckUpdate = async () => {
    const updater = window.xuehanziUpdater;
    if (!updater || checkingUpdate) return;
    setCheckingUpdate(true);
    try {
      const res = await updater.checkForUpdate();
      setUpdateCheckResult(res);
    } catch {
      setUpdateCheckResult({
        status: 'error',
        currentVersion: __APP_VERSION__,
        latestVersion: __APP_VERSION__,
        releaseUrl: 'https://github.com/phucnv1206/xuehanzi/releases',
        releaseNotes: '',
        downloadUrl: '',
        assetName: '',
        assetSize: 0,
        asarUrl: '',
        asarName: '',
        canHotUpdate: false,
        error: 'Không thể kết nối máy chủ cập nhật.',
      });
    } finally {
      setCheckingUpdate(false);
    }
  };

  const handleTriggerUpdate = () => {
    if (!updateCheckResult) return;
    onClose();
    onStartUpdate(updateCheckResult);
  };

  const handleResetSettings = () => {
    resetSettings();
    setSettingsResetNotice(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex bg-stone-950/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-drawer-title"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-sm h-full bg-white border-r border-[#E7E2DA] shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-5 py-4 bg-[#FAF8F5] border-b border-[#E7E2DA] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#C83E37] text-white flex items-center justify-center shadow-xs shrink-0">
              <span className="font-kai text-lg font-bold leading-none">学</span>
            </div>
            <div>
              <h2
                id="settings-drawer-title"
                className="text-base font-bold text-[#1C1917] leading-tight"
              >
                Cài đặt
              </h2>
              <p className="text-[11px] text-stone-500">
                XueHanzi v{__APP_VERSION__}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cài đặt"
            className="p-1.5 rounded-xl text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Modular Settings Sections */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6 text-sm">
          {/* Section 1: Âm thanh & Phát âm */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500">
              <Volume2 className="w-4 h-4 text-[#C83E37]" />
              <span>Âm thanh &amp; Phát âm</span>
            </div>

            <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] p-4 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#1C1917]">
                    Tốc độ đọc mặc định
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      speakChinese('你好，欢迎学习中文', settings.speechRate)
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white hover:bg-red-50 text-xs font-semibold text-[#C83E37] border border-[#E7E2DA] hover:border-[#C83E37]/40 transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Nghe thử</span>
                  </button>
                </div>

                <div className="grid grid-cols-5 gap-1.5">
                  {SPEECH_RATES.map((rate) => {
                    const active = Math.abs(settings.speechRate - rate) < 0.01;
                    return (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => updateSettings({ speechRate: rate })}
                        className={`py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#C83E37] text-white border-[#C83E37] shadow-xs'
                            : 'bg-white text-stone-700 border-[#E7E2DA] hover:border-[#C83E37]/40'
                        }`}
                      >
                        {rate}x
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Auto-play Flashcard Toggle */}
              <div className="pt-3 border-t border-[#E7E2DA] flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#1C1917]">
                    Tự động phát âm khi chuyển thẻ
                  </p>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    Đọc ngay từ tiếng Trung trong chế độ Thẻ ghi nhớ
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.autoPlayAudio}
                  onClick={() =>
                    updateSettings({ autoPlayAudio: !settings.autoPlayAudio })
                  }
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                    settings.autoPlayAudio ? 'bg-[#C83E37]' : 'bg-stone-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${
                      settings.autoPlayAudio ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </section>

          {/* Section 2: Giao diện & Phông nền */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500">
              <Palette className="w-4 h-4 text-[#C83E37]" />
              <span>Giao diện &amp; Phông nền</span>
            </div>

            <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] p-4 space-y-4">
              <div className="grid grid-cols-2 gap-2">
                {THEME_OPTIONS.map((theme) => {
                  const active = settings.theme === theme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => updateSettings({ theme: theme.id })}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                        active
                          ? 'bg-white border-[#C83E37] ring-2 ring-[#C83E37]/20 shadow-xs'
                          : 'bg-white/80 border-[#E7E2DA] hover:bg-white'
                      }`}
                    >
                      <span
                        className="w-7 h-7 rounded-lg shrink-0 border flex items-center justify-center shadow-2xs"
                        style={{
                          backgroundColor: theme.bgHex,
                          borderColor: theme.borderHex,
                        }}
                      >
                        <span
                          className="font-kai text-xs font-bold leading-none"
                          style={{ color: theme.inkHex }}
                        >
                          字
                        </span>
                      </span>
                      <span className="text-xs font-semibold text-[#1C1917] truncate">
                        {theme.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Font Scale Toggle */}
              <div className="pt-3 border-t border-[#E7E2DA] flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1C1917]">
                  <Type className="w-3.5 h-3.5 text-stone-500" />
                  <span>Cỡ chữ giao diện</span>
                </div>
                <div className="inline-flex items-center bg-white p-0.5 rounded-xl border border-[#E7E2DA]">
                  {FONT_SCALE_OPTIONS.map((opt) => {
                    const active = settings.fontScale === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateSettings({ fontScale: opt.id })}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#C83E37] text-white shadow-xs'
                            : 'text-stone-600 hover:text-[#1C1917]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Section: Chạy trong nền (Windows Tray) */}
          {hasDesktopTray && (
            <section className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500">
                <Monitor className="w-4 h-4 text-[#C83E37]" />
                <span>Chạy trong nền (Windows Tray)</span>
              </div>

              <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#1C1917]">
                      Chạy trong nền với Windows Tray Icon
                    </p>
                    <p className="text-[11px] text-stone-500 mt-1 leading-relaxed">
                      Khi đóng cửa sổ, ứng dụng sẽ giải phóng RAM giao diện và
                      giữ biểu tượng gọn nhẹ trên khay hệ thống để xem &amp;
                      đánh dấu nhanh 10 từ gợi ý mỗi ngày.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings.runInBackground}
                    onClick={() =>
                      updateSettings({
                        runInBackground: !settings.runInBackground,
                      })
                    }
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                      settings.runInBackground ? 'bg-[#C83E37]' : 'bg-stone-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${
                        settings.runInBackground
                          ? 'translate-x-6'
                          : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* Section 3: Ứng dụng & Giấy phép */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500">
              <Info className="w-4 h-4 text-[#C83E37]" />
              <span>Ứng dụng &amp; Giấy phép</span>
            </div>

            <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] p-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-[#1C1917]">
                    XueHanzi{' '}
                    <span className="text-[#C83E37]">v{__APP_VERSION__}</span>
                  </p>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    Phát triển bởi <strong className="text-stone-700">phucnv126</strong>
                  </p>
                </div>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-emerald-50 text-[#15803D] border border-emerald-200">
                  MIT
                </span>
              </div>

              {hasDesktopUpdater && (
                <div className="space-y-2 pt-2 border-t border-[#E7E2DA]">
                  <button
                    type="button"
                    disabled={checkingUpdate}
                    onClick={handleCheckUpdate}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-red-50 text-[#1C1917] hover:text-[#C83E37] border border-[#E7E2DA] hover:border-[#C83E37]/40 text-xs font-semibold transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    <RefreshCw
                      className={`w-3.5 h-3.5 ${checkingUpdate ? 'animate-spin' : ''}`}
                    />
                    <span>
                      {checkingUpdate
                        ? 'Đang kiểm tra cập nhật...'
                        : 'Kiểm tra cập nhật'}
                    </span>
                  </button>

                  {updateCheckResult && (
                    <div className="text-xs px-2.5 py-2 rounded-xl bg-white border border-[#E7E2DA] flex flex-wrap items-center justify-between gap-2">
                      {updateCheckResult.status === 'up-to-date' && (
                        <span className="inline-flex items-center gap-1.5 text-[#15803D] font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          <span>
                            Đang ở bản mới nhất v{updateCheckResult.currentVersion}
                          </span>
                        </span>
                      )}

                      {updateCheckResult.status === 'available' && (
                        <>
                          <span className="font-semibold text-[#C83E37]">
                            Có bản mới v{updateCheckResult.latestVersion}
                          </span>
                          <button
                            type="button"
                            onClick={handleTriggerUpdate}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#C83E37] hover:bg-[#A9322C] text-white font-semibold cursor-pointer"
                          >
                            <ArrowDownToLine className="w-3 h-3" />
                            <span>Cập nhật</span>
                          </button>
                        </>
                      )}

                      {updateCheckResult.status === 'error' && (
                        <span className="text-stone-500 text-[11px]">
                          Không thể kiểm tra (ngoại tuyến hoặc GitHub tạm bận).
                        </span>
                      )}
                    </div>
                  )}
                </div>
              )}

              {onReplayTour && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onReplayTour();
                  }}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-red-50 text-[#1C1917] hover:text-[#C83E37] border border-[#E7E2DA] hover:border-[#C83E37]/40 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5 text-[#C83E37]" />
                  <span>Xem lại hướng dẫn sử dụng</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenAbout();
                }}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-stone-50 text-stone-700 hover:text-[#1C1917] border border-[#E7E2DA] text-xs font-semibold transition-colors cursor-pointer"
              >
                <Scale className="w-3.5 h-3.5 text-[#C83E37]" />
                <span>Xem Thông tin &amp; Giấy phép MIT</span>
              </button>
            </div>
          </section>

          {/* Section 4: Dữ liệu & Khôi phục */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500">
              <Database className="w-4 h-4 text-[#C83E37]" />
              <span>Dữ liệu &amp; Khôi phục</span>
            </div>

            <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] p-4 space-y-2.5">
              <button
                type="button"
                onClick={handleResetSettings}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-stone-50 text-stone-700 border border-[#E7E2DA] text-xs font-semibold transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>
                  {settingsResetNotice
                    ? 'Đã khôi phục cài đặt mặc định'
                    : 'Khôi phục cài đặt mặc định'}
                </span>
              </button>

              {!confirmResetProgress ? (
                <button
                  type="button"
                  onClick={() => setConfirmResetProgress(true)}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-red-50 text-[#C83E37] border border-red-200 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Đặt lại toàn bộ tiến độ</span>
                </button>
              ) : (
                <div className="rounded-xl bg-red-50 border border-red-200 p-3 space-y-2.5 text-xs">
                  <p className="text-[#C83E37] font-medium leading-relaxed">
                    Xoá toàn bộ từ đã thuộc, lịch SRS, ngữ pháp, bài đọc và lịch
                    sử kiểm tra trên máy này?
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        resetProgress();
                        setConfirmResetProgress(false);
                      }}
                      className="flex-1 py-1.5 rounded-lg bg-[#C83E37] hover:bg-[#A9322C] text-white font-semibold cursor-pointer"
                    >
                      Xác nhận xoá
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmResetProgress(false)}
                      className="flex-1 py-1.5 rounded-lg bg-white text-stone-700 border border-stone-200 hover:bg-stone-50 font-semibold cursor-pointer"
                    >
                      Huỷ
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      </aside>
    </div>
  );
}
