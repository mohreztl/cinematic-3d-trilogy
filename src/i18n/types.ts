export type Locale = "fa" | "en" | "ar";

export type Direction = "rtl" | "ltr";

export interface LocaleMeta {
  code: Locale;
  shortLabel: string;
  nativeLabel: string;
  dir: Direction;
}

export const LOCALES: Record<Locale, LocaleMeta> = {
  fa: {
    code: "fa",
    shortLabel: "فا",
    nativeLabel: "فارسی",
    dir: "rtl",
  },
  en: {
    code: "en",
    shortLabel: "EN",
    nativeLabel: "English",
    dir: "ltr",
  },
  ar: {
    code: "ar",
    shortLabel: "ع",
    nativeLabel: "العربية",
    dir: "rtl",
  },
};

export const LOCALE_ORDER: Locale[] = ["fa", "en", "ar"];

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "fa" || value === "en" || value === "ar";
}
