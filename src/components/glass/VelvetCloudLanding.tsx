"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Aperture, Film, Pause, Play, Sparkles } from "lucide-react";
import {
  VELVET_CLOUD_CONTENT,
  type MoodPrismId,
} from "@/i18n/velvetCloud";
import { PORTAL_CONTENT } from "@/i18n/portal";
import { useLanguageStore } from "@/store/useLanguageStore";
import { TopNav } from "@/components/shared/TopNav";
import { GlassBackdropCanvas } from "@/components/glass/GlassBackdropCanvas";
import { cn } from "@/lib/cn";

const MOOD_ORDER: MoodPrismId[] = ["dusk", "ultraviolet", "rosequartz"];

const MOOD_META: Record<
  MoodPrismId,
  { accent: string; secondary: string; swatch: string }
> = {
  dusk: {
    accent: "#fb923c",
    secondary: "#f472b6",
    swatch: "linear-gradient(135deg, #fb923c, #f472b6)",
  },
  ultraviolet: {
    accent: "#a78bfa",
    secondary: "#22d3ee",
    swatch: "linear-gradient(135deg, #8b5cf6, #22d3ee)",
  },
  rosequartz: {
    accent: "#fb7185",
    secondary: "#fcd34d",
    swatch: "linear-gradient(135deg, #fb7185, #fcd34d)",
  },
};

export function VelvetCloudLanding() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = VELVET_CLOUD_CONTENT[locale];
  const portalCopy = PORTAL_CONTENT[locale];

  const [mood, setMood] = useState<MoodPrismId>("dusk");
  const [playing, setPlaying] = useState(true);
  const [frameTick, setFrameTick] = useState(206);

  // Studio access form
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "ok">("idle");

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setFrameTick((prev) => (prev + 1) % 720);
    }, 85);
    return () => window.clearInterval(id);
  }, [playing]);

  const activePreset = copy.studio.presets[mood];
  const moodTheme = MOOD_META[mood];

  const tcSeconds = String(Math.floor(frameTick / 24)).padStart(2, "0");
  const tcFrames = String(frameTick % 24).padStart(2, "0");
  const progressPct = Math.round((frameTick / 720) * 100);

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
    <div className="theme-velvet-cloud relative min-h-screen bg-[#0d0814] font-sans-body text-[#fdf2f8]">
      <GlassBackdropCanvas variant="velvet" velvetMood={mood} />

      <TopNav
        brand={copy.brand}
        world="velvet-cloud"
        ctaLabel={copy.hero.primaryCta}
        ctaHref="#access"
        accentClass="border-[#f472b6]/45 bg-[#f472b6]/15 text-[#fdf2f8] hover:bg-[#f472b6]/28"
      />

      <main className="relative z-20 mx-auto max-w-7xl px-5 pb-20 pt-28 sm:px-8 sm:pt-36">
        {/* Hero — Smoked Dichroic Glass Monolith Card */}
        <section className="mx-auto max-w-4xl">
          <div className="rounded-[2rem] border border-white/24 bg-[#14071d]/52 px-6 py-9 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.34),0_28px_72px_rgba(8,2,16,0.52)] backdrop-blur-2xl sm:px-12 sm:py-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-4 py-1.5 text-xs font-medium text-[#fce7f3]">
              <Sparkles
                className="h-3.5 w-3.5"
                style={{ color: moodTheme.accent }}
                aria-hidden="true"
              />
              <span>{copy.tagline}</span>
            </div>

            <h1 className="font-serif-editorial display-leading mt-6 text-4xl font-semibold text-[#fff7fb] sm:text-6xl">
              {copy.hero.headline}
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#f0e4f3] sm:text-lg">
              {copy.hero.lead}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#access"
                className="inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold text-[#160714] shadow-[0_14px_38px_rgba(244,114,182,0.3)] transition hover:opacity-95"
                style={{ backgroundColor: moodTheme.accent }}
              >
                {copy.hero.primaryCta}
              </a>
              <a
                href="#studio"
                className="inline-flex items-center justify-center rounded-full border border-white/28 bg-white/[0.08] px-6 py-3 text-sm font-medium text-[#fdf2f8] transition hover:bg-white/15"
              >
                {copy.hero.secondaryCta}
              </a>
            </div>

            {/* Dichroic Spectrum Switcher */}
            <div className="mt-8 flex justify-center">
              <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-white/18 bg-black/25 p-2 backdrop-blur-md">
                <span className="px-2.5 text-xs text-[#e2cfe6]">
                  {copy.moodLabel}
                </span>
                <div className="flex items-center gap-1.5">
                  {MOOD_ORDER.map((id) => {
                    const active = mood === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setMood(id)}
                        aria-pressed={active}
                        className={cn(
                          "inline-flex cursor-pointer items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs font-medium transition-all",
                          active
                            ? "bg-white text-[#14081a] shadow-sm"
                            : "text-[#f3e5f5] hover:bg-white/12",
                        )}
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ background: MOOD_META[id].swatch }}
                        />
                        <span>{copy.moods[id]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Live Director Glass Deck */}
        <section id="studio" className="mt-16">
          <div className="glass-pane-dichroic rounded-3xl p-5 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-white/12 pb-5 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <h2 className="font-serif-editorial display-leading text-2xl font-semibold text-[#fff7fb] sm:text-3xl">
                  {copy.studio.heading}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#dac7de]">
                  {copy.studio.body}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                {MOOD_ORDER.map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setMood(id)}
                    aria-pressed={mood === id}
                    className={cn(
                      "cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition",
                      mood === id
                        ? "bg-white/90 text-[#14081a]"
                        : "border border-white/15 bg-white/[0.04] text-[#ebdaee] hover:bg-white/10",
                    )}
                  >
                    {copy.moods[id]}
                  </button>
                ))}
              </div>
            </div>

            {/* Translucent 2.39:1 Anamorphic Viewfinder (reveals live 3D iridescent glass behind it) */}
            <div className="relative mt-6 overflow-hidden rounded-2xl border border-white/20 bg-white/[0.03] p-5 backdrop-blur-[6px] sm:p-7">
              {/* Viewfinder L-corners */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-4 h-5 w-5 border-l-2 border-t-2 border-white/50"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-4 h-5 w-5 border-r-2 border-t-2 border-white/50"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 left-4 h-5 w-5 border-b-2 border-l-2 border-white/50"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 right-4 h-5 w-5 border-b-2 border-r-2 border-white/50"
              />

              <div className="flex min-h-[220px] flex-col justify-between gap-6 sm:min-h-[260px]">
                {/* Top HUD */}
                <div
                  className="flex flex-wrap items-center justify-between gap-3 font-mono-telemetry text-xs text-white/85"
                  dir="ltr"
                >
                  <div className="inline-flex items-center gap-2 rounded-full bg-black/30 px-3 py-1 backdrop-blur-md">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: moodTheme.accent }}
                    />
                    <span>REC · 4K DICHROIC PASS</span>
                  </div>
                  <div className="inline-flex items-center gap-3 rounded-full bg-black/30 px-3.5 py-1 backdrop-blur-md">
                    <span>TC 00:00:{tcSeconds}:{tcFrames}</span>
                    <span className="text-white/50">|</span>
                    <span>ISO 800</span>
                  </div>
                </div>

                {/* Center Active Scene Title */}
                <div className="mx-auto max-w-2xl rounded-2xl border border-white/15 bg-black/28 px-5 py-4 text-center backdrop-blur-md">
                  <div className="flex items-center justify-center gap-2 text-xs font-medium text-[#f5d0fe]">
                    <Film className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.studio.promptLabel}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-white sm:text-xl">
                    {activePreset.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#ecddec] sm:text-sm">
                    {activePreset.prompt}
                  </p>
                </div>

                {/* Timeline Scrubber */}
                <div className="flex items-center gap-3" dir="ltr">
                  <button
                    type="button"
                    onClick={() => setPlaying((p) => !p)}
                    aria-label={playing ? "Pause preview" : "Play preview"}
                    className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#14081a] transition hover:bg-white"
                  >
                    {playing ? (
                      <Pause className="h-3.5 w-3.5" />
                    ) : (
                      <Play className="h-3.5 w-3.5" />
                    )}
                  </button>
                  <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/20">
                    <div
                      className="h-full rounded-full transition-all duration-100"
                      style={{
                        width: `${progressPct}%`,
                        background: moodTheme.swatch,
                      }}
                    />
                  </div>
                  <span className="font-mono-telemetry text-[11px] text-white/80">
                    {progressPct}%
                  </span>
                </div>
              </div>
            </div>

            {/* Optical Camera Specs Readouts */}
            <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/14 bg-white/[0.04] p-4">
                <div className="flex items-center gap-2 text-xs text-[#d6c2da]">
                  <Aperture className="h-3.5 w-3.5" style={{ color: moodTheme.accent }} />
                  <span>{copy.studio.lensLabel}</span>
                </div>
                <div className="mt-2 font-mono-telemetry text-sm font-semibold text-white" dir="ltr">
                  {activePreset.lens}
                </div>
              </div>

              <div className="rounded-2xl border border-white/14 bg-white/[0.04] p-4">
                <div className="text-xs text-[#d6c2da]">{copy.studio.fpsLabel}</div>
                <div className="mt-2 font-mono-telemetry text-sm font-semibold text-white" dir="ltr">
                  {activePreset.fps}
                </div>
              </div>

              <div className="rounded-2xl border border-white/14 bg-white/[0.04] p-4">
                <div className="text-xs text-[#d6c2da]">{copy.studio.codecLabel}</div>
                <div className="mt-2 font-mono-telemetry text-sm font-semibold text-white" dir="ltr">
                  {activePreset.codec}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities */}
        <section className="mt-24 space-y-8">
          <h2 className="font-serif-editorial display-leading max-w-2xl text-3xl font-semibold text-[#fff7fb] sm:text-4xl">
            {copy.capabilitiesHeading}
          </h2>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {copy.capabilities.map((cap) => (
              <article
                key={cap.title}
                className="glass-pane-dichroic relative overflow-hidden rounded-3xl p-6 sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                  style={{ background: moodTheme.swatch }}
                />
                <span className="inline-flex rounded-full border border-white/20 bg-white/[0.07] px-3 py-1 font-mono-telemetry text-xs text-[#fde7f3]">
                  {cap.badge}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-white">
                  {cap.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#decbe2]">
                  {cap.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Studio Beta Access */}
        <section id="access" className="mt-24">
          <div className="glass-pane-dichroic mx-auto max-w-3xl rounded-3xl p-7 text-center sm:p-11">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fff7fb] sm:text-4xl">
              {copy.access.heading}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#decbe2] sm:text-base">
              {copy.access.body}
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
                placeholder={copy.access.placeholder}
                aria-label={copy.access.placeholder}
                className="flex-1 rounded-full border border-white/22 bg-white/[0.08] px-5 py-3 text-sm text-white placeholder:text-white/50 focus:border-white/60 focus:outline-none"
              />
              <button
                type="submit"
                className="cursor-pointer rounded-full px-6 py-3 text-sm font-semibold text-[#160714] transition hover:opacity-95"
                style={{ backgroundColor: moodTheme.accent }}
              >
                {copy.access.submit}
              </button>
            </form>

            {status === "error" && (
              <p role="alert" className="mt-3 text-xs font-medium text-[#fda4af]">
                {copy.access.validationError}
              </p>
            )}
            {status === "ok" && (
              <p role="status" className="mt-3 text-xs font-medium text-[#86efac]">
                {copy.access.confirmed}
              </p>
            )}
          </div>
        </section>

        <footer className="mt-16 flex flex-col gap-2 border-t border-white/12 pt-6 text-xs text-[#c7b3cb] sm:flex-row sm:items-center sm:justify-between">
          <span>
            {copy.brand} · {copy.tagline}
          </span>
          <span>{portalCopy.colophonRight}</span>
        </footer>
      </main>
    </div>
  );
}
