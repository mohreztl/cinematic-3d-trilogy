"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Check, Cpu, Shield, ThermometerSnowflake } from "lucide-react";
import {
  MONOLITH_CONTENT,
  type CryoStageId,
  type ShieldModeId,
} from "@/i18n/monolith";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useScrollChoreography } from "@/lib/scrollProgress";
import { TopNav } from "@/components/shared/TopNav";
import { ChapterRail } from "@/components/shared/ChapterRail";
import { MonolithCanvas } from "@/components/monolith/MonolithCanvas";
import { cn } from "@/lib/cn";

const SHIELD_ORDER: ShieldModeId[] = ["open", "cutaway", "sealed"];
const STAGE_ORDER: CryoStageId[] = ["room", "helium", "mixing"];

export function MonolithLanding() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = MONOLITH_CONTENT[locale];

  const [shieldMode, setShieldMode] = useState<ShieldModeId>("open");
  const [cryoStage, setCryoStage] = useState<CryoStageId>("mixing");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [lab, setLab] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const sectionIds = useMemo(() => copy.chapters.map((c) => c.id), [copy.chapters]);
  const { progressRef, activeIndex, scrollToSection } =
    useScrollChoreography(sectionIds);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes("@")) {
      setError(copy.deploy.validationError);
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const selectedLab = lab || copy.deploy.labs[0];

  return (
    <div className="theme-monolith relative min-h-screen font-sans-marine text-[#edf4fc]">
      <MonolithCanvas
        scrollProgressRef={progressRef}
        shieldMode={shieldMode}
        cryoStage={cryoStage}
        dir={dir}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,10,18,0.46) 0%, rgba(6,10,18,0.06) 44%, rgba(6,10,18,0.72) 100%)",
        }}
      />

      <TopNav
        brand={copy.brand}
        world="monolith"
        ctaLabel={copy.hero.primaryCta}
        ctaHref="#monolith-deploy"
        accentClass="border-[#e4b65e]/50 bg-[#e4b65e]/14 text-[#fbf5e8] hover:bg-[#e4b65e] hover:text-[#060a12]"
      />

      <ChapterRail
        chapters={copy.chapters}
        activeIndex={activeIndex}
        accentColor="#e4b65e"
        onSelect={scrollToSection}
      />

      {/* Live Cryo Shield & Thermal Stage HUD */}
      <div className="fixed inset-x-0 bottom-4 z-30 flex justify-center px-3 pointer-events-none">
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 sm:gap-4 rounded-2xl sm:rounded-full border border-[#e4b65e]/25 bg-[#060a12]/86 px-3.5 py-2 backdrop-blur-md shadow-[0_14px_40px_rgba(0,0,0,0.55)]">
          <div className="flex items-center gap-1.5">
            <Shield className="h-3.5 w-3.5 text-[#e4b65e] shrink-0" aria-hidden="true" />
            <div className="flex items-center gap-1">
              {SHIELD_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setShieldMode(id)}
                  aria-pressed={shieldMode === id}
                  className={cn(
                    "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                    shieldMode === id
                      ? "bg-[#e4b65e] text-[#060a12]"
                      : "text-[#d4e1f0]/80 hover:bg-white/10",
                  )}
                >
                  {copy.hud.shields[id]}
                </button>
              ))}
            </div>
          </div>

          <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />

          <div className="flex items-center gap-1.5">
            <ThermometerSnowflake className="h-3.5 w-3.5 text-[#3db8ff] shrink-0" aria-hidden="true" />
            <div className="flex items-center gap-1">
              {STAGE_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCryoStage(id)}
                  aria-pressed={cryoStage === id}
                  className={cn(
                    "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                    cryoStage === id
                      ? "bg-[#3db8ff] text-[#060a12]"
                      : "text-[#d4e1f0]/80 hover:bg-white/10",
                  )}
                >
                  {copy.hud.stages[id]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 5-Act Scroll Narrative */}
      <main className="relative z-20 mx-auto max-w-7xl px-5 sm:px-8">
        <section
          id="monolith-hero"
          className="flex min-h-screen flex-col justify-end pb-28 pt-28 sm:pb-28"
        >
          <div className="max-w-lg rounded-3xl border border-[#e4b65e]/22 bg-[#060a12]/66 p-6 sm:p-9 backdrop-blur-md">
            <p className="font-mono-telemetry text-xs text-[#e4b65e]">
              {copy.modelCode}
            </p>
            <h1 className="mt-3 font-display-marine marine-leading text-4xl font-bold text-[#f4f8fd] sm:text-5xl">
              {copy.hero.headline}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#c2d2e3] sm:text-base">
              {copy.hero.lead}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#monolith-deploy"
                className="inline-flex items-center justify-center rounded-full bg-[#e4b65e] px-6 py-2.5 text-sm font-semibold text-[#060a12] transition hover:bg-[#f0c778]"
              >
                {copy.hero.primaryCta}
              </a>
              <button
                type="button"
                onClick={() =>
                  setShieldMode((s) => (s === "sealed" ? "open" : "sealed"))
                }
                className="inline-flex cursor-pointer items-center justify-center rounded-full border border-white/25 px-5 py-2.5 text-sm font-medium text-[#edf4fc] transition hover:border-[#3db8ff] hover:bg-[#3db8ff]/10"
              >
                {copy.hero.secondaryCta}
              </button>
            </div>
            <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-white/12 pt-5 sm:grid-cols-4">
              {copy.hero.specs.map((item) => (
                <div key={item.label} className="space-y-1">
                  <dt className="text-[11px] text-[#8ea5be]">{item.label}</dt>
                  <dd
                    dir="ltr"
                    className="font-mono-telemetry text-sm font-medium text-[#f4f8fd] text-start"
                  >
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section
          id="monolith-tiers"
          className="flex min-h-screen items-center py-24"
        >
          <div className="ms-auto max-w-xl rounded-3xl border border-[#e4b65e]/22 bg-[#060a12]/78 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-display-marine marine-leading text-3xl font-bold text-[#f4f8fd] sm:text-5xl">
              {copy.stages.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#c2d2e3]">
              {copy.stages.body}
            </p>
            <dl className="mt-8 divide-y divide-white/12 border-y border-white/12">
              {copy.stages.tiers.map((t) => (
                <div
                  key={t.stage}
                  className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <div className="max-w-sm">
                    <dt className="text-sm font-semibold text-[#f4f8fd]">
                      {t.stage}
                    </dt>
                    <p className="text-xs text-[#9cb2c9]">{t.detail}</p>
                  </div>
                  <dd className="font-mono-telemetry text-sm font-medium text-[#3db8ff] shrink-0">
                    {t.temp}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section
          id="monolith-wiring"
          className="flex min-h-screen items-center py-24"
        >
          <div className="max-w-xl rounded-3xl border border-[#3db8ff]/24 bg-[#060a12]/82 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-display-marine marine-leading text-3xl font-bold text-[#f4f8fd] sm:text-5xl">
              {copy.wiring.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#c2d2e3]">
              {copy.wiring.body}
            </p>
            <div className="mt-7 space-y-3">
              {STAGE_ORDER.map((id) => {
                const item = copy.wiring.stageCards[id];
                const active = cryoStage === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setCryoStage(id)}
                    aria-pressed={active}
                    className={cn(
                      "w-full cursor-pointer rounded-2xl border p-4 text-start transition-all",
                      active
                        ? "border-[#3db8ff] bg-[#3db8ff]/12"
                        : "border-white/12 bg-black/30 hover:border-white/25",
                    )}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-[#f4f8fd]">
                        {item.title}
                      </span>
                      <span className="font-mono-telemetry text-xs text-[#e4b65e]">
                        {item.temp} · {item.noise}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#c5d6e8]">
                      {item.note}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="monolith-core"
          className="flex min-h-screen items-center py-24"
        >
          <div className="ms-auto max-w-xl rounded-3xl border border-[#e4b65e]/22 bg-[#060a12]/80 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-display-marine marine-leading text-3xl font-bold text-[#f4f8fd] sm:text-5xl">
              {copy.processor.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#c2d2e3]">
              {copy.processor.body}
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/12 pt-6">
              {copy.processor.specs.map((spec) => (
                <div key={spec.label} className="space-y-1">
                  <dt className="text-xs text-[#94aac2]">{spec.label}</dt>
                  <dd className="font-mono-telemetry text-lg font-medium text-[#e4b65e]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section
          id="monolith-deploy"
          className="flex min-h-screen items-center py-28 pb-36"
        >
          <div className="mx-auto w-full max-w-2xl rounded-3xl border border-[#e4b65e]/26 bg-[#060a12]/86 p-7 sm:p-11 backdrop-blur-md">
            <h2 className="font-display-marine marine-leading text-3xl font-bold text-[#f4f8fd] sm:text-5xl">
              {copy.deploy.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#c2d2e3]">
              {copy.deploy.body}
            </p>
            {submitted ? (
              <div className="mt-8 rounded-2xl border border-[#e4b65e]/40 bg-[#e4b65e]/12 p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-[#f4f8fd]">
                  <Check className="h-5 w-5 text-[#e4b65e]" />
                  <h3 className="text-lg font-semibold">
                    {copy.deploy.confirmedTitle}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#d6e4f2]">
                  {copy.deploy.confirmedBody}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="cursor-pointer rounded-full border border-[#e4b65e]/50 px-5 py-2 text-xs font-medium text-[#f4f8fd] hover:bg-[#e4b65e]/20"
                >
                  {copy.deploy.resetAction}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#9eb2c9]">
                      {copy.deploy.nameLabel}
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={copy.deploy.namePlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-[#f4f8fd] placeholder:text-[#5d7084] focus:border-[#e4b65e] focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#9eb2c9]">
                      {copy.deploy.emailLabel}
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={copy.deploy.emailPlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-[#f4f8fd] placeholder:text-[#5d7084] focus:border-[#e4b65e] focus:outline-none"
                      dir="ltr"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="flex items-center gap-1.5 text-xs text-[#9eb2c9]">
                    <Cpu className="h-3.5 w-3.5 text-[#3db8ff]" aria-hidden="true" />
                    {copy.deploy.labLabel}
                  </span>
                  <select
                    value={selectedLab}
                    onChange={(e) => setLab(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0e1522] px-4 py-3 text-sm text-[#f4f8fd] focus:border-[#e4b65e] focus:outline-none"
                  >
                    {copy.deploy.labs.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                </label>

                {error && (
                  <p role="alert" className="text-xs text-[#ff9580]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-[#e4b65e] px-6 py-3.5 text-sm font-semibold text-[#060a12] transition hover:bg-[#f0c778]"
                >
                  {copy.deploy.submit}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
