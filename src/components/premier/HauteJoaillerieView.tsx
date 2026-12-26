"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Diamond, Sparkles } from "lucide-react";
import { createPhotoStudioEnvironment } from "@/lib/three/studioEnv";
import { TopNav } from "@/components/shared/TopNav";
import { PREMIER_EDITIONS } from "@/i18n/premierMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

type CutId = "emerald" | "cushion" | "marquise" | "asscher";
type MetalId = "platinum" | "rose" | "yellow";

interface JewelryCopy {
  brand: string;
  ctaNav: string;
  placeTag: string;
  heroTitle: string;
  heroSub: string;
  cutLabel: string;
  metalLabel: string;
  caratLabel: string;
  iorLabel: string;
  clarityLabel: string;
  estimateLabel: string;
  cuts: Array<{ id: CutId; name: string; facets: string }>;
  metals: Array<{ id: MetalId; name: string; hex: string }>;
  pillarsHeading: string;
  pillars: Array<{ num: string; title: string; detail: string }>;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, JewelryCopy> = {
  fa: {
    brand: "مِزون لومیر پاریس",
    ctaNav: "رزرو سالن خصوصی",
    placeTag: "PLACE VENDÔME · PARIS · ATELIER HAUTE JOAILLERIE",
    heroTitle: "تراشِ هندسی نور در پلاتینِ خالص.",
    heroSub:
      "سالن جواهرسازی فاخر پاریس؛ الماس سه‌بعدی شفاف (ضریب شکست ۲.۴۲) را زنده بررسی کنید، بین ۴ تراش اصیل جابه‌جا شوید، وزن قیراط را تنظیم کنید و آلیاژ رکاب را انتخاب نمایید.",
    cutLabel: "انتخاب تراش الماس (۳D زنده)",
    metalLabel: "آلیاژ رکاب دست‌ساز",
    caratLabel: "وزن سنگ (قیراط)",
    iorLabel: "ضریب شکست نوری",
    clarityLabel: "درجه خلوص و رنگ",
    estimateLabel: "برآورد کارگاهی",
    cuts: [
      { id: "emerald", name: "زمردی (Emerald)", facets: "57 Facets · Step Cut" },
      { id: "cushion", name: "کوشن (Cushion)", facets: "64 Facets · Pillowed" },
      { id: "marquise", name: "مارکیز (Marquise)", facets: "58 Facets · Navette" },
      { id: "asscher", name: "اشر (Asscher)", facets: "72 Facets · Royal Octagon" },
    ],
    metals: [
      { id: "platinum", name: "پلاتین ۹۵۰", hex: "#d9dde3" },
      { id: "rose", name: "رزگلد ۱۸ عیار", hex: "#dba28d" },
      { id: "yellow", name: "طلای شامپاین ۱۸K", hex: "#d8bd82" },
    ],
    pillarsHeading: "امضای کارگاه پلاس واندوم",
    pillars: [
      { num: "I", title: "الماس‌های Type IIa بی‌رنگ", detail: "کمتر از ۲٪ الماس‌های طبیعی جهان؛ دارای شفافیت مطلق و شناسنامهٔ GIA." },
      { num: "II", title: "مخراج‌کاری میکروسکوپی با دست", detail: "چنگک‌های نامرئی پلاتین ۹۵۰ که حداکثر ورود نور جانبی به پاویلیون سنگ را ممکن می‌سازند." },
      { num: "III", title: "تحویل در سالن خصوصی پاریس و ژنو", detail: "ساخت اختصاصی ظرف شش هفته با حکاکی لیزری شمارهٔ مجموعه." },
    ],
    footerLeft: "مِزون لومیر پاریس · سالن جواهرسازی فاخر پلاس واندوم",
    footerRight: "الماس سه‌بعدی Three.js با ضریب شکست IOR 2.42 و تعویض زنده تراش",
  },
  en: {
    brand: "Maison Lumière",
    ctaNav: "Private Salon",
    placeTag: "PLACE VENDÔME · PARIS · ATELIER HAUTE JOAILLERIE",
    heroTitle: "Architectural Light Carved in Pure Platinum.",
    heroSub:
      "Inspect a real-time refractive Three.js solitaire diamond (IOR 2.42) right on our alabaster gallery plinth—swap 4 classic cuts, calibrate carat weight, and preview precious metal settings live.",
    cutLabel: "Diamond Cut Geometry (Live 3D)",
    metalLabel: "Hand-Forged Band Alloy",
    caratLabel: "Stone Weight (Carats)",
    iorLabel: "Refractive Index",
    clarityLabel: "GIA Grade",
    estimateLabel: "Atelier Estimate",
    cuts: [
      { id: "emerald", name: "Emerald Cut", facets: "57 Facets · Step Cut" },
      { id: "cushion", name: "Cushion Cut", facets: "64 Facets · Pillowed" },
      { id: "marquise", name: "Marquise", facets: "58 Facets · Navette" },
      { id: "asscher", name: "Asscher Cut", facets: "72 Facets · Royal Octagon" },
    ],
    metals: [
      { id: "platinum", name: "Platinum 950", hex: "#d9dde3" },
      { id: "rose", name: "18k Rose Gold", hex: "#dba28d" },
      { id: "yellow", name: "18k Champagne", hex: "#d8bd82" },
    ],
    pillarsHeading: "The Place Vendôme Signature",
    pillars: [
      { num: "I", title: "Type IIa Chemically Pure Stones", detail: "Representing under 2% of natural diamonds, certified D-Color Internally Flawless." },
      { num: "II", title: "Microscopic Hand-Setting", detail: "Whisper-thin Platinum 950 gallery prongs maximize lateral light entry into the pavilion." },
      { num: "III", title: "Six-Week Bespoke Commission", detail: "Cast, hand-burnished, and privately unveiled in our Paris or Geneva salons." },
    ],
    footerLeft: "Maison Lumière Paris · Place Vendôme Haute Joaillerie",
    footerRight: "Real-Time Three.js Physical Diamond (IOR 2.42) & 4Cs Configurator",
  },
  ar: {
    brand: "ميزون لوميير",
    ctaNav: "حجز الصالون الخاص",
    placeTag: "PLACE VENDÔME · PARIS · ATELIER HAUTE JOAILLERIE",
    heroTitle: "هندسةُ الضوء المنحوت في البلاتين الخالص.",
    heroSub:
      "استكشف ألماسة ثلاثية الأبعاد حقيقية عبر Three.js بمعامل انكسار 2.42؛ بدّل بين ٤ قصّات كلاسيكية واضبط الوزن بالقيراط ومعدن الخاتم لحظياً.",
    cutLabel: "قصّة الألماس (ثلاثي الأبعاد حي)",
    metalLabel: "سبيكة الخاتم اليدوية",
    caratLabel: "وزن الحجر (قيراط)",
    iorLabel: "معامل الانكسار",
    clarityLabel: "درجة النقاء GIA",
    estimateLabel: "التقدير الحرفي",
    cuts: [
      { id: "emerald", name: "قصّة الزمرد", facets: "57 Facets · Step Cut" },
      { id: "cushion", name: "قصّة الوسادة", facets: "64 Facets · Pillowed" },
      { id: "marquise", name: "قصّة الماركيز", facets: "58 Facets · Navette" },
      { id: "asscher", name: "قصّة آشر", facets: "72 Facets · Royal Octagon" },
    ],
    metals: [
      { id: "platinum", name: "بلاتين ٩٥٠", hex: "#d9dde3" },
      { id: "rose", name: "ذهب وردي ١٨ك", hex: "#dba28d" },
      { id: "yellow", name: "ذهب شامبانيا ١٨ك", hex: "#d8bd82" },
    ],
    pillarsHeading: "بصمة أتيليه بلاس فاندوم",
    pillars: [
      { num: "I", title: "ألماس Type IIa فائق النقاء", detail: "أقل من ٢٪ من الألماس الطبيعي عالمياً بدرجة لون D ونقاء داخلي كامل." },
      { num: "II", title: "ترصيع مجهري يدوي", detail: "مخالب بلاتين دقيقة تتيح أقصى دخول للضوء داخل أوجه الألماسة." },
      { num: "III", title: "تنفيذ خاص خلال ٦ أسابيع", detail: "تسليم شخصي في صالونات باريس وجنيف مع شهادة مرقّمة." },
    ],
    footerLeft: "ميزون لوميير باريس · صالون المجوهرات الفاخرة",
    footerRight: "ألماسة Three.js ثلاثية الأبعاد بمعامل انكسار IOR 2.42",
  },
};

function buildDiamondGeometry(cut: CutId): THREE.BufferGeometry {
  if (cut === "emerald") {
    const geo = new THREE.OctahedronGeometry(0.76, 0);
    geo.scale(0.88, 1.18, 0.7);
    return geo;
  }
  if (cut === "cushion") {
    const geo = new THREE.IcosahedronGeometry(0.78, 0);
    geo.scale(1.02, 0.86, 1.02);
    return geo;
  }
  if (cut === "marquise") {
    const geo = new THREE.OctahedronGeometry(0.82, 1);
    geo.scale(0.68, 1.38, 0.68);
    return geo;
  }
  const geo = new THREE.DodecahedronGeometry(0.76, 0);
  geo.scale(0.96, 0.96, 0.96);
  return geo;
}

export function HauteJoaillerieView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = PREMIER_EDITIONS["haute-joaillerie"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const gemMeshRef = useRef<THREE.Mesh | null>(null);
  const ringMatRef = useRef<THREE.MeshStandardMaterial | null>(null);

  useFlagshipScroll(rootRef);

  const [cut, setCut] = useState<CutId>("emerald");
  const [metal, setMetal] = useState<MetalId>("platinum");
  const [carat, setCarat] = useState(2.8);

  // Mount Three.js Refractive Diamond Solitaire Showcase
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#f3efe8");

    const camera = new THREE.PerspectiveCamera(34, host.clientWidth / Math.max(1, host.clientHeight), 0.1, 40);
    camera.position.set(0, 1.15, 6.1);
    camera.lookAt(0, 0.15, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    host.appendChild(renderer.domElement);

    const envTex = createPhotoStudioEnvironment(renderer, "horologyGold");
    scene.environment = envTex;
    scene.environmentIntensity = 1.55;

    // High-contrast jewelry softbox lighting + sapphire rim sparkle
    scene.add(new THREE.AmbientLight("#ffffff", 1.1));
    const key = new THREE.DirectionalLight("#fffdf8", 3.4);
    key.position.set(4, 6, 5);
    scene.add(key);

    const sapphireRim = new THREE.DirectionalLight("#a8d1ff", 2.2);
    sapphireRim.position.set(-4.5, 4, -3);
    scene.add(sapphireRim);

    const sparkleLight = new THREE.PointLight("#fff2d6", 2.8, 14);
    sparkleLight.position.set(1.8, 2.4, 3.6);
    scene.add(sparkleLight);

    const assembly = new THREE.Group();

    // Alabaster Pedestal Plinth
    const plinthGeo = new THREE.CylinderGeometry(1.55, 1.72, 0.34, 64);
    const plinthMat = new THREE.MeshStandardMaterial({ color: "#ebe6dc", roughness: 0.72, metalness: 0.04 });
    const plinth = new THREE.Mesh(plinthGeo, plinthMat);
    plinth.position.y = -1.28;
    assembly.add(plinth);

    // Sculpted Platinum Band Ring
    const bandMat = new THREE.MeshStandardMaterial({
      color: "#eef1f5",
      metalness: 0.92,
      roughness: 0.14,
      envMapIntensity: 1.7,
    });
    ringMatRef.current = bandMat;

    const bandGeo = new THREE.TorusGeometry(0.86, 0.105, 28, 84);
    const band = new THREE.Mesh(bandGeo, bandMat);
    band.position.y = -0.32;
    assembly.add(band);

    // 4 Fine Gallery Prongs tucked neatly beneath diamond girdle
    const prongGeo = new THREE.CylinderGeometry(0.028, 0.036, 0.42, 12);
    const prongOffsets: Array<[number, number]> = [
      [0.24, 0.24],
      [-0.24, 0.24],
      [0.24, -0.24],
      [-0.24, -0.24],
    ];
    for (const [px, pz] of prongOffsets) {
      const p = new THREE.Mesh(prongGeo, bandMat);
      p.position.set(px, 0.56, pz);
      assembly.add(p);
    }

    // Faceted Diamond Crown (Physical Transmission + IOR 2.42 + Clearcoat + Wireframe Facet Gleam)
    const gemMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#f8fbff"),
      metalness: 0.08,
      roughness: 0.02,
      transmission: 0.85,
      thickness: 1.4,
      ior: 2.42,
      reflectivity: 1.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      envMapIntensity: 2.2,
      flatShading: true,
    });
    const gem = new THREE.Mesh(buildDiamondGeometry("emerald"), gemMat);
    gem.position.y = 0.86;
    const facetEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(gem.geometry),
      new THREE.LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.65 }),
    );
    gem.add(facetEdges);
    assembly.add(gem);
    gemMeshRef.current = gem;

    scene.add(assembly);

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
      assembly.rotation.y += 0.008;
      gem.rotation.y += 0.004;
      renderer.render(scene, camera);
      raf = window.requestAnimationFrame(animate);
    };
    raf = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      plinthGeo.dispose();
      plinthMat.dispose();
      bandGeo.dispose();
      prongGeo.dispose();
      bandMat.dispose();
      gem.geometry.dispose();
      gemMat.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, []);

  // Update 3D diamond cut & carat scale live
  useEffect(() => {
    const gem = gemMeshRef.current;
    if (!gem) return;
    const nextGeo = buildDiamondGeometry(cut);
    gem.geometry.dispose();
    gem.geometry = nextGeo;
    const scale = 0.72 + (carat - 1.5) * 0.14;
    gem.scale.setScalar(scale);
    // Refresh facet edge lines
    const edgeChild = gem.children[0] as THREE.LineSegments | undefined;
    if (edgeChild) {
      edgeChild.geometry.dispose();
      edgeChild.geometry = new THREE.EdgesGeometry(nextGeo);
    }
  }, [cut, carat]);

  // Update precious metal alloy live
  useEffect(() => {
    const mat = ringMatRef.current;
    if (!mat) return;
    const hex = metal === "platinum" ? "#d9dde3" : metal === "rose" ? "#dba28d" : "#d8bd82";
    mat.color.set(hex);
    mat.needsUpdate = true;
  }, [metal]);

  const cutInfo = copy.cuts.find((c) => c.id === cut) ?? copy.cuts[0];
  const priceEur = Math.round(14800 * Math.pow(carat, 1.48));

  return (
    <div
      ref={rootRef}
      className="theme-haute-joaillerie min-h-screen bg-[#f8f6f2] font-sans-body text-[#0d1b2a]"
    >
      <TopNav
        brand={copy.brand}
        world="haute-joaillerie"
        ctaLabel={copy.ctaNav}
        ctaHref="#atelier-pillars"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. PLACE VENDÔME ALABASTER SALON + REAL-TIME 3D REFRACTIVE SOLITAIRE */}
      <section className="mx-auto max-w-[1440px] px-5 pb-14 pt-24 sm:px-10 sm:pt-28">
        <div className="grid grid-cols-1 items-center gap-10 border-y border-[#c5b08b]/45 py-10 lg:grid-cols-12">
          {/* Left Typography & 4Cs Live Controls */}
          <div className="space-y-6 lg:col-span-5">
            <div dir="ltr" className="inline-flex items-center gap-2 font-mono-telemetry text-[11px] font-semibold tracking-widest text-[#8f7752]">
              <Diamond className="h-3.5 w-3.5" />
              <span>{copy.placeTag}</span>
            </div>

            <h1
              data-hero-stagger
              className="font-serif-editorial display-leading text-[clamp(2.4rem,4.4vw,4.1rem)] font-bold text-[#0d1b2a]"
            >
              {copy.heroTitle}
            </h1>

            <p data-hero-stagger className="text-sm leading-relaxed text-[#465260] sm:text-base">
              {copy.heroSub}
            </p>

            {/* 4Cs Live Salon Panel */}
            <div className="space-y-5 border border-[#c5b08b]/50 bg-white/85 p-6">
              {/* Cut Selector */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>{copy.cutLabel}</span>
                  <span dir="ltr" className="font-mono-telemetry text-[11px] text-[#8f7752]">{cutInfo.facets}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {copy.cuts.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCut(c.id)}
                      className={cn(
                        "border px-3 py-2 text-xs font-semibold transition active:scale-[0.97]",
                        cut === c.id
                          ? "border-[#0d1b2a] bg-[#0d1b2a] text-[#f8f6f2]"
                          : "border-[#0d1b2a]/15 bg-[#f8f6f2] text-[#0d1b2a] hover:border-[#0d1b2a]",
                      )}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Carat Weight Slider */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>{copy.caratLabel}</span>
                  <span dir="ltr" className="font-mono-telemetry text-sm text-[#0d1b2a]">{carat.toFixed(1)} ct</span>
                </div>
                <input
                  type="range"
                  min={1.5}
                  max={5.0}
                  step={0.1}
                  value={carat}
                  onChange={(e) => setCarat(Number(e.target.value))}
                  className="w-full accent-[#0d1b2a]"
                />
              </div>

              {/* Metal Swatches */}
              <div className="space-y-2 border-t border-[#c5b08b]/30 pt-4">
                <div className="text-xs font-bold">{copy.metalLabel}</div>
                <div className="flex flex-wrap gap-2">
                  {copy.metals.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMetal(m.id)}
                      className={cn(
                        "inline-flex items-center gap-2 border px-3 py-1.5 text-xs font-semibold transition active:scale-95",
                        metal === m.id
                          ? "border-[#0d1b2a] bg-[#0d1b2a] text-white"
                          : "border-[#0d1b2a]/18 bg-white text-[#0d1b2a]",
                      )}
                    >
                      <span className="h-3.5 w-3.5 rounded-full border border-black/25" style={{ backgroundColor: m.hex }} />
                      <span>{m.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Live 3D Three.js Diamond Gallery Pedestal */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden border border-[#c5b08b]/55 bg-[#f3efe8] shadow-[0_32px_80px_rgba(13,27,42,0.09)]">
              <div ref={hostRef} className="h-[460px] w-full sm:h-[540px]" />

              <div className="grid grid-cols-3 divide-x divide-[#c5b08b]/35 border-t border-[#c5b08b]/40 bg-white/95 px-4 py-4">
                <div className="px-3">
                  <div className="text-[11px] text-[#6d7682]">{copy.iorLabel}</div>
                  <div className="mt-1 font-mono-telemetry text-base font-bold text-[#0d1b2a]">
                    <span dir="ltr" className="inline-block">2.42 IOR</span>
                  </div>
                </div>
                <div className="px-3">
                  <div className="text-[11px] text-[#6d7682]">{copy.clarityLabel}</div>
                  <div className="mt-1 font-mono-telemetry text-base font-bold text-[#0d1b2a]">
                    <span dir="ltr" className="inline-block">D · IF · Type IIa</span>
                  </div>
                </div>
                <div className="px-3">
                  <div className="text-[11px] text-[#6d7682]">{copy.estimateLabel}</div>
                  <div className="mt-1 font-mono-telemetry text-base font-bold text-[#8f7752]">
                    <span dir="ltr" className="inline-block">€{priceEur.toLocaleString("en-US")}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ATELIER PILLARS */}
      <section id="atelier-pillars" className="mx-auto max-w-[1440px] px-5 pb-20 pt-2 sm:px-10">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-serif-editorial text-2xl font-bold sm:text-3xl">{copy.pillarsHeading}</h2>
          <Sparkles className="h-5 w-5 text-[#c5b08b]" />
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {copy.pillars.map((p) => (
            <article key={p.num} className="border border-[#c5b08b]/45 bg-white p-7">
              <div dir="ltr" className="font-serif-editorial text-2xl italic text-[#8f7752]">{p.num}</div>
              <h3 className="mt-3 font-serif-editorial text-xl font-bold text-[#0d1b2a]">{p.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4b5766]">{p.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#c5b08b]/40 bg-[#0d1b2a] px-5 py-6 text-xs text-[#e2dcd2] sm:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
          <span className="font-semibold text-[#c5b08b]">{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
