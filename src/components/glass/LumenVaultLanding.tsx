"use client";

import { useState, type FormEvent, type PointerEvent } from "react";
import { ShieldCheck, Wifi } from "lucide-react";
import {
  LUMEN_VAULT_CONTENT,
  type VaultCardFinishId,
} from "@/i18n/lumenVault";
import { PORTAL_CONTENT } from "@/i18n/portal";
import { useLanguageStore } from "@/store/useLanguageStore";
import { TopNav } from "@/components/shared/TopNav";
import { GlassBackdropCanvas } from "@/components/glass/GlassBackdropCanvas";
import { cn } from "@/lib/cn";

const FINISH_ORDER: VaultCardFinishId[] = ["obsidian", "emerald", "platinum"];

const BUCKET_WEIGHTS = [0.55, 0.3, 0.15] as const;
const BLENDED_APY = 0.05355; // 55%*5.1% + 30%*6.4% + 15%*4.2%

const USD_FORMAT = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function LumenVaultLanding() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = LUMEN_VAULT_CONTENT[locale];
  const portalCopy = PORTAL_CONTENT[locale];

  const [finish, setFinish] = useState<VaultCardFinishId>("obsidian");
  const [capital, setCapital] = useState<number>(2_500_000);

  // Interactive 3D pointer tilt state for the Sapphire-Glass Private Card
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 30 });

  // Onboarding form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [formState, setFormState] = useState<"idle" | "error" | "ok">("idle");

  const handleCardPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 16,
      ry: (px - 0.5) * 18,
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
    });
  };

  const handleCardPointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 30 });
  };

  const handleOnboardingSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const n = name.trim();
    const em = email.trim();
    if (!n || !em || !em.includes("@") || !em.includes(".")) {
      setFormState("error");
      return;
    }
    setFormState("ok");
  };

  const projectedReturn = Math.round(capital * BLENDED_APY);

  const cardSurfaceStyle =
    finish === "emerald"
      ? "linear-gradient(135deg, rgba(16, 185, 129, 0.34) 0%, rgba(6, 46, 38, 0.62) 55%, rgba(8, 22, 26, 0.78) 100%)"
      : finish === "platinum"
        ? "linear-gradient(135deg, rgba(226, 232, 240, 0.32) 0%, rgba(71, 85, 105, 0.42) 55%, rgba(15, 23, 42, 0.72) 100%)"
        : "linear-gradient(135deg, rgba(30, 41, 59, 0.66) 0%, rgba(10, 17, 28, 0.76) 55%, rgba(6, 12, 18, 0.88) 100%)";

  const cardBorderAccent =
    finish === "emerald"
      ? "rgba(110, 231, 183, 0.45)"
      : finish === "platinum"
        ? "rgba(241, 245, 249, 0.48)"
        : "rgba(52, 211, 153, 0.28)";

  return (
    <div className="theme-lumen-vault relative min-h-screen bg-[#060a10] font-sans-marine text-[#f0fdf7]">
      <GlassBackdropCanvas variant="lumen" vaultFinish={finish} />

      <TopNav
        brand={copy.brand}
        world="lumen-vault"
        ctaLabel={copy.hero.primaryCta}
        ctaHref="#onboarding"
        accentClass="border-[#10b981]/45 bg-[#10b981]/15 text-[#ecfdf5] hover:bg-[#10b981]/28"
      />

      <main className="relative z-20 mx-auto max-w-7xl px-5 pb-20 pt-28 sm:px-8 sm:pt-36">
        {/* Hero + Interactive 3D Tilting Frosted Glass Card */}
        <section className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="glass-pane-obsidian space-y-6 rounded-[2rem] p-7 sm:p-9 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.06] px-4 py-1.5 text-xs font-medium text-[#a7f3d0]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#34d399]" aria-hidden="true" />
              <span>{copy.tagline}</span>
            </div>

            <h1 className="font-display-marine marine-leading text-4xl font-semibold text-[#f8fffb] sm:text-5xl lg:text-[3.35rem]">
              {copy.hero.headline}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#b9ccd4] sm:text-lg">
              {copy.hero.lead}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#onboarding"
                className="inline-flex items-center justify-center rounded-full bg-[#10b981] px-6 py-3 text-sm font-semibold text-[#04100b] shadow-[0_14px_34px_rgba(16,185,129,0.28)] transition hover:bg-[#34d399]"
              >
                {copy.hero.primaryCta}
              </a>
              <a
                href="#allocator"
                className="glass-pane-obsidian inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium text-[#ecfdf5] transition hover:border-white/30"
              >
                {copy.hero.secondaryCta}
              </a>
            </div>

            {/* Key institutional metrics */}
            <div className="grid grid-cols-3 gap-4 border-t border-white/12 pt-6">
              {copy.hero.metrics.map((m) => (
                <div key={m.label}>
                  <div className="font-mono-telemetry text-xl font-semibold text-[#34d399] sm:text-2xl">
                    {m.value}
                  </div>
                  <div className="mt-1 text-xs text-[#9cb2bc]">{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive 3D Perspective Frosted Glass Private Treasury Card */}
          <div className="flex flex-col items-center gap-6 lg:col-span-6">
            <div
              className="w-full max-w-[460px]"
              style={{ perspective: "1100px" }}
              onPointerMove={handleCardPointerMove}
              onPointerLeave={handleCardPointerLeave}
            >
              <div
                className="relative aspect-[1.586/1] w-full overflow-hidden rounded-3xl p-6 transition-transform duration-200 ease-out sm:p-7"
                style={{
                  background: cardSurfaceStyle,
                  backdropFilter: "blur(26px) saturate(185%)",
                  WebkitBackdropFilter: "blur(26px) saturate(185%)",
                  border: `1px solid ${cardBorderAccent}`,
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  boxShadow:
                    "inset 0 1px 0 rgba(255,255,255,0.34), 0 32px 80px rgba(0,0,0,0.62)",
                }}
              >
                {/* Live pointer-following specular glass sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.24) 0%, rgba(52,211,153,0.08) 32%, transparent 66%)`,
                  }}
                />

                {/* Subtle engraved optical hairline geometry */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-white/10"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-16 -left-10 h-56 w-56 rounded-full border border-[#34d399]/15"
                />

                <div className="relative z-10 flex h-full flex-col justify-between" dir="ltr">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-telemetry text-[11px] font-medium tracking-[0.18em] text-[#d1fae5]">
                      {copy.cardMeta.tier}
                    </span>
                    <Wifi className="h-4 w-4 rotate-90 text-white/75" aria-hidden="true" />
                  </div>

                  {/* Metallic EMV Chip + Masked Vault Number */}
                  <div className="space-y-4">
                    <svg
                      width="44"
                      height="32"
                      viewBox="0 0 44 32"
                      fill="none"
                      aria-hidden="true"
                    >
                      <rect
                        x="0.75"
                        y="0.75"
                        width="42.5"
                        height="30.5"
                        rx="5.5"
                        fill="url(#emvGrad)"
                        stroke="rgba(255,255,255,0.45)"
                        strokeWidth="1.2"
                      />
                      <path
                        d="M15 1V31M29 1V31M1 11H15M29 11H43M1 21H15M29 21H43"
                        stroke="rgba(15,23,42,0.45)"
                        strokeWidth="1.1"
                      />
                      <defs>
                        <linearGradient id="emvGrad" x1="0" y1="0" x2="44" y2="32">
                          <stop offset="0%" stopColor="#e2d1b0" />
                          <stop offset="50%" stopColor="#f7ecd4" />
                          <stop offset="100%" stopColor="#b89d6b" />
                        </linearGradient>
                      </defs>
                    </svg>

                    <div className="font-mono-telemetry text-lg tracking-[0.22em] text-white/95 sm:text-xl">
                      4819 &nbsp;•••• &nbsp;•••• &nbsp;9042
                    </div>
                  </div>

                  <div className="flex items-end justify-between text-xs">
                    <div>
                      <div className="font-mono-telemetry text-[10px] text-white/55">
                        HOLDER
                      </div>
                      <div className="mt-0.5 font-mono-telemetry text-xs font-medium tracking-wider text-white/95">
                        {copy.cardMeta.holder}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono-telemetry text-[10px] text-white/55">
                        VALID THRU
                      </div>
                      <div className="mt-0.5 font-mono-telemetry text-xs font-medium text-white/95">
                        {copy.cardMeta.valid}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Glass Card Material Finish Switcher */}
            <div className="glass-pane-obsidian inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl p-2">
              <span className="px-2.5 text-xs text-[#9cb2bc]">
                {copy.cardFinishLabel}
              </span>
              <div className="flex items-center gap-1">
                {FINISH_ORDER.map((id) => {
                  const active = finish === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setFinish(id)}
                      aria-pressed={active}
                      className={cn(
                        "cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-medium transition-all",
                        active
                          ? "bg-[#10b981] text-[#04100b] shadow-sm"
                          : "text-[#c8dce4] hover:bg-white/10 hover:text-white",
                      )}
                    >
                      {copy.cardFinishes[id]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Treasury Yield & Allocation Simulator */}
        <section id="allocator" className="mt-24">
          <div className="glass-pane-obsidian rounded-3xl p-6 sm:p-9">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <h2 className="font-display-marine marine-leading text-3xl font-semibold text-[#f8fffb]">
                  {copy.allocator.heading}
                </h2>
                <p className="text-sm leading-relaxed text-[#b2c7d0] sm:text-base">
                  {copy.allocator.body}
                </p>

                <div className="grid grid-cols-2 gap-4 pt-3">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <div className="text-xs text-[#9cb2bc]">
                      {copy.allocator.yieldLabel}
                    </div>
                    <div className="mt-1.5 font-mono-telemetry text-2xl font-semibold text-[#34d399]">
                      5.36%
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <div className="text-xs text-[#9cb2bc]">
                      {copy.allocator.projectedLabel}
                    </div>
                    <div
                      className="mt-1.5 font-mono-telemetry text-2xl font-semibold text-[#f8fffb]"
                      dir="ltr"
                    >
                      +{USD_FORMAT.format(projectedReturn)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between space-y-6 lg:col-span-7">
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <label
                      htmlFor="vault-capital-slider"
                      className="text-sm font-medium text-[#d1e4ec]"
                    >
                      {copy.allocator.capitalLabel}
                    </label>
                    <span
                      className="font-mono-telemetry text-2xl font-semibold text-[#f8fffb] sm:text-3xl"
                      dir="ltr"
                    >
                      {USD_FORMAT.format(capital)}
                    </span>
                  </div>

                  <input
                    id="vault-capital-slider"
                    type="range"
                    min={250_000}
                    max={25_000_000}
                    step={250_000}
                    value={capital}
                    onChange={(e) => setCapital(Number(e.target.value))}
                    className="vault-slider mt-4 w-full cursor-pointer"
                  />

                  <div
                    className="mt-2 flex justify-between font-mono-telemetry text-[11px] text-[#8da5b0]"
                    dir="ltr"
                  >
                    <span>$250K</span>
                    <span>$10M</span>
                    <span>$25M</span>
                  </div>
                </div>

                {/* Optical Segmented Allocation Bar */}
                <div className="space-y-3">
                  <div
                    className="flex h-3 overflow-hidden rounded-full bg-white/10 p-0.5"
                    aria-hidden="true"
                  >
                    <div
                      className="h-full rounded-s-full bg-[#10b981]"
                      style={{ width: "55%" }}
                    />
                    <div
                      className="mx-0.5 h-full bg-[#d4b483]"
                      style={{ width: "30%" }}
                    />
                    <div
                      className="h-full rounded-e-full bg-[#38bdf8]"
                      style={{ width: "15%" }}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {copy.allocator.buckets.map((bucket, idx) => {
                      const sliceAmount = Math.round(capital * BUCKET_WEIGHTS[idx]);
                      const dotColor =
                        idx === 0
                          ? "#10b981"
                          : idx === 1
                            ? "#d4b483"
                            : "#38bdf8";
                      return (
                        <div
                          key={bucket.label}
                          className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs text-[#c7dae2]">
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: dotColor }}
                              />
                              {bucket.pct}
                            </span>
                            <span className="font-mono-telemetry text-[11px] text-[#34d399]">
                              {bucket.apy}
                            </span>
                          </div>
                          <div className="mt-2 text-xs font-medium text-[#f0fdf7]">
                            {bucket.label}
                          </div>
                          <div
                            className="mt-1 font-mono-telemetry text-sm font-semibold text-[#d1e4ec]"
                            dir="ltr"
                          >
                            {USD_FORMAT.format(sliceAmount)}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cold-Storage Solvency Pillars */}
        <section className="mt-24 space-y-8">
          <h2 className="font-display-marine marine-leading max-w-2xl text-3xl font-semibold text-[#f8fffb] sm:text-4xl">
            {copy.pillarsHeading}
          </h2>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {copy.pillars.map((pillar) => (
              <article
                key={pillar.title}
                className="glass-pane-obsidian flex flex-col justify-between rounded-3xl p-6 sm:p-7"
              >
                <div>
                  <span className="inline-flex rounded-full border border-[#10b981]/30 bg-[#10b981]/12 px-3 py-1 font-mono-telemetry text-xs text-[#6ee7b7]">
                    {pillar.metric}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-[#f8fffb]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#aec3cd]">
                    {pillar.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Private Onboarding Form */}
        <section id="onboarding" className="mt-24">
          <div className="glass-pane-obsidian mx-auto max-w-3xl rounded-3xl p-7 sm:p-10">
            <h2 className="font-display-marine marine-leading text-3xl font-semibold text-[#f8fffb]">
              {copy.onboarding.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#b2c7d0] sm:text-base">
              {copy.onboarding.body}
            </p>

            <form
              onSubmit={handleOnboardingSubmit}
              noValidate
              className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              <div>
                <label
                  htmlFor="vault-name"
                  className="mb-1.5 block text-xs font-medium text-[#b9ccd4]"
                >
                  {copy.onboarding.nameLabel}
                </label>
                <input
                  id="vault-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (formState !== "idle") setFormState("idle");
                  }}
                  placeholder={copy.onboarding.namePlaceholder}
                  className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#34d399] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="vault-email"
                  className="mb-1.5 block text-xs font-medium text-[#b9ccd4]"
                >
                  {copy.onboarding.emailLabel}
                </label>
                <input
                  id="vault-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (formState !== "idle") setFormState("idle");
                  }}
                  placeholder={copy.onboarding.emailPlaceholder}
                  className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#34d399] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 flex flex-col items-start gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-[#10b981] px-7 py-3 text-sm font-semibold text-[#04100b] transition hover:bg-[#34d399]"
                >
                  {copy.onboarding.submit}
                </button>

                {formState === "error" && (
                  <p role="alert" className="text-xs font-medium text-[#fca5a5]">
                    {copy.onboarding.validationError}
                  </p>
                )}
                {formState === "ok" && (
                  <p role="status" className="text-xs font-medium text-[#6ee7b7]">
                    {copy.onboarding.confirmed}
                  </p>
                )}
              </div>
            </form>
          </div>
        </section>

        <footer className="mt-16 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-[#8da5b0] sm:flex-row sm:items-center sm:justify-between">
          <span>
            {copy.brand} · {copy.tagline}
          </span>
          <span>{portalCopy.colophonRight}</span>
        </footer>
      </main>
    </div>
  );
}
