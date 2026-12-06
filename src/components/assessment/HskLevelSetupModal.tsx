import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Compass,
  GraduationCap,
  Sparkles,
  X,
} from 'lucide-react';
import { useAnimatedVisibility } from '../../hooks/useAnimatedVisibility';
import { useProgressStore } from '../../store/useProgressStore';
import type { HskLevel } from '../../types';
import { getHskLevelMetaList, type HskBandId, type HskLevelMeta } from './examGenerator';

export interface HskLevelSetupModalProps {
  isOpen: boolean;
  isInitialOnboarding?: boolean;
  onClose: () => void;
  onStartPlacementTest: () => void;
}

const BAND_SECTIONS: {
  id: HskBandId;
  titleVi: string;
  rangeVi: string;
  badgeClass: string;
}[] = [
  {
    id: 'beginner',
    titleVi: 'Sơ cấp',
    rangeVi: 'HSK 1 – 3',
    badgeClass: 'bg-[#15803D]/10 text-[#15803D] border-[#15803D]/25',
  },
  {
    id: 'intermediate',
    titleVi: 'Trung cấp',
    rangeVi: 'HSK 4 – 6',
    badgeClass: 'bg-[#D97706]/10 text-[#D97706] border-[#D97706]/25',
  },
  {
    id: 'advanced',
    titleVi: 'Cao cấp',
    rangeVi: 'HSK 7 – 9',
    badgeClass: 'bg-[#C83E37]/10 text-[#C83E37] border-[#C83E37]/25',
  },
];

export default function HskLevelSetupModal({
  isOpen,
  isInitialOnboarding = false,
  onClose,
  onStartPlacementTest,
}: HskLevelSetupModalProps) {
  const { targetHskLevel, effectiveHskLevel, passedHskLevels, setTargetHskLevel } =
    useProgressStore();
  const { shouldRender, isClosing } = useAnimatedVisibility(isOpen, 200);
  const [selected, setSelected] = useState<HskLevel>(targetHskLevel ?? effectiveHskLevel);

  const levelMetaList = useMemo(() => getHskLevelMetaList(), []);
  const passedSet = useMemo(() => new Set<HskLevel>(passedHskLevels), [passedHskLevels]);

  useEffect(() => {
    if (isOpen) {
      setSelected(targetHskLevel ?? effectiveHskLevel);
    }
  }, [isOpen, targetHskLevel, effectiveHskLevel]);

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

  const groupedByBand: Record<HskBandId, HskLevelMeta[]> = {
    beginner: levelMetaList.filter((m) => m.band === 'beginner'),
    intermediate: levelMetaList.filter((m) => m.band === 'intermediate'),
    advanced: levelMetaList.filter((m) => m.band === 'advanced'),
  };

  const handleConfirm = () => {
    setTargetHskLevel(selected);
    onClose();
  };

  const handleSkipOnboarding = () => {
    if (targetHskLevel === null) {
      setTargetHskLevel(1);
    }
    onClose();
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-stone-950/50 backdrop-blur-xs p-3 sm:p-4 ${
        isClosing ? 'xhz-backdrop-out pointer-events-none' : 'xhz-backdrop-in'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="hsk-level-setup-title"
      onClick={isInitialOnboarding ? undefined : onClose}
    >
      <div
        className={`w-full max-w-3xl max-h-[90vh] bg-white rounded-3xl border border-[#E7E2DA] shadow-2xl flex flex-col overflow-hidden ${
          isClosing ? 'xhz-modal-pop-out' : 'xhz-modal-pop-in'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 bg-[#FAF8F5] border-b border-[#E7E2DA] flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#C83E37]/10 border border-[#C83E37]/20 flex items-center justify-center text-[#C83E37] shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2
                  id="hsk-level-setup-title"
                  className="text-lg sm:text-xl font-bold text-stone-900"
                >
                  Chọn trình độ HSK mục tiêu của bạn
                </h2>
                {isInitialOnboarding && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#C83E37]/10 text-[#C83E37]">
                    <Sparkles className="w-3 h-3" />
                    Cá nhân hóa lộ trình
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-stone-600 mt-1">
                XueHanzi sẽ ưu tiên gợi ý Giáo trình, Từ vựng, Luyện nghe và Luyện đọc đúng cấp độ
                HSK 3.0 của bạn (bạn vẫn có thể đổi bất cứ lúc nào).
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={isInitialOnboarding ? handleSkipOnboarding : onClose}
            className="p-2 rounded-xl text-stone-500 hover:text-stone-800 hover:bg-stone-200/60 transition-colors shrink-0 cursor-pointer"
            aria-label="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {/* Quick Placement Test CTA Banner */}
          <button
            type="button"
            onClick={onStartPlacementTest}
            className="w-full text-left p-4 rounded-2xl bg-gradient-to-r from-[#C83E37]/8 via-[#FAF8F5] to-[#D97706]/10 border border-[#C83E37]/30 hover:border-[#C83E37] hover:shadow-md transition-all flex items-center justify-between gap-4 group cursor-pointer"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-2xl bg-[#C83E37] text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                <Compass className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-sm sm:text-base font-bold text-stone-900 group-hover:text-[#C83E37] transition-colors">
                  Chưa biết mình đang ở mức nào? → Làm bài Test xếp lớp nhanh (12 câu)
                </div>
                <p className="text-xs text-stone-600 mt-0.5">
                  Chỉ khoảng 3 phút · Đánh giá Nghe hiểu, Từ vựng &amp; Ngữ pháp từ HSK 1 đến HSK 9
                  để đề xuất cấp độ chuẩn nhất.
                </p>
              </div>
            </div>
            <div className="w-9 h-9 rounded-xl bg-white border border-[#E7E2DA] flex items-center justify-center text-[#C83E37] shrink-0 group-hover:translate-x-0.5 transition-transform">
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>

          {/* 3x3 HSK Level Grid grouped by Beginner / Intermediate / Advanced */}
          <div className="space-y-4">
            {BAND_SECTIONS.map((band) => {
              const items = groupedByBand[band.id];
              return (
                <div key={band.id} className="space-y-2.5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${band.badgeClass}`}
                    >
                      {band.titleVi} · {band.rangeVi}
                    </span>
                    <div className="flex-1 h-px bg-[#E7E2DA]" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {items.map((meta) => {
                      const isSelected = selected === meta.level;
                      const isPassed = passedSet.has(meta.level);
                      return (
                        <button
                          key={meta.level}
                          type="button"
                          onClick={() => setSelected(meta.level)}
                          aria-pressed={isSelected}
                          className={`relative text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                            isSelected
                              ? 'border-[#C83E37] bg-[#C83E37]/6 ring-2 ring-[#C83E37]/20 shadow-sm'
                              : 'border-[#E7E2DA] bg-[#FAF8F5]/60 hover:bg-[#FAF8F5] hover:border-stone-400'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span
                                  className={`text-base font-extrabold ${
                                    isSelected ? 'text-[#C83E37]' : 'text-stone-900'
                                  }`}
                                >
                                  HSK {meta.level}
                                </span>
                                <span className="text-[11px] font-medium text-stone-500">
                                  · {meta.titleVi}
                                </span>
                              </div>
                              <div className="text-[11px] font-semibold text-stone-500 mt-0.5">
                                {meta.wordCount.toLocaleString('vi-VN')} từ vựng
                              </div>
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              {isPassed && (
                                <span
                                  title={`Đã vượt qua bài thi HSK ${meta.level}`}
                                  className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-[#15803D]/12 text-[#15803D] text-[10px] font-bold"
                                >
                                  <CheckCircle2 className="w-3 h-3" />
                                  Đạt
                                </span>
                              )}
                              {isSelected && (
                                <span className="w-5 h-5 rounded-full bg-[#C83E37] text-white flex items-center justify-center">
                                  <Check className="w-3.5 h-3.5" />
                                </span>
                              )}
                            </div>
                          </div>

                          <p className="text-xs text-stone-600 leading-relaxed line-clamp-2">
                            {meta.descriptionVi}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {passedHskLevels.length > 0 && (
            <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#15803D]/8 border border-[#15803D]/20 text-xs text-[#15803D]">
              <Award className="w-4 h-4 shrink-0" />
              <span>
                Bạn đã chinh phục bài thi lên cấp:{' '}
                <strong>{passedHskLevels.map((lvl) => `HSK ${lvl}`).join(', ')}</strong>.
              </span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#FAF8F5] border-t border-[#E7E2DA] flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs sm:text-sm text-stone-600">
            Đang chọn:{' '}
            <strong className="text-[#C83E37] font-bold">
              HSK {selected} ({levelMetaList[selected - 1]?.titleVi})
            </strong>
          </div>

          <div className="flex items-center gap-2.5">
            {isInitialOnboarding ? (
              <button
                type="button"
                onClick={handleSkipOnboarding}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-stone-600 hover:text-stone-900 hover:bg-stone-200/60 transition-colors cursor-pointer"
              >
                Để sau (HSK 1)
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-stone-600 hover:text-stone-900 hover:bg-stone-200/60 transition-colors cursor-pointer"
              >
                Hủy
              </button>
            )}

            <button
              type="button"
              onClick={handleConfirm}
              className="px-5 py-2.5 rounded-xl bg-[#C83E37] hover:bg-[#A9322C] text-white text-sm font-semibold shadow-sm transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              Xác nhận mục tiêu HSK {selected}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
