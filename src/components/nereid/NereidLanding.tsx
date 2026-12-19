"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Anchor, Check, Gauge, Palette, Waves } from "lucide-react";
import {
  NEREID_CONTENT,
  type FlightModeId,
  type HullFinishId,
} from "@/i18n/nereid";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useScrollChoreography } from "@/lib/scrollProgress";
import { TopNav } from "@/components/shared/TopNav";
import { ChapterRail } from "@/components/shared/ChapterRail";
import { NereidCanvas } from "@/components/nereid/NereidCanvas";
import { cn } from "@/lib/cn";

const MODE_ORDER: FlightModeId[] = ["anchor", "displacement", "foil"];
const HULL_ORDER: HullFinishId[] = ["obsidian", "titanium", "aegean"];

export function NereidLanding() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = NEREID_CONTENT[locale];

  const [flightMode, setFlightMode] = useState<FlightModeId>("foil");
  const [hullFinish, setHullFinish] = useState<HullFinishId>("titanium");
  const [speedKnots, setSpeedKnots] = useState<number>(32);

  // Sea trial reservation form
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [marina, setMarina] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const sectionIds = useMemo(() => copy.chapters.map((c) => c.id), [copy.chapters]);
  const { progressRef, activeIndex, scrollToSection } =
    useScrollChoreography(sectionIds);

  // Realistic hydrofoil drag & range calculation from 420 kWh usable pack
  const telemetry = useMemo(() => {
    const isFoiling = speedKnots >= 18;
    // Displacement drag rises cubically up to 17 kt; foil liftoff cuts drag sharply
    const powerKw = isFoiling
      ? Math.round(64 + Math.pow(speedKnots - 18, 1.48) * 2.15)
      : Math.round(14 + Math.pow(speedKnots, 2.02) * 0.42);
    const hours = 400 / Math.max(12, powerKw);
    const rangeNm = Math.min(140, Math.round(hours * speedKnots));
    const noiseDb = isFoiling
      ? Math.round(48 + (speedKnots - 18) * 0.35)
      : Math.round(42 + speedKnots * 0.55);
    return { isFoiling, powerKw, rangeNm, noiseDb };
  }, [speedKnots]);

  const handleSpeedChange = (val: number) => {
    setSpeedKnots(val);
    if (val >= 18) {
      setFlightMode("foil");
    } else if (val >= 7) {
      setFlightMode("displacement");
    } else {
      setFlightMode("anchor");
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes("@")) {
      setError(copy.trial.validationError);
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const selectedMarina = marina || copy.trial.marinas[0];

  return (
    <div className="theme-nereid relative min-h-screen font-sans-marine text-[#e6f0f8]">
      <NereidCanvas
        scrollProgressRef={progressRef}
        flightMode={flightMode}
        hullFinish={hullFinish}
        dir={dir}
      />

      {/* Subtle abyssal readability scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(4,11,20,0.52) 0%, rgba(4,11,20,0.08) 42%, rgba(4,11,20,0.68) 100%)",
        }}
      />

      <TopNav
        brand={copy.brand}
        world="nereid"
        ctaLabel={copy.hero.primaryCta}
        ctaHref="#nereid-trial"
        accentClass="border-[#38d9c0]/50 bg-[#38d9c0]/12 text-[#e8fbf7] hover:bg-[#38d9c0] hover:text-[#040b14]"
      />

      <ChapterRail
        chapters={copy.chapters}
        activeIndex={activeIndex}
        accentColor="#38d9c0"
        onSelect={scrollToSection}
      />

      {/* Live Hydrofoil & Hull Control Bar */}
      <div className="fixed inset-x-0 bottom-4 z-30 flex justify-center px-3 pointer-events-none">
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 sm:gap-4 rounded-2xl sm:rounded-full border border-[#38d9c0]/25 bg-[#040b14]/84 px-3.5 py-2 backdrop-blur-md shadow-[0_14px_40px_rgba(0,0,0,0.5)]">
          <div className="flex items-center gap-1.5">
            <Waves className="h-3.5 w-3.5 text-[#38d9c0] shrink-0" aria-hidden="true" />
            <span className="hidden md:inline text-[11px] text-[#9eb7cc]">
              {copy.hud.modeLabel}
            </span>
            <div className="flex items-center gap-1">
              {MODE_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setFlightMode(id)}
                  aria-pressed={flightMode === id}
                  className={cn(
                    "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                    flightMode === id
                      ? "bg-[#38d9c0] text-[#040b14]"
                      : "text-[#cde1f0]/80 hover:bg-white/10",
                  )}
                >
                  {copy.hud.modes[id].label}
                </button>
              ))}
            </div>
          </div>

          <span className="hidden h-4 w-px bg-[#38d9c0]/25 sm:block" aria-hidden="true" />

          <div className="flex items-center gap-1.5">
            <Palette className="h-3.5 w-3.5 text-[#38d9c0] shrink-0" aria-hidden="true" />
            <div className="flex items-center gap-1">
              {HULL_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setHullFinish(id)}
                  aria-pressed={hullFinish === id}
                  className={cn(
                    "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                    hullFinish === id
                      ? "bg-[#e2ecf5] text-[#040b14]"
                      : "text-[#cde1f0]/80 hover:bg-white/10",
                  )}
                >
                  {copy.hud.hulls[id]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Narrative — 5 Cinematic Acts */}
      <main className="relative z-20 mx-auto max-w-7xl px-5 sm:px-8">
        {/* ACT I: HERO */}
        <section
          id="nereid-hero"
          className="flex min-h-screen flex-col justify-end pb-28 pt-28 sm:pb-28"
        >
          <div className="max-w-lg rounded-3xl border border-[#38d9c0]/22 bg-[#040b14]/64 p-6 sm:p-9 backdrop-blur-md">
            <p className="font-mono-telemetry text-xs text-[#38d9c0]">
              {copy.modelCode}
            </p>
            <h1 className="mt-3 font-display-marine marine-leading text-4xl font-bold text-[#f2f8fd] sm:text-5xl">
              {copy.hero.headline}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#bdd0e0] sm:text-base">
              {copy.hero.lead}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#nereid-trial"
                className="inline-flex items-center justify-center rounded-full bg-[#38d9c0] px-6 py-2.5 text-sm font-semibold text-[#040b14] transition hover:bg-[#5ce5cf]"
              >
                {copy.hero.primaryCta}
              </a>
              <a
                href="#nereid-foil"
                className="inline-flex items-center justify-center rounded-full border border-[#c3d9eb]/30 px-5 py-2.5 text-sm font-medium text-[#e6f0f8] transition hover:border-[#38d9c0] hover:bg-[#38d9c0]/10"
              >
                {copy.hero.secondaryCta}
              </a>
            </div>

            {/* Compact Nautical Specification Strip */}
            <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-white/12 pt-5 sm:grid-cols-4">
              {copy.hero.telemetryBar.map((item) => (
                <div key={item.label} className="space-y-1">
                  <dt className="text-[11px] text-[#8da8be]">{item.label}</dt>
                  <dd className="font-mono-telemetry text-sm font-medium text-[#eef6fc]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ACT II: HYDROFOIL ARCHITECTURE */}
        <section
          id="nereid-foil"
          className="flex min-h-screen items-center py-24"
        >
          <div className="ms-auto max-w-xl rounded-3xl border border-[#38d9c0]/22 bg-[#040b14]/76 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-display-marine marine-leading text-3xl font-bold text-[#f2f8fd] sm:text-5xl">
              {copy.hydrofoil.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#bdd0e0]">
              {copy.hydrofoil.body}
            </p>

            <div className="mt-8 divide-y divide-white/12 border-y border-white/12">
              {copy.hydrofoil.points.map((point) => (
                <div
                  key={point.title}
                  className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <div className="max-w-sm">
                    <h3 className="text-sm font-semibold text-[#f2f8fd]">
                      {point.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#9cb5ca]">
                      {point.detail}
                    </p>
                  </div>
                  <span className="font-mono-telemetry text-sm font-medium text-[#38d9c0] shrink-0">
                    {point.metric}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ACT III: LIVE RANGE & HYDROFOIL SIMULATOR */}
        <section
          id="nereid-range"
          className="flex min-h-screen items-center py-24"
        >
          <div className="max-w-xl rounded-3xl border border-[#38d9c0]/24 bg-[#040b14]/80 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-display-marine marine-leading text-3xl font-bold text-[#f2f8fd] sm:text-5xl">
              {copy.propulsion.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#bdd0e0]">
              {copy.propulsion.body}
            </p>

            <div className="mt-7 rounded-2xl border border-[#38d9c0]/25 bg-[#091524]/85 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-xs font-medium text-[#b2c9dc]">
                  <Gauge className="h-4 w-4 text-[#38d9c0]" aria-hidden="true" />
                  {copy.propulsion.calculatorTitle}
                </span>
                <span className="font-mono-telemetry text-lg font-semibold text-[#38d9c0]">
                  {speedKnots} {copy.propulsion.knotsUnit}
                </span>
              </div>

              <div className="mt-4">
                <label className="sr-only" htmlFor="nereid-speed-slider">
                  {copy.propulsion.speedLabel}
                </label>
                <input
                  id="nereid-speed-slider"
                  type="range"
                  min={6}
                  max={42}
                  step={1}
                  value={speedKnots}
                  onChange={(e) => handleSpeedChange(Number(e.target.value))}
                  className="marine-slider w-full cursor-pointer"
                />
                <div className="mt-1.5 flex justify-between font-mono-telemetry text-[11px] text-[#7c97ad]">
                  <span>6 {copy.propulsion.knotsUnit}</span>
                  <span>18 {copy.propulsion.knotsUnit}</span>
                  <span>42 {copy.propulsion.knotsUnit}</span>
                </div>
              </div>

              <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
                <div>
                  <dt className="text-[11px] text-[#8da8be]">
                    {copy.propulsion.rangeLabel}
                  </dt>
                  <dd className="mt-1 font-mono-telemetry text-xl font-semibold text-[#f2f8fd]">
                    {telemetry.rangeNm}{" "}
                    <span className="text-xs font-normal text-[#8da8be]">
                      {copy.propulsion.nmUnit}
                    </span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#8da8be]">
                    {copy.propulsion.consumptionLabel}
                  </dt>
                  <dd className="mt-1 font-mono-telemetry text-xl font-semibold text-[#f2f8fd]">
                    {telemetry.powerKw}{" "}
                    <span className="text-xs font-normal text-[#8da8be]">
                      {copy.propulsion.kwUnit}
                    </span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#8da8be]">
                    {copy.propulsion.noiseLabel}
                  </dt>
                  <dd className="mt-1 font-mono-telemetry text-xl font-semibold text-[#f2f8fd]">
                    {telemetry.noiseDb}{" "}
                    <span className="text-xs font-normal text-[#8da8be]">
                      {copy.propulsion.dbUnit}
                    </span>
                  </dd>
                </div>
              </dl>

              <p
                className={cn(
                  "mt-5 rounded-xl px-3.5 py-2.5 text-xs leading-relaxed",
                  telemetry.isFoiling
                    ? "bg-[#38d9c0]/14 text-[#b7f7eb]"
                    : "bg-white/6 text-[#b3c8d9]",
                )}
              >
                {telemetry.isFoiling
                  ? copy.propulsion.foilActiveNote
                  : copy.propulsion.displacementNote}
              </p>
            </div>
          </div>
        </section>

        {/* ACT IV: DECK & HULL FINISH CONFIGURATOR */}
        <section
          id="nereid-deck"
          className="flex min-h-screen items-center py-24"
        >
          <div className="ms-auto max-w-xl rounded-3xl border border-[#38d9c0]/22 bg-[#040b14]/78 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-display-marine marine-leading text-3xl font-bold text-[#f2f8fd] sm:text-5xl">
              {copy.sanctuary.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#bdd0e0]">
              {copy.sanctuary.body}
            </p>

            <div className="mt-7 space-y-3">
              {HULL_ORDER.map((id) => {
                const item = copy.sanctuary.finishes[id];
                const active = hullFinish === id;
                const swatch =
                  id === "obsidian"
                    ? "#111923"
                    : id === "titanium"
                      ? "#b7c6d4"
                      : "#132f52";
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setHullFinish(id)}
                    aria-pressed={active}
                    className={cn(
                      "flex w-full cursor-pointer items-start gap-4 rounded-2xl border p-4 text-start transition-all",
                      active
                        ? "border-[#38d9c0] bg-[#38d9c0]/12"
                        : "border-white/12 bg-black/25 hover:border-white/25",
                    )}
                  >
                    <span
                      className="mt-1 h-6 w-6 shrink-0 rounded-full border border-white/35"
                      style={{ backgroundColor: swatch }}
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <div className="text-sm font-semibold text-[#f2f8fd]">
                        {item.name}
                      </div>
                      <div className="text-xs text-[#38d9c0]">{item.coat}</div>
                      <div className="text-xs text-[#9cb5ca]">{item.cabin}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ACT V: PRIVATE SEA TRIAL */}
        <section
          id="nereid-trial"
          className="flex min-h-screen items-center py-28 pb-36"
        >
          <div className="mx-auto w-full max-w-2xl rounded-3xl border border-[#38d9c0]/24 bg-[#040b14]/84 p-7 sm:p-11 backdrop-blur-md">
            <h2 className="font-display-marine marine-leading text-3xl font-bold text-[#f2f8fd] sm:text-5xl">
              {copy.trial.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#bdd0e0]">
              {copy.trial.body}
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-[#38d9c0]/40 bg-[#38d9c0]/12 p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-[#eefbf8]">
                  <Check className="h-5 w-5 text-[#38d9c0]" />
                  <h3 className="text-lg font-semibold">
                    {copy.trial.confirmedTitle}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#cde6e1]">
                  {copy.trial.confirmedBody}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="cursor-pointer rounded-full border border-[#38d9c0]/50 px-5 py-2 text-xs font-medium text-[#f2f8fd] hover:bg-[#38d9c0]/18"
                >
                  {copy.trial.resetAction}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#9eb7cc]">
                      {copy.trial.nameLabel}
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={copy.trial.namePlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-black/35 px-4 py-3 text-sm text-[#f2f8fd] placeholder:text-[#688096] focus:border-[#38d9c0] focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#9eb7cc]">
                      {copy.trial.emailLabel}
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={copy.trial.emailPlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-black/35 px-4 py-3 text-sm text-[#f2f8fd] placeholder:text-[#688096] focus:border-[#38d9c0] focus:outline-none"
                      dir="ltr"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="flex items-center gap-1.5 text-xs text-[#9eb7cc]">
                    <Anchor className="h-3.5 w-3.5 text-[#38d9c0]" aria-hidden="true" />
                    {copy.trial.marinaLabel}
                  </span>
                  <select
                    value={selectedMarina}
                    onChange={(e) => setMarina(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#081321] px-4 py-3 text-sm text-[#f2f8fd] focus:border-[#38d9c0] focus:outline-none"
                  >
                    {copy.trial.marinas.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>

                {error && (
                  <p role="alert" className="text-xs text-[#f6978d]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-[#38d9c0] px-6 py-3.5 text-sm font-semibold text-[#040b14] transition hover:bg-[#5ce5cf]"
                >
                  {copy.trial.submit}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
