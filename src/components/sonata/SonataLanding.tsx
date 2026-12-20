"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Check, Layers, Music, Pause, Play } from "lucide-react";
import {
  SONATA_CONTENT,
  type LidModeId,
  type PianoFinishId,
} from "@/i18n/sonata";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useScrollChoreography } from "@/lib/scrollProgress";
import { TopNav } from "@/components/shared/TopNav";
import { ChapterRail } from "@/components/shared/ChapterRail";
import { SonataCanvas } from "@/components/sonata/SonataCanvas";
import { cn } from "@/lib/cn";

const LID_ORDER: LidModeId[] = ["concert", "chamber", "closed"];
const FINISH_ORDER: PianoFinishId[] = ["ebony", "ivory", "walnut"];

export function SonataLanding() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = SONATA_CONTENT[locale];

  const [lidMode, setLidMode] = useState<LidModeId>("concert");
  const [pianoFinish, setPianoFinish] = useState<PianoFinishId>("ebony");
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const sectionIds = useMemo(() => copy.chapters.map((c) => c.id), [copy.chapters]);
  const { progressRef, activeIndex, scrollToSection } =
    useScrollChoreography(sectionIds);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes("@")) {
      setError(copy.salon.validationError);
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const selectedCity = city || copy.salon.cities[0];

  return (
    <div className="theme-sonata relative min-h-screen font-sans-body text-[#f6f1e8]">
      <SonataCanvas
        scrollProgressRef={progressRef}
        lidMode={lidMode}
        pianoFinish={pianoFinish}
        isPlaying={isPlaying}
        dir={dir}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(9,8,10,0.46) 0%, rgba(9,8,10,0.06) 44%, rgba(9,8,10,0.72) 100%)",
        }}
      />

      <TopNav
        brand={copy.brand}
        world="sonata"
        ctaLabel={copy.hero.primaryCta}
        ctaHref="#sonata-salon"
        accentClass="border-[#d8ac60]/50 bg-[#d8ac60]/14 text-[#fbf6ed] hover:bg-[#d8ac60] hover:text-[#09080a]"
      />

      <ChapterRail
        chapters={copy.chapters}
        activeIndex={activeIndex}
        accentColor="#d8ac60"
        onSelect={scrollToSection}
      />

      {/* Live Lid, Finish & Arpeggio HUD */}
      <div className="fixed inset-x-0 bottom-4 z-30 flex justify-center px-3 pointer-events-none">
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 sm:gap-3.5 rounded-2xl sm:rounded-full border border-[#d8ac60]/25 bg-[#09080a]/86 px-3.5 py-2 backdrop-blur-md shadow-[0_14px_40px_rgba(0,0,0,0.55)]">
          <div className="flex items-center gap-1.5">
            <Music className="h-3.5 w-3.5 text-[#d8ac60] shrink-0" aria-hidden="true" />
            <div className="flex items-center gap-1">
              {LID_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setLidMode(id)}
                  aria-pressed={lidMode === id}
                  className={cn(
                    "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                    lidMode === id
                      ? "bg-[#d8ac60] text-[#09080a]"
                      : "text-[#e5dcd0]/80 hover:bg-white/10",
                  )}
                >
                  {copy.hud.lids[id]}
                </button>
              ))}
            </div>
          </div>

          <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />

          <div className="flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-[#d8ac60] shrink-0" aria-hidden="true" />
            <div className="flex items-center gap-1">
              {FINISH_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPianoFinish(id)}
                  aria-pressed={pianoFinish === id}
                  className={cn(
                    "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                    pianoFinish === id
                      ? "bg-[#f3ece2] text-[#09080a]"
                      : "text-[#e5dcd0]/80 hover:bg-white/10",
                  )}
                >
                  {copy.hud.finishes[id]}
                </button>
              ))}
            </div>
          </div>

          <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />

          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-pressed={isPlaying}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/18 px-3 py-1 text-[11px] font-medium text-[#f6f1e8] hover:border-[#d8ac60]"
          >
            {isPlaying ? (
              <Pause className="h-3 w-3 text-[#d8ac60]" aria-hidden="true" />
            ) : (
              <Play className="h-3 w-3 text-[#d8ac60]" aria-hidden="true" />
            )}
            <span>{isPlaying ? copy.hud.playOn : copy.hud.playOff}</span>
          </button>
        </div>
      </div>

      {/* 5-Act Scroll Narrative */}
      <main className="relative z-20 mx-auto max-w-7xl px-5 sm:px-8">
        <section
          id="sonata-hero"
          className="flex min-h-screen flex-col justify-end pb-28 pt-28 sm:pb-28"
        >
          <div className="max-w-lg rounded-3xl border border-[#d8ac60]/22 bg-[#09080a]/66 p-6 sm:p-9 backdrop-blur-md">
            <p className="font-mono-telemetry text-xs text-[#d8ac60]">
              {copy.modelCode}
            </p>
            <h1 className="mt-3 font-serif-editorial display-leading text-4xl font-semibold text-[#fdfaf4] sm:text-[3.25rem]">
              {copy.hero.headline}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#dcd3c7] sm:text-base">
              {copy.hero.lead}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#sonata-salon"
                className="inline-flex items-center justify-center rounded-full bg-[#d8ac60] px-6 py-2.5 text-sm font-semibold text-[#09080a] transition hover:bg-[#e8bf76]"
              >
                {copy.hero.primaryCta}
              </a>
              <a
                href="#sonata-harp"
                className="inline-flex items-center justify-center rounded-full border border-[#e7dece]/30 px-5 py-2.5 text-sm font-medium text-[#f6f1e8] transition hover:border-[#d8ac60] hover:bg-[#d8ac60]/10"
              >
                {copy.hero.secondaryCta}
              </a>
            </div>
            <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-white/12 pt-5 sm:grid-cols-4">
              {copy.hero.specs.map((item) => (
                <div key={item.label} className="space-y-1">
                  <dt className="text-[11px] text-[#b4aa9c]">{item.label}</dt>
                  <dd className="font-mono-telemetry text-sm font-medium text-[#fdfaf4]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section
          id="sonata-harp"
          className="flex min-h-screen items-center py-24"
        >
          <div className="ms-auto max-w-xl rounded-3xl border border-[#d8ac60]/22 bg-[#09080a]/78 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fdfaf4] sm:text-5xl">
              {copy.harp.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#dcd3c7]">
              {copy.harp.body}
            </p>
            <dl className="mt-8 divide-y divide-white/12 border-y border-white/12">
              {copy.harp.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <div className="max-w-sm">
                    <dt className="text-sm font-semibold text-[#fdfaf4]">
                      {m.label}
                    </dt>
                    <p className="text-xs text-[#b8afa2]">{m.note}</p>
                  </div>
                  <dd className="font-mono-telemetry text-sm font-medium text-[#d8ac60] shrink-0">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section
          id="sonata-action"
          className="flex min-h-screen items-center py-24"
        >
          <div className="max-w-xl rounded-3xl border border-[#d8ac60]/24 bg-[#09080a]/82 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fdfaf4] sm:text-5xl">
              {copy.action.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#dcd3c7]">
              {copy.action.body}
            </p>
            <div className="mt-7 space-y-3">
              {LID_ORDER.map((id) => {
                const item = copy.action.lidCards[id];
                const active = lidMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setLidMode(id)}
                    aria-pressed={active}
                    className={cn(
                      "w-full cursor-pointer rounded-2xl border p-4 text-start transition-all",
                      active
                        ? "border-[#d8ac60] bg-[#d8ac60]/14"
                        : "border-white/12 bg-black/30 hover:border-white/25",
                    )}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-[#fdfaf4]">
                        {item.title}
                      </span>
                      <span className="font-mono-telemetry text-xs text-[#d8ac60]">
                        {item.angle}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#d1c8bc]">
                      {item.note}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="sonata-finish"
          className="flex min-h-screen items-center py-24"
        >
          <div className="ms-auto max-w-xl rounded-3xl border border-[#d8ac60]/22 bg-[#09080a]/80 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fdfaf4] sm:text-5xl">
              {copy.lacquer.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#dcd3c7]">
              {copy.lacquer.body}
            </p>
            <div className="mt-7 space-y-3">
              {FINISH_ORDER.map((id) => {
                const item = copy.lacquer.finishes[id];
                const active = pianoFinish === id;
                const swatch =
                  id === "ebony"
                    ? "#101013"
                    : id === "ivory"
                      ? "#eee8dc"
                      : "#6b4328";
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPianoFinish(id)}
                    aria-pressed={active}
                    className={cn(
                      "flex w-full cursor-pointer items-start gap-4 rounded-2xl border p-4 text-start transition-all",
                      active
                        ? "border-[#d8ac60] bg-[#d8ac60]/14"
                        : "border-white/12 bg-black/30 hover:border-white/25",
                    )}
                  >
                    <span
                      className="mt-1 h-6 w-6 shrink-0 rounded-full border border-white/35"
                      style={{ backgroundColor: swatch }}
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <div className="text-sm font-semibold text-[#fdfaf4]">
                        {item.name}
                      </div>
                      <div className="text-xs text-[#d8ac60]">{item.coat}</div>
                      <div className="text-xs text-[#b8afa2]">{item.wood}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="sonata-salon"
          className="flex min-h-screen items-center py-28 pb-36"
        >
          <div className="mx-auto w-full max-w-2xl rounded-3xl border border-[#d8ac60]/26 bg-[#09080a]/86 p-7 sm:p-11 backdrop-blur-md">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fdfaf4] sm:text-5xl">
              {copy.salon.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#dcd3c7]">
              {copy.salon.body}
            </p>
            {submitted ? (
              <div className="mt-8 rounded-2xl border border-[#d8ac60]/40 bg-[#d8ac60]/12 p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-[#fdfaf4]">
                  <Check className="h-5 w-5 text-[#d8ac60]" />
                  <h3 className="text-lg font-semibold">
                    {copy.salon.confirmedTitle}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#e5dcd0]">
                  {copy.salon.confirmedBody}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="cursor-pointer rounded-full border border-[#d8ac60]/50 px-5 py-2 text-xs font-medium text-[#fdfaf4] hover:bg-[#d8ac60]/20"
                >
                  {copy.salon.resetAction}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#c2b8aa]">
                      {copy.salon.nameLabel}
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={copy.salon.namePlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-[#fdfaf4] placeholder:text-[#756d63] focus:border-[#d8ac60] focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#c2b8aa]">
                      {copy.salon.emailLabel}
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={copy.salon.emailPlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-[#fdfaf4] placeholder:text-[#756d63] focus:border-[#d8ac60] focus:outline-none"
                      dir="ltr"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs text-[#c2b8aa]">
                    {copy.salon.cityLabel}
                  </span>
                  <select
                    value={selectedCity}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#151316] px-4 py-3 text-sm text-[#fdfaf4] focus:border-[#d8ac60] focus:outline-none"
                  >
                    {copy.salon.cities.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>

                {error && (
                  <p role="alert" className="text-xs text-[#ff9782]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-[#d8ac60] px-6 py-3.5 text-sm font-semibold text-[#09080a] transition hover:bg-[#e8bf76]"
                >
                  {copy.salon.submit}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
