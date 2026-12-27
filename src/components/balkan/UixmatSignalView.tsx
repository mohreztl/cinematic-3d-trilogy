"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Radio, Volume2, VolumeX } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EASTERN_WAVE2_EDITIONS } from "@/i18n/easternWave2Meta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import type { Locale } from "@/i18n/types";

type StationKey = "grid" | "sphere" | "vihren";

interface StationSpec {
  id: StationKey;
  code: string;
  title: string;
  coords: string;
  detail: string;
}

interface SignalCopy {
  brand: string;
  ctaNav: string;
  soundOn: string;
  soundOff: string;
  heroTitle: string;
  heroSub: string;
  stations: StationSpec[];
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, SignalCopy> = {
  fa: {
    brand: "سیگنال لب",
    ctaNav: "تغییر ایستگاه فضایی",
    soundOn: "سیگنال صوتی روشن",
    soundOff: "سیگنال صوتی خاموش",
    heroTitle: "مهندسی طراحی فضایی؛ مورفینگ زندهٔ ۳۰۰۰ ذره در تاریکی کیهانی.",
    heroSub:
      "الهام‌گرفته از uixmat بلغارستان؛ آسمان #0A0A0D، نشانه‌گیر بنفش الکتریک (#7C6DFF)، مختصات رادیوتلسکوپ و ۳ ایستگاه سه‌بعدی که ابر ذرات میان آن‌ها زنده تغییر شکل می‌دهد.",
    stations: [
      { id: "grid", code: "STATION 01", title: "شبکهٔ تلسکوپی (Grid)", coords: "43.08° N · 25.62° E", detail: "چیدمان ماتریسی ۳۰۰۰ ذره برای سیستم‌های طراحی دقیق و تایپوگرافی مهندسی." },
      { id: "sphere", code: "STATION 02", title: "کرهٔ سیگنال (Describe)", coords: "42.69° N · 23.32° E", detail: "تجمع ذرات روی مدار کروی با چرخش پیوسته و نشانه‌گیری زندهٔ ماوس." },
      { id: "vihren", code: "STATION 03", title: "قلهٔ ویهرن (Vihren)", coords: "41.76° N · 23.39° E", detail: "توپوگرافی کوهستانی بلغارستان رندرشده با امواج ذره‌ای بنفش الکتریک." },
    ],
    footerLeft: "سیگنال لب · پورتفولیوی فضایی و موتور مورفینگ ذرات",
    footerRight: "Three.js 3,000-Particle Morph Engine · #0A0A0D / #7C6DFF",
  },
  en: {
    brand: "Signal Lab",
    ctaNav: "Switch Station",
    soundOn: "Ambient Signal On",
    soundOff: "Ambient Signal Off",
    heroTitle: "Incoming transmission — spatial design engineering in real-time particles.",
    heroSub:
      "Inspired by Bulgaria's uixmat portfolio—obsidian void (#0A0A0D), electric indigo-violet HUD reticles (#7C6DFF), coordinates 43.08° N · 25.62° E, and 3 morphing 3,000-particle stations.",
    stations: [
      { id: "grid", code: "STATION 01", title: "Grid Telemetry", coords: "43.08° N · 25.62° E", detail: "Orthogonal lattice of 3,000 luminant points anchored to product systems craft." },
      { id: "sphere", code: "STATION 02", title: "Describe Core", coords: "42.69° N · 23.32° E", detail: "Orbital particle sphere reacting with magnetic drift around the pointer reticle." },
      { id: "vihren", code: "STATION 03", title: "Vihren Peak", coords: "41.76° N · 23.39° E", detail: "Procedural Balkan mountain ridge sculpted from pulsing indigo starlight." },
    ],
    footerLeft: "Signal Lab · Interactive WebGL Cosmic Portfolio",
    footerRight: "3,000-Particle Three.js Morph Engine · #0A0A0D / #7C6DFF",
  },
  ar: {
    brand: "سيغنال لاب",
    ctaNav: "تبديل المحطة",
    soundOn: "الإشارة الصوتية مفعّلة",
    soundOff: "الإشارة الصوتية صامتة",
    heroTitle: "إرسالٌ وارد — هندسة التصميم المكاني بتحوّل ٣٠٠٠ ذرة حيّة.",
    heroSub:
      "مستوحى من uixmat البلغاري؛ فضاء أسود (#0A0A0D)، مؤشر بنفسجي كهربائي (#7C6DFF) و٣ محطات تتحوّل بينها الذرات بسلاسة عبر Three.js.",
    stations: [
      { id: "grid", code: "STATION 01", title: "محطة الشبكة (Grid)", coords: "43.08° N · 25.62° E", detail: "تشكيل شبكي دقيق من ٣٠٠٠ ذرة مضيئة لأنظمة التصميم الهندسي." },
      { id: "sphere", code: "STATION 02", title: "نواة الإشارة (Describe)", coords: "42.69° N · 23.32° E", detail: "كرة مدارية متفاعلة مع مؤشر الاستهداف في الوقت الحقيقي." },
      { id: "vihren", code: "STATION 03", title: "قمة فيهرين (Vihren)", coords: "41.76° N · 23.39° E", detail: "تضاريس جبلية منحوتة بالضوء البنفسجي والذرات المتوهجة." },
    ],
    footerLeft: "سيغنال لاب · مختبر الذرات الكوني WebGL",
    footerRight: "محرّك تحوّل ٣٠٠٠ ذرة Three.js · #0A0A0D / #7C6DFF",
  },
};

export function UixmatSignalView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = EASTERN_WAVE2_EDITIONS["uixmat-signal"];
  const rootRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<{ ctx: AudioContext; osc: OscillatorNode; gain: GainNode } | null>(null);

  const [station, setStation] = useState<StationKey>("grid");
  const [soundOn, setSoundOn] = useState(false);
  const stationRef = useRef<StationKey>("grid");
  stationRef.current = station;
  const activeSpec = copy.stations.find((s) => s.id === station) ?? copy.stations[0];

  useFlagshipScroll(rootRef);

  // Subtle Web Audio cosmic drone toggle
  useEffect(() => {
    if (!soundOn) {
      if (audioRef.current) {
        try {
          audioRef.current.osc.stop();
        } catch {
          // ignore
        }
        audioRef.current = null;
      }
      return;
    }
    try {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new Ctor();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(110, ctx.currentTime);
      gain.gain.setValueAtTime(0.035, ctx.currentTime);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      audioRef.current = { ctx, osc, gain };
    } catch {
      // ignore
    }
    return () => {
      if (audioRef.current) {
        try {
          audioRef.current.osc.stop();
        } catch {
          // ignore
        }
        audioRef.current = null;
      }
    };
  }, [soundOn]);

  // 3,000-Particle Three.js Morph Engine across Grid / Sphere / Vihren Peak
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / Math.max(1, mount.clientHeight), 0.1, 80);
    camera.position.set(0, 1.4, 7.2);

    const count = 3000;
    const gridTarget = new Float32Array(count * 3);
    const sphereTarget = new Float32Array(count * 3);
    const vihrenTarget = new Float32Array(count * 3);
    const current = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const cViolet = new THREE.Color("#7c6dff");
    const cIndigo = new THREE.Color("#5b5bff");
    const cWhite = new THREE.Color("#f3f3f5");

    const side = Math.ceil(Math.sqrt(count));
    for (let i = 0; i < count; i++) {
      const gx = ((i % side) / side - 0.5) * 6.8;
      const gz = (Math.floor(i / side) / side - 0.5) * 6.8;
      gridTarget[i * 3] = gx;
      gridTarget[i * 3 + 1] = Math.sin(gx * 1.1) * Math.cos(gz * 1.1) * 0.45;
      gridTarget[i * 3 + 2] = gz;

      // Fibonacci sphere
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.35;
      sphereTarget[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      sphereTarget[i * 3 + 1] = r * Math.cos(phi);
      sphereTarget[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      // Vihren mountain peak
      const peak = Math.exp(-(gx * gx + gz * gz) * 0.28) * 2.9 + Math.sin(gx * 1.8) * Math.cos(gz * 1.6) * 0.35 - 0.9;
      vihrenTarget[i * 3] = gx;
      vihrenTarget[i * 3 + 1] = peak;
      vihrenTarget[i * 3 + 2] = gz;

      current[i * 3] = gridTarget[i * 3];
      current[i * 3 + 1] = gridTarget[i * 3 + 1];
      current[i * 3 + 2] = gridTarget[i * 3 + 2];

      const col = i % 7 === 0 ? cWhite : i % 2 === 0 ? cViolet : cIndigo;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(current, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const mat = new THREE.PointsMaterial({ size: 0.052, vertexColors: true, transparent: true, opacity: 0.92 });
    const cloud = new THREE.Points(geo, mat);
    scene.add(cloud);

    let mx = 0;
    let my = 0;
    const onMove = (e: PointerEvent) => {
      const r = mount.getBoundingClientRect();
      mx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
      my = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
    };
    const onResize = () => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / Math.max(1, mount.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("resize", onResize);

    const timer = new THREE.Timer();
    timer.connect(document);

    renderer.setAnimationLoop(() => {
      timer.update();
      const t = timer.getElapsed();
      const st = stationRef.current;
      const target = st === "grid" ? gridTarget : st === "sphere" ? sphereTarget : vihrenTarget;

      const posAttr = geo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < count * 3; i++) {
        current[i] += (target[i] - current[i]) * 0.065;
      }
      posAttr.needsUpdate = true;

      cloud.rotation.y = t * 0.16 + mx * 0.45;
      cloud.rotation.x = 0.25 + my * 0.2;
      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      timer.dispose();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-[#0a0a0d] text-[#f3f3f5] font-sans-body">
      <TopNav
        brand={copy.brand}
        world="uixmat-signal"
        ctaLabel={copy.ctaNav}
        ctaHref="#stations"
        accentClass={meta.navAccentBtn}
      />

      <section className="relative min-h-[92svh] flex flex-col justify-between pt-24 pb-12 px-6 sm:px-10 overflow-hidden">
        <div ref={mountRef} className="absolute inset-0 h-full w-full" />

        {/* Violet HUD Reticle Bar */}
        <div className="relative z-10 mx-auto w-full max-w-6xl flex flex-wrap items-center justify-between gap-4 font-mono-telemetry text-xs text-[#8e8e9e]">
          <span className="inline-flex items-center gap-2 text-[#7c6dff]">
            <Radio className="h-3.5 w-3.5 animate-pulse" />
            SIGNAL ACQUIRED · {activeSpec.coords}
          </span>
          <button
            type="button"
            onClick={() => setSoundOn((s) => !s)}
            className="inline-flex items-center gap-2 rounded-full border border-[#7c6dff]/40 bg-[#141419]/85 px-4 py-1.5 text-xs text-[#f3f3f5] backdrop-blur-md"
          >
            {soundOn ? <Volume2 className="h-3.5 w-3.5 text-[#7c6dff]" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span>{soundOn ? copy.soundOn : copy.soundOff}</span>
          </button>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl mt-auto pt-36 space-y-8">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-display-marine text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05] text-[#f3f3f5] drop-shadow-[0_4px_24px_rgba(10,10,13,0.95)]">
              {copy.heroTitle}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[#d4d4e0] drop-shadow-[0_2px_14px_rgba(10,10,13,0.98)]">{copy.heroSub}</p>
          </div>

          {/* 3 Spatial Morphing Station Switcher */}
          <div id="stations" className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {copy.stations.map((s) => {
              const active = s.id === station;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStation(s.id)}
                  className={`text-start rounded-2xl border p-5 backdrop-blur-md transition-all duration-200 active:scale-[0.98] ${
                    active
                      ? "border-[#7c6dff] bg-[#7c6dff]/16 shadow-[0_0_32px_rgba(124,109,255,0.28)]"
                      : "border-white/12 bg-[#141419]/75 hover:border-[#7c6dff]/50"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono-telemetry text-[11px] text-[#7c6dff]">
                    <span>{s.code}</span>
                    <span className="text-[#8e8e9e]">{s.coords}</span>
                  </div>
                  <h2 className="mt-2.5 text-lg font-semibold text-white">{s.title}</h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#a8a8b8]">{s.detail}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-xs text-[#8e8e9e]">
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-4">
          <span>{copy.footerLeft}</span>
          <span className="font-mono-telemetry text-[#7c6dff]">{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
