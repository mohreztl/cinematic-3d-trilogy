"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Compass, Sun } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EASTERN_EDITIONS } from "@/i18n/easternMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { resolveAssetUrl } from "@/lib/assets";
import type { Locale } from "@/i18n/types";

type LightMood = "morning" | "golden" | "dusk";

interface ArborCopy {
  brand: string;
  ctaNav: string;
  heroTitle: string;
  heroSub: string;
  moodLabel: string;
  moods: Record<LightMood, string>;
  residencesHeading: string;
  residences: Array<{ name: string; area: string; terrace: string; floor: string; note: string }>;
  proximityHeading: string;
  landmarks: Array<{ idx: string; name: string; dist: string; time: string }>;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, ArborCopy> = {
  fa: {
    brand: "اقامتگاه آربور",
    ctaNav: "درخواست مشاوره",
    heroTitle: "ریشه‌های آرامش در میان سنگ تراورتن و تاجِ درختان زیتون.",
    heroSub:
      "معماری مسکونی معاصر الهام‌گرفته از برندهٔ Site of the Day بلگراد؛ پالت سبز جنگلی (#3F4B35)، سنگ آهک گرم (#E8DFD5) و برنز شامپاین زیر شیدر زندهٔ نورِ لابه‌لای برگ‌ها.",
    moodLabel: "تنظیم زندهٔ نورِ جنگل و مه (شیدر WebGL)",
    moods: { morning: "مه بامداد ۰۷:۳۰", golden: "طلای عصر ۱۷:۴۵", dusk: "گرگ‌ومیش ۲۰:۱۰" },
    residencesHeading: "مجموعهٔ واحدهای معماری",
    residences: [
      { name: "پنت‌هاوس تاجِ درختان", area: "۳۴۰ متر مربع", terrace: "تراس ۸۸ متری با استخر", floor: "طبقهٔ ۷ و ۸", note: "سقف دوارتفاعه، دیوارهای سنگ تراورتن صیقلی و دید ۳۶۰ درجه به جنگل." },
      { name: "دوبلکس باغِ سنگ", area: "۲۴۵ متر مربع", terrace: "حیاط اختصاصی ۶۵ متری", floor: "طبقهٔ همکف و ۱", note: "پیوند مستقیم سالن نشیمن با حوضچهٔ سنگی و درختان زیتون کهن." },
      { name: "رزیدنس افق برنزی", area: "۱۷۸ متر مربع", terrace: "ایوان ۳۲ متری", floor: "طبقهٔ ۳ تا ۵", note: "پنجره‌های سرتاسری با فریم برنز آنودایز و نورگیری طبیعی دوطرفه." },
    ],
    proximityHeading: "فاصله تا نقاط شاخص شهری (۰۱ تا ۰۶)",
    landmarks: [
      { idx: "01", name: "پارک گیاه‌شناسی و مسیر پیاده‌روی", dist: "۱۲۰ متر", time: "۲ دقیقه پیاده" },
      { idx: "02", name: "اسکله و تفرجگاه ساحلی دانوب", dist: "۴۸۰ متر", time: "۶ دقیقه پیاده" },
      { idx: "03", name: "موزه هنر معاصر و گالری مرکزی", dist: "۷۵۰ متر", time: "۹ دقیقه پیاده" },
      { idx: "04", name: "مدرسه بین‌المللی و آکادمی موسیقی", dist: "۱.۱ کیلومتر", time: "۴ دقیقه خودرو" },
      { idx: "05", name: "منطقهٔ تجاری و دیپلماتیک", dist: "۲.۴ کیلومتر", time: "۷ دقیقه خودرو" },
      { idx: "06", name: "فرودگاه بین‌المللی", dist: "۱۴ کیلومتر", time: "۱۸ دقیقه خودرو" },
    ],
    footerLeft: "اقامتگاه آربور · معماری مسکونی و تجاری در قلب طبیعت",
    footerRight: "شیدر زندهٔ WebGL نور برگ‌ها و مه · پالت #3F4B35 و #C5A880",
  },
  en: {
    brand: "Arbor Sanctuary",
    ctaNav: "Inquire",
    heroTitle: "Your roots, framed in warm limestone and forest light.",
    heroSub:
      "Architectural sanctuary inspired by Belgrade's SOTD winner—deep olive forest (#3F4B35), travertine stone (#E8DFD5), and brushed bronze veiled under a real-time WebGL dappled-foliage shader.",
    moodLabel: "Live Forest Mist & Sunbeam Shader (WebGL)",
    moods: { morning: "Morning Mist 07:30", golden: "Golden Hour 17:45", dusk: "Blue Dusk 20:10" },
    residencesHeading: "Curated Architectural Residences",
    residences: [
      { name: "Canopy Penthouse", area: "340 m²", terrace: "88 m² lap-pool terrace", floor: "Levels 7–8", note: "Double-height travertine salon, smoked oak floors, and uninterrupted 360° treetop views." },
      { name: "Limestone Garden Duplex", area: "245 m²", terrace: "65 m² private courtyard", floor: "Ground & 1", note: "Seamless indoor-outdoor threshold opening onto sunken stone basins and olive groves." },
      { name: "Bronze Horizon Suite", area: "178 m²", terrace: "32 m² loggia", floor: "Levels 3–5", note: "Floor-to-ceiling bronze-anodized glazing with dual-aspect daylight choreography." },
    ],
    proximityHeading: "Neighborhood Proximity Index (01 — 06)",
    landmarks: [
      { idx: "01", name: "Botanical Arboretum & Forest Trail", dist: "120 m", time: "2 min walk" },
      { idx: "02", name: "Riverfront Promenade & Marina", dist: "480 m", time: "6 min walk" },
      { idx: "03", name: "Museum of Contemporary Art", dist: "750 m", time: "9 min walk" },
      { idx: "04", name: "International Academy & Conservatory", dist: "1.1 km", time: "4 min drive" },
      { idx: "05", name: "Diplomatic & Financial Quarter", dist: "2.4 km", time: "7 min drive" },
      { idx: "06", name: "International Airport Terminal", dist: "14 km", time: "18 min drive" },
    ],
    footerLeft: "Arbor Sanctuary · Architectural Residential & Business Complex",
    footerRight: "Live WebGL Dappled-Canopy Mist Shader · #3F4B35 & #C5A880",
  },
  ar: {
    brand: "أربور سانكتشواري",
    ctaNav: "استفسار خاص",
    heroTitle: "جذور السكينة بين حجر الترافرتين وضوء غابات الزيتون.",
    heroSub:
      "مجمع سكني معماري مستوحى من فائز بلغراد بجائزة SOTD؛ أخضر غابي عميق (#3F4B35) وحجر دافئ (#E8DFD5) وبرونز شامبانيا تحت مظلّل WebGL حيّ لضوء الأوراق والضباب.",
    moodLabel: "تبديل إضاءة الغابة والضباب حياً (WebGL)",
    moods: { morning: "ضباب الفجر ٠٧:٣٠", golden: "الساعة الذهبية ١٧:٤٥", dusk: "غسق المساء ٢٠:١٠" },
    residencesHeading: "مجموعة المساكن المعمارية",
    residences: [
      { name: "بنتهاوس قمم الأشجار", area: "٣٤٠ م²", terrace: "تراس ٨٨ م² مع مسبح", floor: "الطابق ٧ و ٨", note: "صالون مزدوج الارتفاع من حجر الترافرتين مع إطلالة بانورامية على الغابة." },
      { name: "دوبلكس حديقة الحجر", area: "٢٤٥ م²", terrace: "فناء خاص ٦٥ م²", floor: "الأرضي والأول", note: "اندماج مباشر بين غرفة المعيشة وأحواض الحجر وأشجار الزيتون." },
      { name: "جناح الأفق البرونزي", area: "١٧٨ م²", terrace: "شرفة ٣٢ م²", floor: "الطوابق ٣–٥", note: "واجهات زجاجية بإطارات برونزية مؤكسدة وإضاءة طبيعية مزدوجة." },
    ],
    proximityHeading: "دليل القرب الحضري (٠١ — ٠٦)",
    landmarks: [
      { idx: "01", name: "الحديقة النباتية وممشى الغابة", dist: "١٢٠ م", time: "دقيقتان مشياً" },
      { idx: "02", name: "الكورنيش البحري ومرسى القوارب", dist: "٤٨٠ م", time: "٦ دقائق مشياً" },
      { idx: "03", name: "متحف الفن المعاصر", dist: "٧٥٠ م", time: "٩ دقائق مشياً" },
      { idx: "04", name: "الأكاديمية الدولية ومعهد الموسيقى", dist: "١.١ كم", time: "٤ دقائق بالسيارة" },
      { idx: "05", name: "الحي الدبلوماسي والمالي", dist: "٢.٤ كم", time: "٧ دقائق بالسيارة" },
      { idx: "06", name: "المطار الدولي", dist: "١٤ كم", time: "١٨ دقيقة بالسيارة" },
    ],
    footerLeft: "أربور سانكتشواري · مجمع سكني ومعماري فاخر",
    footerRight: "مظلّل WebGL حي لضوء الشجر والضباب · #3F4B35 و #C5A880",
  },
};

const MOOD_COLORS: Record<LightMood, { tint: string; sun: string; mist: number }> = {
  morning: { tint: "#3f4b35", sun: "#e8dfd5", mist: 0.42 },
  golden: { tint: "#5a4632", sun: "#f3cf9b", mist: 0.34 },
  dusk: { tint: "#1c261f", sun: "#9cb5a4", mist: 0.52 },
};

export function ArborResidenceView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = EASTERN_EDITIONS["arbor-residence"];
  const rootRef = useRef<HTMLDivElement>(null);
  const shaderMountRef = useRef<HTMLDivElement>(null);
  const moodRef = useRef<LightMood>("morning");

  const [mood, setMood] = useState<LightMood>("morning");
  const [selectedRes, setSelectedRes] = useState(0);
  const [selectedPoi, setSelectedPoi] = useState(0);

  moodRef.current = mood;
  useFlagshipScroll(rootRef);

  // Live WebGL dappled canopy light & mist shader overlay
  useEffect(() => {
    const mount = shaderMountRef.current;
    if (!mount) return;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uTint: { value: new THREE.Color(MOOD_COLORS.morning.tint) },
      uSun: { value: new THREE.Color(MOOD_COLORS.morning.sun) },
      uMist: { value: MOOD_COLORS.morning.mist },
    };

    const material = new THREE.ShaderMaterial({
      transparent: true,
      uniforms,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: `
        precision mediump float;
        varying vec2 vUv;
        uniform float uTime;
        uniform vec2 uMouse;
        uniform vec3 uTint;
        uniform vec3 uSun;
        uniform float uMist;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }
        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          for (int i = 0; i < 4; i++) {
            v += a * noise(p);
            p *= 2.04;
            a *= 0.5;
          }
          return v;
        }
        void main() {
          vec2 drift = vec2(uTime * 0.045, uTime * 0.022);
          float canopy = fbm(vUv * 4.2 + drift + (uMouse - 0.5) * 0.45);
          float rays = smoothstep(0.42, 0.85, canopy);
          float vignette = smoothstep(0.95, 0.25, distance(vUv, vec2(0.5, 0.45)));
          vec3 col = mix(uTint, uSun, rays * 0.65);
          float alpha = mix(uMist + 0.14, 0.06, rays * vignette);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });

    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(quad);

    const targetTint = new THREE.Color();
    const targetSun = new THREE.Color();
    const onMove = (e: PointerEvent) => {
      uniforms.uMouse.value.set(e.clientX / window.innerWidth, 1 - e.clientY / window.innerHeight);
    };
    const onResize = () => {
      if (!mount) return;
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("resize", onResize);

    const timer = new THREE.Timer();
    timer.connect(document);

    renderer.setAnimationLoop(() => {
      timer.update();
      uniforms.uTime.value = timer.getElapsed();
      const cfg = MOOD_COLORS[moodRef.current];
      targetTint.set(cfg.tint);
      targetSun.set(cfg.sun);
      uniforms.uTint.value.lerp(targetTint, 0.04);
      uniforms.uSun.value.lerp(targetSun, 0.04);
      uniforms.uMist.value += (cfg.mist - uniforms.uMist.value) * 0.04;
      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      timer.dispose();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      quad.geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  const currentRes = copy.residences[selectedRes] ?? copy.residences[0];

  return (
    <div ref={rootRef} className="min-h-screen bg-[#3f4b35] text-[#f5f0ea] font-sans-body">
      <TopNav
        brand={copy.brand}
        world="arbor-residence"
        ctaLabel={copy.ctaNav}
        ctaHref="#residences"
        accentClass={meta.navAccentBtn}
      />

      {/* Full-bleed Architectural Facade + WebGL Canopy Mist Hero */}
      <section className="relative min-h-[92svh] flex items-end overflow-hidden pt-28 pb-16 px-6 sm:px-10">
        <img
          src={resolveAssetUrl("/images/eastern/arbor_facade.jpg")}
          alt={copy.brand}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div ref={shaderMountRef} className="pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(36,36,32,0.45) 0%, rgba(36,36,32,0.18) 45%, rgba(63,75,53,0.96) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl space-y-8">
          <div className="inline-flex items-center gap-3 rounded-full border border-[#c5a880]/35 bg-[#242420]/78 px-4 py-1.5 text-xs text-[#e8dfd5] backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#c5a880]" />
            <span>{meta.romanIndex} · ARBOR ARCHITECTURAL MONOGRAPH</span>
          </div>

          <h1
            data-hero-stagger
            className="font-serif-editorial max-w-4xl text-4xl sm:text-6xl lg:text-7xl font-normal leading-[1.08] tracking-tight text-[#f5f0ea]"
          >
            {copy.heroTitle}
          </h1>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <p data-hero-stagger className="max-w-xl text-base leading-relaxed text-[#e8dfd5]/90">
              {copy.heroSub}
            </p>

            {/* Live WebGL Sun / Mist Switcher */}
            <div className="rounded-2xl border border-[#c5a880]/30 bg-[#242420]/82 p-3 backdrop-blur-md space-y-2">
              <div className="flex items-center gap-2 text-[11px] text-[#c5a880]">
                <Sun className="h-3.5 w-3.5" />
                <span>{copy.moodLabel}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(["morning", "golden", "dusk"] as LightMood[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMood(m)}
                    className={`rounded-full px-3.5 py-1.5 text-xs transition-transform duration-150 active:scale-[0.97] ${
                      mood === m
                        ? "bg-[#c5a880] text-[#242420] font-medium"
                        : "bg-white/8 text-[#e8dfd5] hover:bg-white/15"
                    }`}
                  >
                    {copy.moods[m]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Limestone Surface Editorial Residences Section */}
      <section id="residences" className="bg-[#e8dfd5] text-[#242420] py-20 px-6 sm:px-10">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="font-mono-telemetry text-xs tracking-wider text-[#7a6352]">
              {copy.residencesHeading}
            </span>
            <div className="space-y-3">
              {copy.residences.map((res, idx) => {
                const active = idx === selectedRes;
                return (
                  <button
                    key={res.name}
                    type="button"
                    onClick={() => setSelectedRes(idx)}
                    className={`w-full text-start rounded-2xl border p-5 transition-all duration-200 active:scale-[0.99] ${
                      active
                        ? "border-[#3f4b35] bg-[#3f4b35] text-[#f5f0ea]"
                        : "border-[#242420]/15 bg-[#f5f0ea]/60 text-[#242420] hover:border-[#7a6352]"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-serif-editorial text-2xl">{res.name}</span>
                      <span className={`font-mono-telemetry text-xs ${active ? "text-[#c5a880]" : "text-[#7a6352]"}`}>
                        {res.area}
                      </span>
                    </div>
                    <p className={`mt-2 text-sm leading-relaxed ${active ? "text-[#e8dfd5]/90" : "text-[#4c4740]"}`}>
                      {res.note}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="overflow-hidden rounded-3xl border border-[#242420]/15 shadow-[0_30px_70px_rgba(36,36,32,0.18)]">
              <img
                src={resolveAssetUrl("/images/eastern/arbor_interior.jpg")}
                alt={currentRes.name}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl bg-[#f5f0ea] p-4 border border-[#242420]/10">
                <div className="font-serif-editorial text-xl text-[#3f4b35]">{currentRes.area}</div>
              </div>
              <div className="rounded-2xl bg-[#f5f0ea] p-4 border border-[#242420]/10">
                <div className="text-xs font-medium text-[#242420]">{currentRes.terrace}</div>
              </div>
              <div className="rounded-2xl bg-[#f5f0ea] p-4 border border-[#242420]/10">
                <div className="text-xs font-medium text-[#7a6352]">{currentRes.floor}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 01-06 Neighborhood Proximity Chapter */}
      <section className="bg-[#3f4b35] text-[#f5f0ea] py-20 px-6 sm:px-10">
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="flex items-center justify-between gap-4 border-b border-[#c5a880]/25 pb-5">
            <h2 className="font-serif-editorial text-3xl sm:text-4xl text-[#f5f0ea]">
              {copy.proximityHeading}
            </h2>
            <Compass className="h-6 w-6 text-[#c5a880]" />
          </div>

          <div className="divide-y divide-[#c5a880]/20">
            {copy.landmarks.map((poi, idx) => {
              const active = idx === selectedPoi;
              return (
                <button
                  key={poi.idx}
                  type="button"
                  onClick={() => setSelectedPoi(idx)}
                  className={`w-full py-5 px-4 flex flex-wrap items-center justify-between gap-4 text-start transition-colors rounded-xl ${
                    active ? "bg-[#242420]/65" : "hover:bg-[#242420]/30"
                  }`}
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono-telemetry text-xs text-[#c5a880]">{poi.idx}</span>
                    <span className="font-serif-editorial text-xl sm:text-2xl text-[#f5f0ea]">{poi.name}</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-mono-telemetry">
                    <span className="text-[#e8dfd5]/80">{poi.dist}</span>
                    <span className="rounded-full border border-[#c5a880]/40 px-3 py-1 text-[#c5a880]">
                      {poi.time}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#c5a880]/20 bg-[#242420] px-6 py-8 text-xs text-[#e8dfd5]/70">
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-4">
          <span>{copy.footerLeft}</span>
          <span className="font-mono-telemetry text-[#c5a880]">{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
