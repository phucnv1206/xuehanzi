import { useEffect, useState, type ReactNode } from 'react';
import {
  BookOpen,
  BookOpenText,
  BookText,
  Check,
  ClipboardCheck,
  Flame,
  LayoutDashboard,
  Network,
  PenTool,
} from 'lucide-react';
import type { AppPage } from '../../types';
import { useProgressStore } from '../../store/useProgressStore';
import AboutLicenseModal from './AboutLicenseModal';
import UpdateBanner from './UpdateBanner';
import UpdateScreen from './UpdateScreen';

interface LayoutProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage) => void;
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
    id: 'vocab',
    label: 'Từ vựng',
    shortLabel: 'Từ vựng',
    icon: BookOpen,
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
  children,
}: LayoutProps) {
  const { streakDays, lastSavedAt } = useProgressStore();
  const [showSavedBadge, setShowSavedBadge] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [activeUpdate, setActiveUpdate] = useState<UpdateCheckResult | null>(
    null,
  );

  const handleStartUpdate = (info: UpdateCheckResult) => {
    setShowAboutModal(false);
    setActiveUpdate(info);
  };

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
          {/* Brand */}
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-2.5 group cursor-pointer focus:outline-none shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-[#C83E37] text-white flex items-center justify-center shadow-sm group-hover:bg-[#A9322C] transition-colors">
              <span className="font-kai text-lg font-bold leading-none">学</span>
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
                HSK 1–4 · Đời sống · Luyện đọc · Thư pháp
              </p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-0.5 lg:gap-1 bg-[#F5F1EB] p-1 rounded-xl border border-[#E7E2DA]"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`flex items-center gap-1.5 px-2.5 lg:px-3 py-1.5 rounded-lg text-xs lg:text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-white text-[#C83E37] shadow-xs ring-1 ring-[#E7E2DA]'
                      : 'text-stone-600 hover:text-[#1C1917] hover:bg-white/60'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Status Area: Auto-save feedback + Streak */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              className={`hidden xl:flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full border transition-all duration-300 ${
                showSavedBadge
                  ? 'opacity-100 bg-emerald-50 text-[#15803D] border-emerald-200'
                  : 'opacity-0 pointer-events-none border-transparent'
              }`}
              aria-live="polite"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Đã lưu</span>
            </div>

            <div
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-amber-50 border border-amber-200/80 text-[#D97706] text-xs font-semibold whitespace-nowrap"
              title="Chuỗi ngày học liên tiếp"
            >
              <Flame className="w-4 h-4 fill-amber-500 text-amber-600" />
              <span>{streakDays} ngày</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 pb-24 md:pb-12">
        {children}

        {/* Unobtrusive mobile version footer (never overlaps bottom nav) */}
        <footer className="md:hidden mt-8 pt-3 border-t border-[#EAE4DC] text-center">
          <button
            type="button"
            onClick={() => setShowAboutModal(true)}
            title="Thông tin & Giấy phép"
            className="text-[11px] font-medium text-stone-400 hover:text-[#C83E37] transition-colors cursor-pointer"
          >
            XueHanzi v{__APP_VERSION__} · Giấy phép MIT
          </button>
        </footer>
      </main>

      {/* Subtle Clickable Desktop Bottom-Right Version Badge */}
      <button
        type="button"
        onClick={() => setShowAboutModal(true)}
        title="Thông tin & Giấy phép"
        aria-label={`Thông tin và giấy phép XueHanzi v${__APP_VERSION__}`}
        className="hidden md:flex fixed bottom-2.5 right-3 z-30 items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 hover:bg-white backdrop-blur-xs border border-[#E7E2DA] hover:border-[#C83E37]/40 text-[11px] font-medium text-stone-500 hover:text-[#C83E37] shadow-2xs transition-colors cursor-pointer"
      >
        <span>XueHanzi v{__APP_VERSION__}</span>
      </button>

      <UpdateBanner
        onStartUpdate={handleStartUpdate}
        isUpdating={Boolean(activeUpdate)}
      />

      <AboutLicenseModal
        isOpen={showAboutModal}
        onClose={() => setShowAboutModal(false)}
        onStartUpdate={handleStartUpdate}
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
        <div className="grid grid-cols-7 gap-0.5">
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
