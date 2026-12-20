"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Check, Cpu, Flame, Layers } from "lucide-react";
import {
  KAZE_CONTENT,
  type NacelleViewId,
  type ThrottleId,
} from "@/i18n/kaze";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useScrollChoreography } from "@/lib/scrollProgress";
import { TopNav } from "@/components/shared/TopNav";
import { ChapterRail } from "@/components/shared/ChapterRail";
import { KazeCanvas } from "@/components/kaze/KazeCanvas";
import { cn } from "@/lib/cn";

const VIEW_ORDER: NacelleViewId[] = ["assembled", "cutaway", "core"];
const THROTTLE_ORDER: ThrottleId[] = ["idle", "cruise", "afterburn"];

export function KazeLanding() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = KAZE_CONTENT[locale];

  const [nacelleView, setNacelleView] = useState<NacelleViewId>("cutaway");
  const [throttle, setThrottle] = useState<ThrottleId>("cruise");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [program, setProgram] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const sectionIds = useMemo(() => copy.chapters.map((c) => c.id), [copy.chapters]);
  const { progressRef, activeIndex, scrollToSection } =
    useScrollChoreography(sectionIds);

  const activeTelemetry = copy.core.telemetry[throttle];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes("@")) {
      setError(copy.briefing.validationError);
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const selectedProgram = program || copy.briefing.programs[0];

  return (
    <div className="theme-kaze relative min-h-screen font-sans-marine text-[#e9f1fa]">
      <KazeCanvas
        scrollProgressRef={progressRef}
        nacelleView={nacelleView}
        throttle={throttle}
        dir={dir}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,11,16,0.46) 0%, rgba(8,11,16,0.06) 44%, rgba(8,11,16,0.72) 100%)",
        }}
      />

      <TopNav
        brand={copy.brand}
        world="kaze"
        ctaLabel={copy.hero.primaryCta}
        ctaHref="#kaze-brief"
        accentClass="border-[#4da6ff]/50 bg-[#4da6ff]/14 text-[#eff7ff] hover:bg-[#4da6ff] hover:text-[#080b10]"
      />

      <ChapterRail
        chapters={copy.chapters}
        activeIndex={activeIndex}
        accentColor="#4da6ff"
        onSelect={scrollToSection}
      />

      {/* Live Cutaway & Throttle HUD */}
      <div className="fixed inset-x-0 bottom-4 z-30 flex justify-center px-3 pointer-events-none">
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 sm:gap-4 rounded-2xl sm:rounded-full border border-[#4da6ff]/25 bg-[#080b10]/86 px-3.5 py-2 backdrop-blur-md shadow-[0_14px_40px_rgba(0,0,0,0.55)]">
          <div className="flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-[#4da6ff] shrink-0" aria-hidden="true" />
            <span className="hidden md:inline text-[11px] text-[#9eb2c9]">
              {copy.hud.viewLabel}
            </span>
            <div className="flex items-center gap-1">
              {VIEW_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setNacelleView(id)}
                  aria-pressed={nacelleView === id}
                  className={cn(
                    "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                    nacelleView === id
                      ? "bg-[#4da6ff] text-[#080b10]"
                      : "text-[#cfdef0]/80 hover:bg-white/10",
                  )}
                >
                  {copy.hud.views[id]}
                </button>
              ))}
            </div>
          </div>

          <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />

          <div className="flex items-center gap-1.5">
            <Flame className="h-3.5 w-3.5 text-[#ff8a3d] shrink-0" aria-hidden="true" />
            <div className="flex items-center gap-1">
              {THROTTLE_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setThrottle(id)}
                  aria-pressed={throttle === id}
                  className={cn(
                    "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                    throttle === id
                      ? id === "afterburn"
                        ? "bg-[#ff8a3d] text-[#080b10]"
                        : "bg-[#e8f2fc] text-[#080b10]"
                      : "text-[#cfdef0]/80 hover:bg-white/10",
                  )}
                >
                  {copy.hud.throttles[id]}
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
          id="kaze-hero"
          className="flex min-h-screen flex-col justify-end pb-28 pt-28 sm:pb-28"
        >
          <div className="max-w-lg rounded-3xl border border-[#4da6ff]/22 bg-[#080b10]/66 p-6 sm:p-9 backdrop-blur-md">
            <p className="font-mono-telemetry text-xs text-[#4da6ff]">
              {copy.modelCode}
            </p>
            <h1 className="mt-3 font-display-marine marine-leading text-4xl font-bold text-[#f3f8fe] sm:text-5xl">
              {copy.hero.headline}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#bfd0e2] sm:text-base">
              {copy.hero.lead}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#kaze-brief"
                className="inline-flex items-center justify-center rounded-full bg-[#4da6ff] px-6 py-2.5 text-sm font-semibold text-[#080b10] transition hover:bg-[#70b8ff]"
              >
                {copy.hero.primaryCta}
              </a>
              <button
                type="button"
                onClick={() => setNacelleView("core")}
                className="inline-flex cursor-pointer items-center justify-center rounded-full border border-white/25 px-5 py-2.5 text-sm font-medium text-[#e9f1fa] transition hover:border-[#4da6ff] hover:bg-[#4da6ff]/10"
              >
                {copy.hero.secondaryCta}
              </button>
            </div>
            <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-white/12 pt-5 sm:grid-cols-4">
              {copy.hero.specs.map((item) => (
                <div key={item.label} className="space-y-1">
                  <dt className="text-[11px] text-[#8ea4bc]">{item.label}</dt>
                  <dd className="font-mono-telemetry text-sm font-medium text-[#f3f8fe]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ACT II: 24 TITANIUM BLADES */}
        <section id="kaze-fan" className="flex min-h-screen items-center py-24">
          <div className="ms-auto max-w-xl rounded-3xl border border-[#4da6ff]/22 bg-[#080b10]/78 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-display-marine marine-leading text-3xl font-bold text-[#f3f8fe] sm:text-5xl">
              {copy.fan.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#bfd0e2]">
              {copy.fan.body}
            </p>
            <dl className="mt-8 divide-y divide-white/12 border-y border-white/12">
              {copy.fan.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <div className="max-w-sm">
                    <dt className="text-sm font-semibold text-[#f3f8fe]">
                      {m.label}
                    </dt>
                    <p className="text-xs text-[#98aec6]">{m.note}</p>
                  </div>
                  <dd className="font-mono-telemetry text-sm font-medium text-[#4da6ff] shrink-0">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ACT III: LIVE CORE & THROTTLE TELEMETRY */}
        <section id="kaze-core" className="flex min-h-screen items-center py-24">
          <div className="max-w-xl rounded-3xl border border-[#ff8a3d]/26 bg-[#080b10]/82 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-display-marine marine-leading text-3xl font-bold text-[#f3f8fe] sm:text-5xl">
              {copy.core.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#bfd0e2]">
              {copy.core.body}
            </p>

            <div className="mt-6 grid grid-cols-3 gap-2">
              {THROTTLE_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setThrottle(id)}
                  aria-pressed={throttle === id}
                  className={cn(
                    "cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-medium transition-all",
                    throttle === id
                      ? id === "afterburn"
                        ? "border-[#ff8a3d] bg-[#ff8a3d] text-[#080b10]"
                        : "border-[#4da6ff] bg-[#4da6ff] text-[#080b10]"
                      : "border-white/14 bg-black/35 text-[#d7e5f4] hover:border-white/30",
                  )}
                >
                  {copy.hud.throttles[id]}
                </button>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-white/12 bg-black/40 p-5">
              <dl className="grid grid-cols-3 gap-3">
                <div>
                  <dt className="text-[11px] text-[#8ea4bc]">
                    {copy.core.rpmLabel}
                  </dt>
                  <dd className="mt-1 font-mono-telemetry text-base sm:text-lg font-semibold text-[#4da6ff]">
                    {activeTelemetry.rpm}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#8ea4bc]">
                    {copy.core.thrustLabel}
                  </dt>
                  <dd className="mt-1 font-mono-telemetry text-base sm:text-lg font-semibold text-[#f3f8fe]">
                    {activeTelemetry.thrust}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#8ea4bc]">
                    {copy.core.egtLabel}
                  </dt>
                  <dd className="mt-1 font-mono-telemetry text-base sm:text-lg font-semibold text-[#ff9f5a]">
                    {activeTelemetry.egt}
                  </dd>
                </div>
              </dl>
              <p className="mt-4 flex items-start gap-2 border-t border-white/10 pt-4 text-xs leading-relaxed text-[#cfe0f2]">
                <Cpu className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4da6ff]" aria-hidden="true" />
                <span>{activeTelemetry.note}</span>
              </p>
            </div>
          </div>
        </section>

        {/* ACT IV: VARIABLE EXHAUST NOZZLE */}
        <section
          id="kaze-nozzle"
          className="flex min-h-screen items-center py-24"
        >
          <div className="ms-auto max-w-xl rounded-3xl border border-[#4da6ff]/22 bg-[#080b10]/80 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-display-marine marine-leading text-3xl font-bold text-[#f3f8fe] sm:text-5xl">
              {copy.nozzle.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#bfd0e2]">
              {copy.nozzle.body}
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/12 pt-6">
              {copy.nozzle.specs.map((spec) => (
                <div key={spec.label} className="space-y-1">
                  <dt className="text-xs text-[#92a7bf]">{spec.label}</dt>
                  <dd className="font-mono-telemetry text-lg font-medium text-[#f3f8fe]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ACT V: TECHNICAL BRIEFING */}
        <section
          id="kaze-brief"
          className="flex min-h-screen items-center py-28 pb-36"
        >
          <div className="mx-auto w-full max-w-2xl rounded-3xl border border-[#4da6ff]/26 bg-[#080b10]/86 p-7 sm:p-11 backdrop-blur-md">
            <h2 className="font-display-marine marine-leading text-3xl font-bold text-[#f3f8fe] sm:text-5xl">
              {copy.briefing.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#bfd0e2]">
              {copy.briefing.body}
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-[#4da6ff]/40 bg-[#4da6ff]/12 p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-[#f3f8fe]">
                  <Check className="h-5 w-5 text-[#4da6ff]" />
                  <h3 className="text-lg font-semibold">
                    {copy.briefing.confirmedTitle}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#d4e5f7]">
                  {copy.briefing.confirmedBody}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="cursor-pointer rounded-full border border-[#4da6ff]/50 px-5 py-2 text-xs font-medium text-[#f3f8fe] hover:bg-[#4da6ff]/20"
                >
                  {copy.briefing.resetAction}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#9eb2c9]">
                      {copy.briefing.nameLabel}
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={copy.briefing.namePlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-[#f3f8fe] placeholder:text-[#607387] focus:border-[#4da6ff] focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#9eb2c9]">
                      {copy.briefing.emailLabel}
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={copy.briefing.emailPlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-[#f3f8fe] placeholder:text-[#607387] focus:border-[#4da6ff] focus:outline-none"
                      dir="ltr"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs text-[#9eb2c9]">
                    {copy.briefing.programLabel}
                  </span>
                  <select
                    value={selectedProgram}
                    onChange={(e) => setProgram(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#101620] px-4 py-3 text-sm text-[#f3f8fe] focus:border-[#4da6ff] focus:outline-none"
                  >
                    {copy.briefing.programs.map((p) => (
                      <option key={p} value={p}>
                        {p}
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
                  className="w-full cursor-pointer rounded-full bg-[#4da6ff] px-6 py-3.5 text-sm font-semibold text-[#080b10] transition hover:bg-[#70b8ff]"
                >
                  {copy.briefing.submit}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
