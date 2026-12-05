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
import type { AppSettings, AppThemeId, FontScaleId } from '../types';
import { setDefaultSpeechRate } from '../utils/tts';

const SETTINGS_STORAGE_KEY = 'xuehanzi_settings_v1';

const VALID_THEMES = new Set<AppThemeId>([
  'paper',
  'sepia',
  'sage',
  'slate-dark',
]);

const VALID_FONT_SCALES = new Set<FontScaleId>(['normal', 'large']);

export const DEFAULT_APP_SETTINGS: AppSettings = {
  speechRate: 0.9,
  theme: 'paper',
  fontScale: 'normal',
  autoPlayAudio: false,
  runInBackground: false,
};

function sanitizeSettings(raw: Partial<AppSettings> | null | undefined): AppSettings {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_APP_SETTINGS };
  }

  const speechRate =
    typeof raw.speechRate === 'number' && Number.isFinite(raw.speechRate)
      ? Math.min(2.0, Math.max(0.5, raw.speechRate))
      : DEFAULT_APP_SETTINGS.speechRate;

  const theme: AppThemeId =
    typeof raw.theme === 'string' && VALID_THEMES.has(raw.theme as AppThemeId)
      ? (raw.theme as AppThemeId)
      : DEFAULT_APP_SETTINGS.theme;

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

  return { speechRate, theme, fontScale, autoPlayAudio, runInBackground };
}

function loadSettingsFromStorage(): AppSettings {
  if (typeof window === 'undefined') return { ...DEFAULT_APP_SETTINGS };
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_APP_SETTINGS };
    return sanitizeSettings(JSON.parse(raw) as Partial<AppSettings>);
  } catch {
    return { ...DEFAULT_APP_SETTINGS };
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
    document.documentElement.dataset.theme = settings.theme;
    document.documentElement.dataset.fontScale = settings.fontScale;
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

  // Apply DOM attributes and default speech rate on mount and every change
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
    const next = sanitizeSettings({ ...settingsRef.current, ...partial });
    settingsRef.current = next;
    saveSettingsToStorage(next);
    applySettingsToEnvironment(next);
    setSettings(next);
  }, []);

  const resetSettings = useCallback(() => {
    const next = { ...DEFAULT_APP_SETTINGS };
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
