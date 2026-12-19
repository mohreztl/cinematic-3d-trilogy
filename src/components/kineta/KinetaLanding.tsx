"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Check, Gauge, Palette, Wind } from "lucide-react";
import {
  KINETA_CONTENT,
  type DriveModeId,
  type PaintFinishId,
} from "@/i18n/kineta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useScrollChoreography } from "@/lib/scrollProgress";
import { TopNav } from "@/components/shared/TopNav";
import { ChapterRail } from "@/components/shared/ChapterRail";
import { KinetaCanvas } from "@/components/kineta/KinetaCanvas";
import { cn } from "@/lib/cn";

const MODE_ORDER: DriveModeId[] = ["gt", "track", "tunnel"];
const PAINT_ORDER: PaintFinishId[] = ["titanium", "obsidian", "crimson", "glacier"];

export function KinetaLanding() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = KINETA_CONTENT[locale];

  const [driveMode, setDriveMode] = useState<DriveModeId>("tunnel");
  const [paintFinish, setPaintFinish] = useState<PaintFinishId>("titanium");
  const [speedKmh, setSpeedKmh] = useState<number>(220);

  // Allocation reservation form
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [market, setMarket] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const sectionIds = useMemo(() => copy.chapters.map((c) => c.id), [copy.chapters]);
  const { progressRef, activeIndex, scrollToSection } =
    useScrollChoreography(sectionIds);

  const aeroStats = useMemo(() => {
    const wingDeployed = speedKmh >= 160 || driveMode !== "gt";
    const downforceKg = Math.round(
      Math.pow(speedKmh / 250, 2) * (wingDeployed ? 540 : 210),
    );
    const torqueNm = Math.round(
      1420 - Math.max(0, speedKmh - 140) * 1.9,
    );
    return { wingDeployed, downforceKg, torqueNm };
  }, [speedKmh, driveMode]);

  const handleSpeedChange = (val: number) => {
    setSpeedKmh(val);
    if (val >= 160 && driveMode === "gt") {
      setDriveMode("track");
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes("@")) {
      setError(copy.allocation.validationError);
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const selectedMarket = market || copy.allocation.markets[0];

  return (
    <div className="theme-kineta relative min-h-screen font-sans-marine text-[#edf2f7]">
      <KinetaCanvas
        scrollProgressRef={progressRef}
        driveMode={driveMode}
        paintFinish={paintFinish}
        speedKmh={speedKmh}
        dir={dir}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(11,12,16,0.48) 0%, rgba(11,12,16,0.06) 42%, rgba(11,12,16,0.72) 100%)",
        }}
      />

      <TopNav
        brand={copy.brand}
        world="kineta"
        ctaLabel={copy.hero.primaryCta}
        ctaHref="#kineta-alloc"
        accentClass="border-[#ff453a]/55 bg-[#ff453a]/15 text-[#fff4f3] hover:bg-[#ff453a] hover:text-white"
      />

      <ChapterRail
        chapters={copy.chapters}
        activeIndex={activeIndex}
        accentColor="#ff453a"
        onSelect={scrollToSection}
      />

      {/* Live Wind-Tunnel & Coachwork HUD */}
      <div className="fixed inset-x-0 bottom-4 z-30 flex justify-center px-3 pointer-events-none">
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 sm:gap-4 rounded-2xl sm:rounded-full border border-white/15 bg-[#0b0c10]/86 px-3.5 py-2 backdrop-blur-md shadow-[0_14px_40px_rgba(0,0,0,0.55)]">
          <div className="flex items-center gap-1.5">
            <Wind className="h-3.5 w-3.5 text-[#5ec8ff] shrink-0" aria-hidden="true" />
            <span className="hidden md:inline text-[11px] text-[#9aa7b8]">
              {copy.hud.modeLabel}
            </span>
            <div className="flex items-center gap-1">
              {MODE_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setDriveMode(id)}
                  aria-pressed={driveMode === id}
                  className={cn(
                    "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                    driveMode === id
                      ? id === "tunnel"
                        ? "bg-[#5ec8ff] text-[#0b0c10]"
                        : "bg-[#ff453a] text-white"
                      : "text-[#ced7e2]/80 hover:bg-white/10",
                  )}
                >
                  {copy.hud.modes[id]}
                </button>
              ))}
            </div>
          </div>

          <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />

          <div className="flex items-center gap-1.5">
            <Palette className="h-3.5 w-3.5 text-[#ff453a] shrink-0" aria-hidden="true" />
            <div className="flex items-center gap-1">
              {PAINT_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPaintFinish(id)}
                  aria-pressed={paintFinish === id}
                  className={cn(
                    "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                    paintFinish === id
                      ? "bg-[#eef3f8] text-[#0b0c10]"
                      : "text-[#ced7e2]/80 hover:bg-white/10",
                  )}
                >
                  {copy.hud.paints[id]}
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
          id="kineta-hero"
          className="flex min-h-screen flex-col justify-end pb-28 pt-28 sm:pb-28"
        >
          <div className="max-w-lg rounded-3xl border border-white/14 bg-[#0b0c10]/66 p-6 sm:p-9 backdrop-blur-md">
            <p className="font-mono-telemetry text-xs text-[#ff453a]">
              {copy.modelCode}
            </p>
            <h1 className="mt-3 font-display-marine marine-leading text-4xl font-bold text-[#f6f9fc] sm:text-5xl">
              {copy.hero.headline}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#c4cfdc] sm:text-base">
              {copy.hero.lead}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#kineta-alloc"
                className="inline-flex items-center justify-center rounded-full bg-[#ff453a] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#ff5e54]"
              >
                {copy.hero.primaryCta}
              </a>
              <a
                href="#kineta-aero"
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-5 py-2.5 text-sm font-medium text-[#edf2f7] transition hover:border-[#5ec8ff] hover:bg-[#5ec8ff]/10"
              >
                {copy.hero.secondaryCta}
              </a>
            </div>
            <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-white/12 pt-5 sm:grid-cols-4">
              {copy.hero.stats.map((s) => (
                <div key={s.label} className="space-y-1">
                  <dt className="text-[11px] text-[#8d9bad]">{s.label}</dt>
                  <dd className="font-mono-telemetry text-sm font-medium text-[#f6f9fc]">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ACT II: LIVE WIND TUNNEL AERO */}
        <section
          id="kineta-aero"
          className="flex min-h-screen items-center py-24"
        >
          <div className="ms-auto max-w-xl rounded-3xl border border-[#5ec8ff]/24 bg-[#0b0c10]/78 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-display-marine marine-leading text-3xl font-bold text-[#f6f9fc] sm:text-5xl">
              {copy.aero.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#c4cfdc]">
              {copy.aero.body}
            </p>
            <dl className="mt-8 divide-y divide-white/12 border-y border-white/12">
              {copy.aero.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <div className="max-w-sm">
                    <dt className="text-sm font-semibold text-[#f6f9fc]">
                      {m.label}
                    </dt>
                    <p className="text-xs text-[#96a4b5]">{m.note}</p>
                  </div>
                  <dd className="font-mono-telemetry text-base font-medium text-[#5ec8ff] shrink-0">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ACT III: TRI-MOTOR & DOWNFORCE SIMULATOR */}
        <section
          id="kineta-power"
          className="flex min-h-screen items-center py-24"
        >
          <div className="max-w-xl rounded-3xl border border-[#ff453a]/24 bg-[#0b0c10]/82 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-display-marine marine-leading text-3xl font-bold text-[#f6f9fc] sm:text-5xl">
              {copy.powertrain.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#c4cfdc]">
              {copy.powertrain.body}
            </p>

            <div className="mt-7 rounded-2xl border border-white/14 bg-[#12151d]/85 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-xs font-medium text-[#b5c1d0]">
                  <Gauge className="h-4 w-4 text-[#ff453a]" aria-hidden="true" />
                  {copy.powertrain.sliderTitle}
                </span>
                <span className="font-mono-telemetry text-lg font-semibold text-[#ff453a]">
                  {speedKmh} {copy.powertrain.kmhUnit}
                </span>
              </div>

              <div className="mt-4">
                <label className="sr-only" htmlFor="kineta-speed-slider">
                  {copy.powertrain.speedLabel}
                </label>
                <input
                  id="kineta-speed-slider"
                  type="range"
                  min={40}
                  max={320}
                  step={5}
                  value={speedKmh}
                  onChange={(e) => handleSpeedChange(Number(e.target.value))}
                  className="kineta-slider w-full cursor-pointer"
                />
                <div className="mt-1.5 flex justify-between font-mono-telemetry text-[11px] text-[#7e8b9c]">
                  <span>40 {copy.powertrain.kmhUnit}</span>
                  <span>160 {copy.powertrain.kmhUnit}</span>
                  <span>320 {copy.powertrain.kmhUnit}</span>
                </div>
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
                <div>
                  <dt className="text-[11px] text-[#8d9bad]">
                    {copy.powertrain.downforceLabel}
                  </dt>
                  <dd className="mt-1 font-mono-telemetry text-2xl font-semibold text-[#f6f9fc]">
                    {aeroStats.downforceKg}{" "}
                    <span className="text-xs font-normal text-[#8d9bad]">
                      {copy.powertrain.kgUnit}
                    </span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#8d9bad]">
                    {copy.powertrain.torqueLabel}
                  </dt>
                  <dd className="mt-1 font-mono-telemetry text-2xl font-semibold text-[#f6f9fc]">
                    {aeroStats.torqueNm}{" "}
                    <span className="text-xs font-normal text-[#8d9bad]">
                      {copy.powertrain.nmUnit}
                    </span>
                  </dd>
                </div>
              </dl>

              <p
                className={cn(
                  "mt-5 rounded-xl px-3.5 py-2.5 text-xs leading-relaxed",
                  aeroStats.wingDeployed
                    ? "bg-[#ff453a]/16 text-[#ffc9c5]"
                    : "bg-[#5ec8ff]/12 text-[#c8ecff]",
                )}
              >
                {aeroStats.wingDeployed
                  ? copy.powertrain.wingStatusActive
                  : copy.powertrain.wingStatusCruise}
              </p>
            </div>
          </div>
        </section>

        {/* ACT IV: BESPOKE CERAMIC COACHWORK */}
        <section
          id="kineta-paint"
          className="flex min-h-screen items-center py-24"
        >
          <div className="ms-auto max-w-xl rounded-3xl border border-white/16 bg-[#0b0c10]/80 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-display-marine marine-leading text-3xl font-bold text-[#f6f9fc] sm:text-5xl">
              {copy.coachwork.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#c4cfdc]">
              {copy.coachwork.body}
            </p>

            <div className="mt-7 space-y-3">
              {PAINT_ORDER.map((id) => {
                const item = copy.coachwork.finishes[id];
                const active = paintFinish === id;
                const swatch =
                  id === "titanium"
                    ? "#c8d2dc"
                    : id === "obsidian"
                      ? "#222730"
                      : id === "crimson"
                        ? "#9e141c"
                        : "#e6edf5";
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPaintFinish(id)}
                    aria-pressed={active}
                    className={cn(
                      "flex w-full cursor-pointer items-start gap-4 rounded-2xl border p-4 text-start transition-all",
                      active
                        ? "border-[#ff453a] bg-[#ff453a]/12"
                        : "border-white/12 bg-black/30 hover:border-white/25",
                    )}
                  >
                    <span
                      className="mt-1 h-6 w-6 shrink-0 rounded-full border border-white/40"
                      style={{ backgroundColor: swatch }}
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <div className="text-sm font-semibold text-[#f6f9fc]">
                        {item.name}
                      </div>
                      <div className="text-xs text-[#5ec8ff]">{item.finish}</div>
                      <div className="text-xs text-[#9ba8b8]">{item.caliper}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ACT V: BUILD ALLOCATION */}
        <section
          id="kineta-alloc"
          className="flex min-h-screen items-center py-28 pb-36"
        >
          <div className="mx-auto w-full max-w-2xl rounded-3xl border border-[#ff453a]/26 bg-[#0b0c10]/86 p-7 sm:p-11 backdrop-blur-md">
            <h2 className="font-display-marine marine-leading text-3xl font-bold text-[#f6f9fc] sm:text-5xl">
              {copy.allocation.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#c4cfdc]">
              {copy.allocation.body}
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-[#ff453a]/40 bg-[#ff453a]/12 p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-[#f6f9fc]">
                  <Check className="h-5 w-5 text-[#ff453a]" />
                  <h3 className="text-lg font-semibold">
                    {copy.allocation.confirmedTitle}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#dde4ed]">
                  {copy.allocation.confirmedBody}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="cursor-pointer rounded-full border border-[#ff453a]/50 px-5 py-2 text-xs font-medium text-[#f6f9fc] hover:bg-[#ff453a]/20"
                >
                  {copy.allocation.resetAction}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#9aa7b8]">
                      {copy.allocation.nameLabel}
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={copy.allocation.namePlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-[#f6f9fc] placeholder:text-[#667282] focus:border-[#ff453a] focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#9aa7b8]">
                      {copy.allocation.emailLabel}
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={copy.allocation.emailPlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-[#f6f9fc] placeholder:text-[#667282] focus:border-[#ff453a] focus:outline-none"
                      dir="ltr"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs text-[#9aa7b8]">
                    {copy.allocation.marketLabel}
                  </span>
                  <select
                    value={selectedMarket}
                    onChange={(e) => setMarket(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#12151d] px-4 py-3 text-sm text-[#f6f9fc] focus:border-[#ff453a] focus:outline-none"
                  >
                    {copy.allocation.markets.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </label>

                {error && (
                  <p role="alert" className="text-xs text-[#ff8b85]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-[#ff453a] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#ff5e54]"
                >
                  {copy.allocation.submit}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
