"use client";

import { useEffect, useRef, useState } from "react";
import { Activity, Cpu, ShieldCheck } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { PREMIER_EDITIONS } from "@/i18n/premierMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface GripMode {
  id: string;
  name: string;
  forceN: string;
  latencyMs: string;
  amp: number;
  freq: number;
  detail: string;
}

interface CyberCopy {
  brand: string;
  ctaNav: string;
  isoTag: string;
  heroTitle: string;
  heroSub: string;
  gripLabel: string;
  forceLabel: string;
  latencyLabel: string;
  channelsLabel: string;
  modes: GripMode[];
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, CyberCopy> = {
  fa: {
    brand: "نورالیس لبز",
    ctaNav: "ارزیابی بالینی",
    isoTag: "ZURICH BIOMEDICAL · ISO-13485 · NEURAL INTERFACE",
    heroTitle: "دقتِ تیتانیوم، سیگنالِ عصبی و لمسِ سه‌میلی‌ثانیه‌ای.",
    heroSub:
      "پروتز هوشمند بیونیک ساخت زوریخ با ۴ کانال سنسور EMG غیرتهاجمی؛ یکی از ۴ الگوی چنگش را انتخاب کنید تا امواج عصبی زنده در اسیلوسکوپ و نیروی بازخورد لمسی تغییر کند.",
    gripLabel: "انتخاب الگوی چنگش عصبی (EMG زنده)",
    forceLabel: "نیروی چنگش کنترل‌شده",
    latencyLabel: "تأخیر سیناپسی کل",
    channelsLabel: "کانال‌های فعال EMG",
    modes: [
      { id: "pinch", name: "گیرهٔ ظریف میکرو", forceN: "12.4 N", latencyMs: "3.1 ms", amp: 0.45, freq: 1.4, detail: "کنترل میکروسکوپی برای برداشتن اجسام شیشه‌ای و نوشتن دقیق با قلم." },
      { id: "power", name: "چنگش قدرتی هماهنگ", forceN: "86.0 N", latencyMs: "3.4 ms", amp: 1.0, freq: 2.3, detail: "توزیع یکنواخت فشار روی ۵ مفصل تیتانیومی برای حمل بارهای سنگین." },
      { id: "piano", name: "لمس پیانو مستقل", forceN: "4.8 N", latencyMs: "2.8 ms", amp: 0.65, freq: 3.1, detail: "فعال‌سازی مستقل هر انگشت با سنسور بازخورد لرزشی در نوک انگشت." },
      { id: "rest", name: "کالیبراسیون آرامش", forceN: "0.0 N", latencyMs: "1.9 ms", amp: 0.16, freq: 0.7, detail: "حالت استراحت با مصرف انرژی صفر و ردیابی خط پایهٔ پالس عصبی." },
    ],
    footerLeft: "نورالیس لبز زوریخ · مهندسی پروتز هوشمند و رابط‌های عصبی",
    footerRight: "اسیلوسکوپ ۴ کانالهٔ EMG زنده با HTML5 Canvas",
  },
  en: {
    brand: "Neuralis Labs",
    ctaNav: "Clinical Trial",
    isoTag: "ZURICH BIOMEDICAL · ISO-13485 · NEURAL INTERFACE",
    heroTitle: "Surgical Titanium Driven by Living Neural Pulses.",
    heroSub:
      "Non-invasive 4-channel surface EMG bionic hand engineered in Zurich—select a grip pattern below to modulate the live neural oscilloscope, grip Newtons, and sub-4ms haptic feedback.",
    gripLabel: "Select Bionic Neural Grip (Live EMG)",
    forceLabel: "Calibrated Grip Force",
    latencyLabel: "Synaptic Latency",
    channelsLabel: "Active EMG Channels",
    modes: [
      { id: "pinch", name: "Precision Micro-Pinch", forceN: "12.4 N", latencyMs: "3.1 ms", amp: 0.45, freq: 1.4, detail: "Sub-millimeter fingertip control calibrated for glass optics and delicate writing." },
      { id: "power", name: "Synchronized Power Grasp", forceN: "86.0 N", latencyMs: "3.4 ms", amp: 1.0, freq: 2.3, detail: "Balanced torque distributed across all five forged titanium tendon joints." },
      { id: "piano", name: "Independent Micro-Touch", forceN: "4.8 N", latencyMs: "2.8 ms", amp: 0.65, freq: 3.1, detail: "Individual digit articulation with fingertip force-sensing haptic feedback." },
      { id: "rest", name: "Baseline Calibration", forceN: "0.0 N", latencyMs: "1.9 ms", amp: 0.16, freq: 0.7, detail: "Zero-draw resting posture monitoring clean baseline myoelectric microvolts." },
    ],
    footerLeft: "Neuralis Labs Zurich · Precision Bionic & Neural MedTech",
    footerRight: "Live 4-Channel Myoelectric EMG Waveform Oscilloscope",
  },
  ar: {
    brand: "نوراليس لابز",
    ctaNav: "تقييم سريري",
    isoTag: "ZURICH BIOMEDICAL · ISO-13485 · NEURAL INTERFACE",
    heroTitle: "تيتانيوم جراحي يتحرّك بنبضات الأعصاب الحيّة.",
    heroSub:
      "يد بيونيك سويسرية ذكية بـ٤ قنوات استشعار EMG؛ اختر نمط القبضة أدناه لتشاهد استجابة راسم الإشارات العصبية الحية وقوة القبضة وزمن الاستجابة.",
    gripLabel: "اختر نمط القبضة العصبية (EMG حي)",
    forceLabel: "قوة القبضة المضبوطة",
    latencyLabel: "زمن الاستجابة العصبي",
    channelsLabel: "القنوات النشطة",
    modes: [
      { id: "pinch", name: "التقاط دقيق", forceN: "12.4 N", latencyMs: "3.1 ms", amp: 0.45, freq: 1.4, detail: "تحكم دقيق دون المليمتر لحمل العدسات والكتابة السلسة." },
      { id: "power", name: "قبضة قوة متزامنة", forceN: "86.0 N", latencyMs: "3.4 ms", amp: 1.0, freq: 2.3, detail: "توزيع عزم متوازن عبر مفاصل التيتانيوم الخمسة." },
      { id: "piano", name: "لمس مستقل للأصابع", forceN: "4.8 N", latencyMs: "2.8 ms", amp: 0.65, freq: 3.1, detail: "تحريك فردي لكل إصبع مع مستشعرات إحساس لمسي." },
      { id: "rest", name: "معايرة السكون", forceN: "0.0 N", latencyMs: "1.9 ms", amp: 0.16, freq: 0.7, detail: "وضع الراحة لمراقبة خط الأساس للإشارات العصبية." },
    ],
    footerLeft: "نوراليس لابز زيورخ · الأطراف الذكية والواجهات العصبية",
    footerRight: "راسم إشارات EMG رباعي القنوات حي عبر HTML5 Canvas",
  },
};

export function CyberCyberneticsView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = PREMIER_EDITIONS["cyber-cybernetics"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cfgRef = useRef({ amp: 0.45, freq: 1.4 });

  useFlagshipScroll(rootRef);
  const [modeIdx, setModeIdx] = useState(0);
  const mode = copy.modes[modeIdx] ?? copy.modes[0];

  useEffect(() => {
    cfgRef.current = { amp: mode.amp, freq: mode.freq };
  }, [mode.amp, mode.freq]);

  // Live 4-Channel Surgical EMG Neural Waveform Oscilloscope
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const channels = [
      { label: "CH1 · FLEXOR", color: "#2563eb", offset: 0.2, seed: 1.1 },
      { label: "CH2 · EXTENSOR", color: "#059669", offset: 0.42, seed: 2.4 },
      { label: "CH3 · THUMB OP", color: "#0284c7", offset: 0.64, seed: 3.7 },
      { label: "CH4 · TACTILE", color: "#4f46e5", offset: 0.85, seed: 5.0 },
    ];

    let phase = 0;
    let raf = 0;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      phase += 0.065;

      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, 0, w, h);

      // Clinical oscilloscope grid
      ctx.strokeStyle = "rgba(148, 163, 184, 0.12)";
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const { amp, freq } = cfgRef.current;

      channels.forEach((ch, idx) => {
        const baseY = h * ch.offset;
        ctx.font = "600 11px monospace";
        ctx.textAlign = "left";
        ctx.fillStyle = ch.color;
        ctx.fillText(ch.label, 14, baseY - 22);

        ctx.strokeStyle = ch.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let x = 0; x < w; x += 3) {
          const nx = x * 0.025 * freq + phase + ch.seed;
          const burst = Math.sin(nx * 0.35 + idx) > 0.25 ? 1 : 0.28;
          const spike =
            (Math.sin(nx * 2.1) * 0.55 + Math.sin(nx * 5.7) * 0.32 + Math.cos(nx * 9.3) * 0.18) *
            28 *
            amp *
            burst;
          const y = baseY + spike;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      raf = window.requestAnimationFrame(draw);
    };
    draw();
    return () => window.cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      ref={rootRef}
      className="theme-cyber-cybernetics min-h-screen bg-[#f5f7fa] font-sans-body text-[#0f172a]"
    >
      <TopNav
        brand={copy.brand}
        world="cyber-cybernetics"
        ctaLabel={copy.ctaNav}
        ctaHref="#emg-console"
        accentClass={meta.navAccentBtn}
      />

      <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-24 sm:px-10 sm:pt-28">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Surgical Typography & Grip Selector */}
          <div id="emg-console" className="space-y-6 lg:col-span-5">
            <div dir="ltr" className="inline-flex items-center gap-2 rounded-full border border-[#2563eb]/25 bg-[#eff6ff] px-3.5 py-1 font-mono-telemetry text-[11px] font-bold text-[#2563eb]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{copy.isoTag}</span>
            </div>

            <h1
              data-hero-stagger
              className="font-display-marine marine-leading text-[clamp(2.35rem,4.2vw,3.95rem)] font-black text-[#0f172a]"
            >
              {copy.heroTitle}
            </h1>

            <p data-hero-stagger className="text-sm leading-relaxed text-[#475569] sm:text-base">
              {copy.heroSub}
            </p>

            {/* Bionic Grip Selector */}
            <div className="space-y-4 rounded-3xl border border-[#0f172a]/10 bg-white p-6 shadow-[0_20px_50px_rgba(15,23,42,0.06)]">
              <div className="flex items-center gap-2 text-xs font-bold text-[#2563eb]">
                <Cpu className="h-4 w-4" />
                <span>{copy.gripLabel}</span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {copy.modes.map((m, i) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setModeIdx(i)}
                    className={cn(
                      "rounded-2xl border px-3.5 py-3 text-start text-xs font-bold transition active:scale-[0.97]",
                      modeIdx === i
                        ? "border-[#2563eb] bg-[#2563eb] text-white shadow-[0_8px_24px_rgba(37,99,235,0.28)]"
                        : "border-[#0f172a]/12 bg-[#f8fafc] text-[#0f172a] hover:border-[#2563eb]/45",
                    )}
                  >
                    <div>{m.name}</div>
                    <div dir="ltr" className={cn("mt-1 font-mono-telemetry text-[11px]", modeIdx === i ? "text-[#bfdbfe]" : "text-[#059669]")}>
                      {m.forceN} · {m.latencyMs}
                    </div>
                  </button>
                ))}
              </div>

              <p className="rounded-2xl bg-[#f1f5f9] p-4 text-xs leading-relaxed text-[#334155]">
                {mode.detail}
              </p>
            </div>
          </div>

          {/* Right Live 4-Channel Neural EMG Oscilloscope & Telemetry */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[28px] border border-[#0f172a]/15 bg-[#0f172a] shadow-[0_32px_90px_rgba(15,23,42,0.18)]">
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 font-mono-telemetry text-xs text-[#94a3b8]">
                <span className="inline-flex items-center gap-2 font-bold text-[#38bdf8]">
                  <Activity className="h-4 w-4 text-[#059669]" />
                  <span>NEURALIS EMG-4 LIVE TELEMETRY</span>
                </span>
                <span dir="ltr" className="text-[#10b981]">2,000 Hz SAMPLING · LOCKED</span>
              </div>

              <canvas ref={canvasRef} width={720} height={410} className="h-[360px] w-full object-cover sm:h-[420px]" />

              <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-[#0b1222] px-5 py-4 text-white">
                <div className="px-3">
                  <div className="text-[11px] text-[#94a3b8]">{copy.forceLabel}</div>
                  <div className="mt-1 font-mono-telemetry text-lg font-bold text-[#38bdf8]">
                    <span dir="ltr" className="inline-block">{mode.forceN}</span>
                  </div>
                </div>
                <div className="px-3">
                  <div className="text-[11px] text-[#94a3b8]">{copy.latencyLabel}</div>
                  <div className="mt-1 font-mono-telemetry text-lg font-bold text-[#10b981]">
                    <span dir="ltr" className="inline-block">{mode.latencyMs}</span>
                  </div>
                </div>
                <div className="px-3">
                  <div className="text-[11px] text-[#94a3b8]">{copy.channelsLabel}</div>
                  <div className="mt-1 font-mono-telemetry text-lg font-bold text-white">
                    <span dir="ltr" className="inline-block">4 / 4 EMG</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#0f172a]/12 bg-white px-5 py-6 text-xs text-[#475569] sm:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
          <span className="font-bold text-[#0f172a]">{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
