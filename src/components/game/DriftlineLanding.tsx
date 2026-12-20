"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  Activity,
  Flame,
  Gauge,
  Trophy,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import {
  DRIFTLINE_CONTENT,
  type CircuitThemeId,
} from "@/i18n/driftline";
import { PORTAL_CONTENT } from "@/i18n/portal";
import { useLanguageStore } from "@/store/useLanguageStore";
import { TopNav } from "@/components/shared/TopNav";
import { DriftlineCanvas } from "@/components/game/DriftlineCanvas";
import { playGameSfx } from "@/lib/game/juice";
import { cn } from "@/lib/cn";

const CIRCUIT_ORDER: CircuitThemeId[] = ["neotokyo", "miami", "acid"];

const CIRCUIT_ACCENT: Record<CircuitThemeId, { primary: string; secondary: string }> = {
  neotokyo: { primary: "#06b6d4", secondary: "#ec4899" },
  miami: { primary: "#f97316", secondary: "#ec4899" },
  acid: { primary: "#a3e635", secondary: "#06b6d4" },
};

export function DriftlineLanding() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = DRIFTLINE_CONTENT[locale];
  const portalCopy = PORTAL_CONTENT[locale];

  const [circuit, setCircuit] = useState<CircuitThemeId>("neotokyo");
  const [nitroActive, setNitroActive] = useState(false);
  const [speedKmh, setSpeedKmh] = useState(884);
  const [nitroReserve, setNitroReserve] = useState(100);
  const [reduceShake, setReduceShake] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(false);

  // Pass email form
  const [email, setEmail] = useState("");
  const [formState, setFormState] = useState<"idle" | "error" | "ok">("idle");

  const theme = CIRCUIT_ACCENT[circuit];

  // Smooth arcade speedometer & nitro reserve telemetry updates
  useEffect(() => {
    const id = window.setInterval(() => {
      setSpeedKmh((prev) => {
        const target = nitroActive ? 1420 : 884;
        const delta = (target - prev) * 0.24;
        if (Math.abs(delta) < 2) return target;
        return Math.round(prev + delta);
      });
      setNitroReserve((prev) => {
        if (nitroActive) return Math.max(8, prev - 5);
        return Math.min(100, prev + 3);
      });
    }, 80);
    return () => window.clearInterval(id);
  }, [nitroActive]);

  const triggerNitro = () => {
    if (nitroActive) return;
    setNitroActive(true);
    playGameSfx("nitro", sfxEnabled);
    window.setTimeout(() => {
      setNitroActive(false);
    }, 2600);
  };

  const handlePassSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const em = email.trim();
    if (!em || !em.includes("@") || !em.includes(".")) {
      setFormState("error");
      return;
    }
    playGameSfx("click", sfxEnabled);
    setFormState("ok");
  };

  return (
    <div className="theme-driftline relative min-h-screen bg-[#060412] font-sans-marine text-[#f5f3ff]">
      <DriftlineCanvas
        circuit={circuit}
        nitroActive={nitroActive}
        reduceShake={reduceShake}
        dir={dir}
      />

      <TopNav
        brand={copy.brand}
        world="driftline"
        ctaLabel={copy.hero.primaryCta}
        ctaHref="#pass"
        accentClass="border-[#06b6d4]/45 bg-[#06b6d4]/15 text-[#ecfeff] hover:bg-[#06b6d4]/28"
      />

      {/* Arcade Bottom Telemetry & Circuit Switcher HUD */}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center px-3">
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-[#06b6d4]/35 bg-[#070518]/88 px-3.5 py-2 backdrop-blur-md shadow-[0_14px_44px_rgba(0,0,0,0.72)] sm:gap-3.5 sm:rounded-full">
          <div className="flex items-center gap-1">
            {CIRCUIT_ORDER.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setCircuit(id);
                  playGameSfx("click", sfxEnabled);
                }}
                aria-pressed={circuit === id}
                className={cn(
                  "cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition-all",
                  circuit === id
                    ? "text-[#05030f]"
                    : "text-[#d8d4f2] hover:bg-white/10",
                )}
                style={
                  circuit === id
                    ? { backgroundColor: CIRCUIT_ACCENT[id].primary }
                    : undefined
                }
              >
                {copy.hud.circuits[id]}
              </button>
            ))}
          </div>

          <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />

          <button
            type="button"
            onClick={triggerNitro}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold text-[#05030f] transition hover:opacity-95"
            style={{
              backgroundColor: nitroActive ? theme.secondary : theme.primary,
            }}
          >
            <Flame className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{nitroActive ? "NITRO 100%" : copy.hero.nitroCta}</span>
          </button>

          <span className="hidden h-4 w-px bg-white/15 md:block" aria-hidden="true" />

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setReduceShake((v) => !v)}
              aria-pressed={reduceShake}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition",
                reduceShake
                  ? "border-[#06b6d4]/60 bg-[#06b6d4]/15 text-[#67e8f9]"
                  : "border-white/15 text-[#b7b1d6] hover:border-white/30 hover:text-white",
              )}
            >
              <Activity className="h-3 w-3" aria-hidden="true" />
              <span>{copy.hud.reduceShake}</span>
            </button>

            <button
              type="button"
              onClick={() => setSfxEnabled((v) => !v)}
              aria-pressed={sfxEnabled}
              aria-label={copy.hud.sfxToggle}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition",
                sfxEnabled
                  ? "border-[#ec4899]/60 bg-[#ec4899]/18 text-[#fbcfe8]"
                  : "border-white/15 text-[#b7b1d6] hover:border-white/30 hover:text-white",
              )}
            >
              {sfxEnabled ? (
                <Volume2 className="h-3 w-3" aria-hidden="true" />
              ) : (
                <VolumeX className="h-3 w-3" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{copy.hud.sfxToggle}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="relative z-20 mx-auto max-w-7xl px-5 pb-28 pt-28 sm:px-8">
        {/* Hero */}
        <section className="flex min-h-[82vh] flex-col justify-center py-6">
          <div className="game-chamfer max-w-xl border border-[#06b6d4]/35 bg-[#070518]/80 p-6 backdrop-blur-md sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/12 pb-3.5 text-xs">
              <span className="font-medium" style={{ color: theme.primary }}>
                {copy.tagline}
              </span>
              <span
                dir="ltr"
                className="inline-flex items-center gap-1.5 font-mono-telemetry text-[11px] font-semibold"
                style={{ color: nitroActive ? theme.secondary : theme.primary }}
              >
                <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
                {speedKmh.toLocaleString("en-US")} {copy.hud.speedUnit}
              </span>
            </div>

            <h1 className="mt-5 font-display-marine marine-leading text-3xl font-bold text-[#faf8ff] sm:text-5xl">
              {copy.hero.headline}
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-[#d4cff0] sm:text-base">
              {copy.hero.lead}
            </p>

            {/* Live Arcade Speedometer & Nitro Gauge */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/12 bg-white/[0.04] p-3.5">
                <div className="text-[11px] text-[#b7b1d6]">{copy.hud.nitroLabel}</div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full transition-all duration-150"
                    style={{
                      width: `${nitroReserve}%`,
                      backgroundColor: nitroActive ? theme.secondary : theme.primary,
                    }}
                  />
                </div>
                <div
                  dir="ltr"
                  className="mt-1.5 font-mono-telemetry text-xs font-semibold text-white"
                >
                  {nitroReserve}%
                </div>
              </div>

              <div className="rounded-xl border border-white/12 bg-white/[0.04] p-3.5">
                <div className="text-[11px] text-[#b7b1d6]">{copy.hud.lapLabel}</div>
                <div
                  dir="ltr"
                  className="mt-2 font-mono-telemetry text-lg font-bold text-white"
                >
                  01:14.082
                </div>
                <div
                  dir="ltr"
                  className="font-mono-telemetry text-[11px]"
                  style={{ color: theme.secondary }}
                >
                  AG-99 APEX
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#pass"
                className="inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold text-[#05030f] transition hover:opacity-95"
                style={{ backgroundColor: theme.primary }}
              >
                {copy.hero.primaryCta}
              </a>
              <button
                type="button"
                onClick={triggerNitro}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/[0.06] px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/12"
              >
                <Zap
                  className="h-4 w-4"
                  style={{ color: nitroActive ? theme.secondary : theme.primary }}
                  aria-hidden="true"
                />
                <span>
                  {nitroActive ? copy.hero.nitroActiveLabel : copy.hero.nitroCta}
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Global Anti-Gravity Leaderboard */}
        <section id="leaderboard" className="mt-20">
          <div className="game-chamfer border border-white/14 bg-[#070518]/86 p-6 backdrop-blur-md sm:p-10">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <h2 className="font-display-marine marine-leading text-3xl font-bold text-[#faf8ff]">
                  {copy.telemetry.heading}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#cfc9eb]">
                  {copy.telemetry.body}
                </p>
              </div>
              <Trophy
                className="h-7 w-7 shrink-0"
                style={{ color: theme.primary }}
                aria-hidden="true"
              />
            </div>

            <div className="mt-7 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/12 bg-white/[0.03]">
              {copy.telemetry.records.map((rec) => (
                <div
                  key={rec.rank}
                  className="grid grid-cols-2 items-center gap-3 px-5 py-4 text-sm sm:grid-cols-12"
                >
                  <span
                    dir="ltr"
                    className="font-mono-telemetry font-bold sm:col-span-2"
                    style={{ color: theme.primary }}
                  >
                    {rec.rank}
                  </span>
                  <span
                    dir="ltr"
                    className="font-mono-telemetry font-semibold text-white sm:col-span-3"
                  >
                    {rec.driver}
                  </span>
                  <span className="text-xs text-[#cfc9eb] sm:col-span-3">
                    {rec.circuit}
                  </span>
                  <span
                    dir="ltr"
                    className="font-mono-telemetry text-xs text-[#b7b1d6] sm:col-span-2"
                  >
                    {rec.craft}
                  </span>
                  <span
                    dir="ltr"
                    className="font-mono-telemetry text-end font-semibold text-white sm:col-span-2"
                  >
                    {rec.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AG-99 Interceptor Specs */}
        <section className="mt-20 space-y-7">
          <h2 className="font-display-marine marine-leading text-3xl font-bold text-[#faf8ff] sm:text-4xl">
            {copy.craftHeading}
          </h2>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {copy.craftSpecs.map((spec) => (
              <article
                key={spec.tag}
                className="game-chamfer border border-white/14 bg-[#070518]/84 p-6 backdrop-blur-md"
              >
                <span
                  dir="ltr"
                  className="inline-flex rounded-md border px-2.5 py-1 font-mono-telemetry text-[11px] font-semibold"
                  style={{
                    borderColor: `${theme.primary}55`,
                    color: theme.primary,
                    backgroundColor: `${theme.primary}14`,
                  }}
                >
                  {spec.tag}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-white">
                  {spec.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#cfc9eb]">
                  {spec.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Early Access Arcade Pass */}
        <section id="pass" className="mt-20">
          <div className="game-chamfer mx-auto max-w-3xl border border-[#06b6d4]/35 bg-[#070518]/88 p-7 text-center backdrop-blur-md sm:p-11">
            <h2 className="font-display-marine marine-leading text-3xl font-bold text-[#faf8ff] sm:text-4xl">
              {copy.pass.heading}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#cfc9eb] sm:text-base">
              {copy.pass.body}
            </p>

            <form
              onSubmit={handlePassSubmit}
              noValidate
              className="mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (formState !== "idle") setFormState("idle");
                }}
                placeholder={copy.pass.placeholder}
                aria-label={copy.pass.placeholder}
                className="flex-1 rounded-full border border-white/18 bg-white/[0.06] px-5 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#06b6d4] focus:outline-none"
              />
              <button
                type="submit"
                className="cursor-pointer rounded-full px-6 py-3 text-sm font-semibold text-[#05030f] transition hover:opacity-95"
                style={{ backgroundColor: theme.primary }}
              >
                {copy.pass.submit}
              </button>
            </form>

            {formState === "error" && (
              <p role="alert" className="mt-3 text-xs font-medium text-[#fda4af]">
                {copy.pass.validationError}
              </p>
            )}
            {formState === "ok" && (
              <p role="status" className="mt-3 text-xs font-medium text-[#67e8f9]">
                {copy.pass.confirmed}
              </p>
            )}
          </div>
        </section>

        <footer className="mt-16 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-[#9c95bd] sm:flex-row sm:items-center sm:justify-between">
          <span>
            {copy.brand} · {copy.tagline}
          </span>
          <span>{portalCopy.colophonRight}</span>
        </footer>
      </main>
    </div>
  );
}
