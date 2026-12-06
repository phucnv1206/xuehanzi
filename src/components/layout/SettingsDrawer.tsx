import { useEffect, useState } from 'react';
import {
  ArrowDownToLine,
  CheckCircle2,
  Compass,
  Database,
  Info,
  Monitor,
  Palette,
  Play,
  RefreshCw,
  RotateCcw,
  Scale,
  Sparkles,
  Trash2,
  Type,
  Volume2,
  X,
} from 'lucide-react';
import type {
  AppThemeId,
  ClickEffectId,
  ClickSoundId,
  FontScaleId,
  IntroAnimationId,
  PageTransitionId,
  QuizCorrectFxStyle,
  QuizWrongFxStyle,
} from '../../types';
import {
  SEASONAL_EVENTS,
  getActiveSeasonFromTheme,
  isSeasonalEnabled,
  type SeasonalEventId,
} from '../../config/seasonalConfig';
import { useAnimatedVisibility } from '../../hooks/useAnimatedVisibility';
import { useProgressStore } from '../../store/useProgressStore';
import { useSettingsStore } from '../../store/useSettingsStore';
import { playClickSound } from '../../utils/soundEffects';
import { speakChinese } from '../../utils/tts';
import SeasonalLogo from './SeasonalLogo';

interface SettingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAbout: () => void;
  onStartUpdate: (info: UpdateCheckResult) => void;
  onReplayTour?: () => void;
  onReplayCurrentPageTour?: () => void;
  onPreviewIntro?: (style: Exclude<IntroAnimationId, 'off'>) => void;
}

const SPEECH_RATES = [0.6, 0.75, 0.9, 1.0, 1.2];

interface ThemeOptionItem {
  id: Exclude<AppThemeId, 'custom'>;
  label: string;
  bgHex: string;
  cardHex: string;
  inkHex: string;
  borderHex: string;
  seasonId?: SeasonalEventId;
}

const ALL_THEME_OPTIONS: ThemeOptionItem[] = [
  {
    id: 'paper',
    label: 'Giấy Tuyên',
    bgHex: '#FAF8F5',
    cardHex: '#FFFFFF',
    inkHex: '#1C1917',
    borderHex: '#E7E2DA',
  },
  {
    id: 'ink-wash',
    label: 'Thủy Mặc 水墨',
    bgHex: '#F3EEE3',
    cardHex: '#FAF7F0',
    inkHex: '#1B1917',
    borderHex: '#DDD5C5',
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
    id: 'sakura',
    label: 'Hoa anh đào',
    bgHex: '#FDF2F4',
    cardHex: '#FFF9FA',
    inkHex: '#2E1A20',
    borderHex: '#EED3DA',
  },
  {
    id: 'sky-porcelain',
    label: 'Sứ thanh hoa',
    bgHex: '#EFF4F9',
    cardHex: '#F9FCFF',
    inkHex: '#152230',
    borderHex: '#CFDDE9',
  },
  {
    id: 'lavender',
    label: 'Oải hương',
    bgHex: '#F4F2FA',
    cardHex: '#FAF9FE',
    inkHex: '#211B33',
    borderHex: '#D8D0EC',
  },
  {
    id: 'slate-dark',
    label: 'Ban đêm',
    bgHex: '#141416',
    cardHex: '#1E1E22',
    inkHex: '#F2EFE9',
    borderHex: '#303038',
  },
  {
    id: 'midnight-ink',
    label: 'Mực đêm',
    bgHex: '#0F172A',
    cardHex: '#1E293B',
    inkHex: '#F1F5F9',
    borderHex: '#334155',
  },
  {
    id: 'christmas',
    label: 'Giáng sinh 🎄',
    bgHex: '#EEF6FC',
    cardHex: '#FFFFFF',
    inkHex: '#B91C1C',
    borderHex: '#C7DFF0',
    seasonId: 'christmas',
  },
  {
    id: 'new-year',
    label: 'Năm mới 🌸',
    bgHex: '#FFFBF0',
    cardHex: '#FFFCF4',
    inkHex: '#2B1F14',
    borderHex: '#EAD4A6',
    seasonId: 'new-year',
  },
  {
    id: 'lunar-new-year',
    label: 'Tết Nguyên Đán 🏮',
    bgHex: '#FDF5F0',
    cardHex: '#FFFDF9',
    inkHex: '#C81E1E',
    borderHex: '#F0D7C5',
    seasonId: 'lunar-new-year',
  },
];

const THEME_OPTIONS = ALL_THEME_OPTIONS.filter(
  (opt) => !opt.seasonId || isSeasonalEnabled(opt.seasonId),
);

const SEASONAL_PACK_META: Record<
  SeasonalEventId,
  { emoji: string; accentStyle: string; pillStyle: string; desc: string }
> = {
  christmas: {
    emoji: '❄️',
    accentStyle:
      'from-sky-900/92 via-cyan-900/88 to-slate-900/90 border-sky-400/45 text-white',
    pillStyle: 'bg-sky-200/20 text-sky-100 border-sky-200/45',
    desc: 'Tranh tuyết mùa đông, logo hoa tuyết 6 cánh băng giá & Intro tuyết rơi 4s',
  },
  'new-year': {
    emoji: '🌸',
    accentStyle:
      'from-amber-800/95 via-amber-700/90 to-red-800/90 border-amber-300/50 text-amber-50',
    pillStyle: 'bg-amber-200/25 text-amber-100 border-amber-200/50',
    desc: 'Tranh hoa mai nắng Xuân, logo hoa mai 5 cánh nở rộ & Intro hoa mai 4s',
  },
  'lunar-new-year': {
    emoji: '🏮',
    accentStyle:
      'from-red-900 via-red-800 to-amber-900/90 border-amber-400/45 text-amber-50',
    pillStyle: 'bg-amber-300/25 text-amber-100 border-amber-300/50',
    desc: 'Hoa mai vàng, đèn lồng đỏ, xu may mắn & Intro Xuân Tết Nguyên Đán 4s',
  },
};

const CLICK_EFFECT_OPTIONS: { id: ClickEffectId; label: string }[] = [
  { id: 'ripple', label: 'Gợn sóng' },
  { id: 'ink-drop', label: 'Mực loang' },
  { id: 'spark', label: 'Tia lửa' },
  { id: 'petal', label: 'Hoa đào' },
  { id: 'bounce', label: 'Nảy nhẹ' },
  { id: 'none', label: 'Tắt' },
];

const CLICK_SOUND_OPTIONS: { id: ClickSoundId; label: string }[] = [
  { id: 'soft-pop', label: 'Bọt nhẹ' },
  { id: 'wood-tap', label: 'Mõ gỗ' },
  { id: 'chime', label: 'Chuông gió' },
  { id: 'mechanical', label: 'Phím cơ' },
  { id: 'off', label: 'Tắt' },
];

const QUIZ_CORRECT_FX_OPTIONS: { id: QuizCorrectFxStyle; label: string }[] = [
  { id: 'random', label: 'Ngẫu nhiên' },
  { id: 'confetti', label: 'Pháo giấy' },
  { id: 'stars', label: 'Sao vàng' },
  { id: 'hearts', label: 'Trái tim' },
  { id: 'trophy', label: 'Cúp vàng' },
  { id: 'none', label: 'Tắt' },
];

const QUIZ_WRONG_FX_OPTIONS: { id: QuizWrongFxStyle; label: string }[] = [
  { id: 'random', label: 'Ngẫu nhiên' },
  { id: 'lightning', label: 'Sét đánh ⚡' },
  { id: 'warning', label: 'Cảnh báo ⚠️' },
  { id: 'explosion', label: 'Nổ tung 💥' },
  { id: 'freeze', label: 'Đóng băng ❄️' },
  { id: 'shake', label: 'Rung lắc' },
  { id: 'none', label: 'Tắt' },
];

const FONT_SCALE_OPTIONS: { id: FontScaleId; label: string }[] = [
  { id: 'normal', label: 'Tiêu chuẩn' },
  { id: 'large', label: 'Lớn' },
];

const PAGE_TRANSITION_OPTIONS: { id: PageTransitionId; label: string }[] = [
  { id: 'smart-slide', label: 'Trượt theo tab' },
  { id: 'ink-brush', label: 'Nét cọ Thủy Mặc' },
  { id: 'fade-scale', label: 'Mờ & Phóng nhẹ' },
  { id: 'blur-fade', label: 'Mờ kính' },
  { id: 'slide-up', label: 'Trượt lên' },
  { id: 'flip-3d', label: 'Lật 3D' },
  { id: 'none', label: 'Tắt' },
];

const ALL_INTRO_ANIMATION_OPTIONS: {
  id: IntroAnimationId;
  label: string;
  seasonId?: SeasonalEventId;
}[] = [
  { id: 'calligraphy', label: 'Á Đông thư pháp' },
  { id: 'ink-wash', label: 'Thủy Mặc loang' },
  { id: 'ink-rain', label: 'Thủy Mặc · Mực loang giấy dó' },
  { id: 'modern', label: 'Hiện đại' },
  { id: 'scroll', label: 'Cuộn thư pháp' },
  { id: 'christmas', label: 'Giáng sinh ❄️', seasonId: 'christmas' },
  { id: 'new-year', label: 'Năm mới 🌸', seasonId: 'new-year' },
  { id: 'lunar-new-year', label: 'Tết Nguyên Đán 🏮', seasonId: 'lunar-new-year' },
  { id: 'off', label: 'Tắt' },
];

const INTRO_ANIMATION_OPTIONS = ALL_INTRO_ANIMATION_OPTIONS.filter(
  (opt) => !opt.seasonId || isSeasonalEnabled(opt.seasonId),
);

export default function SettingsDrawer({
  isOpen,
  onClose,
  onOpenAbout,
  onStartUpdate,
  onReplayTour,
  onReplayCurrentPageTour,
  onPreviewIntro,
}: SettingsDrawerProps) {
  const { settings, updateSettings, resetSettings } = useSettingsStore();
  const { resetProgress } = useProgressStore();
  const { shouldRender, isClosing } = useAnimatedVisibility(isOpen, 220);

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

  if (!shouldRender) return null;

  const hasDesktopUpdater = Boolean(window.xuehanziUpdater);
  const hasDesktopTray = Boolean(window.xuehanziTray);
  const activeSeason = getActiveSeasonFromTheme(settings.theme);
  const isInkWash = settings.theme === 'ink-wash';
  const isFullInkWashPack =
    settings.theme === 'ink-wash' &&
    settings.pageTransition === 'ink-brush' &&
    (settings.introAnimation === 'ink-wash' ||
      settings.introAnimation === 'ink-rain') &&
    settings.clickEffect === 'ink-drop';
  const visibleSeasonalEvents = SEASONAL_EVENTS.filter((ev) => ev.enabled);

  const handleApplyInkWashPack = () => {
    updateSettings({
      theme: 'ink-wash',
      pageTransition: 'ink-brush',
      introAnimation: 'ink-wash',
      clickEffect: 'ink-drop',
    });
  };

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
      className={`fixed inset-0 z-50 flex bg-stone-950/45 backdrop-blur-xs ${
        isClosing ? 'xhz-backdrop-out pointer-events-none' : 'xhz-backdrop-in'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-drawer-title"
      onClick={onClose}
    >
      <aside
        className={`w-full max-w-sm h-full bg-white border-r border-[#E7E2DA] shadow-2xl flex flex-col overflow-hidden ${
          isClosing ? 'xhz-drawer-out' : 'xhz-drawer-in'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-5 py-4 bg-[#FAF8F5] border-b border-[#E7E2DA] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <SeasonalLogo season={activeSeason} inkWash={isInkWash} size="md" />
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
          <section data-tour="tour-settings-audio" className="space-y-3">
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
          <section data-tour="tour-settings-theme" className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500">
              <Palette className="w-4 h-4 text-[#C83E37]" />
              <span>Giao diện &amp; Phông nền</span>
            </div>

            <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] p-4 space-y-4">
              {/* Dedicated Seasonal Events Pack Card */}
              {visibleSeasonalEvents.length > 0 && (
                <div className="rounded-xl bg-white/90 border border-amber-200/80 p-3 space-y-2.5 shadow-2xs">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      <span className="text-xs font-bold text-[#1C1917]">
                        Chủ đề Mùa Lễ Hội
                      </span>
                    </div>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200/80">
                      Bật trọn bộ 1 chạm
                    </span>
                  </div>

                  <div className="space-y-2">
                    {visibleSeasonalEvents.map((ev) => {
                      const meta = SEASONAL_PACK_META[ev.id];
                      const isActive = settings.theme === ev.themeId;
                      return (
                        <div
                          key={ev.id}
                          role="button"
                          tabIndex={0}
                          onClick={() =>
                            updateSettings({
                              theme: ev.themeId,
                              introAnimation: ev.introId,
                            })
                          }
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              updateSettings({
                                theme: ev.themeId,
                                introAnimation: ev.introId,
                              });
                            }
                          }}
                          className={`relative rounded-xl border bg-gradient-to-r p-2.5 transition-all cursor-pointer ${
                            meta.accentStyle
                          } ${
                            isActive
                              ? 'ring-2 ring-amber-400 shadow-md scale-[1.01]'
                              : 'opacity-92 hover:opacity-100 hover:shadow-sm'
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            <div className="pt-0.5 pl-0.5">
                              <SeasonalLogo season={ev.id} size="sm" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-1.5">
                                <span className="text-xs font-bold truncate">
                                  {ev.labelVi} {meta.emoji}
                                </span>
                                {isActive && (
                                  <span
                                    className={`shrink-0 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold border ${meta.pillStyle}`}
                                  >
                                    <CheckCircle2 className="w-2.5 h-2.5" />
                                    <span>Đang bật</span>
                                  </span>
                                )}
                              </div>
                              <p className="text-[10px] text-white/80 leading-snug mt-0.5">
                                {meta.desc}
                              </p>
                              <div className="mt-2 flex items-center justify-between gap-2">
                                <span className="text-[10px] font-kai text-amber-200/95 truncate">
                                  {ev.wishVi} · {ev.wishZh}
                                </span>
                                {onPreviewIntro && ev.introId !== 'off' && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      if (ev.introId !== 'off') {
                                        onPreviewIntro(ev.introId);
                                      }
                                    }}
                                    className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white/15 hover:bg-white/25 text-[10px] font-semibold text-white border border-white/25 transition-colors cursor-pointer"
                                  >
                                    <Play className="w-2.5 h-2.5 fill-current" />
                                    <span>Xem thử Intro</span>
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Signature Artistic Style: Thủy Mặc (水墨) 1-Click Preset Card */}
              <div className="rounded-xl bg-white/90 border border-[#E7E2DA] p-3 space-y-2.5 shadow-2xs">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="inline-flex items-center justify-center w-4 h-4 rounded-sm bg-[#B8332A]/15 text-[#B8332A] font-kai text-[10px] font-bold shrink-0">
                      墨
                    </span>
                    <span className="text-xs font-bold text-[#1C1917] truncate">
                      Phong cách Nghệ thuật · Thủy Mặc (水墨)
                    </span>
                  </div>
                  <span className="shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-stone-100 text-stone-600 border border-[#E7E2DA]">
                    Trọn bộ 1 chạm
                  </span>
                </div>

                <div
                  role="button"
                  tabIndex={0}
                  onClick={handleApplyInkWashPack}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleApplyInkWashPack();
                    }
                  }}
                  className={`relative overflow-hidden rounded-xl border p-2.5 transition-all cursor-pointer ${
                    isFullInkWashPack || isInkWash
                      ? 'border-[#B8332A] ring-2 ring-[#B8332A]/25 shadow-md'
                      : 'border-[#D4CBB8] hover:border-[#8C8476] hover:shadow-sm'
                  }`}
                  style={{
                    background:
                      'linear-gradient(135deg, #FAF7F0 0%, #F1EBDD 55%, #E4DCCB 100%)',
                  }}
                >
                  {/* Subtle decorative Shan-Shui ridge silhouette */}
                  <svg
                    viewBox="0 0 320 64"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-11 opacity-75"
                  >
                    <path
                      d="M0,64 L0,44 C42,32 76,18 118,28 C162,38 198,16 244,24 C276,30 300,40 320,34 L320,64 Z"
                      fill="rgba(27, 25, 23, 0.065)"
                    />
                    <path
                      d="M0,64 L0,52 C56,42 110,48 168,38 C222,28 272,46 320,42 L320,64 Z"
                      fill="rgba(27, 25, 23, 0.08)"
                    />
                  </svg>

                  <div className="relative z-10 flex items-start gap-2.5">
                    <div className="pt-0.5 pl-0.5">
                      <SeasonalLogo inkWash size="sm" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="text-xs font-bold text-[#1B1917] truncate">
                          Thủy Mặc · Giấy Tuyên &amp; Sơn Thủy
                        </span>
                        {(isFullInkWashPack || isInkWash) && (
                          <span className="shrink-0 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[#B8332A]/12 text-[#B8332A] border border-[#B8332A]/35">
                            <CheckCircle2 className="w-2.5 h-2.5" />
                            <span>
                              {isFullInkWashPack ? 'Đang bật' : 'Đã chọn nền'}
                            </span>
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-[#57524B] leading-snug mt-0.5">
                        Nền giấy ngà sơn thủy, nét cọ chuyển trang, ấn triện đỏ,
                        mực loang &amp; Intro Thủy Mặc
                      </p>
                      <div className="mt-2 flex flex-wrap items-center justify-between gap-1.5">
                        <span className="text-[10px] font-kai text-[#57524B] truncate">
                          水墨丹青 · 笔墨生香
                        </span>
                        {onPreviewIntro && (
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onPreviewIntro('ink-wash');
                              }}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#1B1917]/8 hover:bg-[#1B1917]/15 text-[10px] font-semibold text-[#1B1917] border border-[#1B1917]/15 transition-colors cursor-pointer"
                            >
                              <Play className="w-2.5 h-2.5 fill-current" />
                              <span>Giọt mực</span>
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onPreviewIntro('ink-rain');
                              }}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#1B1917]/8 hover:bg-[#1B1917]/15 text-[10px] font-semibold text-[#1B1917] border border-[#1B1917]/15 transition-colors cursor-pointer"
                            >
                              <Play className="w-2.5 h-2.5 fill-current" />
                              <span>Mực loang</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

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

              {/* Custom Theme Selector */}
              <button
                type="button"
                onClick={() => updateSettings({ theme: 'custom' })}
                className={`w-full p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2.5 ${
                  settings.theme === 'custom'
                    ? 'bg-white border-[#C83E37] ring-2 ring-[#C83E37]/20 shadow-xs'
                    : 'bg-white/80 border-[#E7E2DA] hover:bg-white'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="w-7 h-7 rounded-lg shrink-0 border flex items-center justify-center shadow-2xs"
                    style={{
                      backgroundColor: settings.customColors.bg,
                      borderColor: settings.customColors.accent,
                    }}
                  >
                    <span
                      className="font-kai text-xs font-bold leading-none"
                      style={{ color: settings.customColors.accent }}
                    >
                      色
                    </span>
                  </span>
                  <div className="min-w-0">
                    <span className="block text-xs font-semibold text-[#1C1917] truncate">
                      Tự tùy chỉnh màu
                    </span>
                    <span className="block text-[10px] text-stone-500">
                      Chọn màu nền, thẻ và điểm nhấn riêng
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-stone-300"
                    style={{ backgroundColor: settings.customColors.bg }}
                  />
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-stone-300"
                    style={{ backgroundColor: settings.customColors.surface }}
                  />
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-stone-300"
                    style={{ backgroundColor: settings.customColors.accent }}
                  />
                </div>
              </button>

              {settings.theme === 'custom' && (
                <div className="grid grid-cols-3 gap-2 pt-1">
                  {(
                    [
                      { key: 'bg', label: 'Màu nền' },
                      { key: 'surface', label: 'Màu thẻ' },
                      { key: 'accent', label: 'Màu nhấn' },
                    ] as const
                  ).map((picker) => (
                    <label
                      key={picker.key}
                      className="flex flex-col items-center gap-1.5 p-2 rounded-xl bg-white border border-[#E7E2DA] cursor-pointer hover:border-[#C83E37]/40 transition-colors"
                    >
                      <span className="text-[11px] font-semibold text-stone-600">
                        {picker.label}
                      </span>
                      <input
                        type="color"
                        value={settings.customColors[picker.key]}
                        onChange={(e) =>
                          updateSettings({
                            customColors: {
                              ...settings.customColors,
                              [picker.key]: e.target.value,
                            },
                          })
                        }
                        className="w-8 h-7 rounded-md border border-[#E7E2DA] bg-transparent cursor-pointer"
                      />
                      <span className="text-[10px] font-mono text-stone-400 uppercase">
                        {settings.customColors[picker.key]}
                      </span>
                    </label>
                  ))}
                </div>
              )}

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

          {/* Section: Hiệu ứng chạm & Âm thanh */}
          <section data-tour="tour-settings-fx" className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500">
              <Sparkles className="w-4 h-4 text-[#C83E37]" />
              <span>Hiệu ứng chạm &amp; Âm thanh</span>
            </div>

            <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] p-4 space-y-4">
              {/* Click Visual Effect */}
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-[#1C1917]">
                  Hiệu ứng khi bấm nút
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {CLICK_EFFECT_OPTIONS.map((opt) => {
                    const active = settings.clickEffect === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateSettings({ clickEffect: opt.id })}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#C83E37] text-white border-[#C83E37] shadow-xs'
                            : 'bg-white text-stone-700 border-[#E7E2DA] hover:border-[#C83E37]/40'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Click Sound Effect */}
              <div className="pt-3 border-t border-[#E7E2DA] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#1C1917]">
                    Âm thanh bấm nút
                  </span>
                  <span className="text-[11px] text-stone-400">
                    Bấm để nghe thử
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {CLICK_SOUND_OPTIONS.map((opt) => {
                    const active = settings.clickSound === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        data-no-global-sound="true"
                        onClick={() => {
                          updateSettings({ clickSound: opt.id });
                          if (opt.id !== 'off') {
                            playClickSound(opt.id);
                          }
                        }}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#C83E37] text-white border-[#C83E37] shadow-xs'
                            : 'bg-white text-stone-700 border-[#E7E2DA] hover:border-[#C83E37]/40'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
              {/* Quiz Answer Feedback FX */}
              <div className="pt-3 border-t border-[#E7E2DA] space-y-3">
                <div className="space-y-1.5">
                  <span className="block text-xs font-semibold text-[#1C1917]">
                    Hiệu ứng trả lời đúng (Quiz)
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {QUIZ_CORRECT_FX_OPTIONS.map((opt) => {
                      const active = settings.quizCorrectFx === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            updateSettings({ quizCorrectFx: opt.id })
                          }
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                            active
                              ? 'bg-[#15803D] text-white border-[#15803D] shadow-xs'
                              : 'bg-white text-stone-700 border-[#E7E2DA] hover:border-[#15803D]/40'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="block text-xs font-semibold text-[#1C1917]">
                    Hiệu ứng trả lời sai (Quiz)
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {QUIZ_WRONG_FX_OPTIONS.map((opt) => {
                      const active = settings.quizWrongFx === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            updateSettings({ quizWrongFx: opt.id })
                          }
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                            active
                              ? 'bg-[#C83E37] text-white border-[#C83E37] shadow-xs'
                              : 'bg-white text-stone-700 border-[#E7E2DA] hover:border-[#C83E37]/40'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#1C1917]">
                      Âm thanh hiệu ứng Quiz
                    </p>
                    <p className="text-[11px] text-stone-500 mt-0.5">
                      Phát tiếng sấm sét, còi báo, nổ vui nhộn &amp; chiến thắng
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings.quizFxSound}
                    onClick={() =>
                      updateSettings({ quizFxSound: !settings.quizFxSound })
                    }
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                      settings.quizFxSound ? 'bg-[#C83E37]' : 'bg-stone-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${
                        settings.quizFxSound
                          ? 'translate-x-6'
                          : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Page Transition & App Opening Intro */}
              <div className="pt-3 border-t border-[#E7E2DA] space-y-3">
                <div className="space-y-1.5">
                  <span className="block text-xs font-semibold text-[#1C1917]">
                    Hiệu ứng chuyển trang &amp; chuyển cảnh
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {PAGE_TRANSITION_OPTIONS.map((opt) => {
                      const active = settings.pageTransition === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            updateSettings({ pageTransition: opt.id })
                          }
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                            active
                              ? 'bg-[#C83E37] text-white border-[#C83E37] shadow-xs'
                              : 'bg-white text-stone-700 border-[#E7E2DA] hover:border-[#C83E37]/40'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#1C1917]">
                      Animation mở ứng dụng
                    </span>
                    {onPreviewIntro && (
                      <button
                        type="button"
                        onClick={() =>
                          onPreviewIntro(
                            settings.introAnimation === 'off'
                              ? 'calligraphy'
                              : settings.introAnimation,
                          )
                        }
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#C83E37] hover:underline cursor-pointer"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>Xem thử</span>
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {INTRO_ANIMATION_OPTIONS.map((opt) => {
                      const active = settings.introAnimation === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            updateSettings({ introAnimation: opt.id })
                          }
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                            active
                              ? 'bg-[#C83E37] text-white border-[#C83E37] shadow-xs'
                              : 'bg-white text-stone-700 border-[#E7E2DA] hover:border-[#C83E37]/40'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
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
          <section data-tour="tour-settings-system" className="space-y-3">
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

              {(onReplayTour || onReplayCurrentPageTour) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {onReplayCurrentPageTour && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onReplayCurrentPageTour();
                      }}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-red-50 text-[#1C1917] hover:text-[#C83E37] border border-[#E7E2DA] hover:border-[#C83E37]/40 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <Compass className="w-3.5 h-3.5 text-[#C83E37]" />
                      <span>Hướng dẫn trang này</span>
                    </button>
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
                      <span>Xem lại từ đầu</span>
                    </button>
                  )}
                </div>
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
