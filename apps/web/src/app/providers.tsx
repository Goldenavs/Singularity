import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type ThemePreference = 'system' | 'dark' | 'light';
export type AmbientIntensity = 'off' | 'low' | 'medium' | 'high';
export type CalculatorModel = 'fx-991ES PLUS' | 'fx-991EX' | 'fx-570ES PLUS';

interface ThemeContextValue {
  theme: ThemePreference;
  setTheme: (next: ThemePreference) => void;
}

export interface VisualPreferences {
  ambientIntensity: AmbientIntensity;
  ambientInteractive: boolean;
  sfxEnabled: boolean;
  calculatorModel: CalculatorModel;
}

interface VisualPreferencesContextValue extends VisualPreferences {
  setAmbientIntensity: (next: AmbientIntensity) => void;
  setAmbientInteractive: (next: boolean) => void;
  setSfxEnabled: (next: boolean) => void;
  setCalculatorModel: (next: CalculatorModel) => void;
}

const THEME_STORAGE_KEY = 'singularity-theme';
const PREFS_STORAGE_KEY = 'singularity-visual-prefs';

const DEFAULT_PREFS: VisualPreferences = {
  ambientIntensity: 'medium',
  ambientInteractive: true,
  sfxEnabled: false,
  calculatorModel: 'fx-991ES PLUS',
};

const ThemeContext = createContext<ThemeContextValue | null>(null);
const VisualPreferencesContext = createContext<VisualPreferencesContextValue | null>(null);

function readInitialTheme(): ThemePreference {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark' || saved === 'system') {
      return saved;
    }
  } catch {
    // Ignore storage errors in restricted WebViews
  }
  return 'system';
}

function readInitialPrefs(): VisualPreferences {
  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<VisualPreferences>;
    return {
      ambientIntensity:
        parsed.ambientIntensity === 'off' ||
        parsed.ambientIntensity === 'low' ||
        parsed.ambientIntensity === 'medium' ||
        parsed.ambientIntensity === 'high'
          ? parsed.ambientIntensity
          : DEFAULT_PREFS.ambientIntensity,
      ambientInteractive:
        typeof parsed.ambientInteractive === 'boolean'
          ? parsed.ambientInteractive
          : DEFAULT_PREFS.ambientInteractive,
      sfxEnabled:
        typeof parsed.sfxEnabled === 'boolean' ? parsed.sfxEnabled : DEFAULT_PREFS.sfxEnabled,
      calculatorModel:
        parsed.calculatorModel === 'fx-991ES PLUS' ||
        parsed.calculatorModel === 'fx-991EX' ||
        parsed.calculatorModel === 'fx-570ES PLUS'
          ? parsed.calculatorModel
          : DEFAULT_PREFS.calculatorModel,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemePreference>(readInitialTheme);
  const [prefs, setPrefs] = useState<VisualPreferences>(readInitialPrefs);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'system') {
      delete root.dataset.theme;
    } else {
      root.dataset.theme = theme;
    }

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage errors
    }
  }, [prefs]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme: setThemeState }}>
      <VisualPreferencesContext.Provider
        value={{
          ...prefs,
          setAmbientIntensity: (ambientIntensity) =>
            setPrefs((prev) => ({ ...prev, ambientIntensity })),
          setAmbientInteractive: (ambientInteractive) =>
            setPrefs((prev) => ({ ...prev, ambientInteractive })),
          setSfxEnabled: (sfxEnabled) => setPrefs((prev) => ({ ...prev, sfxEnabled })),
          setCalculatorModel: (calculatorModel) =>
            setPrefs((prev) => ({ ...prev, calculatorModel })),
        }}
      >
        {children}
      </VisualPreferencesContext.Provider>
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside Providers');
  }
  return ctx;
}

export function useVisualPreferences(): VisualPreferencesContextValue {
  const ctx = useContext(VisualPreferencesContext);
  if (!ctx) {
    throw new Error('useVisualPreferences must be used inside Providers');
  }
  return ctx;
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: 1,
    },
  },
});

export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>{children}</ThemeProvider>
    </QueryClientProvider>
  );
}
