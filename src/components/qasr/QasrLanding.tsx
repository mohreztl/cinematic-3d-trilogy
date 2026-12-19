"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Check, Compass, Sun, Layers } from "lucide-react";
import {
  QASR_CONTENT,
  type StoneFinishId,
  type SunPresetId,
} from "@/i18n/qasr";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useScrollChoreography } from "@/lib/scrollProgress";
import { TopNav } from "@/components/shared/TopNav";
import { ChapterRail } from "@/components/shared/ChapterRail";
import { QasrCanvas } from "@/components/qasr/QasrCanvas";
import { cn } from "@/lib/cn";

const SUN_ORDER: SunPresetId[] = ["dawn", "zenith", "golden", "twilight"];
const STONE_ORDER: StoneFinishId[] = ["travertine", "sandstone", "obsidian"];

export function QasrLanding() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = QASR_CONTENT[locale];

  const [sunPreset, setSunPreset] = useState<SunPresetId>("golden");
  const [stoneFinish, setStoneFinish] = useState<StoneFinishId>("travertine");

  // Consultation form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [region, setRegion] = useState("");
  const [brief, setBrief] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const sectionIds = useMemo(() => copy.chapters.map((c) => c.id), [copy.chapters]);
  const { progressRef, activeIndex, scrollToSection } =
    useScrollChoreography(sectionIds);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes("@")) {
      setError(copy.consultation.validationError);
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const selectedRegion = region || copy.consultation.regions[0];

  return (
    <div className="theme-qasr relative min-h-screen font-sans-body text-[#f5ede0]">
      <QasrCanvas
        scrollProgressRef={progressRef}
        sunPreset={sunPreset}
        stoneFinish={stoneFinish}
        dir={dir}
      />

      {/* Atmospheric gradient scrim that keeps the 3D sanctuary clear on the opposite side */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(23,18,13,0.48) 0%, rgba(23,18,13,0.12) 40%, rgba(23,18,13,0.62) 100%)",
        }}
      />

      <TopNav
        brand={copy.brand}
        world="qasr"
        ctaLabel={copy.hero.primaryCta}
        ctaHref="#qasr-consult"
        accentClass="border-[#d4a15a]/50 bg-[#d4a15a]/14 text-[#fbf5ea] hover:bg-[#d4a15a] hover:text-[#17120d]"
      />

      <ChapterRail
        chapters={copy.chapters}
        activeIndex={activeIndex}
        accentColor="#d4a15a"
        onSelect={scrollToSection}
      />

      {/* Live 3D Solar & Quarry HUD docked cleanly at bottom */}
      <div className="fixed inset-x-0 bottom-4 z-30 flex justify-center px-3 pointer-events-none">
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 sm:gap-4 rounded-2xl sm:rounded-full border border-[#d4a15a]/25 bg-[#17120d]/82 px-3.5 py-2 backdrop-blur-md shadow-[0_14px_40px_rgba(0,0,0,0.45)]">
          <div className="flex items-center gap-1.5">
            <Sun className="h-3.5 w-3.5 text-[#d4a15a] shrink-0" aria-hidden="true" />
            <span className="hidden md:inline text-[11px] text-[#cbbba3]">
              {copy.hud.sunLabel}
            </span>
            <div className="flex items-center gap-1">
              {SUN_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSunPreset(id)}
                  aria-pressed={sunPreset === id}
                  className={cn(
                    "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                    sunPreset === id
                      ? "bg-[#d4a15a] text-[#17120d]"
                      : "text-[#e5d8c5]/80 hover:bg-white/10",
                  )}
                >
                  {copy.hud.sunPresets[id]}
                </button>
              ))}
            </div>
          </div>

          <span className="hidden h-4 w-px bg-[#d4a15a]/25 sm:block" aria-hidden="true" />

          <div className="flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-[#d4a15a] shrink-0" aria-hidden="true" />
            <span className="hidden md:inline text-[11px] text-[#cbbba3]">
              {copy.hud.stoneLabel}
            </span>
            <div className="flex items-center gap-1">
              {STONE_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setStoneFinish(id)}
                  aria-pressed={stoneFinish === id}
                  className={cn(
                    "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                    stoneFinish === id
                      ? "bg-[#efe5d5] text-[#17120d]"
                      : "text-[#e5d8c5]/80 hover:bg-white/10",
                  )}
                >
                  {copy.hud.stoneFinishes[id]}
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
          id="qasr-hero"
          className="flex min-h-screen flex-col justify-end pb-28 pt-28 sm:pb-28"
        >
          <div className="max-w-lg rounded-3xl border border-[#d4a15a]/22 bg-[#17120d]/58 p-6 sm:p-9 backdrop-blur-md">
            <h1 className="font-serif-editorial display-leading text-4xl font-semibold text-[#fdf8f0] sm:text-[3.25rem]">
              {copy.hero.headline}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#dfd3c0] sm:text-base">
              {copy.hero.lead}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#qasr-consult"
                className="inline-flex items-center justify-center rounded-full bg-[#d4a15a] px-6 py-2.5 text-sm font-semibold text-[#17120d] transition hover:bg-[#e5b772]"
              >
                {copy.hero.primaryCta}
              </a>
              <a
                href="#qasr-geometry"
                className="inline-flex items-center justify-center rounded-full border border-[#e7d8c1]/30 px-5 py-2.5 text-sm font-medium text-[#f5ede0] transition hover:border-[#d4a15a] hover:bg-[#d4a15a]/10"
              >
                {copy.hero.secondaryCta}
              </a>
            </div>
            <p className="mt-6 flex items-center gap-2 font-mono-telemetry text-xs text-[#cbb89d]">
              <Compass className="h-3.5 w-3.5 text-[#d4a15a] shrink-0" aria-hidden="true" />
              <bdi dir="ltr">{copy.hero.coordinates}</bdi>
            </p>
          </div>
        </section>

        {/* ACT II: PARAMETRIC SOLAR VAULT */}
        <section
          id="qasr-geometry"
          className="flex min-h-screen items-center py-24"
        >
          <div className="ms-auto max-w-xl rounded-3xl border border-[#d4a15a]/22 bg-[#17120d]/72 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fdf8f0] sm:text-5xl">
              {copy.geometry.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#ddd0bc]">
              {copy.geometry.body}
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[#d4a15a]/20 pt-6">
              {copy.geometry.specs.map((spec) => (
                <div key={spec.label} className="space-y-1">
                  <dt className="text-xs text-[#bfa98a]">{spec.label}</dt>
                  <dd className="font-mono-telemetry text-xl font-medium text-[#f7ebd6]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ACT III: MATERIALITY & INTERACTIVE QUARRY SELECTOR */}
        <section
          id="qasr-material"
          className="flex min-h-screen items-center py-24"
        >
          <div className="max-w-xl rounded-3xl border border-[#d4a15a]/22 bg-[#17120d]/74 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fdf8f0] sm:text-5xl">
              {copy.materiality.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#ddd0bc]">
              {copy.materiality.body}
            </p>

            <div className="mt-7 space-y-3">
              {STONE_ORDER.map((id) => {
                const item = copy.materiality.finishes[id];
                const active = stoneFinish === id;
                const swatch =
                  id === "travertine"
                    ? "#e6dac6"
                    : id === "sandstone"
                      ? "#c98b5b"
                      : "#3b3836";

                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setStoneFinish(id)}
                    aria-pressed={active}
                    className={cn(
                      "flex w-full cursor-pointer items-start gap-4 rounded-2xl border p-4 text-start transition-all",
                      active
                        ? "border-[#d4a15a] bg-[#d4a15a]/14"
                        : "border-white/12 bg-black/25 hover:border-white/25",
                    )}
                  >
                    <span
                      className="mt-1 h-6 w-6 shrink-0 rounded-full border border-white/30"
                      style={{ backgroundColor: swatch }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-[#fdf8f0]">
                          {item.name}
                        </span>
                        <span className="text-xs text-[#d4a15a]">{item.origin}</span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#d3c5b0]">
                        {item.note}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ACT IV: SELECTED COMMISSIONS MONOGRAPH */}
        <section
          id="qasr-works"
          className="flex min-h-screen items-center py-24"
        >
          <div className="w-full rounded-3xl border border-[#d4a15a]/20 bg-[#17120d]/76 p-7 sm:p-10 backdrop-blur-md">
            <div className="max-w-2xl">
              <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fdf8f0] sm:text-5xl">
                {copy.commissions.heading}
              </h2>
              <p className="mt-4 text-base text-[#d5c8b4]">
                {copy.commissions.lead}
              </p>
            </div>

            <div className="mt-8 divide-y divide-[#d4a15a]/18 border-y border-[#d4a15a]/18">
              {copy.commissions.items.map((item) => {
                const isLit = sunPreset === item.sunPreset;
                return (
                  <article
                    key={item.id}
                    className="grid grid-cols-1 gap-4 py-6 md:grid-cols-12 md:items-center"
                  >
                    <div className="md:col-span-4">
                      <h3 className="font-serif-editorial text-2xl font-semibold text-[#fdf8f0]">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#d4a15a]">
                        {item.location}
                      </p>
                    </div>
                    <p className="text-sm leading-relaxed text-[#d4c6b2] md:col-span-5">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between gap-4 md:col-span-3 md:flex-col md:items-end">
                      <div className="font-mono-telemetry text-xs text-[#cbb89d]">
                        {item.area} · {item.year}
                      </div>
                      <button
                        type="button"
                        onClick={() => setSunPreset(item.sunPreset)}
                        className={cn(
                          "cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition-colors",
                          isLit
                            ? "border-[#d4a15a] bg-[#d4a15a] text-[#17120d]"
                            : "border-[#d4a15a]/40 text-[#f5ede0] hover:bg-[#d4a15a]/15",
                        )}
                      >
                        {copy.commissions.inspectLight}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ACT V: PRIVATE COMMISSION CONSULTATION */}
        <section
          id="qasr-consult"
          className="flex min-h-screen items-center py-28 pb-36"
        >
          <div className="mx-auto w-full max-w-2xl rounded-3xl border border-[#d4a15a]/25 bg-[#17120d]/82 p-7 sm:p-11 backdrop-blur-md">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fdf8f0] sm:text-5xl">
              {copy.consultation.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#d6c9b5]">
              {copy.consultation.body}
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-[#d4a15a]/40 bg-[#d4a15a]/12 p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-[#f7ebd6]">
                  <Check className="h-5 w-5 text-[#d4a15a]" />
                  <h3 className="text-lg font-semibold">
                    {copy.consultation.confirmedTitle}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#dfd2be]">
                  {copy.consultation.confirmedBody}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setBrief("");
                  }}
                  className="cursor-pointer rounded-full border border-[#d4a15a]/50 px-5 py-2 text-xs font-medium text-[#fdf8f0] hover:bg-[#d4a15a]/18"
                >
                  {copy.consultation.resetAction}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#cbb89d]">
                      {copy.consultation.nameLabel}
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={copy.consultation.namePlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-black/35 px-4 py-3 text-sm text-[#fdf8f0] placeholder:text-[#8f8272] focus:border-[#d4a15a] focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#cbb89d]">
                      {copy.consultation.emailLabel}
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={copy.consultation.emailPlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-black/35 px-4 py-3 text-sm text-[#fdf8f0] placeholder:text-[#8f8272] focus:border-[#d4a15a] focus:outline-none"
                      dir="ltr"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs text-[#cbb89d]">
                    {copy.consultation.regionLabel}
                  </span>
                  <select
                    value={selectedRegion}
                    onChange={(e) => setRegion(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#1c1610] px-4 py-3 text-sm text-[#fdf8f0] focus:border-[#d4a15a] focus:outline-none"
                  >
                    {copy.consultation.regions.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs text-[#cbb89d]">
                    {copy.consultation.briefLabel}
                  </span>
                  <textarea
                    rows={3}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder={copy.consultation.briefPlaceholder}
                    className="w-full rounded-xl border border-white/15 bg-black/35 px-4 py-3 text-sm text-[#fdf8f0] placeholder:text-[#8f8272] focus:border-[#d4a15a] focus:outline-none"
                  />
                </label>

                {error && (
                  <p role="alert" className="text-xs text-[#f29d7e]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-[#d4a15a] px-6 py-3.5 text-sm font-semibold text-[#17120d] transition hover:bg-[#e5b772]"
                >
                  {copy.consultation.submit}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
