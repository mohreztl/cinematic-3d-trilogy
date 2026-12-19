"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Check, Droplets, Lock, Sparkles, Unlock } from "lucide-react";
import { SORAIA_CONTENT, type ScentId } from "@/i18n/soraia";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useScrollChoreography } from "@/lib/scrollProgress";
import { TopNav } from "@/components/shared/TopNav";
import { ChapterRail } from "@/components/shared/ChapterRail";
import { SoraiaCanvas } from "@/components/soraia/SoraiaCanvas";
import { cn } from "@/lib/cn";

const SCENT_ORDER: ScentId[] = ["saffron", "rose", "frankincense"];

export function SoraiaLanding() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = SORAIA_CONTENT[locale];

  const [scentId, setScentId] = useState<ScentId>("saffron");
  const [capForcedOpen, setCapForcedOpen] = useState<boolean>(false);
  const [monogram, setMonogram] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const activeScent = copy.extraits.items[scentId];
  const sectionIds = useMemo(() => copy.chapters.map((c) => c.id), [copy.chapters]);
  const { progressRef, activeIndex, scrollToSection } =
    useScrollChoreography(sectionIds);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setError(copy.engraving.validationError);
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <div className="theme-soraia relative min-h-screen font-sans-body text-[#f6efe6]">
      <SoraiaCanvas
        scrollProgressRef={progressRef}
        scentId={scentId}
        capForcedOpen={capForcedOpen}
        monogram={monogram}
        dir={dir}
      />

      {/* Velvet atmospheric vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(14,9,13,0.46) 0%, rgba(14,9,13,0.08) 44%, rgba(14,9,13,0.68) 100%)",
        }}
      />

      <TopNav
        brand={copy.brand}
        world="soraia"
        ctaLabel={copy.hero.primaryCta}
        ctaHref="#soraia-engrave"
        accentClass="border-[#e39a3b]/50 bg-[#e39a3b]/14 text-[#fbf4eb] hover:bg-[#e39a3b] hover:text-[#140b12]"
      />

      <ChapterRail
        chapters={copy.chapters}
        activeIndex={activeIndex}
        accentColor={activeScent.accentHex}
        onSelect={scrollToSection}
      />

      {/* Live Extrait & Magnetic Cap HUD */}
      <div className="fixed inset-x-0 bottom-4 z-30 flex justify-center px-3 pointer-events-none">
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 sm:gap-4 rounded-2xl sm:rounded-full border border-[#e39a3b]/25 bg-[#120a11]/84 px-3.5 py-2 backdrop-blur-md shadow-[0_14px_40px_rgba(0,0,0,0.5)]">
          <div className="flex items-center gap-1.5">
            <Droplets
              className="h-3.5 w-3.5 shrink-0"
              style={{ color: activeScent.accentHex }}
              aria-hidden="true"
            />
            <span className="hidden md:inline text-[11px] text-[#cbb8c2]">
              {copy.hud.scentLabel}
            </span>
            <div className="flex items-center gap-1">
              {SCENT_ORDER.map((id) => {
                const item = copy.extraits.items[id];
                const active = scentId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setScentId(id)}
                    aria-pressed={active}
                    className={cn(
                      "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                      active
                        ? "text-[#140b12]"
                        : "text-[#e7dae0]/80 hover:bg-white/10",
                    )}
                    style={
                      active ? { backgroundColor: item.accentHex } : undefined
                    }
                  >
                    {item.code} · {item.name.split(" ")[0]}
                  </button>
                );
              })}
            </div>
          </div>

          <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />

          <button
            type="button"
            onClick={() => setCapForcedOpen((prev) => !prev)}
            aria-pressed={capForcedOpen}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition-colors",
              capForcedOpen
                ? "border-[#e39a3b] bg-[#e39a3b]/20 text-[#fdf6ec]"
                : "border-white/15 text-[#dfd1d8] hover:border-white/30",
            )}
          >
            {capForcedOpen ? (
              <Unlock className="h-3 w-3 text-[#e39a3b]" aria-hidden="true" />
            ) : (
              <Lock className="h-3 w-3 opacity-70" aria-hidden="true" />
            )}
            <span>
              {capForcedOpen ? copy.hud.capOpen : copy.hud.capClosed}
            </span>
          </button>
        </div>
      </div>

      {/* Scroll Narrative — 5 Cinematic Acts */}
      <main className="relative z-20 mx-auto max-w-7xl px-5 sm:px-8">
        {/* ACT I: HERO */}
        <section
          id="soraia-hero"
          className="flex min-h-screen flex-col justify-end pb-28 pt-28 sm:pb-28"
        >
          <div className="max-w-lg rounded-3xl border border-[#e39a3b]/22 bg-[#120a11]/62 p-6 sm:p-9 backdrop-blur-md">
            <p className="text-xs text-[#e5c58e]">{copy.hero.editionBadge}</p>
            <h1 className="mt-3 font-serif-editorial display-leading text-4xl font-semibold text-[#fdf8f2] sm:text-[3.25rem]">
              {copy.hero.headline}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#dfd2d8] sm:text-base">
              {copy.hero.lead}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#soraia-engrave"
                className="inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold text-[#140b12] transition hover:brightness-110"
                style={{ backgroundColor: activeScent.accentHex }}
              >
                {copy.hero.primaryCta}
              </a>
              <a
                href="#soraia-extraits"
                className="inline-flex items-center justify-center rounded-full border border-[#e8d9ce]/30 px-5 py-2.5 text-sm font-medium text-[#f6efe6] transition hover:border-[#e39a3b] hover:bg-[#e39a3b]/10"
              >
                {copy.hero.secondaryCta}
              </a>
            </div>
          </div>
        </section>

        {/* ACT II: THE UNCAPPING & OPTICAL CRYSTAL */}
        <section
          id="soraia-uncap"
          className="flex min-h-screen items-center py-24"
        >
          <div className="ms-auto max-w-xl rounded-3xl border border-[#e39a3b]/22 bg-[#120a11]/74 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fdf8f2] sm:text-5xl">
              {copy.uncapping.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#dfd2d8]">
              {copy.uncapping.body}
            </p>
            <dl className="mt-8 divide-y divide-white/12 border-y border-white/12">
              {copy.uncapping.pillars.map((pillar) => (
                <div
                  key={pillar.label}
                  className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <div>
                    <dt className="text-sm font-medium text-[#fdf8f2]">
                      {pillar.label}
                    </dt>
                    <p className="text-xs text-[#bfaebb]">{pillar.note}</p>
                  </div>
                  <dd
                    className="font-mono-telemetry text-xl font-medium shrink-0"
                    style={{ color: activeScent.accentHex }}
                  >
                    {pillar.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ACT III: THREE SIGNATURE EXTRAITS STUDIO */}
        <section
          id="soraia-extraits"
          className="flex min-h-screen items-center py-24"
        >
          <div className="max-w-2xl rounded-3xl border border-[#e39a3b]/24 bg-[#120a11]/78 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fdf8f2] sm:text-5xl">
              {copy.extraits.heading}
            </h2>
            <p className="mt-4 text-base text-[#d9cbd2]">{copy.extraits.lead}</p>

            {/* Extrait Selector Tabs */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {SCENT_ORDER.map((id) => {
                const item = copy.extraits.items[id];
                const active = scentId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setScentId(id)}
                    aria-pressed={active}
                    className={cn(
                      "cursor-pointer rounded-2xl border p-4 text-start transition-all",
                      active
                        ? "bg-white/10"
                        : "border-white/12 bg-black/25 hover:border-white/25",
                    )}
                    style={active ? { borderColor: item.accentHex } : undefined}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="font-mono-telemetry text-xs"
                        style={{ color: item.accentHex }}
                      >
                        {item.code}
                      </span>
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: item.liquidHex }}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2.5 text-sm font-semibold text-[#fdf8f2]">
                      {item.name}
                    </p>
                    <p className="mt-1 text-[11px] text-[#baaab3]">{item.origin}</p>
                  </button>
                );
              })}
            </div>

            {/* Active Olfactory Pyramid Panel */}
            <div className="mt-6 rounded-2xl border border-white/12 bg-black/35 p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif-editorial text-2xl font-semibold text-[#fdf8f2]">
                  {activeScent.name}
                </h3>
                <span
                  className="font-mono-telemetry text-sm"
                  style={{ color: activeScent.accentHex }}
                >
                  {activeScent.price}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#dfd2d8]">
                {activeScent.description}
              </p>

              <dl className="mt-5 space-y-3 border-t border-white/10 pt-4 text-xs">
                <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
                  <dt className="w-28 shrink-0 text-[#b7a5b0]">
                    {copy.extraits.topLabel}
                  </dt>
                  <dd className="text-[#f6efe6]">{activeScent.topNotes}</dd>
                </div>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
                  <dt className="w-28 shrink-0 text-[#b7a5b0]">
                    {copy.extraits.heartLabel}
                  </dt>
                  <dd className="text-[#f6efe6]">{activeScent.heartNotes}</dd>
                </div>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
                  <dt className="w-28 shrink-0 text-[#b7a5b0]">
                    {copy.extraits.baseLabel}
                  </dt>
                  <dd className="text-[#f6efe6]">{activeScent.baseNotes}</dd>
                </div>
              </dl>

              <div className="mt-5 flex flex-wrap gap-6 border-t border-white/10 pt-4 text-xs">
                <div>
                  <span className="text-[#b7a5b0]">{copy.extraits.longevityLabel}: </span>
                  <span className="font-medium text-[#fdf8f2]">
                    {activeScent.longevity}
                  </span>
                </div>
                <div>
                  <span className="text-[#b7a5b0]">{copy.extraits.sillageLabel}: </span>
                  <span className="font-medium text-[#fdf8f2]">
                    {activeScent.sillage}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ACT IV: DISTILLATION & MACERATION SEQUENCE */}
        <section
          id="soraia-alchemy"
          className="flex min-h-screen items-center py-24"
        >
          <div className="ms-auto max-w-2xl rounded-3xl border border-[#e39a3b]/20 bg-[#120a11]/78 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fdf8f2] sm:text-5xl">
              {copy.alchemy.heading}
            </h2>

            <ol className="mt-8 divide-y divide-white/12 border-y border-white/12">
              {copy.alchemy.steps.map((step) => (
                <li
                  key={step.index}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline"
                >
                  <span
                    className="font-mono-telemetry text-xs sm:col-span-2"
                    style={{ color: activeScent.accentHex }}
                  >
                    {step.index}
                  </span>
                  <div className="sm:col-span-7">
                    <h3 className="text-base font-semibold text-[#fdf8f2]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#cbbbc4]">
                      {step.detail}
                    </p>
                  </div>
                  <span className="font-mono-telemetry text-xs text-[#e5c58e] sm:col-span-3 sm:text-end">
                    {step.duration}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ACT V: LIVE 3D PLAQUE ENGRAVING & ACQUISITION */}
        <section
          id="soraia-engrave"
          className="flex min-h-screen items-center py-28 pb-36"
        >
          <div className="max-w-xl rounded-3xl border border-[#e39a3b]/26 bg-[#120a11]/84 p-7 sm:p-10 backdrop-blur-md">
            <div className="flex items-center gap-2 text-xs text-[#e5c58e]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {activeScent.code} · {activeScent.name}
              </span>
            </div>
            <h2 className="mt-2 font-serif-editorial display-leading text-3xl font-semibold text-[#fdf8f2] sm:text-5xl">
              {copy.engraving.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#dfd2d8]">
              {copy.engraving.body}
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-[#e39a3b]/40 bg-[#e39a3b]/12 p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-[#fdf8f2]">
                  <Check className="h-5 w-5 text-[#e39a3b]" />
                  <h3 className="text-lg font-semibold">
                    {copy.engraving.confirmedTitle}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#e6d7df]">
                  {copy.engraving.confirmedBody}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="cursor-pointer rounded-full border border-[#e39a3b]/50 px-5 py-2 text-xs font-medium text-[#fdf8f2] hover:bg-[#e39a3b]/18"
                >
                  {copy.engraving.resetAction}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                <label className="block space-y-1.5">
                  <span className="text-xs text-[#d6c5ce]">
                    {copy.engraving.monogramLabel}
                  </span>
                  <input
                    type="text"
                    maxLength={14}
                    value={monogram}
                    onChange={(e) => setMonogram(e.target.value)}
                    placeholder={copy.engraving.monogramPlaceholder}
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-base font-medium text-[#fdf8f2] placeholder:text-[#7c6a74] focus:border-[#e39a3b] focus:outline-none"
                  />
                  <span className="block text-[11px] text-[#b39fa9]">
                    {copy.engraving.monogramHelper}
                  </span>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs text-[#d6c5ce]">
                    {copy.engraving.emailLabel}
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={copy.engraving.emailPlaceholder}
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-[#fdf8f2] placeholder:text-[#7c6a74] focus:border-[#e39a3b] focus:outline-none"
                    dir="ltr"
                  />
                </label>

                {error && (
                  <p role="alert" className="text-xs text-[#ff939f]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-full px-6 py-3.5 text-sm font-semibold text-[#140b12] transition hover:brightness-110"
                  style={{ backgroundColor: activeScent.accentHex }}
                >
                  {copy.engraving.submit}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
