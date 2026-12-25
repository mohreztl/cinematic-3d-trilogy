"use client";

import { useState, type FormEvent } from "react";
import {
  Box,
  Camera,
  CheckCircle2,
  Compass,
  Grid3x3,
  Layers,
  Pause,
  Play,
  RotateCw,
  Sliders,
  Sparkles,
  Sun,
} from "lucide-react";
import {
  STUDIO_EDITIONS,
  type StudioEditionSlug,
} from "@/i18n/studioEditions";
import { useLanguageStore } from "@/store/useLanguageStore";
import { TopNav } from "@/components/shared/TopNav";
import {
  StudioGlbCanvas,
  type LoadedModelTelemetry,
  type StudioCameraPreset,
} from "@/components/studio-glb/StudioGlbCanvas";
import type { StudioLightingMood } from "@/lib/three/studioEnv";
import { cn } from "@/lib/cn";

interface StudioEditionViewProps {
  slug: StudioEditionSlug;
}

const CAMERA_PRESETS: StudioCameraPreset[] = ["hero", "macro", "dramatic", "top"];
const LIGHTING_MOODS: StudioLightingMood[] = [
  "horologyGold",
  "warmChrome",
  "aerospaceCool",
];

export function StudioEditionView({ slug }: StudioEditionViewProps) {
  const edition = STUDIO_EDITIONS[slug];
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = edition.copy[locale];
  const { palette } = edition;

  // Interactive 3D studio controls
  const [lightingMood, setLightingMood] = useState<StudioLightingMood>(
    edition.scene.defaultMood,
  );
  const [cameraPreset, setCameraPreset] = useState<StudioCameraPreset>("hero");
  const [activeVariantIdx, setActiveVariantIdx] = useState<number>(0);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [wireframe, setWireframe] = useState<boolean>(false);
  const [animationSpeed, setAnimationSpeed] = useState<number>(1);
  const [accentIntensity, setAccentIntensity] = useState<number>(0.58);

  // Real GLB loading progress & discovered glTF capabilities
  const [loadPct, setLoadPct] = useState<number>(12);
  const [modelMeta, setModelMeta] = useState<LoadedModelTelemetry | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Interactive collector/booking form state
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [selectedEdition, setSelectedEdition] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const isLoaded = modelMeta !== null;
  const headingFont =
    edition.typography === "tech"
      ? "font-display-marine marine-leading"
      : "font-serif-editorial display-leading";

  const cardShapeClass =
    edition.cardShape === "chamfer"
      ? "game-chamfer rounded-none"
      : edition.cardShape === "sharp"
        ? "rounded-lg"
        : edition.cardShape === "soft"
          ? "rounded-3xl"
          : "rounded-2xl";

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!clientName.trim() || !clientEmail.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className={cn(
        "relative min-h-screen font-sans-body selection:text-white",
        edition.themeClass,
      )}
      style={{ backgroundColor: palette.bg, color: palette.text }}
    >
      {/* Full-viewport Real-Time PBR GLB WebGL Stage */}
      <StudioGlbCanvas
        config={edition.scene}
        dir={dir}
        lightingMood={lightingMood}
        cameraPreset={cameraPreset}
        activeVariantIndex={activeVariantIdx}
        autoRotate={autoRotate}
        wireframe={wireframe}
        animationSpeed={animationSpeed}
        accentIntensity={accentIntensity}
        onProgress={setLoadPct}
        onReady={setModelMeta}
        onError={setLoadError}
      />

      {/* Directional contrast veil keeping foreground typography ultra-legible while showcasing 3D subject */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            dir === "rtl"
              ? `linear-gradient(270deg, ${palette.bg}e8 0%, ${palette.bg}9e 38%, ${palette.bg}22 72%, ${palette.bg}66 100%)`
              : `linear-gradient(90deg, ${palette.bg}e8 0%, ${palette.bg}9e 38%, ${palette.bg}22 72%, ${palette.bg}66 100%)`,
        }}
      />

      {/* Diegetic GLB Loading Reveal Veil */}
      {!isLoaded && !loadError && (
        <div
          aria-live="polite"
          className="pointer-events-none fixed inset-x-0 bottom-8 z-30 flex justify-center px-4"
        >
          <div
            className="flex w-full max-w-sm flex-col gap-2 rounded-full border px-5 py-3 backdrop-blur-xl"
            style={{
              backgroundColor: palette.surface,
              borderColor: palette.border,
            }}
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium opacity-90">{copy.loadingLabel}</span>
              <span
                dir="ltr"
                className="font-mono-telemetry"
                style={{ color: palette.accent }}
              >
                {loadPct}%
              </span>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${loadPct}%`,
                  backgroundColor: palette.accent,
                }}
              />
            </div>
          </div>
        </div>
      )}

      {loadError && (
        <div className="fixed inset-x-0 bottom-8 z-30 flex justify-center px-4">
          <div
            role="alert"
            className="rounded-xl border border-red-400/40 bg-red-950/85 px-4 py-2.5 text-xs text-red-100 backdrop-blur-md"
          >
            {loadError}
          </div>
        </div>
      )}

      <TopNav
        brand={copy.brand}
        world={slug}
        ctaLabel={copy.primaryCta}
        ctaHref="#booking"
        accentClass={palette.navAccentBtn}
      />

      <main className="relative z-20 mx-auto max-w-7xl px-5 pb-20 pt-28 sm:px-8 sm:pt-36">
        {/* ACT I — HERO & 3D SHOWCASE */}
        <section className="flex min-h-[78vh] flex-col justify-between gap-10">
          <div className="max-w-2xl space-y-6">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span
                className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-medium backdrop-blur-md"
                style={{
                  borderColor: palette.border,
                  backgroundColor: palette.surface,
                  color: palette.accent,
                }}
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: palette.accent }}
                />
                {copy.discipline}
              </span>
              <span style={{ color: palette.muted }}>{copy.editionNote}</span>
            </div>

            <h1
              className={cn(
                "text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl",
                headingFont,
              )}
              style={{ color: palette.text }}
            >
              {copy.heroTitle}
            </h1>

            <p
              className="max-w-xl text-base leading-relaxed sm:text-lg"
              style={{ color: palette.muted }}
            >
              {copy.heroLead}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#booking"
                className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: palette.accent,
                  color: palette.accentText,
                }}
              >
                {copy.primaryCta}
              </a>
              <a
                href="#inspector"
                className="inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-medium backdrop-blur-md transition-colors hover:bg-white/10"
                style={{
                  borderColor: palette.border,
                  backgroundColor: palette.surface,
                  color: palette.text,
                }}
              >
                <Sliders className="h-4 w-4" style={{ color: palette.accent }} />
                <span>{copy.secondaryCta}</span>
              </a>
            </div>
          </div>

          {/* Bottom Hero Telemetry Row + Drag Cue */}
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:max-w-2xl">
              {copy.heroBadges.map((badge) => (
                <div
                  key={badge.label}
                  className={cn(
                    "border px-4 py-3.5 backdrop-blur-md",
                    cardShapeClass,
                  )}
                  style={{
                    backgroundColor: palette.surface,
                    borderColor: palette.border,
                  }}
                >
                  <p className="text-xs" style={{ color: palette.muted }}>
                    {badge.label}
                  </p>
                  <p
                    dir={badge.ltrValue ? "ltr" : undefined}
                    className="mt-1 font-mono-telemetry text-base font-semibold"
                    style={{ color: palette.text }}
                  >
                    {badge.value}
                  </p>
                </div>
              ))}
            </div>

            <div
              className="inline-flex items-center gap-2 self-start rounded-full border px-4 py-2 text-xs backdrop-blur-md lg:self-end"
              style={{
                backgroundColor: palette.surface,
                borderColor: palette.border,
                color: palette.muted,
              }}
            >
              <Compass className="h-3.5 w-3.5" style={{ color: palette.accent }} />
              <span>{copy.dragHint}</span>
            </div>
          </div>
        </section>

        {/* ACT II — INTERACTIVE 3D STUDIO INSPECTOR */}
        <section id="inspector" className="mt-24 scroll-mt-28">
          <div
            className={cn(
              "max-w-2xl border p-6 sm:p-8 backdrop-blur-xl",
              cardShapeClass,
            )}
            style={{
              backgroundColor: palette.surface,
              borderColor: palette.border,
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className={cn("text-2xl font-semibold sm:text-3xl", headingFont)}>
                  {copy.inspectorTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: palette.muted }}>
                  {copy.inspectorSubtitle}
                </p>
              </div>
              {modelMeta && (
                <div
                  dir="ltr"
                  className="hidden shrink-0 rounded-xl border px-3 py-2 text-right font-mono-telemetry text-[11px] sm:block"
                  style={{
                    borderColor: palette.border,
                    color: palette.accent,
                  }}
                >
                  <div>{modelMeta.meshCount} MESH</div>
                  <div>{modelMeta.materialCount} PBR MAT</div>
                </div>
              )}
            </div>

            <div className="mt-7 space-y-6">
              {/* Native glTF KHR_materials_variants selector (appears live when GLB defines variants!) */}
              {modelMeta && modelMeta.variants.length > 0 && (
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-medium">
                    <Sparkles className="h-3.5 w-3.5" style={{ color: palette.accent }} />
                    <span>{copy.variantHeading}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {modelMeta.variants.map((variantName, idx) => {
                      const active = activeVariantIdx === idx;
                      return (
                        <button
                          key={variantName}
                          type="button"
                          onClick={() => setActiveVariantIdx(idx)}
                          aria-pressed={active}
                          className="cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition-all"
                          style={
                            active
                              ? {
                                  backgroundColor: palette.accent,
                                  color: palette.accentText,
                                  borderColor: palette.accent,
                                }
                              : {
                                  borderColor: palette.border,
                                  color: palette.text,
                                  backgroundColor: "rgba(255,255,255,0.04)",
                                }
                          }
                        >
                          {variantName}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Camera Angle Presets */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-medium">
                  <Camera className="h-3.5 w-3.5" style={{ color: palette.accent }} />
                  <span>{copy.cameraHeading}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {CAMERA_PRESETS.map((preset) => {
                    const active = cameraPreset === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setCameraPreset(preset)}
                        aria-pressed={active}
                        className="cursor-pointer rounded-xl border px-3 py-2 text-xs font-medium transition-all"
                        style={
                          active
                            ? {
                                backgroundColor: palette.accent,
                                color: palette.accentText,
                                borderColor: palette.accent,
                              }
                            : {
                                borderColor: palette.border,
                                color: palette.text,
                                backgroundColor: "rgba(255,255,255,0.03)",
                              }
                        }
                      >
                        {copy.cameraLabels[preset]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Studio HDRI Lighting Mood */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-medium">
                  <Sun className="h-3.5 w-3.5" style={{ color: palette.accent }} />
                  <span>{copy.moodHeading}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {LIGHTING_MOODS.map((mood) => {
                    const active = lightingMood === mood;
                    return (
                      <button
                        key={mood}
                        type="button"
                        onClick={() => setLightingMood(mood)}
                        aria-pressed={active}
                        className="cursor-pointer rounded-xl border px-3 py-2 text-xs font-medium transition-all"
                        style={
                          active
                            ? {
                                backgroundColor: palette.accent,
                                color: palette.accentText,
                                borderColor: palette.accent,
                              }
                            : {
                                borderColor: palette.border,
                                color: palette.text,
                                backgroundColor: "rgba(255,255,255,0.03)",
                              }
                        }
                      >
                        {copy.moodLabels[mood]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Built-in glTF Animation Sweep Speed (for animated models like ChronographWatch) */}
              {modelMeta?.hasAnimation && (
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-medium">
                    {animationSpeed === 0 ? (
                      <Pause className="h-3.5 w-3.5" style={{ color: palette.accent }} />
                    ) : (
                      <Play className="h-3.5 w-3.5" style={{ color: palette.accent }} />
                    )}
                    <span>{copy.animationHeading}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { speed: 0, label: copy.animationModes.pause },
                      { speed: 0.25, label: copy.animationModes.slow },
                      { speed: 1, label: copy.animationModes.live },
                    ].map((opt) => {
                      const active = animationSpeed === opt.speed;
                      return (
                        <button
                          key={opt.speed}
                          type="button"
                          onClick={() => setAnimationSpeed(opt.speed)}
                          aria-pressed={active}
                          className="cursor-pointer rounded-xl border px-3 py-2 text-xs font-medium transition-all"
                          style={
                            active
                              ? {
                                  backgroundColor: palette.accent,
                                  color: palette.accentText,
                                  borderColor: palette.accent,
                                }
                              : {
                                  borderColor: palette.border,
                                  color: palette.text,
                                  backgroundColor: "rgba(255,255,255,0.03)",
                                }
                          }
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Rim / Backlight Boost Slider + Turntable & Wireframe Toggles */}
              <div className="grid grid-cols-1 gap-4 border-t border-white/10 pt-5 sm:grid-cols-2 sm:items-center">
                <label className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span style={{ color: palette.muted }}>{copy.rimBoostLabel}</span>
                    <span
                      dir="ltr"
                      className="font-mono-telemetry"
                      style={{ color: palette.accent }}
                    >
                      {Math.round(accentIntensity * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.02}
                    value={accentIntensity}
                    onChange={(e) => setAccentIntensity(Number(e.target.value))}
                    className="w-full accent-current"
                    style={{ color: palette.accent }}
                  />
                </label>

                <div className="flex flex-wrap gap-2 sm:justify-end">
                  <button
                    type="button"
                    onClick={() => setAutoRotate((v) => !v)}
                    aria-pressed={autoRotate}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-all"
                    style={
                      autoRotate
                        ? {
                            backgroundColor: palette.accent,
                            color: palette.accentText,
                            borderColor: palette.accent,
                          }
                        : {
                            borderColor: palette.border,
                            color: palette.text,
                            backgroundColor: "rgba(255,255,255,0.04)",
                          }
                    }
                  >
                    <RotateCw className="h-3.5 w-3.5" />
                    <span>{copy.turntableLabel}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setWireframe((v) => !v)}
                    aria-pressed={wireframe}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-all"
                    style={
                      wireframe
                        ? {
                            backgroundColor: palette.accent,
                            color: palette.accentText,
                            borderColor: palette.accent,
                          }
                        : {
                            borderColor: palette.border,
                            color: palette.text,
                            backgroundColor: "rgba(255,255,255,0.04)",
                          }
                    }
                  >
                    <Grid3x3 className="h-3.5 w-3.5" />
                    <span>{copy.wireframeLabel}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ACT III — THREE SCROLL STORY CHAPTERS */}
        <section className="mt-28 space-y-8">
          <h2 className={cn("max-w-xl text-2xl font-semibold sm:text-4xl", headingFont)}>
            {copy.chaptersHeading}
          </h2>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {copy.chapters.map((chapter) => (
              <article
                key={chapter.num}
                className={cn(
                  "flex flex-col justify-between border p-6 backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1",
                  cardShapeClass,
                )}
                style={{
                  backgroundColor: palette.surface,
                  borderColor: palette.border,
                }}
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span
                      className="font-mono-telemetry font-semibold"
                      style={{ color: palette.accent }}
                    >
                      {chapter.num}
                    </span>
                    <span style={{ color: palette.muted }}>{chapter.tag}</span>
                  </div>
                  <h3 className={cn("mt-4 text-xl font-semibold", headingFont)}>
                    {chapter.title}
                  </h3>
                  <p
                    className="mt-3 text-sm leading-relaxed"
                    style={{ color: palette.muted }}
                  >
                    {chapter.body}
                  </p>
                </div>

                <div className="mt-6 flex items-baseline justify-between border-t border-white/10 pt-4 text-xs">
                  <span style={{ color: palette.muted }}>{chapter.highlightLabel}</span>
                  <span
                    dir={chapter.ltrHighlight ? "ltr" : undefined}
                    className="font-mono-telemetry font-semibold"
                    style={{ color: palette.accent }}
                  >
                    {chapter.highlightValue}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ACT IV — TECHNICAL SPECIFICATIONS & PBR MATERIAL BREAKDOWN */}
        <section className="mt-28 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div
            className={cn("border p-6 sm:p-8 backdrop-blur-xl lg:col-span-7", cardShapeClass)}
            style={{
              backgroundColor: palette.surface,
              borderColor: palette.border,
            }}
          >
            <div className="flex items-center gap-2 text-xs" style={{ color: palette.accent }}>
              <Box className="h-4 w-4" />
              <span>{copy.specsSubtitle}</span>
            </div>
            <h2 className={cn("mt-2 text-2xl font-semibold sm:text-3xl", headingFont)}>
              {copy.specsHeading}
            </h2>

            <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {copy.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl border border-white/10 bg-black/25 p-4"
                >
                  <dt className="text-xs" style={{ color: palette.muted }}>
                    {spec.label}
                  </dt>
                  <dd
                    dir={spec.ltrValue ? "ltr" : undefined}
                    className="mt-1 font-mono-telemetry text-base font-semibold"
                    style={{ color: palette.text }}
                  >
                    {spec.value}
                  </dd>
                  <p className="mt-1.5 text-xs leading-relaxed" style={{ color: palette.muted }}>
                    {spec.detail}
                  </p>
                </div>
              ))}
            </dl>
          </div>

          <div
            className={cn("border p-6 sm:p-8 backdrop-blur-xl lg:col-span-5", cardShapeClass)}
            style={{
              backgroundColor: palette.surface,
              borderColor: palette.border,
            }}
          >
            <div className="flex items-center gap-2 text-xs" style={{ color: palette.accent }}>
              <Layers className="h-4 w-4" />
              <span>glTF 2.0 PBR</span>
            </div>
            <h2 className={cn("mt-2 text-2xl font-semibold", headingFont)}>
              {copy.materialsHeading}
            </h2>

            <div className="mt-6 space-y-4">
              {copy.materials.map((mat) => (
                <div
                  key={mat.name}
                  className="rounded-xl border border-white/10 bg-black/25 p-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold">{mat.name}</h3>
                    <span
                      dir="ltr"
                      className="font-mono-telemetry text-[11px]"
                      style={{ color: palette.accent }}
                    >
                      {mat.finish}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed" style={{ color: palette.muted }}>
                    {mat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ACT V — PRIVATE ACQUISITION / BOOKING SECTION */}
        <section id="booking" className="mt-28 scroll-mt-28">
          <div
            className={cn(
              "mx-auto max-w-3xl border p-7 sm:p-10 backdrop-blur-xl",
              cardShapeClass,
            )}
            style={{
              backgroundColor: palette.surface,
              borderColor: palette.border,
            }}
          >
            <h2 className={cn("text-2xl font-semibold sm:text-4xl", headingFont)}>
              {copy.bookingHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ color: palette.muted }}>
              {copy.bookingLead}
            </p>

            {submitted ? (
              <div
                role="status"
                className="mt-7 flex items-start gap-3 rounded-2xl border p-5"
                style={{
                  borderColor: palette.accent,
                  backgroundColor: "rgba(255,255,255,0.04)",
                }}
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0"
                  style={{ color: palette.accent }}
                />
                <div>
                  <p className="text-base font-semibold">{copy.confirmedTitle}</p>
                  <p className="mt-1 text-sm" style={{ color: palette.muted }}>
                    {copy.confirmedBody}
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block space-y-2 text-xs font-medium">
                    <span>{copy.nameLabel}</span>
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder={copy.namePlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-black/35 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-white/45 focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-2 text-xs font-medium">
                    <span>{copy.emailLabel}</span>
                    <input
                      type="email"
                      required
                      dir="ltr"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder={copy.emailPlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-black/35 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-white/45 focus:outline-none"
                    />
                  </label>
                </div>

                <fieldset className="space-y-2">
                  <legend className="text-xs font-medium">{copy.editionLabel}</legend>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {copy.editionOptions.map((opt, idx) => {
                      const active = selectedEdition === idx;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setSelectedEdition(idx)}
                          aria-pressed={active}
                          className="cursor-pointer rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-all"
                          style={
                            active
                              ? {
                                  backgroundColor: palette.accent,
                                  color: palette.accentText,
                                  borderColor: palette.accent,
                                }
                              : {
                                  borderColor: palette.border,
                                  color: palette.text,
                                  backgroundColor: "rgba(255,255,255,0.03)",
                                }
                          }
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center justify-center rounded-full px-7 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5"
                  style={{
                    backgroundColor: palette.accent,
                    color: palette.accentText,
                  }}
                >
                  {copy.submitLabel}
                </button>
              </form>
            )}
          </div>
        </section>

        <footer className="mt-20 flex flex-col gap-2 border-t border-white/12 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between" style={{ color: palette.muted }}>
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </footer>
      </main>
    </div>
  );
}
