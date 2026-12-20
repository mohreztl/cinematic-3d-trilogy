"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Check, Compass, Orbit, Sparkles } from "lucide-react";
import {
  CELESTIA_CONTENT,
  type AlloyEditionId,
  type EpochModeId,
} from "@/i18n/celestia";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useScrollChoreography } from "@/lib/scrollProgress";
import { TopNav } from "@/components/shared/TopNav";
import { ChapterRail } from "@/components/shared/ChapterRail";
import { CelestiaCanvas } from "@/components/celestia/CelestiaCanvas";
import { cn } from "@/lib/cn";

const EPOCH_ORDER: EpochModeId[] = ["sidereal", "orbital", "equinox"];
const ALLOY_ORDER: AlloyEditionId[] = ["maragheh", "obsidianRose", "platinum"];

export function CelestiaLanding() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = CELESTIA_CONTENT[locale];

  const [epochMode, setEpochMode] = useState<EpochModeId>("sidereal");
  const [alloyEdition, setAlloyEdition] = useState<AlloyEditionId>("maragheh");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [latitude, setLatitude] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const sectionIds = useMemo(() => copy.chapters.map((c) => c.id), [copy.chapters]);
  const { progressRef, activeIndex, scrollToSection } =
    useScrollChoreography(sectionIds);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes("@")) {
      setError(copy.acquisition.validationError);
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const selectedLatitude = latitude || copy.acquisition.latitudes[0];

  return (
    <div className="theme-celestia relative min-h-screen font-sans-body text-[#f6efe4]">
      <CelestiaCanvas
        scrollProgressRef={progressRef}
        epochMode={epochMode}
        alloyEdition={alloyEdition}
        dir={dir}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(7,9,18,0.46) 0%, rgba(7,9,18,0.06) 44%, rgba(7,9,18,0.72) 100%)",
        }}
      />

      <TopNav
        brand={copy.brand}
        world="celestia"
        ctaLabel={copy.hero.primaryCta}
        ctaHref="#celestia-order"
        accentClass="border-[#dfb262]/50 bg-[#dfb262]/14 text-[#fbf5eb] hover:bg-[#dfb262] hover:text-[#070912]"
      />

      <ChapterRail
        chapters={copy.chapters}
        activeIndex={activeIndex}
        accentColor="#dfb262"
        onSelect={scrollToSection}
      />

      {/* Live Celestial Drive & Alloy Edition HUD */}
      <div className="fixed inset-x-0 bottom-4 z-30 flex justify-center px-3 pointer-events-none">
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 sm:gap-4 rounded-2xl sm:rounded-full border border-[#dfb262]/25 bg-[#070912]/86 px-3.5 py-2 backdrop-blur-md shadow-[0_14px_40px_rgba(0,0,0,0.55)]">
          <div className="flex items-center gap-1.5">
            <Orbit className="h-3.5 w-3.5 text-[#dfb262] shrink-0" aria-hidden="true" />
            <span className="hidden md:inline text-[11px] text-[#b9b2a4]">
              {copy.hud.epochLabel}
            </span>
            <div className="flex items-center gap-1">
              {EPOCH_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setEpochMode(id)}
                  aria-pressed={epochMode === id}
                  className={cn(
                    "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                    epochMode === id
                      ? "bg-[#dfb262] text-[#070912]"
                      : "text-[#e5dccf]/80 hover:bg-white/10",
                  )}
                >
                  {copy.hud.epochs[id]}
                </button>
              ))}
            </div>
          </div>

          <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />

          <div className="flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[#6ca6ff] shrink-0" aria-hidden="true" />
            <div className="flex items-center gap-1">
              {ALLOY_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setAlloyEdition(id)}
                  aria-pressed={alloyEdition === id}
                  className={cn(
                    "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                    alloyEdition === id
                      ? "bg-[#edf2fa] text-[#070912]"
                      : "text-[#e5dccf]/80 hover:bg-white/10",
                  )}
                >
                  {copy.hud.alloys[id]}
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
          id="celestia-hero"
          className="flex min-h-screen flex-col justify-end pb-28 pt-28 sm:pb-28"
        >
          <div className="max-w-lg rounded-3xl border border-[#dfb262]/22 bg-[#070912]/66 p-6 sm:p-9 backdrop-blur-md">
            <p className="font-mono-telemetry text-xs text-[#dfb262]">
              {copy.modelCode}
            </p>
            <h1 className="mt-3 font-serif-editorial display-leading text-4xl font-semibold text-[#fdf9f0] sm:text-[3.25rem]">
              {copy.hero.headline}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#d9d0c1] sm:text-base">
              {copy.hero.lead}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#celestia-order"
                className="inline-flex items-center justify-center rounded-full bg-[#dfb262] px-6 py-2.5 text-sm font-semibold text-[#070912] transition hover:bg-[#efc77d]"
              >
                {copy.hero.primaryCta}
              </a>
              <a
                href="#celestia-gears"
                className="inline-flex items-center justify-center rounded-full border border-[#e6dac6]/30 px-5 py-2.5 text-sm font-medium text-[#f6efe4] transition hover:border-[#dfb262] hover:bg-[#dfb262]/10"
              >
                {copy.hero.secondaryCta}
              </a>
            </div>
            <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-white/12 pt-5 sm:grid-cols-4">
              {copy.hero.specs.map((item) => (
                <div key={item.label} className="space-y-1">
                  <dt className="text-[11px] text-[#aea699]">{item.label}</dt>
                  <dd className="font-mono-telemetry text-sm font-medium text-[#fdf9f0]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ACT II: FIVE ENGRAVED CELESTIAL RINGS */}
        <section
          id="celestia-rings"
          className="flex min-h-screen items-center py-24"
        >
          <div className="ms-auto max-w-xl rounded-3xl border border-[#dfb262]/22 bg-[#070912]/78 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fdf9f0] sm:text-5xl">
              {copy.armillary.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#d9d0c1]">
              {copy.armillary.body}
            </p>
            <dl className="mt-8 divide-y divide-white/12 border-y border-white/12">
              {copy.armillary.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <div className="max-w-sm">
                    <dt className="text-sm font-semibold text-[#fdf9f0]">
                      {m.label}
                    </dt>
                    <p className="text-xs text-[#b5ada0]">{m.note}</p>
                  </div>
                  <dd className="font-mono-telemetry text-sm font-medium text-[#dfb262] shrink-0">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ACT III: EXPOSED INVOLUTE GEAR TRAIN */}
        <section
          id="celestia-gears"
          className="flex min-h-screen items-center py-24"
        >
          <div className="max-w-xl rounded-3xl border border-[#dfb262]/24 bg-[#070912]/82 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fdf9f0] sm:text-5xl">
              {copy.geartrain.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#d9d0c1]">
              {copy.geartrain.body}
            </p>
            <div className="mt-7 space-y-3">
              {EPOCH_ORDER.map((id) => {
                const item = copy.geartrain.epochCards[id];
                const active = epochMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setEpochMode(id)}
                    aria-pressed={active}
                    className={cn(
                      "w-full cursor-pointer rounded-2xl border p-4 text-start transition-all",
                      active
                        ? "border-[#dfb262] bg-[#dfb262]/14"
                        : "border-white/12 bg-black/30 hover:border-white/25",
                    )}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-[#fdf9f0]">
                        {item.title}
                      </span>
                      <span className="font-mono-telemetry text-xs text-[#dfb262]">
                        {item.ratio}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#cdc3b4]">
                      {item.note}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ACT IV: NOBLE METAL EDITIONS */}
        <section
          id="celestia-alloys"
          className="flex min-h-screen items-center py-24"
        >
          <div className="ms-auto max-w-xl rounded-3xl border border-[#dfb262]/22 bg-[#070912]/80 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fdf9f0] sm:text-5xl">
              {copy.alloys.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#d9d0c1]">
              {copy.alloys.body}
            </p>
            <div className="mt-7 space-y-3">
              {ALLOY_ORDER.map((id) => {
                const item = copy.alloys.editions[id];
                const active = alloyEdition === id;
                const swatch =
                  id === "maragheh"
                    ? "#dfb262"
                    : id === "obsidianRose"
                      ? "#d99278"
                      : "#d6dee8";
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setAlloyEdition(id)}
                    aria-pressed={active}
                    className={cn(
                      "flex w-full cursor-pointer items-start gap-4 rounded-2xl border p-4 text-start transition-all",
                      active
                        ? "border-[#dfb262] bg-[#dfb262]/14"
                        : "border-white/12 bg-black/30 hover:border-white/25",
                    )}
                  >
                    <span
                      className="mt-1 h-6 w-6 shrink-0 rounded-full border border-white/35"
                      style={{ backgroundColor: swatch }}
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <div className="text-sm font-semibold text-[#fdf9f0]">
                        {item.name}
                      </div>
                      <div className="text-xs text-[#dfb262]">{item.rings}</div>
                      <div className="text-xs text-[#b5ada0]">{item.base}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ACT V: COLLECTOR COMMISSION */}
        <section
          id="celestia-order"
          className="flex min-h-screen items-center py-28 pb-36"
        >
          <div className="mx-auto w-full max-w-2xl rounded-3xl border border-[#dfb262]/26 bg-[#070912]/86 p-7 sm:p-11 backdrop-blur-md">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fdf9f0] sm:text-5xl">
              {copy.acquisition.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#d9d0c1]">
              {copy.acquisition.body}
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-[#dfb262]/40 bg-[#dfb262]/12 p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-[#fdf9f0]">
                  <Check className="h-5 w-5 text-[#dfb262]" />
                  <h3 className="text-lg font-semibold">
                    {copy.acquisition.confirmedTitle}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#e3dacb]">
                  {copy.acquisition.confirmedBody}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="cursor-pointer rounded-full border border-[#dfb262]/50 px-5 py-2 text-xs font-medium text-[#fdf9f0] hover:bg-[#dfb262]/20"
                >
                  {copy.acquisition.resetAction}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#b9b2a4]">
                      {copy.acquisition.nameLabel}
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={copy.acquisition.namePlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-[#fdf9f0] placeholder:text-[#6f6a61] focus:border-[#dfb262] focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#b9b2a4]">
                      {copy.acquisition.emailLabel}
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={copy.acquisition.emailPlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-[#fdf9f0] placeholder:text-[#6f6a61] focus:border-[#dfb262] focus:outline-none"
                      dir="ltr"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="flex items-center gap-1.5 text-xs text-[#b9b2a4]">
                    <Compass className="h-3.5 w-3.5 text-[#dfb262]" aria-hidden="true" />
                    {copy.acquisition.latitudeLabel}
                  </span>
                  <select
                    value={selectedLatitude}
                    onChange={(e) => setLatitude(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0e1222] px-4 py-3 text-sm text-[#fdf9f0] focus:border-[#dfb262] focus:outline-none"
                  >
                    {copy.acquisition.latitudes.map((lat) => (
                      <option key={lat} value={lat}>
                        {lat}
                      </option>
                    ))}
                  </select>
                </label>

                {error && (
                  <p role="alert" className="text-xs text-[#ff9982]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-[#dfb262] px-6 py-3.5 text-sm font-semibold text-[#070912] transition hover:bg-[#efc77d]"
                >
                  {copy.acquisition.submit}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
