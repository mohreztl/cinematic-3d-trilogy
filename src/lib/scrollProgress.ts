"use client";

import { useEffect, useRef, useState } from "react";

export function useScrollChoreography(sectionIds: string[]) {
  const progressRef = useRef<number>(0);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const raw = window.scrollY / maxScroll;
      progressRef.current = Math.max(0, Math.min(1, raw));

      // Determine active section by viewport midpoint
      const mid = window.innerHeight * 0.45;
      let resolved = 0;
      for (let i = 0; i < sectionIds.length; i++) {
        const el = document.getElementById(sectionIds[i]);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= mid) {
          resolved = i;
        }
      }
      setActiveIndex((prev) => (prev === resolved ? prev : resolved));
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, [sectionIds]);

  const scrollToSection = (index: number, id: string) => {
    setActiveIndex(index);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return { progressRef, activeIndex, scrollToSection };
}
