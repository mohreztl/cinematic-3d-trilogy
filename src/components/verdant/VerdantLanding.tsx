"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Check, CloudFog, Hexagon, Sprout } from "lucide-react";
import {
  VERDANT_CONTENT,
  type BiomeClimateId,
  type ShellModeId,
} from "@/i18n/verdant";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useScrollChoreography } from "@/lib/scrollProgress";
import { TopNav } from "@/components/shared/TopNav";
import { ChapterRail } from "@/components/shared/ChapterRail";
import { VerdantCanvas } from "@/components/verdant/VerdantCanvas";
import { cn } from "@/lib/cn";

const CLIMATE_ORDER: BiomeClimateId[] = ["mist", "canopy", "nocturne"];
const SHELL_ORDER: ShellModeId[] = ["crystal", "lattice"];

export function VerdantLanding() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = VERDANT_CONTENT[locale];

  const [climate, setClimate] = useState<BiomeClimateId>("mist");
  const [shellMode, setShellMode] = useState<ShellModeId>("crystal");

  // Commission form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [scale, setScale] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const sectionIds = useMemo(() => copy.chapters.map((c) => c.id), [copy.chapters]);
  const { progressRef, activeIndex, scrollToSection } =
    useScrollChoreography(sectionIds);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes("@")) {
      setError(copy.commission.validationError);
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const selectedScale = scale || copy.commission.scales[0];

  return (
    <div className="theme-verdant relative min-h-screen font-sans-body text-[#eff5f0]">
      <VerdantCanvas
        scrollProgressRef={progressRef}
        climate={climate}
        shellMode={shellMode}
        dir={dir}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(7,22,18,0.46) 0%, rgba(7,22,18,0.08) 44%, rgba(7,22,18,0.68) 100%)",
        }}
      />

      <TopNav
        brand={copy.brand}
        world="verdant"
        ctaLabel={copy.hero.primaryCta}
        ctaHref="#verdant-order"
        accentClass="border-[#43d18e]/50 bg-[#43d18e]/14 text-[#eff8f3] hover:bg-[#43d18e] hover:text-[#071612]"
      />

      <ChapterRail
        chapters={copy.chapters}
        activeIndex={activeIndex}
        accentColor="#43d18e"
        onSelect={scrollToSection}
      />

      {/* Live Microclimate & Geodesic Shell HUD */}
      <div className="fixed inset-x-0 bottom-4 z-30 flex justify-center px-3 pointer-events-none">
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 sm:gap-4 rounded-2xl sm:rounded-full border border-[#43d18e]/25 bg-[#071612]/84 px-3.5 py-2 backdrop-blur-md shadow-[0_14px_40px_rgba(0,0,0,0.5)]">
          <div className="flex items-center gap-1.5">
            <CloudFog className="h-3.5 w-3.5 text-[#43d18e] shrink-0" aria-hidden="true" />
            <span className="hidden md:inline text-[11px] text-[#a5c6b7]">
              {copy.hud.climateLabel}
            </span>
            <div className="flex items-center gap-1">
              {CLIMATE_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setClimate(id)}
                  aria-pressed={climate === id}
                  className={cn(
                    "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                    climate === id
                      ? "bg-[#43d18e] text-[#071612]"
                      : "text-[#d2e7dc]/80 hover:bg-white/10",
                  )}
                >
                  {copy.hud.climates[id]}
                </button>
              ))}
            </div>
          </div>

          <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />

          <div className="flex items-center gap-1.5">
            <Hexagon className="h-3.5 w-3.5 text-[#d48a5a] shrink-0" aria-hidden="true" />
            <div className="flex items-center gap-1">
              {SHELL_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setShellMode(id)}
                  aria-pressed={shellMode === id}
                  className={cn(
                    "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                    shellMode === id
                      ? "bg-[#e7f3ec] text-[#071612]"
                      : "text-[#d2e7dc]/80 hover:bg-white/10",
                  )}
                >
                  {copy.hud.shells[id]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 5-Act Scroll Narrative */}
      <main className="relative z-20 mx-auto max-w-7xl px-5 sm:px-8">
        {/* ACT I: HERO */}
        <section
          id="verdant-hero"
          className="flex min-h-screen flex-col justify-end pb-28 pt-28 sm:pb-28"
        >
          <div className="max-w-lg rounded-3xl border border-[#43d18e]/22 bg-[#071612]/62 p-6 sm:p-9 backdrop-blur-md">
            <p className="text-xs text-[#9de8c2]">{copy.hero.badge}</p>
            <h1 className="mt-3 font-serif-editorial display-leading text-4xl font-semibold text-[#f5fbf7] sm:text-[3.25rem]">
              {copy.hero.headline}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#cde0d6] sm:text-base">
              {copy.hero.lead}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#verdant-order"
                className="inline-flex items-center justify-center rounded-full bg-[#43d18e] px-6 py-2.5 text-sm font-semibold text-[#071612] transition hover:bg-[#61dfa3]"
              >
                {copy.hero.primaryCta}
              </a>
              <a
                href="#verdant-arch"
                className="inline-flex items-center justify-center rounded-full border border-[#cce5d7]/30 px-5 py-2.5 text-sm font-medium text-[#eff5f0] transition hover:border-[#43d18e] hover:bg-[#43d18e]/10"
              >
                {copy.hero.secondaryCta}
              </a>
            </div>
            <p className="mt-6 flex items-center gap-2 font-mono-telemetry text-xs text-[#99bba9]">
              <Sprout className="h-3.5 w-3.5 text-[#43d18e] shrink-0" aria-hidden="true" />
              <span>{copy.codeName}</span>
            </p>
          </div>
        </section>

        {/* ACT II: GEODESIC COPPER & GLASS ARCHITECTURE */}
        <section
          id="verdant-arch"
          className="flex min-h-screen items-center py-24"
        >
          <div className="ms-auto max-w-xl rounded-3xl border border-[#d48a5a]/24 bg-[#071612]/76 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#f5fbf7] sm:text-5xl">
              {copy.architecture.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#cde0d6]">
              {copy.architecture.body}
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/12 pt-6">
              {copy.architecture.specs.map((spec) => (
                <div key={spec.label} className="space-y-1">
                  <dt className="text-xs text-[#98baa8]">{spec.label}</dt>
                  <dd className="font-mono-telemetry text-xl font-medium text-[#f2dc9b]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ACT III: LIVE MICROCLIMATE SELECTOR */}
        <section
          id="verdant-climate"
          className="flex min-h-screen items-center py-24"
        >
          <div className="max-w-xl rounded-3xl border border-[#43d18e]/24 bg-[#071612]/80 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#f5fbf7] sm:text-5xl">
              {copy.microclimate.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#cde0d6]">
              {copy.microclimate.body}
            </p>

            <div className="mt-7 space-y-3">
              {CLIMATE_ORDER.map((id) => {
                const item = copy.microclimate.presets[id];
                const active = climate === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setClimate(id)}
                    aria-pressed={active}
                    className={cn(
                      "w-full cursor-pointer rounded-2xl border p-4 text-start transition-all",
                      active
                        ? "border-[#43d18e] bg-[#43d18e]/14"
                        : "border-white/12 bg-black/25 hover:border-white/25",
                    )}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-[#f5fbf7]">
                        {item.title}
                      </span>
                      <span className="font-mono-telemetry text-xs text-[#43d18e]">
                        {item.temp} · {item.humidity}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#bdd5c8]">
                      {item.note}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ACT IV: REGENERATIVE ECOLOGY */}
        <section
          id="verdant-eco"
          className="flex min-h-screen items-center py-24"
        >
          <div className="ms-auto max-w-xl rounded-3xl border border-[#43d18e]/22 bg-[#071612]/78 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#f5fbf7] sm:text-5xl">
              {copy.ecology.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#cde0d6]">
              {copy.ecology.body}
            </p>
            <dl className="mt-8 divide-y divide-white/12 border-y border-white/12">
              {copy.ecology.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <div className="max-w-sm">
                    <dt className="text-sm font-semibold text-[#f5fbf7]">
                      {m.label}
                    </dt>
                    <p className="text-xs text-[#9ebfb0]">{m.detail}</p>
                  </div>
                  <dd className="font-mono-telemetry text-base font-medium text-[#43d18e] shrink-0">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ACT V: COMMISSION CONSERVATORY */}
        <section
          id="verdant-order"
          className="flex min-h-screen items-center py-28 pb-36"
        >
          <div className="mx-auto w-full max-w-2xl rounded-3xl border border-[#43d18e]/26 bg-[#071612]/84 p-7 sm:p-11 backdrop-blur-md">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#f5fbf7] sm:text-5xl">
              {copy.commission.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#cde0d6]">
              {copy.commission.body}
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-[#43d18e]/40 bg-[#43d18e]/12 p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-[#f5fbf7]">
                  <Check className="h-5 w-5 text-[#43d18e]" />
                  <h3 className="text-lg font-semibold">
                    {copy.commission.confirmedTitle}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#d4eadf]">
                  {copy.commission.confirmedBody}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="cursor-pointer rounded-full border border-[#43d18e]/50 px-5 py-2 text-xs font-medium text-[#f5fbf7] hover:bg-[#43d18e]/20"
                >
                  {copy.commission.resetAction}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#a5c6b7]">
                      {copy.commission.nameLabel}
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={copy.commission.namePlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-black/35 px-4 py-3 text-sm text-[#f5fbf7] placeholder:text-[#668576] focus:border-[#43d18e] focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#a5c6b7]">
                      {copy.commission.emailLabel}
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={copy.commission.emailPlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-black/35 px-4 py-3 text-sm text-[#f5fbf7] placeholder:text-[#668576] focus:border-[#43d18e] focus:outline-none"
                      dir="ltr"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs text-[#a5c6b7]">
                    {copy.commission.scaleLabel}
                  </span>
                  <select
                    value={selectedScale}
                    onChange={(e) => setScale(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0c211b] px-4 py-3 text-sm text-[#f5fbf7] focus:border-[#43d18e] focus:outline-none"
                  >
                    {copy.commission.scales.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </label>

                {error && (
                  <p role="alert" className="text-xs text-[#ff9f87]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-[#43d18e] px-6 py-3.5 text-sm font-semibold text-[#071612] transition hover:bg-[#61dfa3]"
                >
                  {copy.commission.submit}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
