"use client";

import { useSyncExternalStore } from "react";
import { THEME_STORAGE_KEY, themeInit, type Theme } from "./theme-init";

export { THEME_STORAGE_KEY, themeInit, type Theme };

function syncThemeColorMeta(theme: Theme): void {
  if (typeof document === "undefined") {
    return;
  }
  let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "theme-color";
    document.head.appendChild(meta);
  }
  meta.content = theme === "light" ? "#ffffff" : "#000000";
}

function readStoredTheme(): Theme | null {
  try {
    if (typeof window === "undefined" || typeof window.localStorage === "undefined") {
      return null;
    }
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : null;
  } catch {
    return null;
  }
}

export function getTheme(): Theme {
  if (typeof document === "undefined") {
    return "dark";
  }
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function setTheme(theme: Theme): void {
  if (typeof document !== "undefined") {
    document.documentElement.dataset.theme = theme;
    syncThemeColorMeta(theme);
  }
  try {
    if (typeof window !== "undefined" && typeof window.localStorage !== "undefined") {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    }
  } catch {
    // Storage may be disabled or throw; runtime theme switch still applies.
  }
}

export function subscribe(callback: () => void): () => void {
  if (typeof document === "undefined") {
    return () => {};
  }

  const observer = new MutationObserver(() => {
    callback();
  });
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  let mediaQuery: MediaQueryList | null = null;
  const handleMediaChange = (event: MediaQueryListEvent) => {
    if (readStoredTheme() !== null) {
      return;
    }
    const osTheme: Theme = event.matches ? "light" : "dark";
    document.documentElement.dataset.theme = osTheme;
    syncThemeColorMeta(osTheme);
    callback();
  };

  try {
    if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
      mediaQuery = window.matchMedia("(prefers-color-scheme: light)");
      if (typeof mediaQuery.addEventListener === "function") {
        mediaQuery.addEventListener("change", handleMediaChange);
      }
    }
  } catch {
    mediaQuery = null;
  }

  return () => {
    observer.disconnect();
    try {
      if (mediaQuery && typeof mediaQuery.removeEventListener === "function") {
        mediaQuery.removeEventListener("change", handleMediaChange);
      }
    } catch {
      // Ignore cleanup errors in mocked environments.
    }
  };
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, getTheme, () => "dark");
}
