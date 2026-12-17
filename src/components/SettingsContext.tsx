import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { Uniwind } from "uniwind";
import { createContext } from "@/components/GenericContext";

const THEMES = ["system", "light", "dark"] as const;
const FONT_SIZES = ["small", "normal", "large", "xlarge"] as const;

export type ThemeSetting = (typeof THEMES)[number];
export type FontSizeSetting = (typeof FONT_SIZES)[number];

export type Settings = {
  theme: ThemeSetting;
  fontSize: FontSizeSetting;
  hideCodes: boolean;
  reduceMotion: boolean;
};

const DEFAULTS: Settings = {
  theme: "system",
  fontSize: "normal",
  hideCodes: false,
  reduceMotion: false,
};

const FONT_SCALES: Record<FontSizeSetting, number> = {
  small: 0.875,
  normal: 1,
  large: 1.15,
  xlarge: 1.3,
};

// Domyślne rozmiary Tailwinda w px. Skalujemy zawsze od nich, żeby skala się nie kumulowała.
const BASE_TEXT_SIZES = {
  xs: 12, sm: 14, base: 16, lg: 18, xl: 20, "2xl": 24, "3xl": 30, "4xl": 36, "5xl": 48,
};

const STORAGE_KEY = "settings";

function parseSettings(raw: string | null): Settings {
  if (!raw) return DEFAULTS;
  try {
    const data = JSON.parse(raw) as Partial<Record<keyof Settings, unknown>> | null;
    if (!data) return DEFAULTS;
    return {
      theme: THEMES.find((t) => t === data.theme) ?? DEFAULTS.theme,
      fontSize: FONT_SIZES.find((s) => s === data.fontSize) ?? DEFAULTS.fontSize,
      hideCodes: typeof data.hideCodes === "boolean" ? data.hideCodes : DEFAULTS.hideCodes,
      reduceMotion: typeof data.reduceMotion === "boolean" ? data.reduceMotion : DEFAULTS.reduceMotion,
    };
  } catch {
    return DEFAULTS;
  }
}

function applyAppearance({ theme, fontSize }: Settings) {
  Uniwind.setTheme(theme);
  const variables = Object.fromEntries(
    Object.entries(BASE_TEXT_SIZES).map(([name, px]) => [`--text-${name}`, px * FONT_SCALES[fontSize]]),
  );
  Uniwind.updateCSSVariables("light", variables);
  Uniwind.updateCSSVariables("dark", variables);
}

type SettingsContextValue = {
  settings: Settings;
  updateSettings: (patch: Partial<Settings>) => void;
};

const [Provider, useSettings] = createContext<SettingsContextValue>("SettingsContext");
export { useSettings };

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then(parseSettings, () => DEFAULTS)
      .then((loaded) => {
        applyAppearance(loaded);
        setSettings(loaded);
      });
  }, []);

  const updateSettings = useCallback(
    (patch: Partial<Settings>) => {
      if (!settings) return;
      const next = { ...settings, ...patch };
      applyAppearance(next);
      setSettings(next);
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch((e) =>
        console.warn("Nie udało się zapisać ustawień", e),
      );
    },
    [settings],
  );

  const value = useMemo(
    () => (settings ? { settings, updateSettings } : null),
    [settings, updateSettings],
  );

  // Nic nie renderujemy przed odczytem, żeby nie mignął zły motyw
  if (!value) return null;
  return <Provider value={value}>{children}</Provider>;
}
