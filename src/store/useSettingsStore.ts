import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type {
  AppSettings,
  AppThemeId,
  ClickEffectId,
  ClickSoundId,
  CustomThemeColors,
  FontScaleId,
  IntroAnimationId,
  PageTransitionId,
  QuizCorrectFxStyle,
  QuizWrongFxStyle,
} from '../types';
import { setDefaultSpeechRate } from '../utils/tts';
import {
  getActiveSeasonFromTheme,
  isSeasonalEnabled,
  isSeasonalEventId,
} from '../config/seasonalConfig';

const SETTINGS_STORAGE_KEY = 'xuehanzi_settings_v1';

const VALID_THEMES = new Set<AppThemeId>([
  'paper',
  'ink-wash',
  'sepia',
  'sage',
  'sakura',
  'sky-porcelain',
  'lavender',
  'slate-dark',
  'midnight-ink',
  'christmas',
  'new-year',
  'lunar-new-year',
  'custom',
]);

const VALID_FONT_SCALES = new Set<FontScaleId>(['normal', 'large']);

const VALID_CLICK_EFFECTS = new Set<ClickEffectId>([
  'ripple',
  'ink-drop',
  'spark',
  'petal',
  'bounce',
  'none',
]);

const VALID_CLICK_SOUNDS = new Set<ClickSoundId>([
  'off',
  'soft-pop',
  'wood-tap',
  'chime',
  'mechanical',
]);

const VALID_QUIZ_CORRECT_FX = new Set<QuizCorrectFxStyle>([
  'random',
  'confetti',
  'stars',
  'hearts',
  'trophy',
  'none',
]);

const VALID_QUIZ_WRONG_FX = new Set<QuizWrongFxStyle>([
  'random',
  'lightning',
  'warning',
  'explosion',
  'freeze',
  'shake',
  'none',
]);

const VALID_PAGE_TRANSITIONS = new Set<PageTransitionId>([
  'smart-slide',
  'ink-brush',
  'fade-scale',
  'blur-fade',
  'slide-up',
  'flip-3d',
  'none',
]);

const VALID_INTRO_ANIMATIONS = new Set<IntroAnimationId>([
  'calligraphy',
  'ink-wash',
  'modern',
  'scroll',
  'christmas',
  'new-year',
  'lunar-new-year',
  'off',
]);

export const DEFAULT_CUSTOM_COLORS: CustomThemeColors = {
  bg: '#FAF8F5',
  surface: '#FFFFFF',
  accent: '#C83E37',
};

export const DEFAULT_APP_SETTINGS: AppSettings = {
  speechRate: 0.9,
  theme: 'paper',
  customColors: { ...DEFAULT_CUSTOM_COLORS },
  fontScale: 'normal',
  autoPlayAudio: false,
  runInBackground: false,
  clickEffect: 'ripple',
  clickSound: 'soft-pop',
  quizCorrectFx: 'random',
  quizWrongFx: 'random',
  quizFxSound: true,
  pageTransition: 'smart-slide',
  introAnimation: 'calligraphy',
};

const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;

function sanitizeHex(value: unknown, fallback: string): string {
  if (typeof value === 'string' && HEX_COLOR_RE.test(value.trim())) {
    return value.trim().toUpperCase();
  }
  return fallback;
}

function parseHexRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const r = Number.parseInt(clean.slice(0, 2), 16) || 0;
  const g = Number.parseInt(clean.slice(2, 4), 16) || 0;
  const b = Number.parseInt(clean.slice(4, 6), 16) || 0;
  return [r, g, b];
}

function isHexDark(hex: string): boolean {
  const [r, g, b] = parseHexRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance < 0.34;
}

function darkenHex(hex: string, factor = 0.84): string {
  const [r, g, b] = parseHexRgb(hex).map((v) =>
    Math.max(0, Math.min(255, Math.round(v * factor))),
  );
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

function sanitizeCustomColors(
  raw: Partial<CustomThemeColors> | null | undefined,
): CustomThemeColors {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_CUSTOM_COLORS };
  }
  return {
    bg: sanitizeHex(raw.bg, DEFAULT_CUSTOM_COLORS.bg),
    surface: sanitizeHex(raw.surface, DEFAULT_CUSTOM_COLORS.surface),
    accent: sanitizeHex(raw.accent, DEFAULT_CUSTOM_COLORS.accent),
  };
}

function sanitizeSettings(
  raw: Partial<AppSettings> | null | undefined,
): AppSettings {
  if (!raw || typeof raw !== 'object') {
    return {
      ...DEFAULT_APP_SETTINGS,
      customColors: { ...DEFAULT_CUSTOM_COLORS },
    };
  }

  const speechRate =
    typeof raw.speechRate === 'number' && Number.isFinite(raw.speechRate)
      ? Math.min(2.0, Math.max(0.5, raw.speechRate))
      : DEFAULT_APP_SETTINGS.speechRate;

  const rawTheme: AppThemeId =
    typeof raw.theme === 'string' && VALID_THEMES.has(raw.theme as AppThemeId)
      ? (raw.theme as AppThemeId)
      : DEFAULT_APP_SETTINGS.theme;
  const theme: AppThemeId =
    isSeasonalEventId(rawTheme) && !isSeasonalEnabled(rawTheme)
      ? DEFAULT_APP_SETTINGS.theme
      : rawTheme;

  const customColors = sanitizeCustomColors(raw.customColors);

  const fontScale: FontScaleId =
    typeof raw.fontScale === 'string' &&
    VALID_FONT_SCALES.has(raw.fontScale as FontScaleId)
      ? (raw.fontScale as FontScaleId)
      : DEFAULT_APP_SETTINGS.fontScale;

  const autoPlayAudio =
    typeof raw.autoPlayAudio === 'boolean'
      ? raw.autoPlayAudio
      : DEFAULT_APP_SETTINGS.autoPlayAudio;

  const runInBackground =
    typeof raw.runInBackground === 'boolean'
      ? raw.runInBackground
      : DEFAULT_APP_SETTINGS.runInBackground;

  const clickEffect: ClickEffectId =
    typeof raw.clickEffect === 'string' &&
    VALID_CLICK_EFFECTS.has(raw.clickEffect as ClickEffectId)
      ? (raw.clickEffect as ClickEffectId)
      : DEFAULT_APP_SETTINGS.clickEffect;

  const clickSound: ClickSoundId =
    typeof raw.clickSound === 'string' &&
    VALID_CLICK_SOUNDS.has(raw.clickSound as ClickSoundId)
      ? (raw.clickSound as ClickSoundId)
      : DEFAULT_APP_SETTINGS.clickSound;

  const quizCorrectFx: QuizCorrectFxStyle =
    typeof raw.quizCorrectFx === 'string' &&
    VALID_QUIZ_CORRECT_FX.has(raw.quizCorrectFx as QuizCorrectFxStyle)
      ? (raw.quizCorrectFx as QuizCorrectFxStyle)
      : DEFAULT_APP_SETTINGS.quizCorrectFx;

  const quizWrongFx: QuizWrongFxStyle =
    typeof raw.quizWrongFx === 'string' &&
    VALID_QUIZ_WRONG_FX.has(raw.quizWrongFx as QuizWrongFxStyle)
      ? (raw.quizWrongFx as QuizWrongFxStyle)
      : DEFAULT_APP_SETTINGS.quizWrongFx;

  const quizFxSound =
    typeof raw.quizFxSound === 'boolean'
      ? raw.quizFxSound
      : DEFAULT_APP_SETTINGS.quizFxSound;

  const pageTransition: PageTransitionId =
    typeof raw.pageTransition === 'string' &&
    VALID_PAGE_TRANSITIONS.has(raw.pageTransition as PageTransitionId)
      ? (raw.pageTransition as PageTransitionId)
      : DEFAULT_APP_SETTINGS.pageTransition;

  const rawIntroAnimation: IntroAnimationId =
    typeof raw.introAnimation === 'string' &&
    VALID_INTRO_ANIMATIONS.has(raw.introAnimation as IntroAnimationId)
      ? (raw.introAnimation as IntroAnimationId)
      : DEFAULT_APP_SETTINGS.introAnimation;
  const introAnimation: IntroAnimationId =
    isSeasonalEventId(rawIntroAnimation) &&
    !isSeasonalEnabled(rawIntroAnimation)
      ? DEFAULT_APP_SETTINGS.introAnimation
      : rawIntroAnimation;

  return {
    speechRate,
    theme,
    customColors,
    fontScale,
    autoPlayAudio,
    runInBackground,
    clickEffect,
    clickSound,
    quizCorrectFx,
    quizWrongFx,
    quizFxSound,
    pageTransition,
    introAnimation,
  };
}

function loadSettingsFromStorage(): AppSettings {
  if (typeof window === 'undefined') {
    return {
      ...DEFAULT_APP_SETTINGS,
      customColors: { ...DEFAULT_CUSTOM_COLORS },
    };
  }
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) {
      return {
        ...DEFAULT_APP_SETTINGS,
        customColors: { ...DEFAULT_CUSTOM_COLORS },
      };
    }
    return sanitizeSettings(JSON.parse(raw) as Partial<AppSettings>);
  } catch {
    return {
      ...DEFAULT_APP_SETTINGS,
      customColors: { ...DEFAULT_CUSTOM_COLORS },
    };
  }
}

function saveSettingsToStorage(settings: AppSettings): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage write errors
  }
}

function applySettingsToEnvironment(settings: AppSettings): void {
  if (typeof document !== 'undefined') {
    const root = document.documentElement;
    root.dataset.theme = settings.theme;
    root.dataset.season = getActiveSeasonFromTheme(settings.theme) ?? '';
    root.dataset.fontScale = settings.fontScale;
    root.dataset.transition = settings.pageTransition;

    if (settings.theme === 'custom') {
      const { bg, surface, accent } = settings.customColors;
      const dark = isHexDark(bg);
      root.dataset.customDark = dark ? 'true' : 'false';
      root.dataset.themeMode = dark ? 'dark' : 'light';
      root.style.setProperty('--custom-bg', bg);
      root.style.setProperty('--custom-surface', surface);
      root.style.setProperty('--custom-accent', accent);
      root.style.setProperty('--custom-accent-dark', darkenHex(accent, 0.84));
      root.style.setProperty('--app-accent', accent);
    } else {
      delete root.dataset.customDark;
      root.dataset.themeMode =
        settings.theme === 'slate-dark' ||
        settings.theme === 'midnight-ink' ||
        settings.theme === 'new-year'
          ? 'dark'
          : 'light';
      root.style.removeProperty('--custom-bg');
      root.style.removeProperty('--custom-surface');
      root.style.removeProperty('--custom-accent');
      root.style.removeProperty('--custom-accent-dark');
      root.style.removeProperty('--app-accent');
    }
  }
  setDefaultSpeechRate(settings.speechRate);
}

export interface SettingsStoreValue {
  settings: AppSettings;
  updateSettings: (partial: Partial<AppSettings>) => void;
  resetSettings: () => void;
}

const SettingsContext = createContext<SettingsStoreValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(() =>
    loadSettingsFromStorage(),
  );
  const settingsRef = useRef<AppSettings>(settings);
  settingsRef.current = settings;

  // Apply DOM attributes, custom CSS vars, and default speech rate on mount and every change
  useEffect(() => {
    applySettingsToEnvironment(settings);
  }, [settings]);

  // Sync Windows Tray background mode with Electron main process
  useEffect(() => {
    window.xuehanziTray?.setEnabled(settings.runInBackground).catch(() => {});
  }, [settings.runInBackground]);

  // Cross-tab synchronization
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === SETTINGS_STORAGE_KEY) {
        const synced = loadSettingsFromStorage();
        settingsRef.current = synced;
        setSettings(synced);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const updateSettings = useCallback((partial: Partial<AppSettings>) => {
    const merged: Partial<AppSettings> = {
      ...settingsRef.current,
      ...partial,
      customColors: partial.customColors
        ? { ...settingsRef.current.customColors, ...partial.customColors }
        : settingsRef.current.customColors,
    };
    const next = sanitizeSettings(merged);
    settingsRef.current = next;
    saveSettingsToStorage(next);
    applySettingsToEnvironment(next);
    setSettings(next);
  }, []);

  const resetSettings = useCallback(() => {
    const next: AppSettings = {
      ...DEFAULT_APP_SETTINGS,
      customColors: { ...DEFAULT_CUSTOM_COLORS },
    };
    settingsRef.current = next;
    saveSettingsToStorage(next);
    applySettingsToEnvironment(next);
    setSettings(next);
  }, []);

  const value = useMemo<SettingsStoreValue>(
    () => ({
      settings,
      updateSettings,
      resetSettings,
    }),
    [settings, updateSettings, resetSettings],
  );

  return createElement(SettingsContext.Provider, { value }, children);
}

export function useSettingsStore(): SettingsStoreValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    throw new Error('useSettingsStore must be used within a SettingsProvider');
  }
  return ctx;
}
