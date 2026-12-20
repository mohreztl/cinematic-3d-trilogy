"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Check, Coffee, Flame, Layers } from "lucide-react";
import {
  VALDORO_CONTENT,
  type BrewStageId,
  type ChassisFinishId,
} from "@/i18n/valdoro";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useScrollChoreography } from "@/lib/scrollProgress";
import { TopNav } from "@/components/shared/TopNav";
import { ChapterRail } from "@/components/shared/ChapterRail";
import { ValdoroCanvas } from "@/components/valdoro/ValdoroCanvas";
import { cn } from "@/lib/cn";

const STAGE_ORDER: BrewStageId[] = ["preinfusion", "extract", "steam"];
const FINISH_ORDER: ChassisFinishId[] = ["chrome", "obsidian", "copper"];

export function ValdoroLanding() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = VALDORO_CONTENT[locale];

  const [brewStage, setBrewStage] = useState<BrewStageId>("extract");
  const [chassisFinish, setChassisFinish] = useState<ChassisFinishId>("chrome");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [edition, setEdition] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const sectionIds = useMemo(() => copy.chapters.map((c) => c.id), [copy.chapters]);
  const { progressRef, activeIndex, scrollToSection } =
    useScrollChoreography(sectionIds);

  const activeStageData = copy.extraction.stageNotes[brewStage];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes("@")) {
      setError(copy.order.validationError);
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const selectedEdition = edition || copy.order.editions[0];

  return (
    <div className="theme-valdoro relative min-h-screen font-sans-body text-[#f5efe8]">
      <ValdoroCanvas
        scrollProgressRef={progressRef}
        brewStage={brewStage}
        chassisFinish={chassisFinish}
        dir={dir}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(13,11,10,0.44) 0%, rgba(13,11,10,0.06) 44%, rgba(13,11,10,0.72) 100%)",
        }}
      />

      <TopNav
        brand={copy.brand}
        world="valdoro"
        ctaLabel={copy.hero.primaryCta}
        ctaHref="#valdoro-order"
        accentClass="border-[#d99f54]/50 bg-[#d99f54]/14 text-[#fbf5ec] hover:bg-[#d99f54] hover:text-[#0d0b0a]"
      />

      <ChapterRail
        chapters={copy.chapters}
        activeIndex={activeIndex}
        accentColor="#d99f54"
        onSelect={scrollToSection}
      />

      {/* Live Extraction & Chassis Finish HUD */}
      <div className="fixed inset-x-0 bottom-4 z-30 flex justify-center px-3 pointer-events-none">
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 sm:gap-4 rounded-2xl sm:rounded-full border border-[#d99f54]/25 bg-[#0d0b0a]/86 px-3.5 py-2 backdrop-blur-md shadow-[0_14px_40px_rgba(0,0,0,0.55)]">
          <div className="flex items-center gap-1.5">
            <Coffee className="h-3.5 w-3.5 text-[#d99f54] shrink-0" aria-hidden="true" />
            <span className="hidden md:inline text-[11px] text-[#c4b4a2]">
              {copy.hud.stageLabel}
            </span>
            <div className="flex items-center gap-1">
              {STAGE_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setBrewStage(id)}
                  aria-pressed={brewStage === id}
                  className={cn(
                    "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                    brewStage === id
                      ? "bg-[#d99f54] text-[#0d0b0a]"
                      : "text-[#e5d9cc]/80 hover:bg-white/10",
                  )}
                >
                  {copy.hud.stages[id]}
                </button>
              ))}
            </div>
          </div>

          <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />

          <div className="flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-[#d99f54] shrink-0" aria-hidden="true" />
            <div className="flex items-center gap-1">
              {FINISH_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setChassisFinish(id)}
                  aria-pressed={chassisFinish === id}
                  className={cn(
                    "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                    chassisFinish === id
                      ? "bg-[#f3ece2] text-[#0d0b0a]"
                      : "text-[#e5d9cc]/80 hover:bg-white/10",
                  )}
                >
                  {copy.hud.finishes[id]}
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
          id="valdoro-hero"
          className="flex min-h-screen flex-col justify-end pb-28 pt-28 sm:pb-28"
        >
          <div className="max-w-lg rounded-3xl border border-[#d99f54]/22 bg-[#0d0b0a]/66 p-6 sm:p-9 backdrop-blur-md">
            <p className="font-mono-telemetry text-xs text-[#d99f54]">
              {copy.modelCode}
            </p>
            <h1 className="mt-3 font-serif-editorial display-leading text-4xl font-semibold text-[#fdf9f3] sm:text-[3.25rem]">
              {copy.hero.headline}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#dbd0c4] sm:text-base">
              {copy.hero.lead}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#valdoro-order"
                className="inline-flex items-center justify-center rounded-full bg-[#d99f54] px-6 py-2.5 text-sm font-semibold text-[#0d0b0a] transition hover:bg-[#eab56d]"
              >
                {copy.hero.primaryCta}
              </a>
              <a
                href="#valdoro-brew"
                className="inline-flex items-center justify-center rounded-full border border-[#e7dacb]/30 px-5 py-2.5 text-sm font-medium text-[#f5efe8] transition hover:border-[#d99f54] hover:bg-[#d99f54]/10"
              >
                {copy.hero.secondaryCta}
              </a>
            </div>
            <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-white/12 pt-5 sm:grid-cols-4">
              {copy.hero.specs.map((item) => (
                <div key={item.label} className="space-y-1">
                  <dt className="text-[11px] text-[#b4a493]">{item.label}</dt>
                  <dd className="font-mono-telemetry text-sm font-medium text-[#fdf9f3]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ACT II: THERMAL CORE */}
        <section
          id="valdoro-thermal"
          className="flex min-h-screen items-center py-24"
        >
          <div className="ms-auto max-w-xl rounded-3xl border border-[#d99f54]/22 bg-[#0d0b0a]/78 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fdf9f3] sm:text-5xl">
              {copy.thermals.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#dbd0c4]">
              {copy.thermals.body}
            </p>
            <dl className="mt-8 divide-y divide-white/12 border-y border-white/12">
              {copy.thermals.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <div className="max-w-sm">
                    <dt className="text-sm font-semibold text-[#fdf9f3]">
                      {m.label}
                    </dt>
                    <p className="text-xs text-[#b8a999]">{m.note}</p>
                  </div>
                  <dd className="font-mono-telemetry text-sm font-medium text-[#d99f54] shrink-0">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ACT III: LIVE 9-BAR EXTRACTION TELEMETRY */}
        <section
          id="valdoro-brew"
          className="flex min-h-screen items-center py-24"
        >
          <div className="max-w-xl rounded-3xl border border-[#d99f54]/24 bg-[#0d0b0a]/82 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fdf9f3] sm:text-5xl">
              {copy.extraction.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#dbd0c4]">
              {copy.extraction.body}
            </p>

            <div className="mt-6 grid grid-cols-3 gap-2">
              {STAGE_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setBrewStage(id)}
                  aria-pressed={brewStage === id}
                  className={cn(
                    "cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-medium transition-all",
                    brewStage === id
                      ? "border-[#d99f54] bg-[#d99f54] text-[#0d0b0a]"
                      : "border-white/14 bg-black/35 text-[#e6dacd] hover:border-white/30",
                  )}
                >
                  {copy.hud.stages[id]}
                </button>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-white/12 bg-black/40 p-5">
              <dl className="grid grid-cols-3 gap-3">
                <div>
                  <dt className="text-[11px] text-[#b4a493]">
                    {copy.extraction.pressureLabel}
                  </dt>
                  <dd className="mt-1 font-mono-telemetry text-lg font-semibold text-[#d99f54]">
                    {activeStageData.bar}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#b4a493]">
                    {copy.extraction.tempLabel}
                  </dt>
                  <dd className="mt-1 font-mono-telemetry text-lg font-semibold text-[#fdf9f3]">
                    {activeStageData.temp}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#b4a493]">
                    {copy.extraction.flowLabel}
                  </dt>
                  <dd className="mt-1 font-mono-telemetry text-lg font-semibold text-[#fdf9f3]">
                    {activeStageData.flow}
                  </dd>
                </div>
              </dl>
              <p className="mt-4 flex items-start gap-2 border-t border-white/10 pt-4 text-xs leading-relaxed text-[#dfd3c6]">
                <Flame className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d99f54]" aria-hidden="true" />
                <span>{activeStageData.note}</span>
              </p>
            </div>
          </div>
        </section>

        {/* ACT IV: CHROME, OBSIDIAN & COPPER FINISHES */}
        <section
          id="valdoro-craft"
          className="flex min-h-screen items-center py-24"
        >
          <div className="ms-auto max-w-xl rounded-3xl border border-[#d99f54]/22 bg-[#0d0b0a]/80 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fdf9f3] sm:text-5xl">
              {copy.craft.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#dbd0c4]">
              {copy.craft.body}
            </p>
            <div className="mt-7 space-y-3">
              {FINISH_ORDER.map((id) => {
                const item = copy.craft.finishes[id];
                const active = chassisFinish === id;
                const swatch =
                  id === "chrome"
                    ? "#ebeff4"
                    : id === "obsidian"
                      ? "#1b1c1f"
                      : "#c97448";
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setChassisFinish(id)}
                    aria-pressed={active}
                    className={cn(
                      "flex w-full cursor-pointer items-start gap-4 rounded-2xl border p-4 text-start transition-all",
                      active
                        ? "border-[#d99f54] bg-[#d99f54]/14"
                        : "border-white/12 bg-black/30 hover:border-white/25",
                    )}
                  >
                    <span
                      className="mt-1 h-6 w-6 shrink-0 rounded-full border border-white/35"
                      style={{ backgroundColor: swatch }}
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <div className="text-sm font-semibold text-[#fdf9f3]">
                        {item.name}
                      </div>
                      <div className="text-xs text-[#d99f54]">{item.body}</div>
                      <div className="text-xs text-[#b8a999]">{item.trim}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ACT V: COMMISSION ORDER */}
        <section
          id="valdoro-order"
          className="flex min-h-screen items-center py-28 pb-36"
        >
          <div className="mx-auto w-full max-w-2xl rounded-3xl border border-[#d99f54]/26 bg-[#0d0b0a]/86 p-7 sm:p-11 backdrop-blur-md">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fdf9f3] sm:text-5xl">
              {copy.order.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#dbd0c4]">
              {copy.order.body}
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-[#d99f54]/40 bg-[#d99f54]/12 p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-[#fdf9f3]">
                  <Check className="h-5 w-5 text-[#d99f54]" />
                  <h3 className="text-lg font-semibold">
                    {copy.order.confirmedTitle}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#e3d7ca]">
                  {copy.order.confirmedBody}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="cursor-pointer rounded-full border border-[#d99f54]/50 px-5 py-2 text-xs font-medium text-[#fdf9f3] hover:bg-[#d99f54]/20"
                >
                  {copy.order.resetAction}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#c4b4a2]">
                      {copy.order.nameLabel}
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={copy.order.namePlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-[#fdf9f3] placeholder:text-[#7a6d60] focus:border-[#d99f54] focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#c4b4a2]">
                      {copy.order.emailLabel}
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={copy.order.emailPlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-[#fdf9f3] placeholder:text-[#7a6d60] focus:border-[#d99f54] focus:outline-none"
                      dir="ltr"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs text-[#c4b4a2]">
                    {copy.order.editionLabel}
                  </span>
                  <select
                    value={selectedEdition}
                    onChange={(e) => setEdition(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#171412] px-4 py-3 text-sm text-[#fdf9f3] focus:border-[#d99f54] focus:outline-none"
                  >
                    {copy.order.editions.map((ed) => (
                      <option key={ed} value={ed}>
                        {ed}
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
                  className="w-full cursor-pointer rounded-full bg-[#d99f54] px-6 py-3.5 text-sm font-semibold text-[#0d0b0a] transition hover:bg-[#eab56d]"
                >
                  {copy.order.submit}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
