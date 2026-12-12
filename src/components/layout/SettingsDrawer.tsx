import { useEffect, useState } from 'react';
import {
  ArrowDownToLine,
  Check,
  CheckCircle2,
  ChevronRight,
  Coffee,
  Compass,
  Copy,
  Database,
  Heart,
  Info,
  Mail,
  Monitor,
  Palette,
  Play,
  RefreshCw,
  RotateCcw,
  Scale,
  Sparkles,
  Trash2,
  Trophy,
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
import { SubViewTransition, useTransitionDirection } from './PageTransition';
import SeasonalLogo from './SeasonalLogo';
import SpeechSettingsSection from '../speaking/SpeechSettingsSection';
import { OPEN_SETTINGS_EVENT } from '../../utils/micDevice';

interface SettingsDrawerProps {
  isOpen: boolean;
  suspendEscape?: boolean;
  onClose: () => void;
  onOpenAbout: () => void;
  onStartUpdate: (info: UpdateCheckResult) => void;
  onReplayTour?: () => void;
  onReplayCurrentPageTour?: () => void;
  onPreviewIntro?: (style: Exclude<IntroAnimationId, 'off'>) => void;
}

type SettingsCategoryId =
  | 'theme'
  | 'motion'
  | 'quiz-fx'
  | 'audio'
  | 'system'
  | 'data'
  | 'support';

interface SettingsCategoryItem {
  id: SettingsCategoryId;
  label: string;
  desc: string;
  icon: typeof Palette;
  tourId?: string;
}

const SETTINGS_CATEGORIES: SettingsCategoryItem[] = [
  {
    id: 'theme',
    label: 'Giao diện & Nền',
    desc: 'Chủ đề lễ hội, Thủy Mặc, phông nền & cỡ chữ',
    icon: Palette,
    tourId: 'tour-settings-theme',
  },
  {
    id: 'motion',
    label: 'Hoạt ảnh & Chạm',
    desc: 'Chuyển cảnh, Intro mở app & hiệu ứng bấm',
    icon: Sparkles,
    tourId: 'tour-settings-fx',
  },
  {
    id: 'quiz-fx',
    label: 'Hiệu ứng Quiz',
    desc: 'Hiệu ứng trả lời đúng/sai & âm thanh Quiz',
    icon: Trophy,
  },
  {
    id: 'audio',
    label: 'Âm thanh & Luyện nói',
    desc: 'Tốc độ đọc, mô hình luyện nói, lọc âm DSP & micro',
    icon: Volume2,
    tourId: 'tour-settings-audio',
  },
  {
    id: 'system',
    label: 'Hệ thống & Cập nhật',
    desc: 'Khay hệ thống, hướng dẫn, cập nhật & giấy phép',
    icon: Monitor,
    tourId: 'tour-settings-system',
  },
  {
    id: 'data',
    label: 'Dữ liệu & Đặt lại',
    desc: 'Khôi phục mặc định & quản lý tiến độ học',
    icon: Database,
  },
  {
    id: 'support',
    label: 'Ủng hộ nhà phát triển',
    desc: 'Mời tác giả một ly cà phê tiếp động lực duy trì app',
    icon: Coffee,
  },
];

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
    desc: 'Tranh tuyết mùa đông, logo hoa tuyết 6 cánh băng giá & Intro điện ảnh',
  },
  'new-year': {
    emoji: '🌸',
    accentStyle:
      'from-amber-800/95 via-amber-700/90 to-red-800/90 border-amber-300/50 text-amber-50',
    pillStyle: 'bg-amber-200/25 text-amber-100 border-amber-200/50',
    desc: 'Tranh hoa mai nắng Xuân, logo hoa mai 5 cánh nở rộ & Intro điện ảnh',
  },
  'lunar-new-year': {
    emoji: '🏮',
    accentStyle:
      'from-red-900 via-red-800 to-amber-900/90 border-amber-400/45 text-amber-50',
    pillStyle: 'bg-amber-300/25 text-amber-100 border-amber-300/50',
    desc: 'Hoa mai vàng, đèn lồng đỏ, xu may mắn & Intro Xuân Tết Nguyên Đán',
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
  { id: 'ink-rain', label: 'Thủy Mặc · Mực loang giấy dó' },
  { id: 'ink-wash', label: 'Thủy Mặc · Giọt mực' },
  { id: 'calligraphy', label: 'Á Đông thư pháp' },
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
  suspendEscape = false,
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

  const [activeCategory, setActiveCategory] =
    useState<SettingsCategoryId>('theme');
  const [checkingUpdate, setCheckingUpdate] = useState(false);
  const [updateCheckResult, setUpdateCheckResult] =
    useState<UpdateCheckResult | null>(null);
  const [confirmResetProgress, setConfirmResetProgress] = useState(false);
  const [settingsResetNotice, setSettingsResetNotice] = useState(false);
  const [copiedBankAccount, setCopiedBankAccount] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const categoryIndex = SETTINGS_CATEGORIES.findIndex(
    (c) => c.id === activeCategory,
  );
  const categoryDir = useTransitionDirection(Math.max(0, categoryIndex));

  useEffect(() => {
    const handleOpenSettings = (ev: Event) => {
      const cat = (ev as CustomEvent<{ category?: SettingsCategoryId }>).detail
        ?.category;
      if (cat && SETTINGS_CATEGORIES.some((c) => c.id === cat)) {
        setActiveCategory(cat);
      }
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, handleOpenSettings);
    return () =>
      window.removeEventListener(OPEN_SETTINGS_EVENT, handleOpenSettings);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setConfirmResetProgress(false);
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (suspendEscape) return;
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, suspendEscape, onClose]);

  useEffect(() => {
    if (!settingsResetNotice) return;
    const timer = window.setTimeout(() => setSettingsResetNotice(false), 2000);
    return () => window.clearTimeout(timer);
  }, [settingsResetNotice]);

  useEffect(() => {
    if (!copiedBankAccount) return;
    const timer = window.setTimeout(() => setCopiedBankAccount(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copiedBankAccount]);

  useEffect(() => {
    if (!copiedEmail) return;
    const timer = window.setTimeout(() => setCopiedEmail(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copiedEmail]);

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
  const currentCat =
    SETTINGS_CATEGORIES.find((c) => c.id === activeCategory) ??
    SETTINGS_CATEGORIES[0];
  const CurrentCatIcon = currentCat.icon;

  const handleApplyInkWashPack = () => {
    updateSettings({
      theme: 'ink-wash',
      pageTransition: 'ink-brush',
      introAnimation: 'ink-rain',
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
        releaseUrl: '',
        releaseNotes: '',
        downloadUrl: '',
        assetName: '',
        assetSize: 0,
        asarUrl: '',
        asarName: '',
        canHotUpdate: false,
        error: 'Không thể kiểm tra cập nhật lúc này.',
      });
    } finally {
      setCheckingUpdate(false);
    }
  };

  const handleTriggerUpdate = () => {
    if (!updateCheckResult || updateCheckResult.status !== 'available') return;
    onClose();
    onStartUpdate(updateCheckResult);
  };

  const handleResetSettings = () => {
    resetSettings();
    setSettingsResetNotice(true);
  };

  const handleCopyBankAccount = async () => {
    try {
      await navigator.clipboard.writeText('8872598251');
      setCopiedBankAccount(true);
    } catch {
      // ignore clipboard errors in restricted environments
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('phucnv126@gmail.com');
      setCopiedEmail(true);
    } catch {
      // ignore clipboard errors in restricted environments
    }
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
        className={`w-full max-w-[820px] h-full bg-white border-r border-[#E7E2DA] shadow-2xl flex flex-col overflow-hidden ${
          isClosing ? 'xhz-drawer-out' : 'xhz-drawer-in'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Drawer Header */}
        <div className="px-5 py-3.5 bg-[#FAF8F5] border-b border-[#E7E2DA] flex items-center justify-between gap-3 shrink-0">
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
                XueHanzi v{__APP_VERSION__} · Chọn mục bên trái để tùy chỉnh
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

        {/* 2-Column Split Body: Left Category Rail + Right Detail Customization Pane */}
        <div className="flex-1 min-h-0 flex flex-col sm:flex-row overflow-hidden">
          {/* Left Category Navigation Rail */}
          <nav
            aria-label="Danh mục cài đặt"
            className="sm:w-[268px] shrink-0 bg-[#FAF8F5]/85 border-b sm:border-b-0 sm:border-r border-[#E7E2DA] p-2.5 sm:p-3 flex sm:flex-col gap-1 overflow-x-auto sm:overflow-y-auto"
          >
            {SETTINGS_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  data-tour={cat.tourId}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setConfirmResetProgress(false);
                  }}
                  className={`group shrink-0 sm:w-full flex items-center justify-between gap-1.5 px-2.5 py-2.5 rounded-xl text-left transition-all cursor-pointer border ${
                    active
                      ? 'bg-white text-[#C83E37] border-[#C83E37]/35 shadow-xs font-bold'
                      : 'bg-transparent text-stone-700 border-transparent hover:bg-white/75 hover:text-[#1C1917] font-medium'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        active
                          ? 'bg-[#C83E37]/12 text-[#C83E37]'
                          : 'bg-stone-200/60 text-stone-500 group-hover:text-stone-700'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-xs whitespace-nowrap">{cat.label}</span>
                  </div>
                  <ChevronRight
                    className={`hidden sm:block w-3.5 h-3.5 shrink-0 transition-transform ${
                      active
                        ? 'text-[#C83E37] translate-x-0.5'
                        : 'text-stone-300 group-hover:text-stone-500'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right Active Category Customization Panel */}
          <div className="flex-1 min-w-0 overflow-y-auto p-4 sm:p-6 bg-white">
            {/* Active Category Title Header */}
            <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-[#E7E2DA]">
              <span className="w-8 h-8 rounded-xl bg-[#C83E37]/10 text-[#C83E37] flex items-center justify-center shrink-0">
                <CurrentCatIcon className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-[#1C1917] leading-tight">
                  {currentCat.label}
                </h3>
                <p className="text-[11px] text-stone-500 mt-0.5">
                  {currentCat.desc}
                </p>
              </div>
            </div>

            <SubViewTransition
              transitionKey={activeCategory}
              direction={categoryDir}
            >
              {/* ================= 1. GIAO DIỆN & PHÔNG NỀN ================= */}
              {activeCategory === 'theme' && (
                <div className="space-y-4 text-sm">
                  {/* Dedicated Seasonal Events Pack Card */}
                  {visibleSeasonalEvents.length > 0 && (
                    <div className="rounded-2xl bg-[#FAF8F5] border border-amber-200/80 p-3.5 space-y-2.5">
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

                      <div className="grid grid-cols-1 gap-2">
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
                              className={`relative rounded-xl border bg-gradient-to-r p-3 transition-all cursor-pointer ${
                                meta.accentStyle
                              } ${
                                isActive
                                  ? 'ring-2 ring-amber-400 shadow-md'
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
                  <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="inline-flex items-center justify-center w-4 h-4 rounded-sm bg-[#B8332A]/15 text-[#B8332A] font-kai text-[10px] font-bold shrink-0">
                          墨
                        </span>
                        <span className="text-xs font-bold text-[#1C1917] truncate">
                          Phong cách Nghệ thuật · Thủy Mặc (水墨)
                        </span>
                      </div>
                      <span className="shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white text-stone-600 border border-[#E7E2DA]">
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
                      className={`relative overflow-hidden rounded-xl border p-3 transition-all cursor-pointer ${
                        isFullInkWashPack || isInkWash
                          ? 'border-[#B8332A] ring-2 ring-[#B8332A]/25 shadow-md'
                          : 'border-[#D4CBB8] hover:border-[#8C8476] hover:shadow-sm'
                      }`}
                      style={{
                        background:
                          'linear-gradient(135deg, #FAF7F0 0%, #F1EBDD 55%, #E4DCCB 100%)',
                      }}
                    >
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
                            Nền giấy ngà sơn thủy, nét cọ chuyển trang, ấn triện
                            đỏ, mực loang &amp; Intro Mực loang giấy dó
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
                                    onPreviewIntro('ink-rain');
                                  }}
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#1B1917]/8 hover:bg-[#1B1917]/15 text-[10px] font-semibold text-[#1B1917] border border-[#1B1917]/15 transition-colors cursor-pointer"
                                >
                                  <Play className="w-2.5 h-2.5 fill-current" />
                                  <span>Mực loang</span>
                                </button>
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
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Theme Swatch Grid + Custom Colors + Font Scale */}
                  <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] p-4 space-y-3.5">
                    <span className="block text-xs font-bold text-[#1C1917]">
                      Phông nền giao diện
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {THEME_OPTIONS.map((theme) => {
                        const active = settings.theme === theme.id;
                        return (
                          <button
                            key={theme.id}
                            type="button"
                            onClick={() => updateSettings({ theme: theme.id })}
                            className={`p-2 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2 ${
                              active
                                ? 'bg-white border-[#C83E37] ring-2 ring-[#C83E37]/20 shadow-xs'
                                : 'bg-white/80 border-[#E7E2DA] hover:bg-white'
                            }`}
                          >
                            <span
                              className="w-6 h-6 rounded-lg shrink-0 border flex items-center justify-center shadow-2xs"
                              style={{
                                backgroundColor: theme.bgHex,
                                borderColor: theme.borderHex,
                              }}
                            >
                              <span
                                className="font-kai text-[11px] font-bold leading-none"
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
                          style={{
                            backgroundColor: settings.customColors.surface,
                          }}
                        />
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-stone-300"
                          style={{
                            backgroundColor: settings.customColors.accent,
                          }}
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
                              onClick={() =>
                                updateSettings({ fontScale: opt.id })
                              }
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
                </div>
              )}

              {/* ================= 2. HOẠT ẢNH & CHẠM ================= */}
              {activeCategory === 'motion' && (
                <div className="space-y-4 text-sm">
                  {/* App Opening Intro & Page Transition */}
                  <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] p-4 space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#1C1917]">
                          Animation mở ứng dụng (Intro)
                        </span>
                        {onPreviewIntro && (
                          <button
                            type="button"
                            onClick={() =>
                              onPreviewIntro(
                                settings.introAnimation === 'off'
                                  ? 'ink-rain'
                                  : settings.introAnimation,
                              )
                            }
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#C83E37] hover:bg-[#A9322C] text-[11px] font-semibold text-white shadow-xs transition-colors cursor-pointer"
                          >
                            <Play className="w-3 h-3 fill-current" />
                            <span>Xem thử ngay</span>
                          </button>
                        )}
                      </div>
                      <p className="text-[11px] text-stone-500">
                        Xem xong sẽ tự động trở lại ngay màn hình tùy chỉnh này.
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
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

                    <div className="pt-3.5 border-t border-[#E7E2DA] space-y-2">
                      <span className="block text-xs font-bold text-[#1C1917]">
                        Hiệu ứng chuyển trang &amp; chuyển mục con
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
                  </div>

                  {/* Click Visual & Sound Effect */}
                  <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] p-4 space-y-4">
                    <div className="space-y-2">
                      <span className="block text-xs font-bold text-[#1C1917]">
                        Hiệu ứng khi bấm nút
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {CLICK_EFFECT_OPTIONS.map((opt) => {
                          const active = settings.clickEffect === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() =>
                                updateSettings({ clickEffect: opt.id })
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

                    <div className="pt-3.5 border-t border-[#E7E2DA] space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#1C1917]">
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
                  </div>
                </div>
              )}

              {/* ================= 3. HIỆU ỨNG QUIZ ================= */}
              {activeCategory === 'quiz-fx' && (
                <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] p-4 space-y-4 text-sm">
                  <div className="space-y-2">
                    <span className="block text-xs font-bold text-[#1C1917]">
                      Hiệu ứng trả lời đúng (toàn màn hình)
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
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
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

                  <div className="pt-3.5 border-t border-[#E7E2DA] space-y-2">
                    <span className="block text-xs font-bold text-[#1C1917]">
                      Hiệu ứng trả lời sai (toàn màn hình)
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
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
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

                  <div className="pt-3.5 border-t border-[#E7E2DA] flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#1C1917]">
                        Âm thanh hiệu ứng Quiz
                      </p>
                      <p className="text-[11px] text-stone-500 mt-0.5">
                        Phát tiếng sấm sét, còi báo, nổ vui nhộn &amp; chiến
                        thắng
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
              )}

              {/* ================= 4. ÂM THANH & LUYỆN NÓI ================= */}
              {activeCategory === 'audio' && (
                <div className="space-y-4">
                  <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] p-4 space-y-4 text-sm">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#1C1917]">
                        Tốc độ đọc mặc định
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          speakChinese(
                            '你好，欢迎学习中文',
                            settings.speechRate,
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white hover:bg-red-50 text-xs font-semibold text-[#C83E37] border border-[#E7E2DA] hover:border-[#C83E37]/40 transition-colors cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Nghe thử</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-5 gap-2">
                      {SPEECH_RATES.map((rate) => {
                        const active =
                          Math.abs(settings.speechRate - rate) < 0.01;
                        return (
                          <button
                            key={rate}
                            type="button"
                            onClick={() => updateSettings({ speechRate: rate })}
                            className={`py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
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
                  <div className="pt-4 border-t border-[#E7E2DA] flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#1C1917]">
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
                        updateSettings({
                          autoPlayAudio: !settings.autoPlayAudio,
                        })
                      }
                      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                        settings.autoPlayAudio
                          ? 'bg-[#C83E37]'
                          : 'bg-stone-300'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${
                          settings.autoPlayAudio
                            ? 'translate-x-6'
                            : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                  </div>

                  {/* Speech Recognition Model Manager, DSP & Mic */}
                  <SpeechSettingsSection />
                </div>
              )}

              {/* ================= 5. HỆ THỐNG & CẬP NHẬT ================= */}
              {activeCategory === 'system' && (
                <div className="space-y-4 text-sm">
                  {hasDesktopTray && (
                    <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] p-4 space-y-2.5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[#1C1917]">
                            {window.xuehanziPlatform?.isMac
                              ? 'Chạy trong nền trên thanh Menu Bar (macOS)'
                              : 'Chạy trong nền với Windows Tray Icon'}
                          </p>
                          <p className="text-[11px] text-stone-500 mt-1 leading-relaxed">
                            Khi đóng cửa sổ, ứng dụng sẽ giải phóng RAM giao
                            diện và giữ biểu tượng gọn nhẹ trên khay hệ thống để
                            xem &amp; đánh dấu nhanh 10 từ gợi ý mỗi ngày.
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
                            settings.runInBackground
                              ? 'bg-[#C83E37]'
                              : 'bg-stone-300'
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
                  )}

                  <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] p-4 space-y-3.5">
                    <div className="flex items-start justify-between gap-2 text-xs">
                      <div className="flex items-start gap-2 min-w-0">
                        <Info className="w-4 h-4 text-[#C83E37] mt-0.5 shrink-0" />
                        <div className="min-w-0">
                          <p className="font-bold text-[#1C1917]">
                            XueHanzi{' '}
                            <span className="text-[#C83E37]">
                              v{__APP_VERSION__}
                            </span>
                          </p>
                          <p className="text-[11px] text-stone-500 mt-0.5">
                            Phát triển bởi{' '}
                            <strong className="text-stone-700">phucnv126</strong>
                          </p>
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-stone-500 mt-1">
                            <Mail className="w-3 h-3 text-[#C83E37] shrink-0" />
                            <span>Liên hệ:</span>
                            <a
                              href="mailto:phucnv126@gmail.com"
                              className="font-medium text-stone-700 hover:text-[#C83E37] underline decoration-stone-300 hover:decoration-[#C83E37] underline-offset-2 transition-colors select-all"
                            >
                              phucnv126@gmail.com
                            </a>
                            <button
                              type="button"
                              onClick={handleCopyEmail}
                              title="Sao chép email"
                              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-white hover:bg-red-50 text-stone-600 hover:text-[#C83E37] border border-[#E7E2DA] text-[10px] font-semibold transition-colors cursor-pointer"
                            >
                              {copiedEmail ? (
                                <>
                                  <Check className="w-2.5 h-2.5 text-[#15803D]" />
                                  <span className="text-[#15803D]">Đã chép</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-2.5 h-2.5" />
                                  <span>Chép</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-emerald-50 text-[#15803D] border border-emerald-200 shrink-0">
                        MIT
                      </span>
                    </div>

                    {hasDesktopUpdater && (
                      <div className="space-y-2 pt-3 border-t border-[#E7E2DA]">
                        <p className="text-[11px] text-stone-500 leading-relaxed">
                          Ứng dụng tự động kiểm tra và cập nhật khi khởi động. Khi
                          đang sử dụng, bạn có thể bấm kiểm tra thủ công bên dưới:
                        </p>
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
                          <div className="text-xs px-3 py-2 rounded-xl bg-white border border-[#E7E2DA] flex flex-wrap items-center justify-between gap-2">
                            {updateCheckResult.status === 'up-to-date' && (
                              <span className="inline-flex items-center gap-1.5 text-[#15803D] font-medium">
                                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                                <span>
                                  Đang ở bản mới nhất v
                                  {updateCheckResult.currentVersion}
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
                                Không thể kiểm tra (ngoại tuyến hoặc GitHub tạm
                                bận).
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {(onReplayTour || onReplayCurrentPageTour) && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-[#E7E2DA]">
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
                </div>
              )}

              {/* ================= 6. DỮ LIỆU & ĐẶT LẠI ================= */}
              {activeCategory === 'data' && (
                <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] p-4 space-y-3 text-sm">
                  <div className="space-y-1.5">
                    <p className="text-xs font-bold text-[#1C1917]">
                      Cài đặt giao diện &amp; âm thanh
                    </p>
                    <p className="text-[11px] text-stone-500 leading-relaxed">
                      Đưa toàn bộ chủ đề, hoạt ảnh và âm thanh về bộ mặc định
                      (Thủy Mặc · Mực loang giấy dó). Không ảnh hưởng đến tiến
                      độ học tập.
                    </p>
                    <button
                      type="button"
                      onClick={handleResetSettings}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white hover:bg-stone-50 text-stone-700 border border-[#E7E2DA] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>
                        {settingsResetNotice
                          ? 'Đã khôi phục cài đặt mặc định'
                          : 'Khôi phục cài đặt mặc định'}
                      </span>
                    </button>
                  </div>

                  <div className="pt-3.5 border-t border-[#E7E2DA] space-y-2">
                    <p className="text-xs font-bold text-[#C83E37]">
                      Vùng dữ liệu học tập
                    </p>
                    {!confirmResetProgress ? (
                      <button
                        type="button"
                        onClick={() => setConfirmResetProgress(true)}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white hover:bg-red-50 text-[#C83E37] border border-red-200 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Đặt lại toàn bộ tiến độ</span>
                      </button>
                    ) : (
                      <div className="rounded-xl bg-red-50 border border-red-200 p-3.5 space-y-2.5 text-xs">
                        <p className="text-[#C83E37] font-medium leading-relaxed">
                          Xoá toàn bộ từ đã thuộc, lịch SRS, ngữ pháp, bài đọc
                          và lịch sử kiểm tra trên máy này?
                        </p>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              resetProgress();
                              setConfirmResetProgress(false);
                            }}
                            className="flex-1 py-2 rounded-lg bg-[#C83E37] hover:bg-[#A9322C] text-white font-semibold cursor-pointer"
                          >
                            Xác nhận xoá
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmResetProgress(false)}
                            className="flex-1 py-2 rounded-lg bg-white text-stone-700 border border-stone-200 hover:bg-stone-50 font-semibold cursor-pointer"
                          >
                            Huỷ
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
              {/* ================= 7. ỦNG HỘ NHÀ PHÁT TRIỂN ================= */}
              {activeCategory === 'support' && (
                <div className="space-y-4 text-sm">
                  <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] p-5 space-y-4">
                    <div className="flex items-start gap-3">
                      <span className="w-10 h-10 rounded-xl bg-[#C83E37]/12 text-[#C83E37] flex items-center justify-center shrink-0">
                        <Coffee className="w-5 h-5" />
                      </span>
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-[#1C1917]">
                          Mời nhà phát triển một ly cà phê
                        </p>
                        <p className="text-xs text-stone-600 leading-relaxed">
                          Nếu bạn thấy XueHanzi hữu ích trong hành trình học
                          tiếng Trung, bạn có thể ủng hộ nhà phát triển một ít
                          cà phê để tiếp thêm động lực duy trì và phát triển
                          thêm nhiều tính năng mới nhé!
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-center gap-3 pt-1">
                      <div
                        style={{ backgroundColor: '#FFFFFF' }}
                        className="p-3 rounded-2xl border border-[#E7E2DA] shadow-xs w-full max-w-[300px]"
                      >
                        <img
                          src="./assets/donate-qr.jpg"
                          alt="Mã VietQR BIDV - NGUYEN VAN PHUC - 8872598251"
                          className="w-full h-auto rounded-xl block mx-auto select-none"
                        />
                      </div>

                      <div className="w-full max-w-[300px] rounded-xl bg-white border border-[#E7E2DA] px-3.5 py-2.5 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[11px] text-stone-500">
                            BIDV · NGUYEN VAN PHUC
                          </p>
                          <p className="text-xs font-bold tracking-wide text-[#1C1917] select-all">
                            8872598251
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleCopyBankAccount}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#FAF8F5] hover:bg-red-50 text-stone-700 hover:text-[#C83E37] border border-[#E7E2DA] hover:border-[#C83E37]/40 text-[11px] font-semibold transition-colors shrink-0 cursor-pointer"
                        >
                          {copiedBankAccount ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#15803D]" />
                              <span className="text-[#15803D]">Đã chép</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Chép STK</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#E7E2DA] flex items-center justify-center gap-1.5 text-[11px] text-stone-500 text-center">
                      <Heart className="w-3.5 h-3.5 text-[#C83E37] shrink-0" />
                      <span>
                        Hoàn toàn tự nguyện · XueHanzi luôn miễn phí và không
                        quảng cáo. Cảm ơn bạn rất nhiều!
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </SubViewTransition>
          </div>
        </div>
      </aside>
    </div>
  );
}
