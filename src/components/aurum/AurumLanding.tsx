"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Check, Disc3, Volume2, VolumeX } from "lucide-react";
import {
  AURUM_CONTENT,
  type PressingId,
  type TurntableSpeedId,
} from "@/i18n/aurum";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useScrollChoreography } from "@/lib/scrollProgress";
import { TopNav } from "@/components/shared/TopNav";
import { ChapterRail } from "@/components/shared/ChapterRail";
import { AurumCanvas } from "@/components/aurum/AurumCanvas";
import { cn } from "@/lib/cn";

const SPEED_ORDER: TurntableSpeedId[] = ["standby", "rpm33", "rpm45"];
const PRESSING_ORDER: PressingId[] = ["tehran", "vienna", "andalus"];

export function AurumLanding() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = AURUM_CONTENT[locale];

  const [speedMode, setSpeedMode] = useState<TurntableSpeedId>("rpm33");
  const [pressingId, setPressingId] = useState<PressingId>("tehran");
  const [audioOn, setAudioOn] = useState<boolean>(false);

  // Optional gentle Web Audio API harmonic analog chord (muted until user clicks)
  const audioRef = useRef<{
    ctx: AudioContext;
    gain: GainNode;
    osc1: OscillatorNode;
    osc2: OscillatorNode;
  } | null>(null);

  // Audition form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [room, setRoom] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const sectionIds = useMemo(() => copy.chapters.map((c) => c.id), [copy.chapters]);
  const { progressRef, activeIndex, scrollToSection } =
    useScrollChoreography(sectionIds);

  const activePressing = copy.tonearm.pressings[pressingId];

  // Sync optional harmonic synthesizer pitch & gain cleanly
  useEffect(() => {
    const node = audioRef.current;
    if (!node) return;
    const now = node.ctx.currentTime;
    const mult = speedMode === "rpm45" ? 1.12 : 1.0;
    const freq = activePressing.baseFreq * mult;
    node.osc1.frequency.setTargetAtTime(freq, now, 0.2);
    node.osc2.frequency.setTargetAtTime(freq * 1.498, now, 0.2); // warm perfect fifth
    node.gain.gain.setTargetAtTime(
      audioOn && speedMode !== "standby" ? 0.045 : 0.0001,
      now,
      0.25,
    );
  }, [audioOn, speedMode, activePressing.baseFreq]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        try {
          audioRef.current.osc1.stop();
          audioRef.current.osc2.stop();
          void audioRef.current.ctx.close();
        } catch {
          // Ignore already-closed audio context
        }
        audioRef.current = null;
      }
    };
  }, []);

  const toggleSound = () => {
    if (!audioRef.current) {
      const AudioCtor = window.AudioContext;
      if (!AudioCtor) return;
      const ctx = new AudioCtor();
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 620;
      const gain = ctx.createGain();
      gain.gain.value = 0.0001;

      const osc1 = ctx.createOscillator();
      osc1.type = "triangle";
      osc1.frequency.value = activePressing.baseFreq;

      const osc2 = ctx.createOscillator();
      osc2.type = "sine";
      osc2.frequency.value = activePressing.baseFreq * 1.498;

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc1.start();
      osc2.start();
      audioRef.current = { ctx, gain, osc1, osc2 };
    }
    if (audioRef.current.ctx.state === "suspended") {
      void audioRef.current.ctx.resume();
    }
    if (speedMode === "standby") {
      setSpeedMode("rpm33");
    }
    setAudioOn((prev) => !prev);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes("@")) {
      setError(copy.audition.validationError);
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const selectedRoom = room || copy.audition.rooms[0];

  return (
    <div className="theme-aurum relative min-h-screen font-sans-body text-[#f4eee6]">
      <AurumCanvas
        scrollProgressRef={progressRef}
        speedMode={speedMode}
        pressingId={pressingId}
        dir={dir}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(14,13,12,0.48) 0%, rgba(14,13,12,0.08) 44%, rgba(14,13,12,0.7) 100%)",
        }}
      />

      <TopNav
        brand={copy.brand}
        world="aurum"
        ctaLabel={copy.hero.primaryCta}
        ctaHref="#aurum-audition"
        accentClass="border-[#e0b46a]/50 bg-[#e0b46a]/14 text-[#faf4ea] hover:bg-[#e0b46a] hover:text-[#12100e]"
      />

      <ChapterRail
        chapters={copy.chapters}
        activeIndex={activeIndex}
        accentColor="#e0b46a"
        onSelect={scrollToSection}
      />

      {/* Live Turntable Drive & Sound HUD */}
      <div className="fixed inset-x-0 bottom-4 z-30 flex justify-center px-3 pointer-events-none">
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 sm:gap-4 rounded-2xl sm:rounded-full border border-[#e0b46a]/25 bg-[#12100e]/84 px-3.5 py-2 backdrop-blur-md shadow-[0_14px_40px_rgba(0,0,0,0.5)]">
          <div className="flex items-center gap-1.5">
            <Disc3
              className={cn(
                "h-3.5 w-3.5 text-[#e0b46a] shrink-0",
                speedMode !== "standby" && "animate-spin",
              )}
              style={{ animationDuration: speedMode === "rpm45" ? "2.6s" : "3.6s" }}
              aria-hidden="true"
            />
            <span className="hidden md:inline text-[11px] text-[#c7b9a4]">
              {copy.hud.speedLabel}
            </span>
            <div className="flex items-center gap-1">
              {SPEED_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSpeedMode(id)}
                  aria-pressed={speedMode === id}
                  className={cn(
                    "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                    speedMode === id
                      ? "bg-[#e0b46a] text-[#12100e]"
                      : "text-[#e5d9c8]/80 hover:bg-white/10",
                  )}
                >
                  {copy.hud.speeds[id]}
                </button>
              ))}
            </div>
          </div>

          <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />

          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={audioOn}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition-colors",
              audioOn
                ? "border-[#e0b46a] bg-[#e0b46a]/18 text-[#fbf5ec]"
                : "border-white/15 text-[#ddd0be] hover:border-white/30",
            )}
          >
            {audioOn ? (
              <Volume2 className="h-3.5 w-3.5 text-[#e0b46a]" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
            )}
            <span>{audioOn ? copy.hud.soundOn : copy.hud.soundOff}</span>
          </button>
        </div>
      </div>

      {/* 5-Act Scroll Narrative */}
      <main className="relative z-20 mx-auto max-w-7xl px-5 sm:px-8">
        {/* ACT I: HERO */}
        <section
          id="aurum-hero"
          className="flex min-h-screen flex-col justify-end pb-28 pt-28 sm:pb-28"
        >
          <div className="max-w-lg rounded-3xl border border-[#e0b46a]/22 bg-[#12100e]/64 p-6 sm:p-9 backdrop-blur-md">
            <p className="font-mono-telemetry text-xs text-[#e0b46a]">
              {copy.modelCode}
            </p>
            <h1 className="mt-3 font-serif-editorial display-leading text-4xl font-semibold text-[#fbf7f0] sm:text-[3.25rem]">
              {copy.hero.headline}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#dbd0c0] sm:text-base">
              {copy.hero.lead}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#aurum-audition"
                className="inline-flex items-center justify-center rounded-full bg-[#e0b46a] px-6 py-2.5 text-sm font-semibold text-[#12100e] transition hover:bg-[#efc783]"
              >
                {copy.hero.primaryCta}
              </a>
              <a
                href="#aurum-platter"
                className="inline-flex items-center justify-center rounded-full border border-[#e8dac5]/30 px-5 py-2.5 text-sm font-medium text-[#f4eee6] transition hover:border-[#e0b46a] hover:bg-[#e0b46a]/10"
              >
                {copy.hero.secondaryCta}
              </a>
            </div>
            <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-white/12 pt-5 sm:grid-cols-4">
              {copy.hero.specs.map((item) => (
                <div key={item.label} className="space-y-1">
                  <dt className="text-[11px] text-[#b4a48f]">{item.label}</dt>
                  <dd className="font-mono-telemetry text-sm font-medium text-[#fbf5ec]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ACT II: MAGNETIC PLATTER ISOLATION */}
        <section
          id="aurum-platter"
          className="flex min-h-screen items-center py-24"
        >
          <div className="ms-auto max-w-xl rounded-3xl border border-[#e0b46a]/22 bg-[#12100e]/76 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fbf7f0] sm:text-5xl">
              {copy.platter.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#dbd0c0]">
              {copy.platter.body}
            </p>
            <dl className="mt-8 divide-y divide-white/12 border-y border-white/12">
              {copy.platter.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <div>
                    <dt className="text-sm font-semibold text-[#fbf7f0]">
                      {m.label}
                    </dt>
                    <p className="text-xs text-[#baa995]">{m.detail}</p>
                  </div>
                  <dd className="font-mono-telemetry text-base font-medium text-[#e0b46a] shrink-0">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ACT III: CARBON TONEARM & VINYL PRESSING STUDIO */}
        <section
          id="aurum-tonearm"
          className="flex min-h-screen items-center py-24"
        >
          <div className="max-w-xl rounded-3xl border border-[#e0b46a]/24 bg-[#12100e]/80 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fbf7f0] sm:text-5xl">
              {copy.tonearm.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#dbd0c0]">
              {copy.tonearm.body}
            </p>

            <p className="mt-6 text-xs text-[#cbb89e]">
              {copy.tonearm.pressingTitle}
            </p>
            <div className="mt-3 space-y-3">
              {PRESSING_ORDER.map((id) => {
                const item = copy.tonearm.pressings[id];
                const active = pressingId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setPressingId(id);
                      if (speedMode === "standby") setSpeedMode("rpm33");
                    }}
                    aria-pressed={active}
                    className={cn(
                      "flex w-full cursor-pointer items-start gap-4 rounded-2xl border p-4 text-start transition-all",
                      active
                        ? "border-[#e0b46a] bg-[#e0b46a]/14"
                        : "border-white/12 bg-black/30 hover:border-white/25",
                    )}
                  >
                    <span
                      className="mt-1 h-7 w-7 shrink-0 rounded-full border-2 border-black/80 shadow-inner"
                      style={{ backgroundColor: item.labelHex }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="text-sm font-semibold text-[#fbf7f0]">
                        {item.title}
                      </div>
                      <div className="text-xs text-[#e0b46a]">{item.artist}</div>
                      <div className="font-mono-telemetry text-[11px] text-[#afa08d]">
                        {item.format}
                      </div>
                      <p className="pt-1 text-xs leading-relaxed text-[#d4c7b5]">
                        {item.note}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ACT IV: CLASS-A 300B VALVES */}
        <section
          id="aurum-valves"
          className="flex min-h-screen items-center py-24"
        >
          <div className="ms-auto max-w-xl rounded-3xl border border-[#ff7a38]/25 bg-[#12100e]/78 p-7 sm:p-10 backdrop-blur-md">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fbf7f0] sm:text-5xl">
              {copy.valves.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#dbd0c0]">
              {copy.valves.body}
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/12 pt-6">
              {copy.valves.specs.map((spec) => (
                <div key={spec.label} className="space-y-1">
                  <dt className="text-xs text-[#baa995]">{spec.label}</dt>
                  <dd className="font-mono-telemetry text-lg font-medium text-[#ffad78]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ACT V: PRIVATE AUDITION */}
        <section
          id="aurum-audition"
          className="flex min-h-screen items-center py-28 pb-36"
        >
          <div className="mx-auto w-full max-w-2xl rounded-3xl border border-[#e0b46a]/25 bg-[#12100e]/84 p-7 sm:p-11 backdrop-blur-md">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fbf7f0] sm:text-5xl">
              {copy.audition.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#dbd0c0]">
              {copy.audition.body}
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-[#e0b46a]/40 bg-[#e0b46a]/12 p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-[#fbf7f0]">
                  <Check className="h-5 w-5 text-[#e0b46a]" />
                  <h3 className="text-lg font-semibold">
                    {copy.audition.confirmedTitle}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#e3d7c6]">
                  {copy.audition.confirmedBody}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="cursor-pointer rounded-full border border-[#e0b46a]/50 px-5 py-2 text-xs font-medium text-[#fbf7f0] hover:bg-[#e0b46a]/18"
                >
                  {copy.audition.resetAction}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#c7b9a4]">
                      {copy.audition.nameLabel}
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={copy.audition.namePlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-[#fbf7f0] placeholder:text-[#7f7467] focus:border-[#e0b46a] focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#c7b9a4]">
                      {copy.audition.emailLabel}
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={copy.audition.emailPlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-[#fbf7f0] placeholder:text-[#7f7467] focus:border-[#e0b46a] focus:outline-none"
                      dir="ltr"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs text-[#c7b9a4]">
                    {copy.audition.roomLabel}
                  </span>
                  <select
                    value={selectedRoom}
                    onChange={(e) => setRoom(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#191613] px-4 py-3 text-sm text-[#fbf7f0] focus:border-[#e0b46a] focus:outline-none"
                  >
                    {copy.audition.rooms.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </label>

                {error && (
                  <p role="alert" className="text-xs text-[#ff9b7a]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-[#e0b46a] px-6 py-3.5 text-sm font-semibold text-[#12100e] transition hover:bg-[#efc783]"
                >
                  {copy.audition.submit}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
