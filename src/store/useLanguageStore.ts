"use client";

import { create } from "zustand";
import { LOCALES, isLocale, type Direction, type Locale } from "@/i18n/types";

interface LanguageState {
  locale: Locale;
  dir: Direction;
  hydrated: boolean;
  setLocale: (locale: Locale) => void;
  hydrateFromEnvironment: () => void;
}

const STORAGE_KEY = "cinematic-3d-trilogy-locale";

export const useLanguageStore = create<LanguageState>((set) => ({
  locale: "fa",
  dir: "rtl",
  hydrated: false,

  setLocale: (locale: Locale) => {
    const dir = LOCALES[locale].dir;
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(STORAGE_KEY, locale);
        const url = new URL(window.location.href);
        url.searchParams.set("lang", locale);
        window.history.replaceState({}, "", url.toString());
      } catch {
        // Ignore storage/history restrictions in private sandboxes
      }
      document.documentElement.lang = locale;
      document.documentElement.dir = dir;
    }
    set({ locale, dir, hydrated: true });
  },

  hydrateFromEnvironment: () => {
    if (typeof window === "undefined") return;
    let resolved: Locale = "fa";
    try {
      const param = new URLSearchParams(window.location.search).get("lang");
      if (isLocale(param)) {
        resolved = param;
      } else {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (isLocale(stored)) {
          resolved = stored;
        }
      }
    } catch {
      resolved = "fa";
    }
    const dir = LOCALES[resolved].dir;
    document.documentElement.lang = resolved;
    document.documentElement.dir = dir;
    set({ locale: resolved, dir, hydrated: true });
  },
}));
