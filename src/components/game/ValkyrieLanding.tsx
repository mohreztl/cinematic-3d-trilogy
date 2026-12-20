"use client";

import { useState, type FormEvent } from "react";
import {
  Activity,
  Check,
  Crosshair,
  Flame,
  Shield,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import {
  VALKYRIE_CONTENT,
  type MechCoatId,
  type MechStanceId,
} from "@/i18n/valkyrie";
import { PORTAL_CONTENT } from "@/i18n/portal";
import { useLanguageStore } from "@/store/useLanguageStore";
import { TopNav } from "@/components/shared/TopNav";
import { ValkyrieCanvas } from "@/components/game/ValkyrieCanvas";
import { playGameSfx } from "@/lib/game/juice";
import { cn } from "@/lib/cn";

const STANCE_ORDER: MechStanceId[] = ["assault", "aegis", "overdrive"];
const COAT_ORDER: MechCoatId[] = ["valkyrie", "gunmetal", "crimson"];

export function ValkyrieLanding() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = VALKYRIE_CONTENT[locale];
  const portalCopy = PORTAL_CONTENT[locale];

  const [stance, setStance] = useState<MechStanceId>("assault");
  const [coat, setCoat] = useState<MechCoatId>("valkyrie");
  const [salvoCount, setSalvoCount] = useState(0);
  const [reduceShake, setReduceShake] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(false);

  // Floating feedback number pop (game-feel)
  const [popEvent, setPopEvent] = useState<{ id: number; text: string } | null>(
    null,
  );

  // Beta registration form
  const [callsign, setCallsign] = useState("");
  const [email, setEmail] = useState("");
  const [formState, setFormState] = useState<"idle" | "error" | "ok">("idle");

  const activeStanceInfo = copy.loadout.stanceDetails[stance];
  const reactorPct = stance === "overdrive" ? 100 : stance === "aegis" ? 88 : 94;
  const shieldPct = stance === "aegis" ? 100 : stance === "assault" ? 72 : 48;

  const triggerStance = (next: MechStanceId) => {
    setStance(next);
    playGameSfx(next === "aegis" ? "shield" : "mech", sfxEnabled);
    setPopEvent((prev) => ({ id: (prev?.id ?? 0) + 1, text: copy.hud.popLabel[next] }));
  };

  const triggerSalvo = () => {
    setSalvoCount((c) => c + 1);
    playGameSfx("mech", sfxEnabled);
    setPopEvent((prev) => ({
      id: (prev?.id ?? 0) + 1,
      text: copy.hud.popLabel[stance],
    }));
  };

  const handleEnlist = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const c = callsign.trim();
    const em = email.trim();
    if (!c || !em || !em.includes("@") || !em.includes(".")) {
      setFormState("error");
      return;
    }
    playGameSfx("click", sfxEnabled);
    setFormState("ok");
  };

  return (
    <div className="theme-valkyrie relative min-h-screen bg-[#070b11] font-sans-marine text-[#f1f5f9]">
      <ValkyrieCanvas
        stance={stance}
        coat={coat}
        salvoCount={salvoCount}
        reduceShake={reduceShake}
        dir={dir}
      />

      <TopNav
        brand={copy.brand}
        world="valkyrie"
        ctaLabel={copy.hero.primaryCta}
        ctaHref="#enlist"
        accentClass="border-[#f59e0b]/45 bg-[#f59e0b]/15 text-[#fffbeb] hover:bg-[#f59e0b]/28"
      />

      {/* Event-driven Floating Combat Number Pop */}
      {popEvent && (
        <div
          key={popEvent.id}
          aria-live="polite"
          className="animate-game-pop pointer-events-none fixed left-1/2 top-28 z-40 -translate-x-1/2"
        >
          <span
            dir="ltr"
            className={cn(
              "inline-flex items-center gap-2 rounded-md border px-3.5 py-1.5 font-mono-telemetry text-xs font-semibold shadow-lg backdrop-blur-md",
              stance === "aegis"
                ? "border-[#22d3ee]/60 bg-[#08202c]/85 text-[#67e8f9]"
                : stance === "overdrive"
                  ? "border-[#ff4d2e]/60 bg-[#2a0c09]/85 text-[#fca5a5]"
                  : "border-[#f59e0b]/60 bg-[#241605]/85 text-[#fde68a]",
            )}
          >
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
            {popEvent.text}
          </span>
        </div>
      )}

      {/* Tactical Bottom Hangar HUD Bar (Safe-area anchored, event-driven + accessibility toggles) */}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center px-3">
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-[#f59e0b]/30 bg-[#070b11]/88 px-3.5 py-2 backdrop-blur-md shadow-[0_14px_44px_rgba(0,0,0,0.68)] sm:gap-3.5 sm:rounded-full">
          {/* Stance Controls */}
          <div className="flex items-center gap-1">
            {STANCE_ORDER.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => triggerStance(id)}
                aria-pressed={stance === id}
                className={cn(
                  "cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition-all",
                  stance === id
                    ? id === "aegis"
                      ? "bg-[#22d3ee] text-[#051018]"
                      : id === "overdrive"
                        ? "bg-[#ff4d2e] text-white"
                        : "bg-[#f59e0b] text-[#090c10]"
                    : "text-[#cbd5e1] hover:bg-white/10",
                )}
              >
                {copy.hud.stances[id]}
              </button>
            ))}
          </div>

          <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />

          {/* Armor Coat Controls */}
          <div className="flex items-center gap-1">
            {COAT_ORDER.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setCoat(id);
                  playGameSfx("click", sfxEnabled);
                }}
                aria-pressed={coat === id}
                className={cn(
                  "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                  coat === id
                    ? "bg-[#f8fafc] text-[#070b11]"
                    : "text-[#94a3b8] hover:bg-white/10 hover:text-white",
                )}
              >
                {copy.hud.coats[id]}
              </button>
            ))}
          </div>

          <span className="hidden h-4 w-px bg-white/15 md:block" aria-hidden="true" />

          {/* Game-Feel Accessibility Toggles */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setReduceShake((v) => !v)}
              aria-pressed={reduceShake}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition",
                reduceShake
                  ? "border-[#22d3ee]/60 bg-[#22d3ee]/15 text-[#67e8f9]"
                  : "border-white/15 text-[#94a3b8] hover:border-white/30 hover:text-white",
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
                  ? "border-[#f59e0b]/60 bg-[#f59e0b]/15 text-[#fde68a]"
                  : "border-white/15 text-[#94a3b8] hover:border-white/30 hover:text-white",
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
        {/* Hero Section */}
        <section className="flex min-h-[82vh] flex-col justify-center py-6">
          <div className="game-chamfer max-w-xl border border-[#f59e0b]/30 bg-[#070b11]/78 p-6 backdrop-blur-md sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5 text-xs">
              <span className="font-medium text-[#fbbf24]">{copy.tagline}</span>
              <span className="inline-flex items-center gap-1.5 font-mono-telemetry text-[11px] text-[#67e8f9]">
                <span className="h-2 w-2 rounded-full bg-[#22d3ee]" />
                {copy.hero.statusOnline}
              </span>
            </div>

            <h1 className="mt-5 font-display-marine marine-leading text-3xl font-bold text-[#f8fafc] sm:text-5xl">
              {copy.hero.headline}
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-[#cbd5e1] sm:text-base">
              {copy.hero.lead}
            </p>

            {/* Diegetic Event-Driven Reactor & Shield Bars (icon + text + numeric %) */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[#fde68a]">
                    <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                    {copy.hud.reactorLabel}
                  </span>
                  <span dir="ltr" className="font-mono-telemetry font-semibold text-white">
                    {reactorPct}%
                  </span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-[#f59e0b] transition-all duration-300"
                    style={{ width: `${reactorPct}%` }}
                  />
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[#67e8f9]">
                    <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                    {copy.hud.shieldLabel}
                  </span>
                  <span dir="ltr" className="font-mono-telemetry font-semibold text-white">
                    {shieldPct}%
                  </span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-[#22d3ee] transition-all duration-300"
                    style={{ width: `${shieldPct}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#enlist"
                className="inline-flex items-center justify-center rounded-full bg-[#f59e0b] px-6 py-2.5 text-sm font-semibold text-[#090c10] transition hover:bg-[#fbbf24]"
              >
                {copy.hero.primaryCta}
              </a>
              <button
                type="button"
                onClick={triggerSalvo}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#22d3ee]/45 bg-[#22d3ee]/10 px-5 py-2.5 text-sm font-medium text-[#e0f2fe] transition hover:bg-[#22d3ee]/20"
              >
                <Crosshair className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
                <span>{copy.hero.fireCta}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Interactive Hangar Loadout & Live Stance Telemetry */}
        <section id="loadout" className="mt-20">
          <div className="game-chamfer border border-white/14 bg-[#070b11]/86 p-6 backdrop-blur-md sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <h2 className="font-display-marine marine-leading text-3xl font-bold text-[#f8fafc]">
                  {copy.loadout.heading}
                </h2>
                <p className="text-sm leading-relaxed text-[#cbd5e1]">
                  {copy.loadout.body}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {STANCE_ORDER.map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => triggerStance(id)}
                      aria-pressed={stance === id}
                      className={cn(
                        "cursor-pointer rounded-lg border px-4 py-2 text-xs font-semibold transition",
                        stance === id
                          ? "border-[#f59e0b] bg-[#f59e0b] text-[#090c10]"
                          : "border-white/15 bg-white/[0.04] text-[#e2e8f0] hover:border-white/35",
                      )}
                    >
                      {copy.hud.stances[id]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-5 lg:col-span-7">
                <div className="rounded-2xl border border-[#f59e0b]/25 bg-white/[0.03] p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold text-[#f8fafc]">
                      {activeStanceInfo.title}
                    </h3>
                    <span className="text-xs font-medium text-[#22d3ee]">
                      {activeStanceInfo.role}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#cbd5e1]">
                    {activeStanceInfo.desc}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {copy.loadout.stats.map((stat, idx) => {
                    const liveVal = activeStanceInfo.stats[idx];
                    return (
                      <div
                        key={stat.key}
                        className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-[#e2e8f0]">
                            {stat.label}
                          </span>
                          <span
                            dir="ltr"
                            className="font-mono-telemetry font-semibold text-[#fbbf24]"
                          >
                            {liveVal} / 100
                          </span>
                        </div>
                        <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full bg-[#f59e0b] transition-all duration-300"
                            style={{ width: `${liveVal}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Three Orbital Warzones */}
        <section className="mt-20 space-y-7">
          <h2 className="font-display-marine marine-leading text-3xl font-bold text-[#f8fafc] sm:text-4xl">
            {copy.factionsHeading}
          </h2>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {copy.factions.map((fac) => (
              <article
                key={fac.code}
                className="game-chamfer border border-white/14 bg-[#070b11]/84 p-6 backdrop-blur-md"
              >
                <div className="flex items-center justify-between text-xs">
                  <span dir="ltr" className="font-mono-telemetry text-[#f59e0b]">
                    {fac.code}
                  </span>
                  <span className="text-[#67e8f9]">{fac.zone}</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-[#f8fafc]">
                  {fac.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#cbd5e1]">
                  {fac.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Global Editions */}
        <section className="mt-20 space-y-7">
          <h2 className="font-display-marine marine-leading text-3xl font-bold text-[#f8fafc] sm:text-4xl">
            {copy.editionsHeading}
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {copy.editions.map((ed) => (
              <div
                key={ed.name}
                className={cn(
                  "game-chamfer flex flex-col justify-between border bg-[#070b11]/86 p-7 backdrop-blur-md",
                  ed.featured
                    ? "border-[#f59e0b]/55 shadow-[0_24px_60px_rgba(245,158,11,0.12)]"
                    : "border-white/14",
                )}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-xl font-semibold text-[#f8fafc]">
                      {ed.name}
                    </h3>
                    <span className="font-mono-telemetry text-2xl font-bold text-[#fbbf24]">
                      {ed.price}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#67e8f9]">{ed.platform}</p>
                  <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                    {ed.perks.map((perk) => (
                      <li
                        key={perk}
                        className="flex items-center gap-2.5 text-sm text-[#e2e8f0]"
                      >
                        <Check
                          className="h-4 w-4 shrink-0 text-[#f59e0b]"
                          aria-hidden="true"
                        />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#enlist"
                  className={cn(
                    "mt-7 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition",
                    ed.featured
                      ? "bg-[#f59e0b] text-[#090c10] hover:bg-[#fbbf24]"
                      : "border border-white/25 text-white hover:bg-white/10",
                  )}
                >
                  {ed.cta}
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Beta Enlistment */}
        <section id="enlist" className="mt-20">
          <div className="game-chamfer mx-auto max-w-3xl border border-[#f59e0b]/30 bg-[#070b11]/88 p-7 backdrop-blur-md sm:p-10">
            <h2 className="font-display-marine marine-leading text-3xl font-bold text-[#f8fafc]">
              {copy.enlist.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#cbd5e1]">
              {copy.enlist.body}
            </p>

            <form
              onSubmit={handleEnlist}
              noValidate
              className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              <div>
                <label
                  htmlFor="valkyrie-callsign"
                  className="mb-1.5 block text-xs font-medium text-[#cbd5e1]"
                >
                  {copy.enlist.callsignLabel}
                </label>
                <input
                  id="valkyrie-callsign"
                  type="text"
                  value={callsign}
                  onChange={(e) => {
                    setCallsign(e.target.value);
                    if (formState !== "idle") setFormState("idle");
                  }}
                  placeholder={copy.enlist.callsignPlaceholder}
                  className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#f59e0b] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="valkyrie-email"
                  className="mb-1.5 block text-xs font-medium text-[#cbd5e1]"
                >
                  {copy.enlist.emailLabel}
                </label>
                <input
                  id="valkyrie-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (formState !== "idle") setFormState("idle");
                  }}
                  placeholder={copy.enlist.emailPlaceholder}
                  className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#f59e0b] focus:outline-none"
                />
              </div>

              <div className="flex flex-col items-start gap-3 pt-1 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-[#f59e0b] px-7 py-3 text-sm font-semibold text-[#090c10] transition hover:bg-[#fbbf24]"
                >
                  {copy.enlist.submit}
                </button>
                {formState === "error" && (
                  <p role="alert" className="text-xs font-medium text-[#fca5a5]">
                    {copy.enlist.validationError}
                  </p>
                )}
                {formState === "ok" && (
                  <p role="status" className="text-xs font-medium text-[#67e8f9]">
                    {copy.enlist.confirmed}
                  </p>
                )}
              </div>
            </form>
          </div>
        </section>

        <footer className="mt-16 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-[#94a3b8] sm:flex-row sm:items-center sm:justify-between">
          <span>
            {copy.brand} · {copy.tagline}
          </span>
          <span>{portalCopy.colophonRight}</span>
        </footer>
      </main>
    </div>
  );
}
