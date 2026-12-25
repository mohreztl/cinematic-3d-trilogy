"use client";

import { useEffect, useState } from "react";
import { HeartPulse, Moon, Pause, Play, Wind } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { useLanguageStore } from "@/store/useLanguageStore";
import type { Locale } from "@/i18n/types";
import { cn } from "@/lib/cn";

type BreathPattern = "478" | "box" | "calm";

interface PhaseSpec {
  key: "inhale" | "hold" | "exhale" | "rest";
  seconds: number;
  scale: number;
}

const PATTERNS: Record<BreathPattern, PhaseSpec[]> = {
  "478": [
    { key: "inhale", seconds: 4, scale: 1.24 },
    { key: "hold", seconds: 7, scale: 1.24 },
    { key: "exhale", seconds: 8, scale: 0.86 },
  ],
  box: [
    { key: "inhale", seconds: 4, scale: 1.22 },
    { key: "hold", seconds: 4, scale: 1.22 },
    { key: "exhale", seconds: 4, scale: 0.88 },
    { key: "rest", seconds: 4, scale: 0.88 },
  ],
  calm: [
    { key: "inhale", seconds: 5, scale: 1.2 },
    { key: "exhale", seconds: 5, scale: 0.9 },
  ],
};

interface CalmaCopy {
  brand: string;
  headline: string;
  lead: string;
  startBtn: string;
  pauseBtn: string;
  patterns: Record<BreathPattern, string>;
  phases: Record<PhaseSpec["key"], string>;
  sleepTitle: string;
  sleepSub: string;
  stats: Array<{ label: string; value: string }>;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, CalmaCopy> = {
  fa: {
    brand: "کالما هِلت",
    headline: "نفسِ عمیق بکشید؛ آرامشِ علمی در ۶۰ ثانیه",
    lead: "رابط ارگانیک سلامت روان و خواب با راهنمای زندهٔ تنفس. یک الگو را انتخاب کنید و هم‌قدم با دایرهٔ تنفس پیش بروید.",
    startBtn: "شروع تمرین تنفس",
    pauseBtn: "توقف آرام",
    patterns: { "478": "تنفس ۴-۷-۸ خواب", box: "تنفس جعبه‌ای ۴×۴", calm: "ریتم آرام ۵-۵" },
    phases: { inhale: "دم آرام", hold: "نگه دارید", exhale: "بازدم طولانی", rest: "مکث کوتاه" },
    sleepTitle: "الگوی هفتگی کیفیت خواب عمیق",
    sleepSub: "میانگین افزایش ۲۳ درصدی خواب ترمیمی پس از ۱۴ روز تمرین روزانه",
    stats: [
      { label: "ضربان استراحت", value: "58 bpm" },
      { label: "کیفیت خواب", value: "91 / 100" },
      { label: "دقیقه آرامش روزانه", value: "12 min" },
    ],
    footerLeft: "کالما هِلت · رابط ارگانیک روشن سلامت",
    footerRight: "الهام از Organic Wellness UI در Dribbble",
  },
  en: {
    brand: "Calma Health",
    headline: "Breathe slower with science-backed daily rhythm",
    lead: "An organic daylight wellness experience anchored by a live guided breath pacer. Choose a rhythm below and follow the expanding halo.",
    startBtn: "Start breath session",
    pauseBtn: "Pause gently",
    patterns: { "478": "4-7-8 Sleep Breath", box: "Box 4-4-4-4", calm: "Calm 5-5" },
    phases: { inhale: "Inhale", hold: "Hold", exhale: "Exhale", rest: "Rest" },
    sleepTitle: "Weekly deep-sleep recovery rhythm",
    sleepSub: "Average 23% lift in restorative sleep after 14 days of guided pacing",
    stats: [
      { label: "Resting Heart Rate", value: "58 bpm" },
      { label: "Sleep Quality", value: "91 / 100" },
      { label: "Daily Calm Goal", value: "12 min" },
    ],
    footerLeft: "Calma Health · Organic Daylight Wellness UI",
    footerRight: "Inspired by Dribbble Wellness Design",
  },
  ar: {
    brand: "كالما هيلث",
    headline: "تنفّس بهدوء مع إيقاع يومي مدعوم علمياً",
    lead: "تجربة عافية نهارية هادئة تضم دائرة تنفس حيّة. اختر الإيقاع المناسب واتّبع تمدد الهالة بهدوء.",
    startBtn: "ابدأ جلسة التنفس",
    pauseBtn: "إيقاف مؤقت",
    patterns: { "478": "تنفس النوم ٤-٧-٨", box: "التنفس الصندوقي ٤×٤", calm: "إيقاع هادئ ٥-٥" },
    phases: { inhale: "شهيق هادئ", hold: "ثبات", exhale: "زفير طويل", rest: "استراحة" },
    sleepTitle: "إيقاع جودة النوم العميق الأسبوعي",
    sleepSub: "تحسّن متوسط بنسبة ٢٣٪ في جودة النوم بعد ١٤ يوماً من التمرين",
    stats: [
      { label: "نبض الراحة", value: "58 bpm" },
      { label: "جودة النوم", value: "91 / 100" },
      { label: "الهدف اليومي", value: "12 min" },
    ],
    footerLeft: "كالما هيلث · واجهة عافية عضوية فاتحة",
    footerRight: "مستوحى من تصاميم Wellness في Dribbble",
  },
};

const SLEEP_BARS = [68, 74, 79, 85, 88, 91, 93];

export function CalmaBreathView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const [pattern, setPattern] = useState<BreathPattern>("calm");
  const [running, setRunning] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [remaining, setRemaining] = useState(PATTERNS.calm[0].seconds);

  const phases = PATTERNS[pattern];
  const currentPhase = phases[phaseIdx % phases.length];

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev > 1) return prev - 1;
        setPhaseIdx((idx) => {
          const next = (idx + 1) % phases.length;
          return next;
        });
        return phases[(phaseIdx + 1) % phases.length].seconds;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, phaseIdx, phases]);

  const handlePattern = (p: BreathPattern) => {
    setPattern(p);
    setRunning(false);
    setPhaseIdx(0);
    setRemaining(PATTERNS[p][0].seconds);
  };

  return (
    <div className="theme-calma-breath min-h-screen bg-[#f4f7f4] font-sans-body text-[#182924]">
      <TopNav
        brand={copy.brand}
        world="calma-breath"
        ctaLabel={running ? copy.pauseBtn : copy.startBtn}
        ctaHref="#pacer"
        accentClass="border-[#2f5d50]/30 text-[#182924] hover:bg-[#2f5d50] hover:text-white"
      />

      <main className="mx-auto max-w-7xl px-5 pb-20 pt-28 sm:px-8 sm:pt-36">
        {/* Serene Organic Hero + Live Breath Circle */}
        <section id="pacer" className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <h1 className="font-serif-editorial display-leading text-4xl font-semibold text-[#182924] sm:text-6xl">
              {copy.headline}
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-[#4f645c]">
              {copy.lead}
            </p>

            <div className="flex flex-wrap gap-2">
              {(["calm", "box", "478"] as BreathPattern[]).map((p) => {
                const active = pattern === p;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => handlePattern(p)}
                    aria-pressed={active}
                    className={cn(
                      "cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition",
                      active
                        ? "border-[#2f5d50] bg-[#2f5d50] text-white"
                        : "border-[#2f5d50]/20 bg-white/80 text-[#182924] hover:border-[#2f5d50]/50",
                    )}
                  >
                    {copy.patterns[p]}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setRunning((v) => !v)}
              aria-pressed={running}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#2f5d50] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#23473d]"
            >
              {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span>{running ? copy.pauseBtn : copy.startBtn}</span>
            </button>
          </div>

          <div className="flex justify-center lg:col-span-6">
            <div className="relative flex h-80 w-80 items-center justify-center rounded-[3rem] border border-[#2f5d50]/12 bg-white/75 p-8 shadow-[0_24px_60px_rgba(24,41,36,0.06)] sm:h-96 sm:w-96">
              <div
                className="flex h-48 w-48 flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#e8efe9] via-[#d9e5dc] to-[#c7c2dc]/50 transition-transform duration-1000 ease-in-out sm:h-56 sm:w-56"
                style={{
                  transform: `scale(${running ? currentPhase.scale : 1})`,
                }}
              >
                <Wind className="h-6 w-6 text-[#2f5d50]" />
                <p className="mt-2 text-lg font-semibold text-[#182924]">
                  {copy.phases[currentPhase.key]}
                </p>
                <p dir="ltr" className="mt-1 font-mono-telemetry text-3xl font-bold text-[#2f5d50]">
                  {remaining}s
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Weekly Sleep Rhythm Chart & Calm Metrics */}
        <section className="mt-20 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#2f5d50]/12 bg-white/80 p-7 lg:col-span-8">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#2f5d50]">
              <Moon className="h-4 w-4" />
              <span>{copy.sleepTitle}</span>
            </div>
            <p className="mt-1 text-xs text-[#5d7068]">{copy.sleepSub}</p>

            <div className="mt-8 flex h-40 items-end justify-between gap-3">
              {SLEEP_BARS.map((val, idx) => (
                <div key={idx} className="flex flex-1 flex-col items-center gap-2">
                  <div
                    className="w-full max-w-[44px] rounded-t-2xl transition-all"
                    style={{
                      height: `${val}%`,
                      backgroundColor: idx === SLEEP_BARS.length - 1 ? "#2f5d50" : "#b9cfc0",
                    }}
                  />
                  <span dir="ltr" className="font-mono-telemetry text-[11px] text-[#5d7068]">
                    D{idx + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-4">
            {copy.stats.map((st) => (
              <div
                key={st.label}
                className="flex items-center justify-between rounded-3xl border border-[#2f5d50]/12 bg-white/80 p-6"
              >
                <div className="flex items-center gap-3">
                  <HeartPulse className="h-5 w-5 text-[#2f5d50]" />
                  <span className="text-sm text-[#4f645c]">{st.label}</span>
                </div>
                <span dir="ltr" className="font-mono-telemetry text-xl font-bold text-[#182924]">
                  {st.value}
                </span>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-16 flex flex-col gap-2 border-t border-[#2f5d50]/15 pt-6 text-xs text-[#5d7068] sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </footer>
      </main>
    </div>
  );
}
