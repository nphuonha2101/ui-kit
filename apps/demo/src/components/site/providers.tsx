"use client";

import * as React from "react";
import {
  Toaster,
  generateAccentVars,
  startThemeTransition,
} from "@nphuonha/ui-kit";
import type { ThemeTransitionOrigin } from "@nphuonha/ui-kit";

type ThemeSettings = {
  dark: boolean;
  setDark: React.Dispatch<React.SetStateAction<boolean>>;
  /**
   * Flip the theme as a composited reveal that expands from `origin`
   * (usually the clicked control). Omit the origin to reveal from the
   * viewport center. Falls back to an instant flip when the View
   * Transitions API is unavailable or reduced motion is preferred.
   */
  toggleTheme: (origin?: ThemeTransitionOrigin) => void;
  accent: string | null;
  setAccent: (accent: string | null) => void;
};

const ThemeSettingsContext = React.createContext<ThemeSettings | null>(null);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

const ACCENT_KEYS = [
  "--primary",
  "--primary-foreground",
  "--primary-hover",
  "--primary-active",
  "--primary-soft",
  "--primary-soft-foreground",
  "--ring",
] as const;

export function Providers({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = React.useState(false);
  const [accent, setAccent] = React.useState<string | null>(null);
  const [ready, setReady] = React.useState(false);

  useIsomorphicLayoutEffect(() => {
    try {
      const storedTheme = localStorage.getItem("ui-kit-theme");
      const storedAccent = localStorage.getItem("ui-kit-accent");
      setDark(storedTheme === "dark");
      setAccent(storedAccent || null);
    } catch {
      // Ignore storage failures.
    }
    setReady(true);
  }, []);

  const themeSwitchTimer = React.useRef<number | null>(null);
  const themeOriginRef = React.useRef<ThemeTransitionOrigin | null>(null);

  React.useEffect(() => {
    return () => {
      if (themeSwitchTimer.current) window.clearTimeout(themeSwitchTimer.current);
    };
  }, []);

  const toggleTheme = React.useCallback((origin?: ThemeTransitionOrigin) => {
    // Stash the origin for the flip effect below, which runs after this
    // state commit — the reveal starts where the user clicked.
    if (origin) themeOriginRef.current = origin;
    setDark((current) => !current);
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (!ready) return;
    const root = document.documentElement;
    root.dataset.ui = "kit";

    const revealOrigin = themeOriginRef.current;
    themeOriginRef.current = null;

    const applyAccentVars = () => {
      if (accent) {
        const vars = generateAccentVars(accent, dark ? "dark" : "light");
        for (const [key, value] of Object.entries(vars)) {
          root.style.setProperty(key, value);
        }
        try {
          localStorage.setItem("ui-kit-accent-vars", JSON.stringify(vars));
        } catch {
          // Ignore storage failures.
        }
      } else {
        for (const key of ACCENT_KEYS) root.style.removeProperty(key);
        try {
          localStorage.removeItem("ui-kit-accent-vars");
        } catch {
          // Ignore storage failures.
        }
      }
    };

    if (root.classList.contains("dark") === dark) {
      // Accent-only change (or first apply): nothing to animate.
      root.classList.toggle("dark", dark);
      applyAccentVars();
    } else {
      // Full theme flip. Everything visual (the `.dark` class plus the
      // mode-dependent accent vars) runs inside a view transition so the
      // browser crossfades snapshots on the compositor instead of
      // restyling every element mid-flight.
      const flip = () => {
        // Suppress component transitions for the frame(s) where CSS
        // variables flip: the new snapshot must capture settled colors,
        // and on the fallback path surfaces would animate the fill while
        // gradients and rims switch instantly, which reads as a flash.
        root.classList.add("theme-switching");
        root.classList.toggle("dark", dark);
        void root.offsetHeight;
        if (themeSwitchTimer.current) window.clearTimeout(themeSwitchTimer.current);
        themeSwitchTimer.current = window.setTimeout(() => {
          root.classList.remove("theme-switching");
          themeSwitchTimer.current = null;
        }, 120);
        applyAccentVars();
      };

      const reveal = startThemeTransition(flip, {
        origin: revealOrigin ?? undefined,
        onFinished: () => {
          delete root.dataset.themeTransition;
        },
      });
      if (reveal) {
        // Observable hook for the running reveal (tests / optional CSS styling).
        root.dataset.themeTransition = "reveal";
      }
    }

    try {
      localStorage.setItem("ui-kit-theme", dark ? "dark" : "light");
      if (accent) localStorage.setItem("ui-kit-accent", accent);
      else localStorage.removeItem("ui-kit-accent");
    } catch {
      // Ignore storage failures.
    }
  }, [ready, dark, accent]);

  const value = React.useMemo(
    () => ({ dark, setDark, toggleTheme, accent, setAccent }),
    [dark, accent, toggleTheme],
  );

  return (
    <ThemeSettingsContext.Provider value={value}>
      <Toaster theme={dark ? "dark" : "light"} position="bottom-right" />
      {children}
    </ThemeSettingsContext.Provider>
  );
}

export function useThemeSettings() {
  const context = React.useContext(ThemeSettingsContext);
  if (!context) throw new Error("useThemeSettings must be used within <Providers>");
  return context;
}
