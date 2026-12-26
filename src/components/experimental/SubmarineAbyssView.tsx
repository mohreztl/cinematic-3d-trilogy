"use client";

import { useEffect, useRef, useState } from "react";
import { Compass, Gauge, Radio } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EXPERIMENTAL_EDITIONS } from "@/i18n/experimentalMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface DepthZone {
  min: number;
  max: number;
  code: string;
  name: string;
  species: string;
  note: string;
}

interface AbyssCopy {
  brand: string;
  ctaNav: string;
  vesselTag: string;
  heroTitle: string;
  heroSub: string;
  depthLabel: string;
  pressureLabel: string;
  tempLabel: string;
  bioLabel: string;
  sonarPingBtn: string;
  zones: DepthZone[];
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, AbyssCopy> = {
  fa: {
    brand: "هادال ۱۱۰۰۰",
    ctaNav: "ثبت مأموریت غوص",
    vesselTag: "زیردریایی تیتانیومی · درازگودال ماریانا",
    heroTitle: "دریچهٔ تیتانیوم رو به تاریکیِ مطلق و نورِ زندهٔ ژرفا.",
    heroSub:
      "شبیه‌ساز غوص در درازگودال ماریانا؛ اسلایدر عمق را از سطح آب تا ۱۰٬۹۲۸ متر پایین بکشید تا فشار بار، رنگ اقیانوس، درخشش بیولومینسانس و جانداران اعماق زنده تغییر کنند.",
    depthLabel: "عمق غوص زنده (متر)",
    pressureLabel: "فشار هیدرواستاتیک",
    tempLabel: "دمای آب",
    bioLabel: "تراکم بیولومینسانس",
    sonarPingBtn: "ارسال پالس سونار فعال",
    zones: [
      { min: 0, max: 200, code: "EPIPELAGIC", name: "منطقهٔ نور خورشید", species: "سفره‌ماهی و مرجان‌های سطحی", note: "نفوذ کامل نور آبی خورشید و فشار ملایم سطحی اقیانوس." },
      { min: 201, max: 1000, code: "MESOPELAGIC", name: "منطقهٔ گرگ‌ومیش", species: "عروس دریایی درخشان و ماهی فانوس‌دار", note: "نور خورشید محو می‌شود و اولین پالس‌های فیروزه‌ای بیولومینسانس پدیدار می‌گردند." },
      { min: 1001, max: 4000, code: "BATHYPELAGIC", name: "منطقهٔ نیمه‌شب اقیانوس", species: "ماهی قلاب‌دار ژرفا و هشت‌پای دامبو", note: "تاریکی مطلق دائمی؛ تنها منبع نور در سراسر اقیانوس موجودات شب‌تاب هستند." },
      { min: 4001, max: 10928, code: "HADAL TRENCH", name: "گودال هادال چَلنجر دیپ", species: "حلزون‌ماهی شفاف ماریانا", note: "فشار بیش از ۱٬۰۰۰ اتمسفر بر بدنهٔ کروی تیتانیوم ۹۰ میلی‌متری زیردریایی." },
    ],
    footerLeft: "هادال ۱۱۰۰۰ · اکتشاف ژرفای اقیانوس و تله‌متری زیردریایی",
    footerRight: "دریچهٔ سونار و بیولومینسانس زنده با HTML5 Canvas",
  },
  en: {
    brand: "Hadal 11,000",
    ctaNav: "Log Expedition",
    vesselTag: "TITANIUM BATHYSCAPHE · MARIANA TRENCH",
    heroTitle: "Titanium Viewport Into Living Bioluminescence.",
    heroSub:
      "Pilot a deep-sea bathyscaphe from sunlit surface waves down to 10,928 meters at Challenger Deep—scrub depth live to shift hydrostatic bar pressure, ocean attenuation, and glowing abyssal fauna.",
    depthLabel: "Live Submersible Dive Depth",
    pressureLabel: "Hydrostatic Pressure",
    tempLabel: "Ambient Water",
    bioLabel: "Bioluminescence",
    sonarPingBtn: "Emit Active Sonar Ping",
    zones: [
      { min: 0, max: 200, code: "EPIPELAGIC", name: "Sunlight Zone", species: "Pelagic Manta & Pelagic Drift", note: "Full azure solar penetration and low surface pressure across the upper thermocline." },
      { min: 201, max: 1000, code: "MESOPELAGIC", name: "Twilight Zone", species: "Comb Jelly & Lanternfish", note: "Solar blues fade rapidly as cyan bioluminescent pulses begin illuminating the viewport." },
      { min: 1001, max: 4000, code: "BATHYPELAGIC", name: "Midnight Zone", species: "Abyssal Angler & Dumbo Octopus", note: "Permanent pitch darkness where living bioluminescence is the sole light source." },
      { min: 4001, max: 10928, code: "HADAL TRENCH", name: "Challenger Deep Hadal Zone", species: "Translucent Mariana Snailfish", note: "Over 1,080 bar crushing hydrostatic pressure resisted by a 90mm forged titanium sphere." },
    ],
    footerLeft: "Hadal 11,000 · Deep-Sea Bathyscaphe Telemetry & Exploration",
    footerRight: "Real-Time Canvas Bioluminescence & Active Sonar Viewport",
  },
  ar: {
    brand: "هادال ١١٠٠٠",
    ctaNav: "سجّل بعثة الغوص",
    vesselTag: "غوّاصة تيتانيوم · خندق ماريانا",
    heroTitle: "كوّةُ تيتانيوم نحو الظلام المطلق والتوهّج الحيوي.",
    heroSub:
      "محاكي غوص حي في خندق ماريانا؛ حرّك مؤشر العمق من السطح حتى ١٠٬٩٢٨ متراً لتتغيّر درجة الضغط المائي ولون المحيط وكثافة الكائنات المضيئة حياً.",
    depthLabel: "عمق الغوص الحي (متر)",
    pressureLabel: "الضغط المائي",
    tempLabel: "حرارة المياه",
    bioLabel: "التوهّج الحيوي",
    sonarPingBtn: "إطلاق نبضة سونار نشطة",
    zones: [
      { min: 0, max: 200, code: "EPIPELAGIC", name: "منطقة ضوء الشمس", species: "شيطان البحر والشعاب السطحية", note: "نفاذ كامل لضوء الشمس الأزرق وضغط مائي خفيف." },
      { min: 201, max: 1000, code: "MESOPELAGIC", name: "منطقة الشفق البحري", species: "قنديل البحر المضيء وسمك الفانوس", note: "يخفت الضوء وتبدأ الومضات الفيروزية الحيوية بالظهور." },
      { min: 1001, max: 4000, code: "BATHYPELAGIC", name: "منطقة منتصف الليل", species: "أخطبوط دامبو وسمكة الأعماق", note: "ظلام أبدي لا يضيئه سوى التوهّج الحيوي للكائنات العميقة." },
      { min: 4001, max: 10928, code: "HADAL TRENCH", name: "أعماق خندق ماريانا", species: "سمكة ماريانا الشفافة", note: "ضغط يفوق ١٬٠٨٠ بار تتحمّله قشرة التيتانيوم الكروية بسمك ٩٠ ملم." },
    ],
    footerLeft: "هادال ١١٠٠٠ · استكشاف أعماق المحيط وتليمترية الغواصة",
    footerRight: "محاكي توهّج حيوي وسونار دوّار حي عبر HTML5 Canvas",
  },
};

export function SubmarineAbyssView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = EXPERIMENTAL_EDITIONS["submarine-abyss"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  const portholeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const depthRef = useRef(3650);
  const pingWaveRef = useRef(0);

  useFlagshipScroll(rootRef);

  const [depth, setDepth] = useState(3650);

  useEffect(() => {
    depthRef.current = depth;
  }, [depth]);

  // Live Bioluminescent Abyss + Rotating Radar Sonar Canvas inside Titanium Porthole
  useEffect(() => {
    const canvas = portholeCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const particles = Array.from({ length: 72 }, (_, i) => ({
      x: ((i * 73) % 420),
      y: ((i * 59) % 420),
      r: 1.3 + (i % 4) * 1.1,
      vx: ((i % 5) - 2) * 0.16,
      vy: -0.22 - (i % 3) * 0.14,
      phase: i * 0.45,
      bio: i % 3 === 0,
    }));

    let raf = 0;
    let angle = 0;

    const render = () => {
      const size = 440;
      const d = depthRef.current;
      const t = Math.min(1, d / 10928);

      // Depth-attenuated water gradient
      const topR = Math.round(14 * (1 - t) + 2);
      const topG = Math.round(82 * (1 - t) + 9);
      const topB = Math.round(138 * (1 - t) + 22);
      const grad = ctx.createRadialGradient(220, 180, 24, 220, 220, 230);
      grad.addColorStop(0, `rgb(${topR + 10}, ${topG + 24}, ${topB + 32})`);
      grad.addColorStop(1, "#02070e");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);

      // Sonar range rings
      ctx.strokeStyle = "rgba(0, 245, 212, 0.16)";
      ctx.lineWidth = 1;
      for (const r of [68, 134, 198]) {
        ctx.beginPath();
        ctx.arc(220, 220, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Rotating sonar sweep wedge
      angle += 0.018;
      ctx.save();
      ctx.translate(220, 220);
      ctx.rotate(angle);
      const sweep = ctx.createLinearGradient(0, 0, 210, 0);
      sweep.addColorStop(0, "rgba(0,245,212,0.22)");
      sweep.addColorStop(1, "rgba(0,245,212,0)");
      ctx.fillStyle = sweep;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 214, -0.26, 0.02);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Active Sonar Ping Expanding Ring
      if (pingWaveRef.current > 0) {
        pingWaveRef.current += 4.5;
        const alpha = Math.max(0, 1 - pingWaveRef.current / 225);
        ctx.strokeStyle = `rgba(255, 159, 28, ${alpha})`;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(220, 220, pingWaveRef.current, 0, Math.PI * 2);
        ctx.stroke();
        if (pingWaveRef.current > 225) pingWaveRef.current = 0;
      }

      // Marine snow & glowing bioluminescent abyssal organisms
      const bioBoost = 0.25 + t * 0.75;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += 0.04;
        if (p.y < -10) p.y = size + 10;
        if (p.x < -10) p.x = size + 10;
        if (p.x > size + 10) p.x = -10;

        const glow = (0.45 + 0.55 * Math.sin(p.phase)) * bioBoost;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.bio ? p.r * 1.45 : p.r * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = p.bio
          ? `rgba(0, 245, 212, ${Math.min(1, glow + 0.15)})`
          : `rgba(180, 225, 245, ${0.28})`;
        ctx.fill();
      }

      raf = window.requestAnimationFrame(render);
    };
    render();

    return () => window.cancelAnimationFrame(raf);
  }, []);

  const activeZone =
    copy.zones.find((z) => depth >= z.min && depth <= z.max) ?? copy.zones[copy.zones.length - 1];
  const barPressure = Math.max(1, Math.round(1 + depth * 0.0994));
  const waterTemp = (22 * Math.exp(-depth / 850) + 1.4).toFixed(1);
  const bioPercent = Math.min(99, Math.round(18 + (depth / 10928) * 81));

  return (
    <div
      ref={rootRef}
      className="theme-submarine-abyss min-h-screen bg-[#030a14] font-sans-body text-[#e8fbf8]"
    >
      <TopNav
        brand={copy.brand}
        world="submarine-abyss"
        ctaLabel={copy.ctaNav}
        ctaHref="#zones"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. CIRCULAR RIVETED TITANIUM BATHYSCAPHE PORTHOLE + LIVE MARIANA DIVE HUD */}
      <section className="mx-auto max-w-[1440px] px-5 pb-14 pt-24 sm:px-10 sm:pt-28">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Titanium Porthole Viewport */}
          <div className="flex flex-col items-center lg:col-span-6">
            <div className="relative flex aspect-square w-full max-w-[460px] items-center justify-center rounded-full border-[16px] border-[#162333] bg-[#06111f] p-3 shadow-[0_0_90px_rgba(0,245,212,0.16),inset_0_0_40px_rgba(0,0,0,0.9)]">
              {/* Structural Porthole Bolts */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <span
                  key={deg}
                  aria-hidden="true"
                  className="pointer-events-none absolute h-3 w-3 rounded-full border border-[#00f5d4]/45 bg-[#24374f]"
                  style={{
                    transform: `rotate(${deg}deg) translate(222px)`,
                  }}
                />
              ))}

              <canvas
                ref={portholeCanvasRef}
                width={440}
                height={440}
                className="h-full w-full rounded-full border-2 border-[#00f5d4]/35"
              />

              {/* HUD Crosshair Overlay inside Porthole */}
              <div className="pointer-events-none absolute inset-6 flex flex-col justify-between rounded-full p-6 font-mono-telemetry text-[11px] font-bold">
                <div className="flex justify-between text-[#00f5d4]">
                  <span dir="ltr">{activeZone.code}</span>
                  <span dir="ltr">{barPressure} BAR</span>
                </div>
                <div className="text-center">
                  <span dir="ltr" className="rounded-full border border-[#00f5d4]/40 bg-[#030a14]/75 px-3.5 py-1 text-base text-white">
                    −{depth.toLocaleString("en-US")} m
                  </span>
                </div>
                <div className="flex justify-between text-[#ff9f1c]">
                  <span dir="ltr">HULL 90MM Ti</span>
                  <span dir="ltr">{waterTemp}°C</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Dive Telemetry & Scrubber */}
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#00f5d4]/35 bg-[#00f5d4]/10 px-3.5 py-1 font-mono-telemetry text-[11px] font-bold text-[#00f5d4]">
              <Compass className="h-3.5 w-3.5" />
              <span>{copy.vesselTag}</span>
            </div>

            <h1
              data-hero-stagger
              className="font-display-marine marine-leading text-[clamp(2.35rem,4.3vw,4rem)] font-black text-white"
            >
              {copy.heroTitle}
            </h1>

            <p data-hero-stagger className="text-sm leading-relaxed text-[#a6c2cf] sm:text-base">
              {copy.heroSub}
            </p>

            {/* Live Depth Control Console */}
            <div className="space-y-5 rounded-3xl border border-[#00f5d4]/25 bg-[#071426]/90 p-6">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="inline-flex items-center gap-2 text-[#00f5d4]">
                  <Gauge className="h-4 w-4" />
                  <span>{copy.depthLabel}</span>
                </span>
                <span dir="ltr" className="font-mono-telemetry text-lg text-[#ff9f1c]">
                  {depth.toLocaleString("en-US")} m
                </span>
              </div>

              <input
                type="range"
                min={0}
                max={10928}
                step={28}
                value={depth}
                onChange={(e) => setDepth(Number(e.target.value))}
                className="w-full accent-[#00f5d4]"
              />

              {/* Quick Depth Zone Presets */}
              <div className="flex flex-wrap gap-2">
                {[120, 680, 3650, 10928].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setDepth(val)}
                    className={cn(
                      "rounded-lg border px-3 py-1.5 font-mono-telemetry text-xs font-bold transition active:scale-95",
                      Math.abs(depth - val) < 180
                        ? "border-[#00f5d4] bg-[#00f5d4] text-[#030a14]"
                        : "border-white/15 bg-white/5 text-[#bfe5ef] hover:border-[#00f5d4]/50",
                    )}
                  >
                    <span dir="ltr">{val.toLocaleString("en-US")} m</span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    pingWaveRef.current = 12;
                  }}
                  className="ms-auto inline-flex items-center gap-1.5 rounded-lg border border-[#ff9f1c] bg-[#ff9f1c]/15 px-3.5 py-1.5 text-xs font-bold text-[#ff9f1c] transition hover:bg-[#ff9f1c] hover:text-[#030a14] active:scale-95"
                >
                  <Radio className="h-3.5 w-3.5" />
                  <span>{copy.sonarPingBtn}</span>
                </button>
              </div>

              {/* Live Hydrostatic Metrics */}
              <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-4">
                <div>
                  <div className="text-[11px] text-[#84a6b8]">{copy.pressureLabel}</div>
                  <div className="mt-1 font-mono-telemetry text-lg font-bold text-[#ff9f1c]">
                    <span dir="ltr" className="inline-block">{barPressure} BAR</span>
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#84a6b8]">{copy.tempLabel}</div>
                  <div className="mt-1 font-mono-telemetry text-lg font-bold text-white">
                    <span dir="ltr" className="inline-block">{waterTemp}°C</span>
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#84a6b8]">{copy.bioLabel}</div>
                  <div className="mt-1 font-mono-telemetry text-lg font-bold text-[#00f5d4]">
                    <span dir="ltr" className="inline-block">{bioPercent}%</span>
                  </div>
                </div>
              </div>

              {/* Discovered Zone Readout */}
              <div className="rounded-2xl border border-[#00f5d4]/25 bg-[#030a14]/70 p-4">
                <div className="text-xs font-bold text-[#00f5d4]">{activeZone.name} · {activeZone.species}</div>
                <p className="mt-1 text-xs leading-relaxed text-[#a9c7d4]">{activeZone.note}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FOUR OCEANIC STRATA CARDS */}
      <section id="zones" className="mx-auto max-w-[1440px] px-5 pb-20 pt-2 sm:px-10">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {copy.zones.map((z) => {
            const active = z.code === activeZone.code;
            return (
              <button
                key={z.code}
                type="button"
                onClick={() => setDepth(Math.min(z.max, z.min + 120))}
                className={cn(
                  "rounded-2xl border p-5 text-start transition active:scale-[0.98]",
                  active
                    ? "border-[#00f5d4] bg-[#092035] shadow-[0_0_28px_rgba(0,245,212,0.18)]"
                    : "border-white/10 bg-[#071222] hover:border-[#00f5d4]/40",
                )}
              >
                <div dir="ltr" className="font-mono-telemetry text-[11px] font-bold text-[#ff9f1c]">
                  {z.min}–{z.max} m
                </div>
                <div className="mt-2 font-display-marine text-lg font-bold text-white">{z.name}</div>
                <div className="mt-1 text-xs font-semibold text-[#00f5d4]">{z.species}</div>
                <p className="mt-2 text-xs leading-relaxed text-[#92b0c0]">{z.note}</p>
              </button>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#02060d] px-5 py-6 text-xs text-[#7fa0b2] sm:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
          <span className="font-bold text-[#00f5d4]">{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
