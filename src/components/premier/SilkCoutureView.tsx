"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Sparkles, Wind } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { PREMIER_EDITIONS } from "@/i18n/premierMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface SilkWeave {
  id: string;
  name: string;
  gsm: string;
  colorA: string;
  colorB: string;
  sheen: string;
}

interface SilkCopy {
  brand: string;
  ctaNav: string;
  seasonTag: string;
  heroTitle: string;
  heroSub: string;
  weaveLabel: string;
  tensionLabel: string;
  weaves: SilkWeave[];
  notes: Array<{ title: string; detail: string }>;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, SilkCopy> = {
  fa: {
    brand: "مِزون سوا",
    ctaNav: "درخواست نمونه پارچه",
    seasonTag: "HAUTE COUTURE · LYON SILK LOOMS · 2026",
    heroTitle: "موجِ ابریشم مایع؛ درخششِ ساتن زیر نور پاریس.",
    heroSub:
      "خانهٔ پارچه‌بافی اوت‌کوتور مِزون سوا؛ شیدر اختصاصی GLSL در Three.js موج و جلای ابریشم طبیعی را زنده رندر می‌کند—بین ۵ بافت کوتور جابه‌جا شوید و شدت نسیم را تنظیم کنید.",
    weaveLabel: "انتخاب بافت و رنگ ابریشم (GLSL زنده)",
    tensionLabel: "شدت موج و نسیم پارچه",
    weaves: [
      { id: "mulberry", name: "ساتن آلبالویی عمیق", gsm: "22 Momme", colorA: "#3a1429", colorB: "#9d3a62", sheen: "#f6d5df" },
      { id: "champagne", name: "ارگانزای شامپاین", gsm: "16 Momme", colorA: "#a37c61", colorB: "#e8cbb6", sheen: "#fff6ee" },
      { id: "emerald", name: "ژاکارد زمردین", gsm: "28 Momme", colorA: "#0c3329", colorB: "#2d8a6c", sheen: "#c9f5e6" },
      { id: "saffron", name: "ابریشم زعفرانی", gsm: "19 Momme", colorA: "#7d3510", colorB: "#e3912b", sheen: "#ffebc2" },
      { id: "midnight", name: "مخمل شب کبود", gsm: "30 Momme", colorA: "#121733", colorB: "#3d54a8", sheen: "#d6e2ff" },
    ],
    notes: [
      { title: "دستگاه‌های بافندگی چوبی لیون", detail: "تولید ۴ متر ابریشم خام در روز با تراکم ۲۲ مومه و بافت بدون گره." },
      { title: "رنگرزی گیاهی در حوضچه‌های مسی", detail: "عمق رنگ دوطیفی که با زاویهٔ دید میان سایهٔ مخملی و درخشش مرواریدی تغییر می‌کند." },
      { title: "ارسال آرشیو نمونه برای خانه‌های مد", detail: "پوشهٔ دست‌ساز شامل ۵ نمونهٔ برش‌خورده با برگهٔ مشخصات ریسندگی." },
    ],
    footerLeft: "مِزون سوا · خانهٔ ابریشم اوت‌کوتور لیون و پاریس",
    footerRight: "شیدر زندهٔ پارچهٔ ابریشم GLSL در Three.js با نورپردازی ساتن",
  },
  en: {
    brand: "Maison Soie",
    ctaNav: "Order Swatch Book",
    seasonTag: "HAUTE COUTURE · LYON SILK LOOMS · 2026",
    heroTitle: "Liquid Silk Rippling in Parisian Atelier Light.",
    heroSub:
      "A bespoke Three.js custom GLSL cloth shader reproducing anisotropic silk sheen—switch between 5 Lyon couture weaves and modulate ripple amplitude live.",
    weaveLabel: "Couture Silk Weave & Dye (Live GLSL)",
    tensionLabel: "Drapery Breeze Amplitude",
    weaves: [
      { id: "mulberry", name: "Mulberry Satin", gsm: "22 Momme", colorA: "#3a1429", colorB: "#9d3a62", sheen: "#f6d5df" },
      { id: "champagne", name: "Champagne Organza", gsm: "16 Momme", colorA: "#a37c61", colorB: "#e8cbb6", sheen: "#fff6ee" },
      { id: "emerald", name: "Emerald Jacquard", gsm: "28 Momme", colorA: "#0c3329", colorB: "#2d8a6c", sheen: "#c9f5e6" },
      { id: "saffron", name: "Saffron Dupioni", gsm: "19 Momme", colorA: "#7d3510", colorB: "#e3912b", sheen: "#ffebc2" },
      { id: "midnight", name: "Midnight Velvet", gsm: "30 Momme", colorA: "#121733", colorB: "#3d54a8", sheen: "#d6e2ff" },
    ],
    notes: [
      { title: "Heritage Lyon Shuttle Looms", detail: "Woven at 4 meters per day for fluid 22-momme bias drape with zero slub." },
      { title: "Two-Tone Iridescent Dye", detail: "Warp and weft yarns shift organically between shadow plum and luminous pearl highlights." },
      { title: "Private Couture Swatch Folio", detail: "Numbered archival binder shipped directly to ateliers in Paris, Milan, and Tehran." },
    ],
    footerLeft: "Maison Soie · Parisian & Lyon Haute Couture Silk House",
    footerRight: "Real-Time Custom GLSL Liquid Silk Shader in Three.js",
  },
  ar: {
    brand: "ميزون سوا",
    ctaNav: "طلب عينات القماش",
    seasonTag: "HAUTE COUTURE · LYON SILK LOOMS · 2026",
    heroTitle: "حريرٌ سائلٌ يتموّج تحت ضوء أتيليه باريس.",
    heroSub:
      "مظلّل GLSL مخصّص عبر Three.js يحاكي بريق الحرير الطبيعي؛ بدّل بين ٥ أقمشة أوت كوتور وتحكّم بقوة تموّج القماش لحظياً.",
    weaveLabel: "اختر نسيج ولون الحرير (GLSL حي)",
    tensionLabel: "شدة تموّج القماش",
    weaves: [
      { id: "mulberry", name: "ساتان التوت العميق", gsm: "22 Momme", colorA: "#3a1429", colorB: "#9d3a62", sheen: "#f6d5df" },
      { id: "champagne", name: "أورجانزا شامبانيا", gsm: "16 Momme", colorA: "#a37c61", colorB: "#e8cbb6", sheen: "#fff6ee" },
      { id: "emerald", name: "جاكار زمردي", gsm: "28 Momme", colorA: "#0c3329", colorB: "#2d8a6c", sheen: "#c9f5e6" },
      { id: "saffron", name: "حرير زعفراني", gsm: "19 Momme", colorA: "#7d3510", colorB: "#e3912b", sheen: "#ffebc2" },
      { id: "midnight", name: "مخمل منتصف الليل", gsm: "30 Momme", colorA: "#121733", colorB: "#3d54a8", sheen: "#d6e2ff" },
    ],
    notes: [
      { title: "أنوال ليون التراثية", detail: "نسج بطيء بمعدل ٤ أمتار يومياً لانسيابية حريرية فائقة الكثافة." },
      { title: "صباغة ثنائية الطيف", detail: "خيوط سدى ولحمة تتبدّل ألوانها بين الظل العميق واللمعان اللؤلؤي." },
      { title: "ألبوم عينات لدور الأزياء", detail: "ملف عينات مقصوصة يدوياً مع مواصفات النسيج والوزن." },
    ],
    footerLeft: "ميزون سوا · دار الحرير الفاخر في ليون وباريس",
    footerRight: "مظلّل GLSL حي لتموّجات الحرير عبر Three.js",
  },
};

export function SilkCoutureView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = PREMIER_EDITIONS["silk-couture"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const uniformsRef = useRef<{
    uTime: { value: number };
    uAmp: { value: number };
    uColorA: { value: THREE.Color };
    uColorB: { value: THREE.Color };
    uSheen: { value: THREE.Color };
  } | null>(null);

  useFlagshipScroll(rootRef);

  const [weaveIdx, setWeaveIdx] = useState(0);
  const [amplitude, setAmplitude] = useState(58);
  const weave = copy.weaves[weaveIdx] ?? copy.weaves[0];

  // Mount Custom GLSL Liquid Silk Shader Plane in Three.js
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, host.clientWidth / Math.max(1, host.clientHeight), 0.1, 20);
    camera.position.set(0, 0, 3.1);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    host.appendChild(renderer.domElement);

    const uniforms = {
      uTime: { value: 0 },
      uAmp: { value: 0.58 },
      uColorA: { value: new THREE.Color("#3a1429") },
      uColorB: { value: new THREE.Color("#9d3a62") },
      uSheen: { value: new THREE.Color("#f6d5df") },
    };
    uniformsRef.current = uniforms;

    const geo = new THREE.PlaneGeometry(5.2, 3.8, 96, 72);
    const mat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: `
        uniform float uTime;
        uniform float uAmp;
        varying vec2 vUv;
        varying vec3 vNormalDir;
        varying float vCrest;
        void main() {
          vUv = uv;
          vec3 pos = position;
          float p1 = pos.x * 2.6 + pos.y * 1.4 + uTime * 0.95;
          float p2 = pos.x * 1.4 - pos.y * 3.1 - uTime * 1.25;
          float p3 = (pos.x * 3.8 + pos.y * 2.9) + uTime * 0.7;
          float disp = (sin(p1) * 0.55 + cos(p2) * 0.35 + sin(p3) * 0.2) * 0.34 * uAmp;
          float dx = (cos(p1) * 2.6 * 0.55 - sin(p2) * 1.4 * 0.35 + cos(p3) * 3.8 * 0.2) * 0.34 * uAmp;
          float dy = (cos(p1) * 1.4 * 0.55 + sin(p2) * 3.1 * 0.35 + cos(p3) * 2.9 * 0.2) * 0.34 * uAmp;
          pos.z += disp;
          vNormalDir = normalize(vec3(-dx * 1.6, -dy * 1.6, 1.0));
          vCrest = disp;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        uniform vec3 uSheen;
        varying vec2 vUv;
        varying vec3 vNormalDir;
        varying float vCrest;
        void main() {
          vec3 N = normalize(vNormalDir);
          vec3 L1 = normalize(vec3(0.55, 0.65, 0.9));
          vec3 L2 = normalize(vec3(-0.7, -0.3, 0.8));
          vec3 V = vec3(0.0, 0.0, 1.0);
          float diff = clamp(dot(N, L1) * 0.75 + 0.32, 0.0, 1.0);
          vec3 H1 = normalize(L1 + V);
          vec3 H2 = normalize(L2 + V);
          float satin = pow(max(dot(N, H1), 0.0), 14.0) * 0.85 + pow(max(dot(N, H2), 0.0), 10.0) * 0.45;
          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.2);
          vec3 base = mix(uColorA, uColorB, smoothstep(0.15, 0.92, diff));
          vec3 col = mix(base, uSheen, clamp(satin * 0.75 + fresnel * 0.35, 0.0, 0.92));
          float thread = sin(vUv.x * 320.0) * 0.012 + cos(vUv.y * 320.0) * 0.012;
          col += thread;
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });

    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);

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
    const animate = () => {
      uniforms.uTime.value += 0.018;
      renderer.render(scene, camera);
      raf = window.requestAnimationFrame(animate);
    };
    raf = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, []);

  useEffect(() => {
    const u = uniformsRef.current;
    if (!u) return;
    u.uAmp.value = amplitude / 100;
    u.uColorA.value.set(weave.colorA);
    u.uColorB.value.set(weave.colorB);
    u.uSheen.value.set(weave.sheen);
  }, [amplitude, weave]);

  return (
    <div
      ref={rootRef}
      className="theme-silk-couture min-h-screen bg-[#f7ecea] font-sans-body text-[#3a1429]"
    >
      <TopNav
        brand={copy.brand}
        world="silk-couture"
        ctaLabel={copy.ctaNav}
        ctaHref="#silk-notes"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. PARISIAN COUTURE HERO WITH LIVE GLSL LIQUID SILK DRAPERY */}
      <section className="mx-auto max-w-[1440px] px-5 pb-14 pt-24 sm:px-10 sm:pt-28">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Live GLSL Liquid Silk Cloth Stage */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[32px] border border-[#3a1429]/18 shadow-[0_32px_90px_rgba(58,20,41,0.18)]">
              <div ref={hostRef} className="h-[440px] w-full sm:h-[530px]" />
              <div className="absolute bottom-5 start-5 rounded-full border border-white/30 bg-[#181115]/70 px-4 py-1.5 font-mono-telemetry text-[11px] font-bold text-[#f7ecea] backdrop-blur-md">
                <span dir="ltr">{weave.gsm} · GLSL SILK SHADER</span>
              </div>
            </div>
          </div>

          {/* Right Typography & Swatch Controls */}
          <div className="space-y-6 lg:col-span-5">
            <div dir="ltr" className="inline-flex items-center gap-2 font-mono-telemetry text-[11px] font-bold tracking-widest text-[#8f385a]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{copy.seasonTag}</span>
            </div>

            <h1
              data-hero-stagger
              className="font-serif-editorial display-leading text-[clamp(2.35rem,4.2vw,4rem)] font-bold text-[#3a1429]"
            >
              {copy.heroTitle}
            </h1>

            <p data-hero-stagger className="text-sm leading-relaxed text-[#6b4658] sm:text-base">
              {copy.heroSub}
            </p>

            <div className="space-y-5 rounded-3xl border border-[#3a1429]/15 bg-white/85 p-6">
              <div className="space-y-2.5">
                <div className="text-xs font-bold">{copy.weaveLabel}</div>
                <div className="flex flex-wrap gap-2">
                  {copy.weaves.map((w, idx) => (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setWeaveIdx(idx)}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition active:scale-95",
                        weaveIdx === idx
                          ? "border-[#3a1429] bg-[#3a1429] text-[#f7ecea]"
                          : "border-[#3a1429]/20 bg-[#f7ecea] text-[#3a1429] hover:border-[#3a1429]",
                      )}
                    >
                      <span className="h-3.5 w-3.5 rounded-full border border-white/60" style={{ backgroundColor: w.colorB }} />
                      <span>{w.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5 border-t border-[#3a1429]/12 pt-4">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="inline-flex items-center gap-1.5">
                    <Wind className="h-3.5 w-3.5 text-[#8f385a]" />
                    <span>{copy.tensionLabel}</span>
                  </span>
                  <span dir="ltr" className="font-mono-telemetry">{amplitude}%</span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={115}
                  value={amplitude}
                  onChange={(e) => setAmplitude(Number(e.target.value))}
                  className="w-full accent-[#3a1429]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ATELIER CRAFT NOTES */}
      <section id="silk-notes" className="mx-auto max-w-[1440px] px-5 pb-20 pt-2 sm:px-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {copy.notes.map((n, i) => (
            <article key={n.title} className="rounded-3xl border border-[#3a1429]/15 bg-white/80 p-7">
              <div dir="ltr" className="font-mono-telemetry text-xs font-bold text-[#9d3a62]">0{i + 1}</div>
              <h2 className="mt-3 font-serif-editorial text-xl font-bold text-[#3a1429]">{n.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#6b4658]">{n.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#3a1429]/15 bg-[#3a1429] px-5 py-6 text-xs text-[#f7ecea] sm:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
          <span className="font-semibold text-[#e3c4b8]">{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
