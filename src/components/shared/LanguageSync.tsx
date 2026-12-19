"use client";

import { useEffect } from "react";
import { useLanguageStore } from "@/store/useLanguageStore";

export function LanguageSync() {
  const hydrateFromEnvironment = useLanguageStore((s) => s.hydrateFromEnvironment);

  useEffect(() => {
    hydrateFromEnvironment();
  }, [hydrateFromEnvironment]);

  return null;
}
