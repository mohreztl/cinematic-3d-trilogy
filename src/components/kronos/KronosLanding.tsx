"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Check, Crosshair, Layers, ScanLine } from "lucide-react";
import {
  KRONOS_CONTENT,
  type ChassisCoatId,
  type RobotPoseId,
} from "@/i18n/kronos";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useScrollChoreography } from "@/lib/scrollProgress";
import { TopNav } from "@/components/shared/TopNav";
import { ChapterRail } from "@/components/shared/ChapterRail";
import { KronosCanvas } from "@/components/kronos/KronosCanvas";
import { cn } from "@/lib/cn";

const POSE_ORDER: RobotPoseId[] = ["assembly", "metrology", "calibrate"];
const COAT_ORDER: ChassisCoatId[] = ["ceramic", "titanium", "stealth"];

export function KronosLanding() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = KRONOS_CONTENT[locale];

  const [robotPose, setRobotPose] = useState<RobotPoseId>("metrology");
  const [chassisCoat, setChassisCoat] = useState<ChassisCoatId>("ceramic");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [sector, setSector] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const sectionIds = useMemo(() => copy.chapters.map((c) => c.id), [copy.chapters]);
  const { progressRef, activeIndex, scrollToSection } =
    useScrollChoreography(sectionIds);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes("@")) {
      setError(copy.demo.validationError);
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const selectedSector = sector || copy.demo.sectors[0];

  return (
    <div className="theme-kronos relative min-h-screen font-sans-marine text-[#eef6fa]">
      <KronosCanvas
        scrollProgressRef={progressRef}
        robotPose={robotPose}
        chassisCoat={chassisCoat}
        dir={dir}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,13,18,0.46) 0%, rgba(10,13,18,0.06) 44%, rgba(10,13,18,0.72) 100%)",
        }}
      />

      <TopNav
        brand={copy.brand}
        world="kronos"
        ctaLabel={copy.hero.primaryCta}
        ctaHref="#kronos-demo"
        accentClass="border-[#2dd4bf]/50 bg-[#2dd4bf]/14 text-[#f0fdfa] hover:bg-[#2dd4bf] hover:text-[#0a0d12]"
      />

      <ChapterRail
        chapters={copy.chapters}
        activeIndex={activeIndex}
        accentColor="#2dd4bf"
        onSelect={scrollToSection}
      />

      {/* Live Kinematics & Shell Finish HUD */}
      <div className="fixed inset-x-0 bottom-4 z-30 flex justify-center px-3 pointer-events-none">
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 sm:gap-4 rounded-2xl sm:rounded-full border border-[#2dd4bf]/25 bg-[#0a0d12]/86 px-3.5 py-2 backdrop-blur-md shadow-[0_14px_40px_rgba(0,0,0,0.55)]">
          <div className="flex items-center gap-1.5">
            <Crosshair className="h-3.5 w-3.5 text-[#2dd4bf] shrink-0" aria-hidden="true" />
            <div className="flex items-center gap-1">
              {POSE_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setRobotPose(id)}
                  aria-pressed={robotPose === id}
                  className={cn(
                    "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                    robotPose === id
                      ? "bg-[#2dd4bf] text-[#0a0d12]"
                      : "text-[#d2e4ec]/80 hover:bg-white/10",
                  )}
                >
                  {copy.hud.poses[id]}
                </button>
              ))}
            </div>
          </div>

          <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />

          <div className="flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-[#2dd4bf] shrink-0" aria-hidden="true" />
            <div className="flex items-center gap-1">
              {COAT_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setChassisCoat(id)}
                  aria-pressed={chassisCoat === id}
                  className={cn(
                    "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                    chassisCoat === id
                      ? "bg-[#eef4f8] text-[#0a0d12]"
                      : "text-[#d2e4ec]/80 hover:bg-white/10",
                  )}
                >
                  {copy.hud.coats[id]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 5-Act Scroll Narrative */}
      <main className="relative z-20 mx-auto max-w-7xl px-5 sm:px-8">
        <section
          id="kronos-hero"
          className="flex min-h-screen flex-col justify-end pb-28 pt-28 sm:pb-28"
        >
          <div className="max-w-lg rounded-3xl border border-[#2dd4bf]/22 bg-[#0a0d12]/66 p-6 sm:p-9 backdrop-blur-md">
            <p className="font-mono-telemetry text-xs text-[#2dd4bf]">
              {copy.modelCode}
            </p>
            <h1 className="mt-3 font-display-marine marine-leading text-4xl font-bold text-[#f4fafe] sm:text-5xl">
              {copy.hero.headline}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#c2d4e0] sm:text-base">
              {copy.hero.lead}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#kronos-demo"
                className="inline-flex items-center justify-center rounded-full bg-[#2dd4bf] px-6 py-2.5 text-sm font-semibold text-[#0a0d12] transition hover:bg-[#5eead4]"
              >
                {copy.hero.primaryCta}
              </a>
              <button
                type="button"
                onClick={() => setRobotPose("metrology")}
                className="inline-flex cursor-pointer items-center justify-center rounded-full border border-white/25 px-5 py-2.5 text-sm font-medium text-[#eef6fa] transition hover:border-[#2dd4bf] hover:bg-[#2dd4bf]/10"
              >
                {copy.hero.secondaryCta}
              </button>
            </div>
            <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-white/12 pt-5 sm:grid-cols-4">
              {copy.hero.specs.map((item) => (
                <div key={item.label} className="space-y-1">
                  <dt className="text-[11px] text-[#8ea5b5]">{item.label}</dt>
                  <dd
                    dir="ltr"
                    className="font-mono-telemetry text-sm font-medium text-[#f4fafe] text-start"
                  >
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section
          id="kronos-kin"
          className="flex min-h-screen items-center py-24"
        >
          <div className="ms-auto max-w-xl rounded-3xl border border-[#2dd4bf]/22 bg-[#0a0d12]/78 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-display-marine marine-leading text-3xl font-bold text-[#f4fafe] sm:text-5xl">
              {copy.kinematics.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#c2d4e0]">
              {copy.kinematics.body}
            </p>
            <dl className="mt-8 divide-y divide-white/12 border-y border-white/12">
              {copy.kinematics.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <div className="max-w-sm">
                    <dt className="text-sm font-semibold text-[#f4fafe]">
                      {m.label}
                    </dt>
                    <p className="text-xs text-[#98b0c0]">{m.note}</p>
                  </div>
                  <dd className="font-mono-telemetry text-sm font-medium text-[#2dd4bf] shrink-0">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section
          id="kronos-pose"
          className="flex min-h-screen items-center py-24"
        >
          <div className="max-w-xl rounded-3xl border border-[#2dd4bf]/24 bg-[#0a0d12]/82 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-display-marine marine-leading text-3xl font-bold text-[#f4fafe] sm:text-5xl">
              {copy.programs.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#c2d4e0]">
              {copy.programs.body}
            </p>
            <div className="mt-7 space-y-3">
              {POSE_ORDER.map((id) => {
                const item = copy.programs.poseNotes[id];
                const active = robotPose === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setRobotPose(id)}
                    aria-pressed={active}
                    className={cn(
                      "w-full cursor-pointer rounded-2xl border p-4 text-start transition-all",
                      active
                        ? "border-[#2dd4bf] bg-[#2dd4bf]/12"
                        : "border-white/12 bg-black/30 hover:border-white/25",
                    )}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-[#f4fafe]">
                        {item.title}
                      </span>
                      <span className="font-mono-telemetry text-xs text-[#2dd4bf]">
                        {item.tolerance} · {item.torque}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#c6d9e6]">
                      {item.note}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="kronos-coat"
          className="flex min-h-screen items-center py-24"
        >
          <div className="ms-auto max-w-xl rounded-3xl border border-[#2dd4bf]/22 bg-[#0a0d12]/80 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-display-marine marine-leading text-3xl font-bold text-[#f4fafe] sm:text-5xl">
              {copy.tooling.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#c2d4e0]">
              {copy.tooling.body}
            </p>
            <div className="mt-7 space-y-3">
              {COAT_ORDER.map((id) => {
                const item = copy.tooling.coats[id];
                const active = chassisCoat === id;
                const swatch =
                  id === "ceramic"
                    ? "#edf1f5"
                    : id === "titanium"
                      ? "#b8c4d1"
                      : "#1e232c";
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setChassisCoat(id)}
                    aria-pressed={active}
                    className={cn(
                      "flex w-full cursor-pointer items-start gap-4 rounded-2xl border p-4 text-start transition-all",
                      active
                        ? "border-[#2dd4bf] bg-[#2dd4bf]/12"
                        : "border-white/12 bg-black/30 hover:border-white/25",
                    )}
                  >
                    <span
                      className="mt-1 h-6 w-6 shrink-0 rounded-full border border-white/35"
                      style={{ backgroundColor: swatch }}
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <div className="text-sm font-semibold text-[#f4fafe]">
                        {item.name}
                      </div>
                      <div className="text-xs text-[#2dd4bf]">{item.shell}</div>
                      <div className="text-xs text-[#98b0c0]">{item.joints}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="kronos-demo"
          className="flex min-h-screen items-center py-28 pb-36"
        >
          <div className="mx-auto w-full max-w-2xl rounded-3xl border border-[#2dd4bf]/26 bg-[#0a0d12]/86 p-7 sm:p-11 backdrop-blur-md">
            <h2 className="font-display-marine marine-leading text-3xl font-bold text-[#f4fafe] sm:text-5xl">
              {copy.demo.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#c2d4e0]">
              {copy.demo.body}
            </p>
            {submitted ? (
              <div className="mt-8 rounded-2xl border border-[#2dd4bf]/40 bg-[#2dd4bf]/12 p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-[#f4fafe]">
                  <Check className="h-5 w-5 text-[#2dd4bf]" />
                  <h3 className="text-lg font-semibold">
                    {copy.demo.confirmedTitle}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#d4e7f0]">
                  {copy.demo.confirmedBody}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="cursor-pointer rounded-full border border-[#2dd4bf]/50 px-5 py-2 text-xs font-medium text-[#f4fafe] hover:bg-[#2dd4bf]/20"
                >
                  {copy.demo.resetAction}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#9cb2c2]">
                      {copy.demo.nameLabel}
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={copy.demo.namePlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-[#f4fafe] placeholder:text-[#607382] focus:border-[#2dd4bf] focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#9cb2c2]">
                      {copy.demo.emailLabel}
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={copy.demo.emailPlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-[#f4fafe] placeholder:text-[#607382] focus:border-[#2dd4bf] focus:outline-none"
                      dir="ltr"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="flex items-center gap-1.5 text-xs text-[#9cb2c2]">
                    <ScanLine className="h-3.5 w-3.5 text-[#2dd4bf]" aria-hidden="true" />
                    {copy.demo.sectorLabel}
                  </span>
                  <select
                    value={selectedSector}
                    onChange={(e) => setSector(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#121822] px-4 py-3 text-sm text-[#f4fafe] focus:border-[#2dd4bf] focus:outline-none"
                  >
                    {copy.demo.sectors.map((s) => (
                      <option key={s} value={s}>
                        {s}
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
                  className="w-full cursor-pointer rounded-full bg-[#2dd4bf] px-6 py-3.5 text-sm font-semibold text-[#0a0d12] transition hover:bg-[#5eead4]"
                >
                  {copy.demo.submit}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
