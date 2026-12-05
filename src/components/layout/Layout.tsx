import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  BookA,
  BookOpen,
  BookOpenText,
  BookText,
  Check,
  ClipboardCheck,
  Flame,
  GraduationCap,
  LayoutDashboard,
  Menu,
  Network,
  PenTool,
  Search,
} from 'lucide-react';
import type { AppPage } from '../../types';
import { useProgressStore } from '../../store/useProgressStore';
import AboutLicenseModal from './AboutLicenseModal';
import DailyStreakCelebration from './DailyStreakCelebration';
import InteractionEffects from './InteractionEffects';
import OnboardingTour, {
  dismissAllTours,
  isTourSeen,
  markTourSeen,
  resetAllTours,
} from './OnboardingTour';
import type { TourScope } from '../../data/tourGuides';
import SettingsDrawer from './SettingsDrawer';
import UpdateBanner from './UpdateBanner';
import UpdateScreen from './UpdateScreen';

interface LayoutProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage) => void;
  onOpenQuickDict?: () => void;
  children: ReactNode;
}

const NAV_ITEMS: {
  id: AppPage;
  label: string;
  shortLabel: string;
  icon: typeof LayoutDashboard;
}[] = [
  {
    id: 'dashboard',
    label: 'Tổng quan',
    shortLabel: 'Tổng quan',
    icon: LayoutDashboard,
  },
  {
    id: 'lessons',
    label: 'Bài học',
    shortLabel: 'Bài học',
    icon: GraduationCap,
  },
  {
    id: 'vocab',
    label: 'Từ vựng',
    shortLabel: 'Từ vựng',
    icon: BookOpen,
  },
  {
    id: 'dictionary',
    label: 'Từ điển',
    shortLabel: 'Từ điển',
    icon: BookA,
  },
  {
    id: 'reading',
    label: 'Luyện đọc',
    shortLabel: 'Đọc',
    icon: BookOpenText,
  },
  {
    id: 'radicals',
    label: 'Bộ thủ',
    shortLabel: 'Bộ thủ',
    icon: Network,
  },
  {
    id: 'grammar',
    label: 'Ngữ pháp',
    shortLabel: 'Ngữ pháp',
    icon: BookText,
  },
  {
    id: 'writing',
    label: 'Luyện viết',
    shortLabel: 'Viết',
    icon: PenTool,
  },
  {
    id: 'quiz',
    label: 'Kiểm tra',
    shortLabel: 'Test',
    icon: ClipboardCheck,
  },
];

export default function Layout({
  currentPage,
  onNavigate,
  onOpenQuickDict,
  children,
}: LayoutProps) {
  const { streakDays, lastSavedAt, recordDailyCheckIn } = useProgressStore();
  const [showSavedBadge, setShowSavedBadge] = useState(false);
  const [showSettingsDrawer, setShowSettingsDrawer] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [activeTourScope, setActiveTourScope] = useState<TourScope | null>(null);
  const [flamePulse, setFlamePulse] = useState(false);
  const [streakCelebration, setStreakCelebration] = useState<{
    previousStreak: number;
    newStreak: number;
    isNewDay: boolean;
  } | null>(null);
  const [activeUpdate, setActiveUpdate] = useState<UpdateCheckResult | null>(
    null,
  );
  const activeUpdateRef = useRef<UpdateCheckResult | null>(null);
  activeUpdateRef.current = activeUpdate;
  const checkedInRef = useRef(false);
  const pendingStreakRef = useRef<{
    previousStreak: number;
    newStreak: number;
    isNewDay: boolean;
  } | null>(null);

  const triggerStreakCelebration = useCallback(
    (payload: {
      previousStreak: number;
      newStreak: number;
      isNewDay: boolean;
    }) => {
      setStreakCelebration(payload);
      setFlamePulse(true);
      window.setTimeout(() => setFlamePulse(false), 1600);
    },
    [],
  );

  const handleStartUpdate = (info: UpdateCheckResult) => {
    setShowSettingsDrawer(false);
    setShowAboutModal(false);
    setActiveTourScope(null);
    setStreakCelebration(null);
    setActiveUpdate(info);
  };

  const handleCompleteOnboarding = () => {
    const completedScope = activeTourScope;
    if (completedScope) {
      markTourSeen(completedScope);
    }
    setActiveTourScope(null);
    if (completedScope === 'main') {
      const pending = pendingStreakRef.current;
      if (pending) {
        pendingStreakRef.current = null;
        window.setTimeout(() => {
          if (!activeUpdateRef.current) {
            triggerStreakCelebration(pending);
          }
        }, 260);
      }
    }
  };

  const handleDismissAllTours = () => {
    dismissAllTours();
    setActiveTourScope(null);
  };

  const handleReplayTour = () => {
    resetAllTours();
    setShowSettingsDrawer(false);
    setShowAboutModal(false);
    setStreakCelebration(null);
    setActiveTourScope('main');
  };

  const handleReplayCurrentPageTour = () => {
    setShowSettingsDrawer(false);
    setShowAboutModal(false);
    setStreakCelebration(null);
    window.setTimeout(() => {
      setActiveTourScope(currentPage);
    }, 180);
  };

  const handleCloseStreakCelebration = useCallback(() => {
    setStreakCelebration(null);
  }, []);

  const handlePreviewStreak = () => {
    const current = Math.max(1, streakDays);
    triggerStreakCelebration({
      previousStreak: Math.max(0, current - 1),
      newStreak: current,
      isNewDay: false,
    });
  };

  useEffect(() => {
    const onboardingPending = !isTourSeen('main');

    // Daily automatic check-in on launch
    let streakTimer: number | undefined;
    if (!checkedInRef.current) {
      checkedInRef.current = true;
      const result = recordDailyCheckIn();
      if (result.isNewDay) {
        if (onboardingPending) {
          pendingStreakRef.current = result;
        } else {
          streakTimer = window.setTimeout(() => {
            if (!activeUpdateRef.current) {
              triggerStreakCelebration(result);
            }
          }, 480);
        }
      }
    }

    let onboardingTimer: number | undefined;
    if (onboardingPending) {
      onboardingTimer = window.setTimeout(() => {
        if (!activeUpdateRef.current) {
          setActiveTourScope('main');
        }
      }, 550);
    }

    return () => {
      if (streakTimer !== undefined) window.clearTimeout(streakTimer);
      if (onboardingTimer !== undefined) window.clearTimeout(onboardingTimer);
    };
  }, [recordDailyCheckIn, triggerStreakCelebration]);

  // First-visit detailed tour when switching to any tab (after main overview is seen)
  useEffect(() => {
    if (
      activeTourScope !== null ||
      showSettingsDrawer ||
      showAboutModal ||
      Boolean(activeUpdate) ||
      Boolean(streakCelebration)
    ) {
      return;
    }
    if (!isTourSeen('main')) return;
    if (isTourSeen(currentPage)) return;

    const timer = window.setTimeout(() => {
      if (!activeUpdateRef.current && !isTourSeen(currentPage)) {
        setActiveTourScope(currentPage);
      }
    }, 420);
    return () => window.clearTimeout(timer);
  }, [
    currentPage,
    activeTourScope,
    showSettingsDrawer,
    showAboutModal,
    activeUpdate,
    streakCelebration,
  ]);

  // First-visit detailed tour when opening SettingsDrawer
  useEffect(() => {
    if (!showSettingsDrawer || activeTourScope !== null || Boolean(activeUpdate)) {
      return;
    }
    if (isTourSeen('settings')) return;

    const timer = window.setTimeout(() => {
      if (!activeUpdateRef.current && !isTourSeen('settings')) {
        setActiveTourScope('settings');
      }
    }, 340);
    return () => window.clearTimeout(timer);
  }, [showSettingsDrawer, activeTourScope, activeUpdate]);

  const desktopNavRef = useRef<HTMLElement | null>(null);
  const desktopTabRefs = useRef<Partial<Record<AppPage, HTMLButtonElement | null>>>({});
  const [navPill, setNavPill] = useState<{
    left: number;
    width: number;
    ready: boolean;
    animate: boolean;
  }>({ left: 0, width: 0, ready: false, animate: false });

  const measureNavPill = useCallback(
    (animate: boolean) => {
      const btn = desktopTabRefs.current[currentPage];
      if (!btn || btn.offsetWidth === 0) return;
      setNavPill((prev) => ({
        left: btn.offsetLeft,
        width: btn.offsetWidth,
        ready: true,
        animate: animate && prev.ready,
      }));
    },
    [currentPage],
  );

  useLayoutEffect(() => {
    measureNavPill(true);
  }, [measureNavPill]);

  useEffect(() => {
    const handleResize = () => measureNavPill(false);
    window.addEventListener('resize', handleResize);
    const navEl = desktopNavRef.current;
    let observer: ResizeObserver | undefined;
    if (navEl && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => measureNavPill(false));
      observer.observe(navEl);
    }
    return () => {
      window.removeEventListener('resize', handleResize);
      observer?.disconnect();
    };
  }, [measureNavPill]);

  useEffect(() => {
    if (!lastSavedAt) return;
    setShowSavedBadge(true);
    const timer = window.setTimeout(() => setShowSavedBadge(false), 2200);
    return () => window.clearTimeout(timer);
  }, [lastSavedAt]);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1917] flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E7E2DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Left: Hamburger Settings Trigger + Brand */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              data-tour="settings-btn"
              onClick={() => setShowSettingsDrawer(true)}
              aria-label="Mở cài đặt"
              title="Cài đặt"
              className="w-9 h-9 rounded-xl bg-[#FAF8F5] hover:bg-stone-100 text-stone-600 hover:text-[#C83E37] border border-[#E7E2DA] flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="flex items-center gap-2.5 group cursor-pointer focus:outline-none shrink-0"
            >
              <div className="w-9 h-9 rounded-xl bg-[#C83E37] text-white flex items-center justify-center shadow-sm group-hover:bg-[#A9322C] transition-colors">
                <span className="font-kai text-lg font-bold leading-none">
                  学
                </span>
              </div>
              <div className="text-left">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-base sm:text-lg font-bold tracking-tight text-[#1C1917]">
                    XueHanzi
                  </span>
                  <span className="font-kai text-sm text-[#C83E37] font-semibold hidden sm:inline">
                    学汉字
                  </span>
                </div>
                <p className="text-[11px] text-stone-500 leading-none hidden xl:block">
                  HSK 3.0 (1–9) · Bài học · Đời sống · Thư pháp
                </p>
              </div>
            </button>
          </div>

          {/* Desktop Navigation with Sliding Active Pill */}
          <nav
            ref={desktopNavRef}
            aria-label="Điều hướng chính"
            className="relative hidden md:flex items-center gap-0.5 lg:gap-1 bg-[#F5F1EB] p-1 rounded-xl border border-[#E7E2DA]"
          >
            {navPill.ready && (
              <span
                aria-hidden="true"
                style={{
                  transform: `translate3d(${navPill.left}px, 0, 0)`,
                  width: `${navPill.width}px`,
                  transition: navPill.animate
                    ? 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1), width 280ms cubic-bezier(0.22, 1, 0.36, 1)'
                    : 'none',
                }}
                className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-lg bg-white shadow-xs ring-1 ring-[#E7E2DA] will-change-transform"
              />
            )}

            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    desktopTabRefs.current[item.id] = el;
                  }}
                  type="button"
                  data-tour={`nav-${item.id}`}
                  onClick={() => onNavigate(item.id)}
                  className={`relative z-10 flex items-center gap-1 px-1.5 lg:px-2 py-1.5 rounded-lg text-xs lg:text-[13px] font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'text-[#C83E37]'
                      : 'text-stone-600 hover:text-[#1C1917] hover:bg-white/50'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Status Area: Quick Dict + Auto-save feedback + Streak */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {onOpenQuickDict && (
              <button
                type="button"
                data-tour="quick-dict-btn"
                onClick={onOpenQuickDict}
                aria-label="Tra từ điển nhanh (Ctrl+K)"
                title="Tra từ điển nhanh & Vẽ tay (Ctrl+K)"
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#FAF8F5] hover:bg-stone-100 text-stone-600 hover:text-[#C83E37] border border-[#E7E2DA] text-xs font-medium transition-colors cursor-pointer shrink-0"
              >
                <Search className="w-4 h-4 shrink-0" />
                <kbd className="hidden xl:inline-block px-1.5 py-0.5 text-[10px] font-mono rounded bg-white border border-[#E7E2DA] text-stone-500">
                  Ctrl+K
                </kbd>
              </button>
            )}

            <div
              className={`hidden 2xl:flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full border transition-all duration-300 ${
                showSavedBadge
                  ? 'opacity-100 bg-emerald-50 text-[#15803D] border-emerald-200'
                  : 'opacity-0 pointer-events-none border-transparent'
              }`}
              aria-live="polite"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Đã lưu</span>
            </div>

            <button
              type="button"
              onClick={handlePreviewStreak}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-amber-50 hover:bg-amber-100/80 border border-amber-200/80 text-[#D97706] text-xs font-semibold whitespace-nowrap transition-transform cursor-pointer ${
                flamePulse ? 'xh-streak-pop ring-2 ring-amber-400/60' : ''
              }`}
              title="Xem hiệu ứng chuỗi ngày học"
            >
              <Flame
                className={`w-4 h-4 fill-amber-500 text-amber-600 ${
                  flamePulse ? 'xh-flame-flicker' : ''
                }`}
              />
              <span>{streakDays} ngày</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 pb-24 md:pb-10">
        {children}
      </main>

      <UpdateBanner
        onStartUpdate={handleStartUpdate}
        isUpdating={Boolean(activeUpdate)}
      />

      <SettingsDrawer
        isOpen={showSettingsDrawer}
        onClose={() => setShowSettingsDrawer(false)}
        onOpenAbout={() => setShowAboutModal(true)}
        onStartUpdate={handleStartUpdate}
        onReplayTour={handleReplayTour}
        onReplayCurrentPageTour={handleReplayCurrentPageTour}
      />

      <AboutLicenseModal
        isOpen={showAboutModal}
        onClose={() => setShowAboutModal(false)}
        onStartUpdate={handleStartUpdate}
      />

      <InteractionEffects />

      <DailyStreakCelebration
        isOpen={Boolean(streakCelebration)}
        previousStreak={streakCelebration?.previousStreak ?? 0}
        newStreak={streakCelebration?.newStreak ?? streakDays}
        isNewDay={streakCelebration?.isNewDay ?? false}
        onClose={handleCloseStreakCelebration}
      />

      <OnboardingTour
        isOpen={activeTourScope !== null}
        scope={activeTourScope ?? 'main'}
        onComplete={handleCompleteOnboarding}
        onDismissAll={handleDismissAllTours}
      />

      <UpdateScreen
        updateInfo={activeUpdate}
        onClose={() => setActiveUpdate(null)}
      />

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Điều hướng di động"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E7E2DA] px-1 py-1.5"
      >
        <div className="grid grid-cols-9 gap-0.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center justify-center py-1.5 rounded-lg text-[10px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#C83E37] bg-red-50/70'
                    : 'text-stone-500 hover:text-[#1C1917]'
                }`}
              >
                <Icon className="w-4 h-4 mb-0.5" />
                <span className="truncate max-w-full px-0.5">
                  {item.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
