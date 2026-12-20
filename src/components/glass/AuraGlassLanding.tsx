"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  BellOff,
  Calendar,
  Check,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  AURA_GLASS_CONTENT,
  type GlassClarityId,
} from "@/i18n/auraGlass";
import { PORTAL_CONTENT } from "@/i18n/portal";
import { useLanguageStore } from "@/store/useLanguageStore";
import { TopNav } from "@/components/shared/TopNav";
import { GlassBackdropCanvas } from "@/components/glass/GlassBackdropCanvas";
import { cn } from "@/lib/cn";

const CLARITY_OPTIONS: GlassClarityId[] = ["pearl", "crystal", "mist"];

const LUMINANCE_MODES = [
  { kelvin: "4200K", dot: "#f59e0b" },
  { kelvin: "5200K", dot: "#38bdf8" },
  { kelvin: "6500K", dot: "#6366f1" },
] as const;

export function AuraGlassLanding() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = AURA_GLASS_CONTENT[locale];
  const portalCopy = PORTAL_CONTENT[locale];

  const [clarity, setClarity] = useState<GlassClarityId>("pearl");

  // Interactive Focus Timer (starts at 42:00)
  const [secondsLeft, setSecondsLeft] = useState(42 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // Interactive Room Luminance & Spatial Audio & Calendar toggles
  const [luminanceIndex, setLuminanceIndex] = useState(1);
  const [audioActive, setAudioActive] = useState(true);
  const [completedEvents, setCompletedEvents] = useState<number[]>([0]);

  // Waitlist form state
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "ok">("idle");

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const glassSurfaceClass =
    clarity === "crystal"
      ? "glass-pane-crystal"
      : clarity === "mist"
        ? "glass-pane-mist"
        : "glass-pane-pearl";

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const timerProgress = 1 - secondsLeft / (42 * 60);
  const ringCircumference = 2 * Math.PI * 30;
  const ringOffset = ringCircumference * (1 - Math.max(0.06, timerProgress));

  const toggleEvent = (idx: number) => {
    setCompletedEvents((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx],
    );
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes("@") || !trimmed.includes(".")) {
      setStatus("error");
      return;
    }
    setStatus("ok");
  };

  return (
    <div className="theme-aura-glass relative min-h-screen bg-[#eaf1fa] font-sans-marine text-[#0f172a]">
      <GlassBackdropCanvas variant="aura" clarity={clarity} />

      <TopNav
        brand={copy.brand}
        world="aura-glass"
        ctaLabel={copy.hero.primaryCta}
        ctaHref="#waitlist"
        accentClass="border-slate-900/20 bg-slate-900 text-white hover:bg-slate-800"
      />

      <main className="relative z-20 mx-auto max-w-7xl px-5 pb-20 pt-28 sm:px-8 sm:pt-36">
        {/* Hero + Live Spatial Bento */}
        <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Column inside live frosted optical glass pane */}
          <div
            className={cn(
              "space-y-6 rounded-[2rem] p-6 transition-all duration-300 sm:p-8 lg:col-span-6",
              glassSurfaceClass,
            )}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-900/12 bg-white/70 px-4 py-1.5 text-xs font-medium text-[#1e293b]">
              <Sparkles className="h-3.5 w-3.5 text-[#2563eb]" aria-hidden="true" />
              <span>{copy.tagline}</span>
            </div>

            <h1 className="font-display-marine marine-leading text-4xl font-semibold text-[#0f172a] sm:text-5xl lg:text-[3.4rem]">
              {copy.hero.headline}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#334155] sm:text-lg">
              {copy.hero.lead}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#waitlist"
                className="inline-flex items-center justify-center rounded-full bg-[#0f172a] px-6 py-3 text-sm font-medium text-white shadow-[0_14px_30px_rgba(15,23,42,0.22)] transition hover:bg-[#1e293b]"
              >
                {copy.hero.primaryCta}
              </a>
              <a
                href="#principles"
                className={cn(
                  "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium text-[#0f172a] transition hover:bg-white/80",
                  glassSurfaceClass,
                )}
              >
                {copy.hero.secondaryCta}
              </a>
            </div>

            {/* Live Glass Clarity Switcher */}
            <div className="pt-2">
              <div
                className={cn(
                  "inline-flex flex-wrap items-center gap-2 rounded-2xl p-2",
                  glassSurfaceClass,
                )}
              >
                <span className="px-2.5 text-xs font-medium text-[#475569]">
                  {copy.clarityLabel}
                </span>
                <div className="flex items-center gap-1">
                  {CLARITY_OPTIONS.map((mode) => {
                    const active = clarity === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setClarity(mode)}
                        aria-pressed={active}
                        className={cn(
                          "cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-medium transition-all",
                          active
                            ? "bg-[#0f172a] text-white shadow-sm"
                            : "text-[#334155] hover:bg-white/60 hover:text-[#0f172a]",
                        )}
                      >
                        {copy.clarities[mode]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Spatial OS Glass Bento Showcase */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            {/* Widget 1: Deep Focus Timer */}
            <div
              className={cn(
                "flex flex-col justify-between rounded-3xl p-5 transition-all duration-300",
                glassSurfaceClass,
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-sm font-semibold text-[#0f172a]">
                    {copy.widgets.focusTitle}
                  </h2>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#475569]">
                    <BellOff className="h-3.5 w-3.5 text-[#2563eb]" aria-hidden="true" />
                    <span>{copy.widgets.focusStatus}</span>
                  </p>
                </div>
                <svg
                  width="68"
                  height="68"
                  viewBox="0 0 68 68"
                  className="shrink-0 -rotate-90"
                  aria-hidden="true"
                >
                  <circle
                    cx="34"
                    cy="34"
                    r="30"
                    fill="none"
                    stroke="rgba(15, 23, 42, 0.1)"
                    strokeWidth="4.5"
                  />
                  <circle
                    cx="34"
                    cy="34"
                    r="30"
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                  />
                </svg>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <span className="font-mono-telemetry text-3xl font-semibold tracking-tight text-[#0f172a]">
                  {mins}:{secs}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setTimerRunning((v) => !v)}
                    aria-label={timerRunning ? "Pause timer" : "Start timer"}
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#0f172a] text-white transition hover:bg-[#1e293b]"
                  >
                    {timerRunning ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTimerRunning(false);
                      setSecondsLeft(42 * 60);
                    }}
                    aria-label="Reset timer"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-900/15 bg-white/55 text-[#0f172a] transition hover:bg-white/85"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Widget 2: Room Luminance + 360 Spatial Audio stack */}
            <div className="flex flex-col gap-4">
              <button
                type="button"
                onClick={() =>
                  setLuminanceIndex((prev) => (prev + 1) % LUMINANCE_MODES.length)
                }
                className={cn(
                  "flex cursor-pointer items-center justify-between rounded-3xl p-5 text-start transition-all duration-300 hover:bg-white/70",
                  glassSurfaceClass,
                )}
              >
                <div>
                  <p className="text-xs font-medium text-[#475569]">
                    {copy.widgets.ambientTitle}
                  </p>
                  <p className="mt-1.5 font-mono-telemetry text-base font-semibold text-[#0f172a]">
                    {luminanceIndex === 1
                      ? copy.widgets.ambientValue
                      : `${LUMINANCE_MODES[luminanceIndex].kelvin} · Optical`}
                  </p>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/75 shadow-sm">
                  <Sun
                    className="h-5 w-5"
                    style={{ color: LUMINANCE_MODES[luminanceIndex].dot }}
                  />
                </span>
              </button>

              <div
                className={cn(
                  "flex flex-1 flex-col justify-between rounded-3xl p-5 transition-all duration-300",
                  glassSurfaceClass,
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[#0f172a]">
                      {copy.widgets.spatialTitle}
                    </p>
                    <p className="mt-0.5 text-xs text-[#475569]">
                      {copy.widgets.spatialNote}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAudioActive((v) => !v)}
                    aria-pressed={audioActive}
                    aria-label={copy.widgets.spatialTitle}
                    className={cn(
                      "inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full transition",
                      audioActive
                        ? "bg-[#2563eb] text-white"
                        : "bg-slate-900/10 text-[#334155]",
                    )}
                  >
                    {audioActive ? (
                      <Volume2 className="h-4 w-4" />
                    ) : (
                      <VolumeX className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Acoustic frequency bars */}
                <div
                  className="mt-4 flex h-8 items-end gap-1.5"
                  aria-hidden="true"
                >
                  {[38, 72, 54, 90, 62, 84, 48, 76, 58, 92, 64, 42].map(
                    (heightPct, idx) => (
                      <span
                        key={idx}
                        className="flex-1 rounded-full transition-all duration-500"
                        style={{
                          height: `${audioActive ? heightPct : 18}%`,
                          backgroundColor: audioActive
                            ? idx % 2 === 0
                              ? "rgba(37, 99, 235, 0.72)"
                              : "rgba(16, 185, 129, 0.72)"
                            : "rgba(100, 116, 139, 0.35)",
                        }}
                      />
                    ),
                  )}
                </div>
              </div>
            </div>

            {/* Widget 3: Today's Rhythm Schedule (Full width across bento) */}
            <div
              className={cn(
                "rounded-3xl p-5 transition-all duration-300 sm:col-span-2",
                glassSurfaceClass,
              )}
            >
              <div className="mb-3.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-[#2563eb]" aria-hidden="true" />
                  <h2 className="text-sm font-semibold text-[#0f172a]">
                    {copy.widgets.calendarTitle}
                  </h2>
                </div>
                <span className="font-mono-telemetry text-xs text-[#475569]">
                  {completedEvents.length}/{copy.widgets.calendarEvents.length}
                </span>
              </div>

              <div className="divide-y divide-slate-900/10">
                {copy.widgets.calendarEvents.map((ev, idx) => {
                  const done = completedEvents.includes(idx);
                  return (
                    <button
                      key={ev.time}
                      type="button"
                      onClick={() => toggleEvent(idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-2.5 text-start transition hover:opacity-85"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition",
                            done
                              ? "border-[#2563eb] bg-[#2563eb] text-white"
                              : "border-slate-900/25 bg-white/50",
                          )}
                        >
                          {done && <Check className="h-3 w-3" />}
                        </span>
                        <span
                          className={cn(
                            "text-sm font-medium",
                            done
                              ? "text-[#475569] line-through"
                              : "text-[#0f172a]",
                          )}
                        >
                          {ev.label}
                        </span>
                      </div>
                      <span className="font-mono-telemetry shrink-0 text-xs font-medium text-[#475569]">
                        {ev.time}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Optical Principles — Editorial Layered Glass Strips */}
        <section id="principles" className="mt-24 space-y-6">
          <h2 className="font-display-marine marine-leading max-w-2xl text-3xl font-semibold text-[#0f172a] sm:text-4xl">
            {copy.featuresHeading}
          </h2>

          <div className="space-y-4">
            {copy.features.map((feat, idx) => (
              <article
                key={feat.title}
                className={cn(
                  "grid grid-cols-1 items-center gap-5 rounded-3xl p-6 transition-all duration-300 md:grid-cols-12 md:p-7",
                  glassSurfaceClass,
                )}
              >
                <div className="flex items-center gap-4 md:col-span-4">
                  <span className="font-mono-telemetry text-xs font-semibold text-[#2563eb]">
                    0{idx + 1}
                  </span>
                  <span className="rounded-full border border-slate-900/12 bg-white/65 px-3.5 py-1 font-mono-telemetry text-xs font-medium text-[#0f172a]">
                    {feat.metric}
                  </span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="text-lg font-semibold text-[#0f172a]">
                    {feat.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#334155] md:col-span-4">
                  {feat.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Transparent Pricing Tiers */}
        <section id="pricing" className="mt-24 space-y-8">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display-marine marine-leading text-3xl font-semibold text-[#0f172a] sm:text-4xl">
              {copy.pricingHeading}
            </h2>
            <p className="text-base leading-relaxed text-[#334155]">
              {copy.pricingLead}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {copy.tiers.map((tier) => (
              <div
                key={tier.name}
                className={cn(
                  "flex flex-col justify-between rounded-3xl p-7 transition-all duration-300 sm:p-8",
                  glassSurfaceClass,
                  tier.highlighted &&
                    "ring-2 ring-[#2563eb]/45 shadow-[0_24px_64px_rgba(37,99,235,0.14)]",
                )}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-xl font-semibold text-[#0f172a]">
                      {tier.name}
                    </h3>
                    <span className="font-mono-telemetry text-2xl font-semibold text-[#0f172a]">
                      {tier.price}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#475569]">{tier.note}</p>

                  <ul className="mt-6 space-y-3 border-t border-slate-900/10 pt-5">
                    {tier.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-[#1e293b]"
                      >
                        <Check
                          className="h-4 w-4 shrink-0 text-[#2563eb]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#waitlist"
                  className={cn(
                    "mt-8 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-medium transition",
                    tier.highlighted
                      ? "bg-[#0f172a] text-white hover:bg-[#1e293b]"
                      : "border border-slate-900/20 bg-white/65 text-[#0f172a] hover:bg-white/90",
                  )}
                >
                  {tier.cta}
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Waitlist Glass Pane */}
        <section id="waitlist" className="mt-24">
          <div
            className={cn(
              "mx-auto max-w-3xl rounded-3xl p-7 text-center transition-all duration-300 sm:p-11",
              glassSurfaceClass,
            )}
          >
            <h2 className="font-display-marine marine-leading text-3xl font-semibold text-[#0f172a] sm:text-4xl">
              {copy.waitlist.heading}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#334155] sm:text-base">
              {copy.waitlist.body}
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder={copy.waitlist.placeholder}
                aria-label={copy.waitlist.placeholder}
                className="flex-1 rounded-full border border-slate-900/18 bg-white/75 px-5 py-3 text-sm text-[#0f172a] placeholder:text-[#64748b] focus:border-[#2563eb] focus:outline-none"
              />
              <button
                type="submit"
                className="cursor-pointer rounded-full bg-[#0f172a] px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-[#1e293b]"
              >
                {copy.waitlist.submit}
              </button>
            </form>

            {status === "error" && (
              <p role="alert" className="mt-3 text-xs font-medium text-[#b91c1c]">
                {copy.waitlist.validationError}
              </p>
            )}
            {status === "ok" && (
              <p role="status" className="mt-3 text-xs font-medium text-[#047857]">
                {copy.waitlist.confirmed}
              </p>
            )}
          </div>
        </section>

        <footer className="mt-16 flex flex-col gap-2 border-t border-slate-900/12 pt-6 text-xs text-[#475569] sm:flex-row sm:items-center sm:justify-between">
          <span>
            {copy.brand} · {copy.tagline}
          </span>
          <span>{portalCopy.colophonRight}</span>
        </footer>
      </main>
    </div>
  );
}
