"use client";

import { useCallback, useState, type FormEvent } from "react";
import {
  Activity,
  Flame,
  Shield,
  Sparkles,
  Swords,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  EMBERFALL_CONTENT,
  type HeroClassId,
  type RelicInfusionId,
} from "@/i18n/emberfall";
import { PORTAL_CONTENT } from "@/i18n/portal";
import { useLanguageStore } from "@/store/useLanguageStore";
import { TopNav } from "@/components/shared/TopNav";
import { EmberfallCanvas } from "@/components/game/EmberfallCanvas";
import { playGameSfx } from "@/lib/game/juice";
import { cn } from "@/lib/cn";

const INFUSION_ORDER: RelicInfusionId[] = ["ember", "frostflame", "void"];
const CLASS_ORDER: HeroClassId[] = ["knight", "pyromancer", "warden"];

const INFUSION_ACCENT: Record<RelicInfusionId, string> = {
  ember: "#f97316",
  frostflame: "#38bdf8",
  void: "#a855f7",
};

export function EmberfallLanding() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = EMBERFALL_CONTENT[locale];
  const portalCopy = PORTAL_CONTENT[locale];

  const [sceneReady, setSceneReady] = useState(false);
  const [infusion, setInfusion] = useState<RelicInfusionId>("ember");
  const [heroClass, setHeroClass] = useState<HeroClassId>("knight");
  const [strikeCount, setStrikeCount] = useState(0);
  const [reduceShake, setReduceShake] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(false);
  const [critPop, setCritPop] = useState<{ id: number; text: string } | null>(
    null,
  );

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  // Oath email form
  const [email, setEmail] = useState("");
  const [formState, setFormState] = useState<"idle" | "error" | "ok">("idle");

  const accentHex = INFUSION_ACCENT[infusion];
  const activeClass = copy.classes.items[heroClass];

  const triggerInfusion = (next: RelicInfusionId) => {
    setInfusion(next);
    playGameSfx("forge", sfxEnabled);
    setCritPop((prev) => ({ id: (prev?.id ?? 0) + 1, text: copy.hud.critPop[next] }));
  };

  const triggerStrike = () => {
    setStrikeCount((c) => c + 1);
    playGameSfx("forge", sfxEnabled);
    setCritPop((prev) => ({ id: (prev?.id ?? 0) + 1, text: copy.hud.critPop[infusion] }));
  };

  const handleOathSubmit = (e: FormEvent<HTMLFormElement>) => {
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
    <div className="theme-emberfall relative min-h-screen bg-[#0a0605] font-sans-body text-[#fef3e7]">
      <EmberfallCanvas
        infusion={infusion}
        strikeCount={strikeCount}
        reduceShake={reduceShake}
        dir={dir}
        onReady={handleSceneReady}
      />

      {/* Smooth Shrine Forge Reveal Veil (prevents initial PBR shader pop-in) */}
      <div
        aria-hidden={sceneReady}
        className={cn(
          "pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0605] transition-opacity duration-700",
          sceneReady ? "opacity-0" : "opacity-100",
        )}
      >
        <Flame className="h-7 w-7 text-[#f97316]" aria-hidden="true" />
        <p className="mt-3 font-serif-editorial text-lg text-[#fef3e7]">
          {copy.brand}
        </p>
        <div className="mt-3 h-0.5 w-32 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-2/3 animate-pulse rounded-full bg-[#f97316]" />
        </div>
      </div>

      <TopNav
        brand={copy.brand}
        world="emberfall"
        ctaLabel={copy.hero.primaryCta}
        ctaHref="#oath"
        accentClass="border-[#f97316]/45 bg-[#f97316]/15 text-[#fff7ed] hover:bg-[#f97316]/28"
      />

      {/* Floating RPG Crit Pop */}
      {critPop && (
        <div
          key={critPop.id}
          aria-live="polite"
          className="animate-game-pop pointer-events-none fixed left-1/2 top-28 z-40 -translate-x-1/2"
        >
          <span
            dir="ltr"
            className="inline-flex items-center gap-2 rounded-md border px-4 py-1.5 font-mono-telemetry text-xs font-semibold shadow-lg backdrop-blur-md"
            style={{
              borderColor: `${accentHex}88`,
              backgroundColor: "rgba(14, 8, 6, 0.88)",
              color: accentHex,
            }}
          >
            <Flame className="h-3.5 w-3.5" aria-hidden="true" />
            {critPop.text}
          </span>
        </div>
      )}

      {/* Shrine Relic Bottom Bar */}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center px-3">
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-[#f97316]/28 bg-[#0e0806]/88 px-3.5 py-2 backdrop-blur-md shadow-[0_14px_44px_rgba(0,0,0,0.7)] sm:gap-3.5 sm:rounded-full">
          <div className="flex items-center gap-1.5">
            <Sparkles
              className="h-3.5 w-3.5 shrink-0"
              style={{ color: accentHex }}
              aria-hidden="true"
            />
            {INFUSION_ORDER.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => triggerInfusion(id)}
                aria-pressed={infusion === id}
                className={cn(
                  "cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition-all",
                  infusion === id
                    ? "text-[#110704]"
                    : "text-[#e7d6c5] hover:bg-white/10",
                )}
                style={
                  infusion === id
                    ? { backgroundColor: INFUSION_ACCENT[id] }
                    : undefined
                }
              >
                {copy.hud.infusions[id]}
              </button>
            ))}
          </div>

          <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setReduceShake((v) => !v)}
              aria-pressed={reduceShake}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition",
                reduceShake
                  ? "border-[#fbbf24]/60 bg-[#fbbf24]/15 text-[#fde68a]"
                  : "border-white/15 text-[#c7b3a1] hover:border-white/30 hover:text-white",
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
                  ? "border-[#f97316]/60 bg-[#f97316]/15 text-[#fed7aa]"
                  : "border-white/15 text-[#c7b3a1] hover:border-white/30 hover:text-white",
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
          <div className="max-w-xl rounded-3xl border border-[#f97316]/28 bg-[#0e0806]/78 p-7 backdrop-blur-md sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5 text-xs">
              <span style={{ color: accentHex }} className="font-medium">
                {copy.tagline}
              </span>
              <span className="text-[#c7b3a1]">{copy.hero.chapterNote}</span>
            </div>

            <h1 className="mt-5 font-serif-editorial display-leading text-4xl font-semibold text-[#fff7ed] sm:text-5xl">
              {copy.hero.headline}
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-[#e2d0be] sm:text-base">
              {copy.hero.lead}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#oath"
                className="inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold text-[#140805] transition hover:opacity-95"
                style={{ backgroundColor: accentHex }}
              >
                {copy.hero.primaryCta}
              </a>
              <button
                type="button"
                onClick={triggerStrike}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-[#fff7ed] transition hover:border-white/45 hover:bg-white/10"
              >
                <Swords className="h-4 w-4" style={{ color: accentHex }} aria-hidden="true" />
                <span>{copy.hero.strikeCta}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Playable RPG Class Selector */}
        <section id="classes" className="mt-20">
          <div className="rounded-3xl border border-white/12 bg-[#0e0806]/86 p-6 backdrop-blur-md sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fff7ed] sm:text-4xl">
                  {copy.classes.heading}
                </h2>
                <p className="text-sm leading-relaxed text-[#d9c5b2]">
                  {copy.classes.body}
                </p>

                <div className="space-y-2.5 pt-2">
                  {CLASS_ORDER.map((id) => {
                    const cls = copy.classes.items[id];
                    const active = heroClass === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => {
                          setHeroClass(id);
                          playGameSfx("click", sfxEnabled);
                        }}
                        aria-pressed={active}
                        className={cn(
                          "flex w-full cursor-pointer items-center justify-between rounded-2xl border px-4 py-3.5 text-start transition",
                          active
                            ? "border-[#f97316]/60 bg-[#f97316]/14 text-white"
                            : "border-white/10 bg-white/[0.03] text-[#d9c5b2] hover:border-white/25",
                        )}
                      >
                        <div>
                          <div className="text-sm font-semibold">{cls.name}</div>
                          <div className="mt-0.5 text-xs opacity-75">
                            {cls.archetype}
                          </div>
                        </div>
                        <Shield
                          className="h-4 w-4 shrink-0"
                          style={{ color: active ? accentHex : "#78695e" }}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col justify-between space-y-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif-editorial text-2xl font-semibold text-[#fff7ed] sm:text-3xl">
                      {activeClass.name}
                    </h3>
                    <span className="text-xs font-medium" style={{ color: accentHex }}>
                      {activeClass.weapon}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#dfd0c1]">
                    {activeClass.lore}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {copy.classes.statLabels.map((label, idx) => {
                    const val = activeClass.stats[idx];
                    return (
                      <div key={label}>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-[#e7d6c5]">{label}</span>
                          <span
                            dir="ltr"
                            className="font-mono-telemetry font-semibold text-white"
                          >
                            {val}
                          </span>
                        </div>
                        <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${val}%`,
                              backgroundColor: accentHex,
                            }}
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

        {/* Realms & Bosses Chronicle */}
        <section className="mt-20 space-y-7">
          <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fff7ed] sm:text-4xl">
            {copy.realmsHeading}
          </h2>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {copy.realms.map((realm) => (
              <article
                key={realm.numeral}
                className="rounded-3xl border border-white/12 bg-[#0e0806]/84 p-6 backdrop-blur-md"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span
                    className="font-mono-telemetry text-xs font-semibold"
                    style={{ color: accentHex }}
                  >
                    {realm.numeral}
                  </span>
                  <span className="text-xs text-[#d6c2b0]">{realm.boss}</span>
                </div>
                <h3 className="mt-4 font-serif-editorial text-2xl font-semibold text-[#fff7ed]">
                  {realm.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#d9c5b2]">
                  {realm.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Network Test Oath */}
        <section id="oath" className="mt-20">
          <div className="mx-auto max-w-3xl rounded-3xl border border-[#f97316]/30 bg-[#0e0806]/88 p-7 text-center backdrop-blur-md sm:p-11">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fff7ed] sm:text-4xl">
              {copy.oath.heading}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#d9c5b2] sm:text-base">
              {copy.oath.body}
            </p>

            <form
              onSubmit={handleOathSubmit}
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
                placeholder={copy.oath.placeholder}
                aria-label={copy.oath.placeholder}
                className="flex-1 rounded-full border border-white/18 bg-white/[0.06] px-5 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#f97316] focus:outline-none"
              />
              <button
                type="submit"
                className="cursor-pointer rounded-full px-6 py-3 text-sm font-semibold text-[#140805] transition hover:opacity-95"
                style={{ backgroundColor: accentHex }}
              >
                {copy.oath.submit}
              </button>
            </form>

            {formState === "error" && (
              <p role="alert" className="mt-3 text-xs font-medium text-[#fca5a5]">
                {copy.oath.validationError}
              </p>
            )}
            {formState === "ok" && (
              <p role="status" className="mt-3 text-xs font-medium text-[#fdba74]">
                {copy.oath.confirmed}
              </p>
            )}
          </div>
        </section>

        <footer className="mt-16 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-[#a89483] sm:flex-row sm:items-center sm:justify-between">
          <span>
            {copy.brand} · {copy.tagline}
          </span>
          <span>{portalCopy.colophonRight}</span>
        </footer>
      </main>
    </div>
  );
}
