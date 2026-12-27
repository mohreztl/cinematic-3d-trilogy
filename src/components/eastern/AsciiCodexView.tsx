"use client";

import { useEffect, useRef, useState } from "react";
import { Terminal } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EASTERN_EDITIONS } from "@/i18n/easternMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import type { Locale } from "@/i18n/types";

type AsciiMode = "portrait" | "torus" | "wave";

interface ArchiveItem {
  sys: string;
  title: string;
  coords: string;
  outcome: string;
  gradient: string;
  asciiArt: string[];
}

interface AsciiCopy {
  brand: string;
  ctaNav: string;
  heroTitle: string;
  heroSub: string;
  modeLabel: string;
  modes: Record<AsciiMode, string>;
  archiveHeading: string;
  hoverHint: string;
  archives: ArchiveItem[];
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, AsciiCopy> = {
  fa: {
    brand: "زادهٔ کد",
    ctaNav: "شروع گفتگو",
    heroTitle: "طراحی محصول و زیبایی‌شناسی محاسباتی؛ زادهٔ کد، ساخته‌شده برای دقت.",
    heroSub:
      "الهام‌گرفته از Bohdan Ratiiev: Born From Code اوکراین؛ دفترچهٔ سفید نقطه‌چین (#FCFCFC)، تایپوگرافی کلاسیک سریف و شیدر زندهٔ کاراکترهای ASCII با درخشش زمردی (#2E7D4B).",
    modeLabel: ":--SHADER MODE",
    modes: { portrait: "کرهٔ ASCII زنده", torus: "توروس ریاضی", wave: "موج تداخلی" },
    archiveHeading: ":--OPEN ARCHIVE [HOVER TO REVEAL COLOR]",
    hoverHint: "روی هر پرونده هاور یا کلیک کنید تا از بیت‌مپ ASCII به نمایش رنگی تبدیل شود",
    archives: [
      {
        sys: "SYS-001",
        title: "موزهٔ دیجیتال تاریخ",
        coords: "X:212 Y:267",
        outcome: "روایت سه‌بعدی WebGL با ۲۵۰ هزار بازدیدکننده",
        gradient: "linear-gradient(135deg, #1b4332 0%, #2d6a4f 50%, #95d5b2 100%)",
        asciiArt: [
          "....::::++++****####****++++::::....",
          "...:::+++***####@@@@####***+++:::...",
          "..:::++**###@@@%%++%%@@@###**++:::..",
          "..::++**##@@%==::  ::==%@@##**++::..",
          "...:::+++***####@@@@####***+++:::...",
        ],
      },
      {
        sys: "SYS-002",
        title: "پلاستیک هیومن",
        coords: "X:801 Y:114",
        outcome: "آزمایشگاه شیدر GLSL و برندهٔ Honorable Mention",
        gradient: "linear-gradient(135deg, #1d3557 0%, #457b9d 55%, #a8dadc 100%)",
        asciiArt: [
          "++==--::..   ..::--==++**##@@##**++=",
          "::--==++**##@@%%@@##**++==--::..   .",
          "  ..::--==++**##@@##**++==--::..    ",
          "++**##@@%%@@##**++==--::..   ..::--=",
          "....::::----====++++****####@@@@####",
        ],
      },
      {
        sys: "SYS-003",
        title: "اسکای‌متریکس AI",
        coords: "X:409 Y:088",
        outcome: "داشبورد تله‌متری ماهواره‌ای در ۶۰ فریم",
        gradient: "linear-gradient(135deg, #0b132b 0%, #2e7d4b 55%, #6fffe9 100%)",
        asciiArt: [
          "####****++++====----::::....::::----",
          "@@@###***+++===---:::...:::---===+++",
          "%%@@##**++==--::..  ..::--==++**##@@",
          "@@@###***+++===---:::...:::---===+++",
          "####****++++====----::::....::::----",
        ],
      },
      {
        sys: "SYS-004",
        title: "اکو پالس",
        coords: "X:019 Y:512",
        outcome: "سیستم طراحی زیست‌محیطی با Next.js App Router",
        gradient: "linear-gradient(135deg, #3a5a40 0%, #588157 50%, #dad7cd 100%)",
        asciiArt: [
          "::::++++****####@@@@####****++++::::",
          "----====++++****####****++++====----",
          "..::--==++**##@@%%%%@@##**++==--::..",
          "----====++++****####****++++====----",
          "::::++++****####@@@@####****++++::::",
        ],
      },
    ],
    footerLeft: "زادهٔ کد · دفترچهٔ مهندسی طراحی و شیدر ASCII",
    footerRight: "Dot-Matrix #FCFCFC · Live ASCII Shader + #2E7D4B",
  },
  en: {
    brand: "Born From Code",
    ctaNav: "Try Me",
    heroTitle: "Computational product craft—born from code, shaped by editorial rigor.",
    heroSub:
      "Inspired by Ukraine's Bohdan Ratiiev Honorable Mention—paper-white dot-matrix grid (#FCFCFC), classic condensed serif, emerald pixel glint (#2E7D4B), and a live real-time ASCII-shader canvas.",
    modeLabel: ":--SHADER MODE",
    modes: { portrait: "ASCII Sphere", torus: "Math Torus", wave: "Interference Field" },
    archiveHeading: ":--OPEN ARCHIVE [HOVER TO REVEAL]",
    hoverHint: "Hover or tap any file to morph its live ASCII bitmap into full-color UI",
    archives: [
      {
        sys: "SYS-001",
        title: "Digital History Hall",
        coords: "X:212 Y:267",
        outcome: "Interactive WebGL archive · 250k readers",
        gradient: "linear-gradient(135deg, #1b4332 0%, #2d6a4f 50%, #95d5b2 100%)",
        asciiArt: [
          "....::::++++****####****++++::::....",
          "...:::+++***####@@@@####***+++:::...",
          "..:::++**###@@@%%++%%@@@###**++:::..",
          "..::++**##@@%==::  ::==%@@##**++::..",
          "...:::+++***####@@@@####***+++:::...",
        ],
      },
      {
        sys: "SYS-002",
        title: "Plastic Human",
        coords: "X:801 Y:114",
        outcome: "GLSL shader exhibition · Awwwards HM",
        gradient: "linear-gradient(135deg, #1d3557 0%, #457b9d 55%, #a8dadc 100%)",
        asciiArt: [
          "++==--::..   ..::--==++**##@@##**++=",
          "::--==++**##@@%%@@##**++==--::..   .",
          "  ..::--==++**##@@##**++==--::..    ",
          "++**##@@%%@@##**++==--::..   ..::--=",
          "....::::----====++++****####@@@@####",
        ],
      },
      {
        sys: "SYS-003",
        title: "Skymetrics AI",
        coords: "X:409 Y:088",
        outcome: "60 FPS orbital telemetry console",
        gradient: "linear-gradient(135deg, #0b132b 0%, #2e7d4b 55%, #6fffe9 100%)",
        asciiArt: [
          "####****++++====----::::....::::----",
          "@@@###***+++===---:::...:::---===+++",
          "%%@@##**++==--::..  ..::--==++**##@@",
          "@@@###***+++===---:::...:::---===+++",
          "####****++++====----::::....::::----",
        ],
      },
      {
        sys: "SYS-004",
        title: "Eco Pulse",
        coords: "X:019 Y:512",
        outcome: "Climate telemetry platform · Next.js",
        gradient: "linear-gradient(135deg, #3a5a40 0%, #588157 50%, #dad7cd 100%)",
        asciiArt: [
          "::::++++****####@@@@####****++++::::",
          "----====++++****####****++++====----",
          "..::--==++**##@@%%%%@@##**++==--::..",
          "----====++++****####****++++====----",
          "::::++++****####@@@@####****++++::::",
        ],
      },
    ],
    footerLeft: "Born From Code · Computational Swiss-Editorial Portfolio",
    footerRight: "Dot-Matrix #FCFCFC · Live Interactive ASCII Shader · #2E7D4B",
  },
  ar: {
    brand: "مولودٌ من الكود",
    ctaNav: "جرّب المحرّك",
    heroTitle: "حِرفة المنتجات الحسابية؛ مولودة من الكود بدقة تحريرية.",
    heroSub:
      "مستوحى من عمل Bohdan Ratiiev الأوكراني الفائز في Awwwards؛ شبكة نقطية بيضاء (#FCFCFC)، خطوط Serif كلاسيكية ومحرّك ASCII حيّ بلمسة زمردية (#2E7D4B).",
    modeLabel: ":--SHADER MODE",
    modes: { portrait: "كرة ASCII حيّة", torus: "حلقة رياضية", wave: "موجة تداخل" },
    archiveHeading: ":--OPEN ARCHIVE [مرّر للكشف عن الألوان]",
    hoverHint: "مرّر المؤشر أو انقر على أي ملف لتحويله من ASCII إلى بطاقة ملونة",
    archives: [
      {
        sys: "SYS-001",
        title: "قاعة التاريخ الرقمي",
        coords: "X:212 Y:267",
        outcome: "أرشيف WebGL تفاعلي · ٢٥٠ ألف زائر",
        gradient: "linear-gradient(135deg, #1b4332 0%, #2d6a4f 50%, #95d5b2 100%)",
        asciiArt: [
          "....::::++++****####****++++::::....",
          "...:::+++***####@@@@####***+++:::...",
          "..:::++**###@@@%%++%%@@@###**++:::..",
          "..::++**##@@%==::  ::==%@@##**++::..",
          "...:::+++***####@@@@####***+++:::...",
        ],
      },
      {
        sys: "SYS-002",
        title: "بلاستيك هيومان",
        coords: "X:801 Y:114",
        outcome: "معرض مظلّلات GLSL · Awwwards HM",
        gradient: "linear-gradient(135deg, #1d3557 0%, #457b9d 55%, #a8dadc 100%)",
        asciiArt: [
          "++==--::..   ..::--==++**##@@##**++=",
          "::--==++**##@@%%@@##**++==--::..   .",
          "  ..::--==++**##@@##**++==--::..    ",
          "++**##@@%%@@##**++==--::..   ..::--=",
          "....::::----====++++****####@@@@####",
        ],
      },
      {
        sys: "SYS-003",
        title: "سكاي متريكس AI",
        coords: "X:409 Y:088",
        outcome: "لوحة قياسات مدارية بسرعة ٦٠ إطار/ث",
        gradient: "linear-gradient(135deg, #0b132b 0%, #2e7d4b 55%, #6fffe9 100%)",
        asciiArt: [
          "####****++++====----::::....::::----",
          "@@@###***+++===---:::...:::---===+++",
          "%%@@##**++==--::..  ..::--==++**##@@",
          "@@@###***+++===---:::...:::---===+++",
          "####****++++====----::::....::::----",
        ],
      },
      {
        sys: "SYS-004",
        title: "إيكو بالس",
        coords: "X:019 Y:512",
        outcome: "منصة مناخية بـ Next.js App Router",
        gradient: "linear-gradient(135deg, #3a5a40 0%, #588157 50%, #dad7cd 100%)",
        asciiArt: [
          "::::++++****####@@@@####****++++::::",
          "----====++++****####****++++====----",
          "..::--==++**##@@%%%%@@##**++==--::..",
          "----====++++****####****++++====----",
          "::::++++****####@@@@####****++++::::",
        ],
      },
    ],
    footerLeft: "مولودٌ من الكود · دفتر هندسة التصميم ومحرّك ASCII",
    footerRight: "شبكة نقطية #FCFCFC · محرّك ASCII حيّ · #2E7D4B",
  },
};

const GLYPHS = " .:-=+*#%@";

export function AsciiCodexView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = EASTERN_EDITIONS["ascii-codex"];
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [mode, setMode] = useState<AsciiMode>("portrait");
  const [revealedSys, setRevealedSys] = useState<string | null>(null);
  const [coords, setCoords] = useState({ x: 212, y: 267 });
  const modeRef = useRef<AsciiMode>("portrait");
  modeRef.current = mode;

  useFlagshipScroll(rootRef);

  // Real-Time Interactive ASCII-Shader Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let mx = 0.5;
    let my = 0.5;
    const start = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mx = (e.clientX - r.left) / Math.max(1, r.width);
      my = (e.clientY - r.top) / Math.max(1, r.height);
      setCoords({ x: Math.round(mx * 999), y: Math.round(my * 999) });
    };
    canvas.addEventListener("pointermove", onMove);

    const render = (now: number) => {
      const t = (now - start) * 0.0014;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.fillStyle = "#fcfcfc";
      ctx.fillRect(0, 0, w, h);

      const cellW = 10;
      const cellH = 14;
      const cols = Math.floor(w / cellW);
      const rows = Math.floor(h / cellH);
      ctx.font = "600 11px monospace";
      ctx.textBaseline = "top";

      const m = modeRef.current;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const nx = (c / Math.max(1, cols) - 0.5) * 2.2;
          const ny = (r / Math.max(1, rows) - 0.5) * 2.2;
          const distMouse = Math.hypot(c / cols - mx, r / rows - my);
          const ripple = Math.sin(distMouse * 18 - t * 4) * Math.exp(-distMouse * 4) * 0.35;

          let val = 0;
          if (m === "portrait") {
            const rad = Math.hypot(nx, ny * 1.05);
            if (rad < 0.92) {
              const z = Math.sqrt(Math.max(0, 0.85 - rad * rad));
              const lx = Math.cos(t) * 0.65 + (mx - 0.5);
              const ly = Math.sin(t * 0.7) * 0.5 + (my - 0.5);
              val = Math.max(0.08, nx * lx + ny * ly + z * 0.75 + ripple);
            } else {
              val = Math.max(0, 0.12 + ripple * 0.7);
            }
          } else if (m === "torus") {
            const d = Math.abs(Math.hypot(nx, ny) - 0.62);
            val = Math.max(0, 1 - d * 3.8 + Math.sin(Math.atan2(ny, nx) * 4 + t * 2) * 0.22 + ripple);
          } else {
            val = 0.5 + 0.45 * Math.sin(nx * 5 + t * 1.8) * Math.cos(ny * 5 - t * 1.3) + ripple;
          }

          const gIdx = Math.min(GLYPHS.length - 1, Math.max(0, Math.floor(val * GLYPHS.length)));
          const ch = GLYPHS[gIdx];
          if (ch !== " ") {
            ctx.fillStyle = distMouse < 0.16 || gIdx >= 8 ? "#2e7d4b" : "#0a0a0a";
            ctx.fillText(ch, c * cellW, r * cellH);
          }
        }
      }
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="min-h-screen bg-[#fcfcfc] text-[#0a0a0a] font-sans-body"
      style={{
        backgroundImage: "radial-gradient(#a8a8a8 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }}
    >
      <TopNav
        brand={copy.brand}
        world="ascii-codex"
        ctaLabel={copy.ctaNav}
        ctaHref="#archive"
        accentClass={meta.navAccentBtn}
      />

      {/* Swiss Dot-Matrix Computational Hero */}
      <section className="pt-28 pb-16 px-6 sm:px-10">
        <div className="mx-auto max-w-6xl border border-[#0a0a0a] bg-[#fcfcfc]/94">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0a0a0a] px-5 py-3 font-mono-telemetry text-xs">
            <span className="inline-flex items-center gap-2">
              <Terminal className="h-3.5 w-3.5 text-[#2e7d4b]" />
              :--STATUS: ONLINE · {meta.romanIndex}
            </span>
            <span className="text-[#666]">
              X:{String(coords.x).padStart(3, "0")} Y:{String(coords.y).padStart(3, "0")} · ::o /#1
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-e border-[#0a0a0a] p-6 sm:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-5" data-hero-stagger>
                <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.08] tracking-tight text-[#0a0a0a]">
                  {copy.heroTitle}
                </h1>
                <p className="text-base leading-relaxed text-[#444]">{copy.heroSub}</p>
              </div>

              <div className="space-y-2.5">
                <div className="font-mono-telemetry text-[11px] text-[#666]">{copy.modeLabel}</div>
                <div className="flex flex-wrap gap-2">
                  {(["portrait", "torus", "wave"] as AsciiMode[]).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMode(m)}
                      className={`rounded-full border px-4 py-1.5 font-mono-telemetry text-xs transition-transform active:scale-[0.97] ${
                        mode === m
                          ? "border-[#0a0a0a] bg-[#0a0a0a] text-[#fcfcfc]"
                          : "border-[#0a0a0a]/30 bg-white text-[#0a0a0a] hover:border-[#2e7d4b]"
                      }`}
                    >
                      {copy.modes[m]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Live ASCII Shader Portrait Canvas */}
            <div className="lg:col-span-6 p-4 sm:p-6 bg-[#fcfcfc]">
              <div className="h-[360px] sm:h-[420px] w-full border border-[#0a0a0a]/20 overflow-hidden">
                <canvas ref={canvasRef} className="h-full w-full block cursor-crosshair" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hover-to-Reveal ASCII -> Full Color Archive */}
      <section id="archive" className="mx-auto max-w-6xl px-6 sm:px-10 pb-20 space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#0a0a0a] pb-3">
          <h2 className="font-mono-telemetry text-xs font-semibold text-[#0a0a0a]">{copy.archiveHeading}</h2>
          <span className="text-xs text-[#555]">{copy.hoverHint}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {copy.archives.map((item) => {
            const revealed = revealedSys === item.sys;
            return (
              <div
                key={item.sys}
                onMouseEnter={() => setRevealedSys(item.sys)}
                onMouseLeave={() => setRevealedSys(null)}
                onClick={() => setRevealedSys((cur) => (cur === item.sys ? null : item.sys))}
                className="cursor-pointer border border-[#0a0a0a] bg-[#fcfcfc] p-6 space-y-4 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between font-mono-telemetry text-xs">
                  <span className="text-[#2e7d4b] font-semibold">{item.sys}</span>
                  <span className="text-[#666]">{item.coords}</span>
                </div>

                {/* ASCII Bitmap <-> Full-Color Reveal Frame */}
                <div
                  className="relative h-40 overflow-hidden border border-[#0a0a0a]/25 p-4 flex items-center justify-center transition-all duration-300"
                  style={{ background: revealed ? item.gradient : "#f5f5f3" }}
                >
                  {!revealed ? (
                    <pre
                      dir="ltr"
                      className="font-mono-telemetry text-[10px] sm:text-xs leading-tight text-[#0a0a0a]/80 select-none overflow-hidden"
                    >
                      {item.asciiArt.join("\n")}
                    </pre>
                  ) : (
                    <div className="text-center text-white space-y-1">
                      <div className="font-serif-editorial text-2xl sm:text-3xl">{item.title}</div>
                      <div className="font-mono-telemetry text-[11px] opacity-85">{item.coords} · LIVE RENDER</div>
                    </div>
                  )}
                </div>

                <div className="space-y-1">
                  <h3 className="font-serif-editorial text-2xl text-[#0a0a0a]">{item.title}</h3>
                  <p className="text-xs text-[#555]">{item.outcome}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-[#0a0a0a] bg-[#fcfcfc] px-6 py-8 text-xs text-[#444]">
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-4">
          <span>{copy.footerLeft}</span>
          <span className="font-mono-telemetry text-[#2e7d4b]">{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
