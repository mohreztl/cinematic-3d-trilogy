"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { PORTAL_CONTENT, type PortalWorldCard } from "@/i18n/portal";
import { useLanguageStore } from "@/store/useLanguageStore";
import { TopNav } from "@/components/shared/TopNav";
import { PortalCanvas } from "@/components/portal/PortalCanvas";
import { cn } from "@/lib/cn";

export function PortalView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = PORTAL_CONTENT[locale];
  const [hoveredWorld, setHoveredWorld] = useState<PortalWorldCard["slug"] | null>(null);

  const EnterIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  const vol1 = copy.worlds.filter((w) => w.volume === 1);
  const vol2 = copy.worlds.filter((w) => w.volume === 2);
  const vol3 = copy.worlds.filter((w) => w.volume === 3);
  const vol4 = copy.worlds.filter((w) => w.volume === 4);
  const vol5 = copy.worlds.filter((w) => w.volume === 5);
  const vol6 = copy.worlds.filter((w) => w.volume === 6);
  const vol7 = copy.worlds.filter((w) => w.volume === 7);
  const vol8 = copy.worlds.filter((w) => w.volume === 8);
  const vol9 = copy.worlds.filter((w) => w.volume === 9);
  const vol10 = copy.worlds.filter((w) => w.volume === 10);
  const vol11 = copy.worlds.filter((w) => w.volume === 11);
  const vol12 = copy.worlds.filter((w) => w.volume === 12);
  const vol13 = copy.worlds.filter((w) => w.volume === 13);
  const vol14 = copy.worlds.filter((w) => w.volume === 14);
  const vol15 = copy.worlds.filter((w) => w.volume === 15);
  const vol16 = copy.worlds.filter((w) => w.volume === 16);

  const renderGrid = (items: PortalWorldCard[]) => (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
      {items.map((world) => {
        const isActive = hoveredWorld === world.slug;
        const isTechDisplay =
          world.slug === "nereid" ||
          world.slug === "kineta" ||
          world.slug === "kaze" ||
          world.slug === "monolith" ||
          world.slug === "kronos" ||
          world.slug === "aura-glass" ||
          world.slug === "lumen-vault" ||
          world.slug === "valkyrie" ||
          world.slug === "driftline" ||
          world.slug === "aegis-helmet" ||
          world.slug === "veloce-gt" ||
          world.slug === "stratos-sneaker" ||
          world.slug === "vintage-clock" ||
          world.slug === "retro-boombox" ||
          world.slug === "kivo-bento" ||
          world.slug === "helvetik-swiss" ||
          world.slug === "neopop-studio" ||
          world.slug === "vanta-pay" ||
          world.slug === "prompt-canvas" ||
          world.slug === "velour-atelier" ||
          world.slug === "portal-foundry" ||
          world.slug === "monolith-folio" ||
          world.slug === "vitesse-gt" ||
          world.slug === "aero-horizon" ||
          world.slug === "atelier-kinetik" ||
          world.slug === "lumen-cinema" ||
          world.slug === "cobalt-gallery" ||
          world.slug === "hyper-synth" ||
          world.slug === "glacier-expedition" ||
          world.slug === "violet-biolab" ||
          world.slug === "coral-athletics" ||
          world.slug === "kinetic-zine" ||
          world.slug === "arcade-retro" ||
          world.slug === "bauhaus-studio" ||
          world.slug === "neon-ramen" ||
          world.slug === "submarine-abyss" ||
          world.slug === "brutalist-arch" ||
          world.slug === "kinetic-sculpture" ||
          world.slug === "cyber-cybernetics" ||
          world.slug === "solar-yacht" ||
          world.slug === "orbital-hotel" ||
          world.slug === "aevion-lidar" ||
          world.slug === "melon-shader" ||
          world.slug === "running-gallery" ||
          world.slug === "cherry-defense" ||
          world.slug === "hamol-orbital" ||
          world.slug === "awake-kinetic" ||
          world.slug === "mailstrike-ai" ||
          world.slug === "dope-brutalist" ||
          world.slug === "uixmat-signal" ||
          world.slug === "pixel-meadow" ||
          world.slug === "fusio-cryo" ||
          world.slug === "richard-house";
        return (
          <Link
            key={world.slug}
            href={`/${world.slug}/?lang=${locale}`}
            onMouseEnter={() => setHoveredWorld(world.slug)}
            onMouseLeave={() => setHoveredWorld(null)}
            onFocus={() => setHoveredWorld(world.slug)}
            onBlur={() => setHoveredWorld(null)}
            className={cn(
              "group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 sm:p-7 backdrop-blur-md transition-all duration-500",
              isActive
                ? "border-white/35 bg-[#12100e]/86 -translate-y-1 shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
                : "border-white/12 bg-[#12100e]/68 hover:border-white/25",
            )}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300"
              style={{
                backgroundColor: world.paletteAccent,
                opacity: isActive ? 1 : 0.48,
              }}
            />

            <div>
              <div className="flex items-baseline justify-between gap-4">
                <span
                  className="font-mono-telemetry text-xs tracking-wider"
                  style={{ color: world.paletteAccent }}
                >
                  {world.romanIndex}
                </span>
                <span className="text-xs text-[#cfc6b8]/80">{world.discipline}</span>
              </div>

              <h3
                className={cn(
                  "mt-4 text-2xl font-semibold text-[#fbf7f0] sm:text-3xl",
                  isTechDisplay
                    ? "font-display-marine marine-leading"
                    : "font-serif-editorial display-leading",
                )}
              >
                {world.brand}
              </h3>

              <p className="mt-1.5 text-sm font-medium text-[#e8dfd2]">
                {world.title}
              </p>

              <p className="mt-3.5 text-sm leading-relaxed text-[#c6bdb0]">
                {world.summary}
              </p>
            </div>

            <div className="mt-7 space-y-3.5 border-t border-white/10 pt-4">
              <p className="text-xs text-[#b5ab9e]">{world.craftNote}</p>
              <div
                className="inline-flex items-center gap-2 text-sm font-medium transition-colors"
                style={{ color: world.paletteAccent }}
              >
                <span>{world.cta}</span>
                <EnterIcon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );

  return (
    <div className="relative min-h-screen font-sans-body text-[#f4efe8]">
      <PortalCanvas activeWorld={hoveredWorld} dir={dir} />

      <div
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            "radial-gradient(circle at 50% 25%, rgba(11,10,9,0.12) 0%, rgba(11,10,9,0.75) 68%, rgba(11,10,9,0.94) 100%)",
        }}
      />

      <TopNav brand={copy.studioName} world="portal" />

      <main className="relative z-20 mx-auto flex min-h-screen max-w-7xl flex-col justify-between px-5 pb-14 pt-28 sm:px-8 sm:pt-36">
        {/* Hero statement */}
        <section className="max-w-3xl space-y-5">
          <h1 className="font-serif-editorial display-leading text-4xl font-semibold text-[#fbf7f0] sm:text-6xl">
            {copy.heroTitle}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[#d9d0c3] sm:text-lg">
            {copy.heroSubtitle}
          </p>
        </section>

        {/* Volume XVI — Eastern Europe Wave 2: 3 HM + 7 Top Dec 2026 Nominees */}
        <section aria-label={copy.volumeSixteenTitle} className="mt-14 space-y-5">
          <h2 className="text-sm font-medium text-[#5be39a]">
            {copy.volumeSixteenTitle}
          </h2>
          {renderGrid(vol16)}
        </section>

        {/* Volume XV — Eastern Europe Wave 1: 3 Awwwards SOTD + 7 Honorable Mentions */}
        <section aria-label={copy.volumeFifteenTitle} className="mt-12 space-y-5">
          <h2 className="text-sm font-medium text-[#ff8c2b]">
            {copy.volumeFifteenTitle}
          </h2>
          {renderGrid(vol15)}
        </section>

        {/* Volume XIV — 10 Ultra-Premium 3D, GLSL & Bespoke Interactive Worlds */}
        <section aria-label={copy.volumeFourteenTitle} className="mt-12 space-y-5">
          <h2 className="text-sm font-medium text-[#d8b979]">
            {copy.volumeFourteenTitle}
          </h2>
          {renderGrid(vol14)}
        </section>

        {/* Volume XIII — 10 Experimental Creative & Interactive Coding Worlds */}
        <section aria-label={copy.volumeThirteenTitle} className="mt-12 space-y-5">
          <h2 className="text-sm font-medium text-[#e8ff52]">
            {copy.volumeThirteenTitle}
          </h2>
          {renderGrid(vol13)}
        </section>

        {/* Volume XII — 10 Chromatic & Stylistic Vanguard Worlds */}
        <section aria-label={copy.volumeTwelveTitle} className="mt-12 space-y-5">
          <h2 className="text-sm font-medium text-[#38bdf8]">
            {copy.volumeTwelveTitle}
          </h2>
          {renderGrid(vol12)}
        </section>

        {/* Volume XI — 10 Next-Level Vertical Masterpieces */}
        <section aria-label={copy.volumeElevenTitle} className="mt-12 space-y-5">
          <h2 className="text-sm font-medium text-[#f59e0b]">
            {copy.volumeElevenTitle}
          </h2>
          {renderGrid(vol11)}
        </section>

        {/* Volume X — 6 Agency-Grade Graphic Flagships (Dribbble / Awwwards SOTD / Godly) */}
        <section aria-label={copy.volumeTenTitle} className="mt-12 space-y-5">
          <h2 className="text-sm font-medium text-[#b9ff3b]">
            {copy.volumeTenTitle}
          </h2>
          {renderGrid(vol10)}
        </section>

        {/* Volume IX — 10 Dribbble / Awwwards / YouTube Inspired Concepts */}
        <section aria-label={copy.volumeNineTitle} className="mt-12 space-y-5">
          <h2 className="text-sm font-medium text-[#2dd4bf]">
            {copy.volumeNineTitle}
          </h2>
          {renderGrid(vol9)}
        </section>

        {/* Volume VIII — Museum & Atelier PBR Real-GLB Editions */}
        <section aria-label={copy.volumeEightTitle} className="mt-12 space-y-5">
          <h2 className="text-sm font-medium text-[#c084fc]">
            {copy.volumeEightTitle}
          </h2>
          {renderGrid(vol8)}
        </section>

        {/* Volume VII — 10 Studio PBR Real-GLB Editions */}
        <section aria-label={copy.volumeSevenTitle} className="mt-12 space-y-5">
          <h2 className="text-sm font-medium text-[#e2b76a]">
            {copy.volumeSevenTitle}
          </h2>
          {renderGrid(vol7)}
        </section>

        {/* Volume VI — AAA Game-Style 3D Worlds */}
        <section aria-label={copy.volumeSixTitle} className="mt-12 space-y-5">
          <h2 className="text-sm font-medium text-[#f59e0b]">
            {copy.volumeSixTitle}
          </h2>
          {renderGrid(vol6)}
        </section>

        {/* Volume V — Optical Glassmorphism Editions */}
        <section aria-label={copy.volumeFiveTitle} className="mt-12 space-y-5">
          <h2 className="text-sm font-medium text-[#7aa7ff]">
            {copy.volumeFiveTitle}
          </h2>
          {renderGrid(vol5)}
        </section>

        {/* Volume IV — Newest Photorealistic Cinematic 3D Worlds */}
        <section aria-label={copy.volumeFourTitle} className="mt-12 space-y-5">
          <h2 className="text-sm font-medium text-[#2dd4bf]">
            {copy.volumeFourTitle}
          </h2>
          {renderGrid(vol4)}
        </section>

        {/* Volume III — Photorealistic Studio CAD Additions */}
        <section aria-label={copy.volumeThreeTitle} className="mt-12 space-y-5">
          <h2 className="text-sm font-medium text-[#d99f54]">
            {copy.volumeThreeTitle}
          </h2>
          {renderGrid(vol3)}
        </section>

        {/* Volume II */}
        <section aria-label={copy.volumeTwoTitle} className="mt-12 space-y-5">
          <h2 className="text-sm font-medium text-[#cfc6b8]">
            {copy.volumeTwoTitle}
          </h2>
          {renderGrid(vol2)}
        </section>

        {/* Volume I */}
        <section aria-label={copy.volumeOneTitle} className="mt-12 space-y-5">
          <h2 className="text-sm font-medium text-[#b5ab9e]">
            {copy.volumeOneTitle}
          </h2>
          {renderGrid(vol1)}
        </section>

        <footer className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-[#a99f91] sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.colophonLeft}</span>
          <span>{copy.colophonRight}</span>
        </footer>
      </main>
    </div>
  );
}
