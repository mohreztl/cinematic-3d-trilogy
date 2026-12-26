"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Radio, Volume2 } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { PREMIER_EDITIONS } from "@/i18n/premierMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface ChordPreset {
  id: string;
  name: string;
  freqs: number[];
  bars: number[];
}

interface HifiCopy {
  brand: string;
  ctaNav: string;
  roomTag: string;
  heroTitle: string;
  heroSub: string;
  auditionLabel: string;
  tubeLabel: string;
  triode: string;
  ultralinear: string;
  chords: ChordPreset[];
  specs: Array<{ k: string; v: string }>;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, HifiCopy> = {
  fa: {
    brand: "لابراتوار آکوستیک کوبه",
    ctaNav: "جلسه شنیداری خصوصی",
    roomTag: "KŌBE LISTENING ROOM · HAND-TURNED HINOKI HORN",
    heroTitle: "چوبِ سدرِ هینوکی، گرمای لامپ خلاء و صدای بی‌پرده.",
    heroSub:
      "اسپیکر هورن تراکتیکس سه‌بعدی دست‌تراش در Three.js؛ یکی از ۳ آکورد گرم کلاس A را کلیک کنید تا صدای واقعی Web Audio پخش شود و نمودار طیف فرکانس کهربایی به رقص درآید.",
    auditionLabel: "پخش آکورد زندهٔ کلاس A (Web Audio)",
    tubeLabel: "مدار بایاس لامپ 300B",
    triode: "تریود خالص (8W)",
    ultralinear: "اولترالینیر (24W)",
    chords: [
      { id: "jazz", name: "آکورد جاز نیمه‌شب", freqs: [220, 261.63, 329.63, 392], bars: [62, 78, 92, 85, 74, 68, 56, 48, 38, 30] },
      { id: "cello", name: "آداجیو ویولنسل گرم", freqs: [130.81, 196, 246.94, 329.63], bars: [95, 90, 82, 70, 58, 45, 36, 28, 22, 18] },
      { id: "vinyl", name: "طنین هارمونیک آنالوگ", freqs: [174.61, 220, 261.63, 349.23], bars: [70, 84, 88, 94, 86, 76, 65, 55, 44, 34] },
    ],
    specs: [
      { k: "حساسیت آکوستیک", v: "104 dB / 1W @ 1m" },
      { k: "چوب شیپور هورن", v: "سدر ژاپنی هینوکی ۱۸ لایه دست‌تراش" },
      { k: "پاسخ فرکانسی", v: "28 Hz — 22,000 Hz (±1.8 dB)" },
    ],
    footerLeft: "لابراتوار آکوستیک کوبه · اسپیکرهای هورن چوبی و آمپلی‌فایر لامپی",
    footerRight: "مدل هورن سه‌بعدی Three.js + سنتزگر هارمونیک کلاس A",
  },
  en: {
    brand: "Kōbe Acoustic Lab",
    ctaNav: "Private Audition",
    roomTag: "KŌBE LISTENING ROOM · HAND-TURNED HINOKI HORN",
    heroTitle: "Carved Hinoki Cedar, Triode Glow & Effortless Air.",
    heroSub:
      "A 104 dB Tractrix wooden horn rendered live in Three.js—audition three warm Class-A harmonic voicings via Web Audio and switch between Single-Ended Triode and Ultralinear bias.",
    auditionLabel: "Audition Live Class-A Voicing (Web Audio)",
    tubeLabel: "300B Vacuum Tube Bias",
    triode: "Pure Triode (8W)",
    ultralinear: "Ultralinear (24W)",
    chords: [
      { id: "jazz", name: "Midnight Jazz Chord", freqs: [220, 261.63, 329.63, 392], bars: [62, 78, 92, 85, 74, 68, 56, 48, 38, 30] },
      { id: "cello", name: "Warm Cello Adagio", freqs: [130.81, 196, 246.94, 329.63], bars: [95, 90, 82, 70, 58, 45, 36, 28, 22, 18] },
      { id: "vinyl", name: "Analog Triode Glow", freqs: [174.61, 220, 261.63, 349.23], bars: [70, 84, 88, 94, 86, 76, 65, 55, 44, 34] },
    ],
    specs: [
      { k: "Sensitivity", v: "104 dB / 1W @ 1m" },
      { k: "Horn Material", v: "18-Ply Hand-Turned Hinoki Cedar" },
      { k: "Frequency Span", v: "28 Hz — 22,000 Hz (±1.8 dB)" },
    ],
    footerLeft: "Kōbe Acoustic Lab · Hand-Turned Cedar Horns & Tube Amplification",
    footerRight: "Real-Time 3D Three.js Tractrix Horn + Playable Web Audio Voicings",
  },
  ar: {
    brand: "مختبر كوبي الصوتي",
    ctaNav: "جلسة استماع خاصة",
    roomTag: "KŌBE LISTENING ROOM · HAND-TURNED HINOKI HORN",
    heroTitle: "خشبُ الأرز المنحوت، توهّجُ الصمامات وصوتٌ دافئ.",
    heroSub:
      "سماعة بوق خشبية ثلاثية الأبعاد عبر Three.js بحساسية ١٠٤ ديسيبل؛ استمع لـ٣ أكوردات صمامية حيّة عبر Web Audio وبدّل بين وضع Triode وUltralinear.",
    auditionLabel: "عزف أكورد صمامي حي (Web Audio)",
    tubeLabel: "تحيّز صمام 300B",
    triode: "تريود نقي (8W)",
    ultralinear: "ألترا لينير (24W)",
    chords: [
      { id: "jazz", name: "أكورد جاز ليلي", freqs: [220, 261.63, 329.63, 392], bars: [62, 78, 92, 85, 74, 68, 56, 48, 38, 30] },
      { id: "cello", name: "دفء التشيلو العميق", freqs: [130.81, 196, 246.94, 329.63], bars: [95, 90, 82, 70, 58, 45, 36, 28, 22, 18] },
      { id: "vinyl", name: "رنين الفينيل التماثلي", freqs: [174.61, 220, 261.63, 349.23], bars: [70, 84, 88, 94, 86, 76, 65, 55, 44, 34] },
    ],
    specs: [
      { k: "الحساسية الصوتية", v: "104 dB / 1W @ 1m" },
      { k: "خامة البوق", v: "خشب أرز هينوكي منحوت يدوياً" },
      { k: "الاستجابة الترددية", v: "28 Hz — 22,000 Hz (±1.8 dB)" },
    ],
    footerLeft: "مختبر كوبي الصوتي · سماعات بوق خشبية ومضخّمات صمامية",
    footerRight: "بوق ثلاثي الأبعاد حي عبر Three.js + عزف هارموني Web Audio",
  },
};

export function RareVinylHifiView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = PREMIER_EDITIONS["rare-vinyl-hifi"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const tubeLightRef = useRef<THREE.PointLight | null>(null);

  useFlagshipScroll(rootRef);

  const [chordIdx, setChordIdx] = useState(0);
  const [triode, setTriode] = useState(true);
  const [playing, setPlaying] = useState(false);

  const chord = copy.chords[chordIdx] ?? copy.chords[0];

  // Mount Three.js Sculpted Tractrix Wood Acoustic Horn + Glowing 300B Vacuum Tube
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#231710");

    const camera = new THREE.PerspectiveCamera(36, host.clientWidth / Math.max(1, host.clientHeight), 0.1, 40);
    camera.position.set(2.8, 0.95, 5.8);
    camera.lookAt(0, -0.05, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    host.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight("#ffead1", 0.52));
    const key = new THREE.DirectionalLight("#fff1d9", 2.2);
    key.position.set(4, 6, 5);
    scene.add(key);

    const tubeGlow = new THREE.PointLight("#ff6a00", 3.4, 9);
    tubeGlow.position.set(0, -0.5, 1.3);
    scene.add(tubeGlow);
    tubeLightRef.current = tubeGlow;

    const rig = new THREE.Group();

    // Sculpted Tractrix Exponential Wooden Horn via LatheGeometry
    const hornPts: THREE.Vector2[] = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      const r = 0.22 + Math.pow(t, 2.7) * 1.12;
      const y = (t - 0.5) * 1.9;
      hornPts.push(new THREE.Vector2(r, y));
    }
    const hornGeo = new THREE.LatheGeometry(hornPts, 64);
    const woodMat = new THREE.MeshPhysicalMaterial({
      color: "#b87c4c",
      roughness: 0.34,
      metalness: 0.06,
      clearcoat: 0.55,
      clearcoatRoughness: 0.25,
      side: THREE.DoubleSide,
    });
    const horn = new THREE.Mesh(hornGeo, woodMat);
    horn.rotation.x = Math.PI / 2;
    horn.position.set(0, 0.45, 0.2);
    rig.add(horn);

    // Brass Compression Driver Phase Plug
    const plugGeo = new THREE.SphereGeometry(0.24, 32, 24);
    const brassMat = new THREE.MeshStandardMaterial({ color: "#d4a454", metalness: 0.92, roughness: 0.18 });
    const plug = new THREE.Mesh(plugGeo, brassMat);
    plug.position.set(0, 0.45, -0.62);
    rig.add(plug);

    // Smoked Walnut Amplifier Plinth
    const plinthGeo = new THREE.BoxGeometry(2.8, 0.48, 1.9);
    const walnutMat = new THREE.MeshStandardMaterial({ color: "#2c1d14", roughness: 0.62 });
    const plinth = new THREE.Mesh(plinthGeo, walnutMat);
    plinth.position.set(0, -1.02, 0);
    rig.add(plinth);

    // Twin Glowing 300B Vacuum Tubes
    const bulbGeo = new THREE.CylinderGeometry(0.14, 0.16, 0.52, 24);
    const bulbMat = new THREE.MeshPhysicalMaterial({
      color: "#ff9a3c",
      emissive: "#ea580c",
      emissiveIntensity: 1.4,
      roughness: 0.1,
      transmission: 0.55,
      thickness: 0.3,
    });
    for (const tx of [-0.65, 0.65]) {
      const bulb = new THREE.Mesh(bulbGeo, bulbMat);
      bulb.position.set(tx, -0.52, 0.58);
      rig.add(bulb);
    }

    scene.add(rig);

    const handleResize = () => {
      if (!host) return;
      camera.aspect = host.clientWidth / Math.max(1, host.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(host.clientWidth, host.clientHeight);
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(host);

    renderer.render(scene, camera);

    let raf = 0;
    let t = 0;
    const animate = () => {
      t += 0.008;
      rig.rotation.y = Math.sin(t * 0.7) * 0.28;
      tubeGlow.intensity = 3.2 + Math.sin(t * 4) * 0.35;
      renderer.render(scene, camera);
      raf = window.requestAnimationFrame(animate);
    };
    raf = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      hornGeo.dispose();
      woodMat.dispose();
      plugGeo.dispose();
      brassMat.dispose();
      plinthGeo.dispose();
      walnutMat.dispose();
      bulbGeo.dispose();
      bulbMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, []);

  const auditionChord = useCallback(
    (idx: number) => {
      setChordIdx(idx);
      setPlaying(true);
      const target = copy.chords[idx] ?? copy.chords[0];
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        target.freqs.forEach((f, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = triode ? "triangle" : "sine";
          osc.frequency.setValueAtTime(f, ctx.currentTime + i * 0.04);
          gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.04);
          gain.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + i * 0.04 + 0.08);
          gain.gain.exponentialRampToValueAtTime(0.0008, ctx.currentTime + 1.15);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(ctx.currentTime + i * 0.04);
          osc.stop(ctx.currentTime + 1.2);
        });
      } catch {
        // audio blocked
      }
      window.setTimeout(() => setPlaying(false), 1100);
    },
    [copy.chords, triode],
  );

  return (
    <div
      ref={rootRef}
      className="theme-rare-vinyl-hifi min-h-screen bg-[#f2e8d8] font-sans-body text-[#2c1d14]"
    >
      <TopNav
        brand={copy.brand}
        world="rare-vinyl-hifi"
        ctaLabel={copy.ctaNav}
        ctaHref="#audition-deck"
        accentClass={meta.navAccentBtn}
      />

      <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-24 sm:px-10 sm:pt-28">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Three.js Wooden Tractrix Horn & 300B Tubes */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[30px] border border-[#2c1d14]/20 bg-[#231710] shadow-[0_32px_90px_rgba(44,29,20,0.22)]">
              <div ref={hostRef} className="h-[440px] w-full sm:h-[510px]" />

              {/* Live Amber Frequency Response Visualizer Bar */}
              <div className="border-t border-[#c69749]/25 bg-[#1a110b] px-6 py-4">
                <div className="flex items-end justify-between gap-2 h-12">
                  {chord.bars.map((val, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t bg-gradient-to-t from-[#ea580c] to-[#f59e0b] transition-all duration-300"
                      style={{ height: `${Math.min(100, playing ? val : Math.round(val * 0.65))}%` }}
                    />
                  ))}
                </div>
                <div dir="ltr" className="mt-2 flex justify-between font-mono-telemetry text-[10px] text-[#c69749]">
                  <span>28 Hz</span>
                  <span>250 Hz</span>
                  <span>1 kHz</span>
                  <span>8 kHz</span>
                  <span>22 kHz</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Typography + Playable Audiophile Console */}
          <div id="audition-deck" className="space-y-6 lg:col-span-5">
            <div dir="ltr" className="inline-flex items-center gap-2 font-mono-telemetry text-[11px] font-bold tracking-widest text-[#ea580c]">
              <Radio className="h-3.5 w-3.5" />
              <span>{copy.roomTag}</span>
            </div>

            <h1
              data-hero-stagger
              className="font-serif-editorial display-leading text-[clamp(2.35rem,4.2vw,3.95rem)] font-bold text-[#2c1d14]"
            >
              {copy.heroTitle}
            </h1>

            <p data-hero-stagger className="text-sm leading-relaxed text-[#5c4637] sm:text-base">
              {copy.heroSub}
            </p>

            {/* Audition Chords & Tube Bias Switcher */}
            <div className="space-y-4 rounded-3xl border border-[#2c1d14]/15 bg-[#faf4e8] p-6">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>{copy.tubeLabel}</span>
                <div className="inline-flex rounded-full border border-[#2c1d14]/20 p-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setTriode(true)}
                    className={cn("rounded-full px-3 py-1 font-bold transition", triode ? "bg-[#ea580c] text-white" : "text-[#2c1d14]")}
                  >
                    {copy.triode}
                  </button>
                  <button
                    type="button"
                    onClick={() => setTriode(false)}
                    className={cn("rounded-full px-3 py-1 font-bold transition", !triode ? "bg-[#2c1d14] text-[#f2e8d8]" : "text-[#2c1d14]")}
                  >
                    {copy.ultralinear}
                  </button>
                </div>
              </div>

              <div className="space-y-2 border-t border-[#2c1d14]/12 pt-4">
                <div className="text-xs font-bold text-[#ea580c]">{copy.auditionLabel}</div>
                <div className="space-y-2">
                  {copy.chords.map((c, idx) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => auditionChord(idx)}
                      className={cn(
                        "flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-xs font-bold transition active:scale-[0.98]",
                        chordIdx === idx
                          ? "border-[#2c1d14] bg-[#2c1d14] text-[#f2e8d8]"
                          : "border-[#2c1d14]/18 bg-white text-[#2c1d14] hover:border-[#ea580c]",
                      )}
                    >
                      <span>{c.name}</span>
                      <Volume2 className={cn("h-4 w-4", chordIdx === idx ? "text-[#f59e0b]" : "text-[#ea580c]")} />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 3 Acoustic Specs */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {copy.specs.map((s) => (
                <div key={s.k} className="rounded-2xl border border-[#2c1d14]/15 bg-[#faf4e8] p-4">
                  <div className="text-[11px] text-[#7a604e]">{s.k}</div>
                  <div className="mt-1 text-xs font-bold text-[#2c1d14]">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#2c1d14]/15 bg-[#2c1d14] px-5 py-6 text-xs text-[#f2e8d8] sm:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
          <span className="font-semibold text-[#c69749]">{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
