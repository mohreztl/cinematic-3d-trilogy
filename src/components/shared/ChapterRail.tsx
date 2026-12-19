"use client";

import { cn } from "@/lib/cn";

interface ChapterItem {
  id: string;
  label: string;
}

interface ChapterRailProps {
  chapters: ChapterItem[];
  activeIndex: number;
  accentColor: string;
  onSelect: (index: number, id: string) => void;
}

export function ChapterRail({
  chapters,
  activeIndex,
  accentColor,
  onSelect,
}: ChapterRailProps) {
  return (
    <aside
      aria-label="Page chapters"
      className="fixed top-1/2 end-5 z-30 hidden -translate-y-1/2 lg:flex flex-col items-end gap-3 pointer-events-auto"
    >
      {chapters.map((chapter, idx) => {
        const isActive = idx === activeIndex;
        return (
          <button
            key={chapter.id}
            type="button"
            onClick={() => onSelect(idx, chapter.id)}
            className="group flex cursor-pointer items-center gap-3 py-1 text-xs transition-opacity"
            aria-current={isActive ? "step" : undefined}
          >
            <span
              className={cn(
                "transition-all duration-300 text-white/80 drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]",
                isActive
                  ? "opacity-100 font-medium translate-x-0"
                  : "opacity-0 group-hover:opacity-85",
              )}
            >
              {chapter.label}
            </span>
            <span
              className="block rounded-full transition-all duration-300"
              style={{
                width: isActive ? "24px" : "8px",
                height: "3px",
                backgroundColor: isActive ? accentColor : "rgba(255,255,255,0.34)",
              }}
            />
          </button>
        );
      })}
    </aside>
  );
}
