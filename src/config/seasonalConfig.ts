import type { AppThemeId, IntroAnimationId } from '../types';

export type SeasonalEventId = 'christmas' | 'new-year' | 'lunar-new-year';

export const SEASONAL_FEATURE_FLAGS: Record<SeasonalEventId, boolean> = {
  christmas: true,
  'new-year': true,
  'lunar-new-year': false, // Ready & hidden until close to Lunar New Year
};

export function isSeasonalEventId(value: string): value is SeasonalEventId {
  return (
    value === 'christmas' ||
    value === 'new-year' ||
    value === 'lunar-new-year'
  );
}

export function isSeasonalEnabled(id: SeasonalEventId): boolean {
  return Boolean(SEASONAL_FEATURE_FLAGS[id]);
}

export function getActiveSeasonFromTheme(
  theme: AppThemeId,
): SeasonalEventId | null {
  if (
    theme === 'christmas' ||
    theme === 'new-year' ||
    theme === 'lunar-new-year'
  ) {
    return isSeasonalEnabled(theme) ? theme : null;
  }
  return null;
}

export interface SeasonalEventMeta {
  id: SeasonalEventId;
  labelVi: string;
  badgeVi: string;
  wishVi: string;
  wishZh: string;
  themeId: AppThemeId;
  introId: IntroAnimationId;
  enabled: boolean;
}

export const SEASONAL_EVENTS: SeasonalEventMeta[] = [
  {
    id: 'christmas',
    labelVi: 'Giáng sinh An lành',
    badgeVi: 'Noel',
    wishVi: 'Giáng sinh an lành',
    wishZh: '圣诞快乐',
    themeId: 'christmas',
    introId: 'christmas',
    enabled: SEASONAL_FEATURE_FLAGS.christmas,
  },
  {
    id: 'new-year',
    labelVi: 'Chúc mừng Năm mới',
    badgeVi: 'Năm mới',
    wishVi: 'Chúc mừng năm mới',
    wishZh: '新年快乐',
    themeId: 'new-year',
    introId: 'new-year',
    enabled: SEASONAL_FEATURE_FLAGS['new-year'],
  },
  {
    id: 'lunar-new-year',
    labelVi: 'Tết Nguyên Đán',
    badgeVi: 'Tết',
    wishVi: 'Chúc mừng năm mới — Vạn sự như ý',
    wishZh: '新春快乐',
    themeId: 'lunar-new-year',
    introId: 'lunar-new-year',
    enabled: SEASONAL_FEATURE_FLAGS['lunar-new-year'],
  },
];
