"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Crosshair, Layers, Ruler } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EXPERIMENTAL_EDITIONS } from "@/i18n/experimentalMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface BrutalistCopy {
  brand: string;
  ctaNav: string;
  sheetCode: string;
  heroTitle: string;
  heroSub: string;
  toggleConcrete: string;
  toggleBlueprint: string;
  spanLabel: string;
  momentLabel: string;
  rebarLabel: string;
  deflectionLabel: string;
  specsHeading: string;
  specs: Array<{ k: string; v: string }>;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, BrutalistCopy> = {
  fa: {
    brand: "بتن بروت ۰۹",
    ctaNav: "تبدیل به بلوپرینت",
    sheetCode: "SHEET A-09 · SCALE 1:50 · ZURICH",
    heroTitle: "بتنِ خام، طرهٔ معلق و نقشهٔ زندهٔ CAD.",
    heroSub:
      "دفتر مهندسی بروتالیسم سوئیسی؛ با یک کلیک کل صفحه و ساختمان سه‌بعدی Three.js را بین «حالت بتن خام» و «نقشهٔ فنی بلوپرینت آبی» جابه‌جا کنید و طول طرهٔ معلق را زنده افزایش دهید.",
    toggleConcrete: "حالت بتن خام",
    toggleBlueprint: "حالت نقشهٔ بلوپرینت (X-Ray)",
    spanLabel: "طول طرهٔ بتنی معلق (متر)",
    momentLabel: "لنگر خمشی پایه",
    rebarLabel: "تراکم آرماتور پیش‌تنیده",
    deflectionLabel: "خیز مجاز انتهای طره",
    specsHeading: "جدول مشخصات سازه و مصالح",
    specs: [
      { k: "کلاس بتن نمایان", v: "C50/60 قالب‌بندی چوب کاج خام" },
      { k: "سیستم پیش‌تنیدگی", v: "کابل‌های فولادی با تنش ۱٬۸۶۰ مگاپاسکال" },
      { k: "زاویهٔ دید سه‌بعدی", v: "رندر زنده Three.js + Wireframe بلوپرینت" },
      { k: "مختصات خط‌کش", v: "ردیابی میلی‌متری زندهٔ نشانگر ماوس" },
    ],
    footerLeft: "بتن بروت ۰۹ · استودیو مهندسی معماری و سازه‌های بتنی",
    footerRight: "تبدیل سراسری صفحه بین بتن خام و بلوپرینت CAD + سازهٔ ۳D زنده",
  },
  en: {
    brand: "Beton Brut 09",
    ctaNav: "Blueprint X-Ray",
    sheetCode: "SHEET A-09 · SCALE 1:50 · ZURICH",
    heroTitle: "Board-Formed Concrete Meets Live CAD Blueprint.",
    heroSub:
      "Swiss structural brutalism rendered as an interactive architectural drafting sheet—flip the entire page and live Three.js cantilever pavilion between raw concrete and cyanotype blueprint X-Ray.",
    toggleConcrete: "Raw Concrete Mode",
    toggleBlueprint: "CAD Blueprint X-Ray",
    spanLabel: "Live Cantilever Overhang Span",
    momentLabel: "Base Bending Moment",
    rebarLabel: "Post-Tension Steel Ratio",
    deflectionLabel: "Tip Deflection Limit",
    specsHeading: "Structural Schedule & Engineering Data",
    specs: [
      { k: "Architectural Concrete", v: "C50/60 Raw Pine Board-Formed Cast" },
      { k: "Post-Tension Tendons", v: "1,860 MPa High-Tensile Steel Strands" },
      { k: "Live Structural Model", v: "Real-Time Three.js Concrete ↔ Blueprint Wireframe" },
      { k: "Drafting Margins", v: "Cursor Millimeter Coordinate Crosshairs" },
    ],
    footerLeft: "Beton Brut 09 · Swiss Concrete Engineering & Brutalist Studio",
    footerRight: "Global Concrete↔Blueprint Flip + Real-Time 3D Cantilever Model",
  },
  ar: {
    brand: "بيتون بروت ٠٩",
    ctaNav: "وضع البلوبرینت",
    sheetCode: "SHEET A-09 · SCALE 1:50 · ZURICH",
    heroTitle: "الخرسانة الخام، الكابولي المعلّق ومخطّط CAD الحي.",
    heroSub:
      "مكتب هندسة معمارية سويسري على هيئة لوحة رسم هندسي؛ بدّل الصفحة والمبنى ثلاثي الأبعاد بضغطة واحدة بين الخرسانة الخام والمخطّط الهندسي الأزرق.",
    toggleConcrete: "وضع الخرسانة الخام",
    toggleBlueprint: "وضع المخطّط الأزرق (X-Ray)",
    spanLabel: "امتداد الكابولي الخرساني (متر)",
    momentLabel: "عزم الانحناء الأساسي",
    rebarLabel: "نسبة حديد الشدّ اللاحق",
    deflectionLabel: "الانحراف المسموح للطرف",
    specsHeading: "جدول المواصفات الإنشائية",
    specs: [
      { k: "فئة الخرسانة المكشوفة", v: "C50/60 مصبوبة في قوالب الصنوبر الخام" },
      { k: "كابلات الشدّ اللاحق", v: "فولاذ عالي المقاومة ١٬٨٦٠ ميغاباسكال" },
      { k: "النموذج ثلاثي الأبعاد", v: "Three.js حي يبدّل بين الخرسانة والبلوبرينت" },
      { k: "مسطرة الإحداثيات", v: "تتبّع ملليمتري حي لمؤشّر الفأرة" },
    ],
    footerLeft: "بيتون بروت ٠٩ · هندسة العمارة البروتالية السويسرية",
    footerRight: "تبديل شامل للخرسانة والبلوبرینت + نموذج ثلاثي الأبعاد حي",
  },
};

export function BrutalistArchView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = EXPERIMENTAL_EDITIONS["brutalist-arch"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const wingMeshRef = useRef<THREE.Mesh | null>(null);
  const solidMatsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const wireLinesRef = useRef<THREE.LineSegments[]>([]);
  const sceneRef = useRef<THREE.Scene | null>(null);

  useFlagshipScroll(rootRef);

  const [blueprint, setBlueprint] = useState(false);
  const [spanMeters, setSpanMeters] = useState(14);
  const [cursorCoord, setCursorCoord] = useState({ x: 482, y: 219 });

  // Mount live Three.js 3D Brutalist Cantilever Architectural Model
  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#c8cbc7");
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(34, host.clientWidth / Math.max(1, host.clientHeight), 0.1, 100);
    camera.position.set(6.5, 4.2, 7.8);
    camera.lookAt(0.6, 0.7, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    host.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight("#ffffff", 0.78));
    const sun = new THREE.DirectionalLight("#fff8ee", 1.9);
    sun.position.set(8, 12, 6);
    scene.add(sun);

    const rig = new THREE.Group();
    const concreteMat = new THREE.MeshStandardMaterial({ color: "#b7bbb7", roughness: 0.88, metalness: 0.04 });
    const darkCoreMat = new THREE.MeshStandardMaterial({ color: "#4e5256", roughness: 0.75, metalness: 0.1 });
    const orangeAccentMat = new THREE.MeshStandardMaterial({ color: "#ff4d00", roughness: 0.45 });
    solidMatsRef.current = [concreteMat, darkCoreMat];

    const addBox = (w: number, h: number, d: number, x: number, y: number, z: number, mat: THREE.Material) => {
      const geo = new THREE.BoxGeometry(w, h, d);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      const edges = new THREE.EdgesGeometry(geo);
      const lineMat = new THREE.LineBasicMaterial({ color: "#1a1d21", transparent: true, opacity: 0.32 });
      const wire = new THREE.LineSegments(edges, lineMat);
      mesh.add(wire);
      wireLinesRef.current.push(wire);
      rig.add(mesh);
      return mesh;
    };

    // Datum Plinth
    addBox(6.8, 0.28, 3.8, 0, -0.8, 0, darkCoreMat);
    // Heavy Shear Core Tower
    addBox(1.5, 2.8, 2.2, -1.6, 0.7, 0, concreteMat);
    // Dynamic Cantilever Wing (scaled live by spanMeters!)
    const wing = addBox(3.6, 0.86, 2.0, 0.75, 1.55, 0, concreteMat);
    wingMeshRef.current = wing;
    // Lower Gallery Pavilion
    addBox(2.4, 1.15, 2.6, -0.5, -0.05, 0.35, concreteMat);
    // Safety Orange Steel Tension Tie
    addBox(0.14, 1.85, 0.14, -1.6, 2.6, 0.75, orangeAccentMat);

    // Architectural ground grid
    const grid = new THREE.GridHelper(12, 24, "#5a626a", "#8d9399");
    grid.position.y = -0.95;
    scene.add(grid);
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
      t += 0.004;
      rig.rotation.y = Math.sin(t) * 0.34 - 0.18;
      renderer.render(scene, camera);
      raf = window.requestAnimationFrame(animate);
    };
    raf = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Update cantilever span length in 3D live
  useEffect(() => {
    const wing = wingMeshRef.current;
    if (!wing) return;
    const scaleX = 0.65 + ((spanMeters - 6) / 16) * 0.85;
    wing.scale.x = scaleX;
    wing.position.x = -0.85 + (3.6 * scaleX) * 0.5;
  }, [spanMeters]);

  // Global Concrete <-> CAD Blueprint Three.js material & background switch
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    scene.background = new THREE.Color(blueprint ? "#0e3b8c" : "#c8cbc7");
    solidMatsRef.current.forEach((m, idx) => {
      if (blueprint) {
        m.color.set(idx === 0 ? "#1249ad" : "#0b2e6e");
        m.transparent = true;
        m.opacity = 0.38;
      } else {
        m.color.set(idx === 0 ? "#b7bbb7" : "#4e5256");
        m.transparent = false;
        m.opacity = 1;
      }
      m.needsUpdate = true;
    });
    wireLinesRef.current.forEach((w) => {
      const lm = w.material as THREE.LineBasicMaterial;
      lm.color.set(blueprint ? "#e6f0ff" : "#1a1d21");
      lm.opacity = blueprint ? 0.95 : 0.32;
      lm.needsUpdate = true;
    });
  }, [blueprint]);

  const momentKnM = Math.round(spanMeters * spanMeters * 46);
  const rebarKgM3 = Math.round(135 + spanMeters * 6.8);
  const deflectionMm = (spanMeters * 1.45).toFixed(1);

  return (
    <div
      ref={rootRef}
      onMouseMove={(e) => setCursorCoord({ x: Math.round(e.clientX), y: Math.round(e.clientY) })}
      className={cn(
        "theme-brutalist-arch min-h-screen font-sans-body transition-colors duration-500",
        blueprint ? "bg-[#0e3b8c] text-[#f4f7fc]" : "bg-[#d6d8d5] text-[#1a1d21]",
      )}
      style={{
        backgroundImage: blueprint
          ? "linear-gradient(rgba(244,247,252,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(244,247,252,0.14) 1px, transparent 1px)"
          : "linear-gradient(rgba(26,29,33,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(26,29,33,0.08) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }}
    >
      <TopNav
        brand={copy.brand}
        world="brutalist-arch"
        ctaLabel={copy.ctaNav}
        ctaHref="#cad-stage"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. ARCHITECTURAL DRAFTING BOARD WITH LIVE CURSOR COORDINATES & CONCRETE<->BLUEPRINT FLIP */}
      <section className="mx-auto max-w-[1440px] px-4 pb-16 pt-24 sm:px-8 sm:pt-28">
        {/* Precision CAD Top Margin Ruler Strip */}
        <div
          className={cn(
            "mb-6 flex flex-wrap items-center justify-between gap-3 border px-4 py-2.5 font-mono-telemetry text-[11px] font-bold",
            blueprint ? "border-[#f4f7fc]/35 bg-[#0a2f73]" : "border-[#1a1d21]/30 bg-[#e2e4e1]",
          )}
        >
          <span dir="ltr" className="inline-flex items-center gap-2">
            <Ruler className="h-3.5 w-3.5 text-[#ff4d00]" />
            <span>{copy.sheetCode}</span>
          </span>
          <span dir="ltr" className="inline-flex items-center gap-2">
            <Crosshair className="h-3.5 w-3.5 text-[#ff4d00]" />
            <span>X: {String(cursorCoord.x).padStart(4, "0")} mm · Y: {String(cursorCoord.y).padStart(4, "0")} mm</span>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Drafting Column */}
          <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
            <div className="space-y-5">
              {/* 1-Click Global Concrete <-> Blueprint Switch */}
              <div className="inline-flex border-2 border-[#ff4d00] p-1">
                <button
                  type="button"
                  onClick={() => setBlueprint(false)}
                  className={cn(
                    "px-4 py-2 text-xs font-black transition",
                    !blueprint ? "bg-[#1a1d21] text-white" : "text-[#f4f7fc]/80 hover:text-white",
                  )}
                >
                  {copy.toggleConcrete}
                </button>
                <button
                  type="button"
                  onClick={() => setBlueprint(true)}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-4 py-2 text-xs font-black transition",
                    blueprint ? "bg-[#ff4d00] text-white" : "text-[#1a1d21] hover:bg-[#0e3b8c] hover:text-white",
                  )}
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>{copy.toggleBlueprint}</span>
                </button>
              </div>

              <h1
                data-hero-stagger
                className="font-display-marine marine-leading text-[clamp(2.35rem,4.3vw,4rem)] font-black"
              >
                {copy.heroTitle}
              </h1>

              <p
                data-hero-stagger
                className={cn(
                  "text-sm leading-relaxed sm:text-base",
                  blueprint ? "text-[#dbe7ff]" : "text-[#3a3e44]",
                )}
              >
                {copy.heroSub}
              </p>
            </div>

            {/* Cantilever Span Calculator Box */}
            <div
              className={cn(
                "space-y-4 border-2 p-6",
                blueprint ? "border-[#f4f7fc]/45 bg-[#0a2f73]/85" : "border-[#1a1d21] bg-[#e5e7e4]/95",
              )}
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span>{copy.spanLabel}</span>
                <span dir="ltr" className="bg-[#ff4d00] px-2.5 py-0.5 font-mono-telemetry text-sm text-white">
                  {spanMeters}.0 m
                </span>
              </div>
              <input
                type="range"
                min={6}
                max={22}
                step={1}
                value={spanMeters}
                onChange={(e) => setSpanMeters(Number(e.target.value))}
                className="w-full accent-[#ff4d00]"
              />

              <div className="grid grid-cols-3 gap-3 border-t border-current/20 pt-4">
                <div>
                  <div className="text-[11px] opacity-75">{copy.momentLabel}</div>
                  <div className="mt-1 font-mono-telemetry text-base font-black text-[#ff4d00]">
                    <span dir="ltr" className="inline-block">{momentKnM.toLocaleString("en-US")} kN·m</span>
                  </div>
                </div>
                <div>
                  <div className="text-[11px] opacity-75">{copy.rebarLabel}</div>
                  <div className="mt-1 font-mono-telemetry text-base font-black">
                    <span dir="ltr" className="inline-block">{rebarKgM3} kg/m³</span>
                  </div>
                </div>
                <div>
                  <div className="text-[11px] opacity-75">{copy.deflectionLabel}</div>
                  <div className="mt-1 font-mono-telemetry text-base font-black">
                    <span dir="ltr" className="inline-block">L/{Math.round((spanMeters * 1000) / Number(deflectionMm))} ({deflectionMm}mm)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Live Three.js Architectural Cantilever Stage */}
          <div id="cad-stage" className="lg:col-span-7">
            <div
              className={cn(
                "relative overflow-hidden border-2",
                blueprint ? "border-[#f4f7fc]/60 bg-[#0e3b8c]" : "border-[#1a1d21] bg-[#c8cbc7]",
              )}
            >
              <div ref={canvasHostRef} className="h-[440px] w-full sm:h-[520px]" />

              {/* Corner CAD Stamp */}
              <div
                dir="ltr"
                className={cn(
                  "absolute bottom-4 end-4 border px-3.5 py-2 font-mono-telemetry text-[11px] font-bold",
                  blueprint
                    ? "border-[#f4f7fc]/50 bg-[#082459]/90 text-[#f4f7fc]"
                    : "border-[#1a1d21] bg-[#f4f7fc]/92 text-[#1a1d21]",
                )}
              >
                {blueprint ? "MODE: CYANOTYPE X-RAY" : "MODE: CAST CONCRETE"} · SPAN {spanMeters}M
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STRUCTURAL SPECIFICATION SCHEDULE */}
      <section className="mx-auto max-w-[1440px] px-4 pb-20 pt-2 sm:px-8">
        <h2 className="font-display-marine text-2xl font-black sm:text-3xl">{copy.specsHeading}</h2>
        <div
          className={cn(
            "mt-6 grid grid-cols-1 border-2 md:grid-cols-2",
            blueprint ? "border-[#f4f7fc]/45 bg-[#0a2f73]/80" : "border-[#1a1d21] bg-[#e5e7e4]/90",
          )}
        >
          {copy.specs.map((item, idx) => (
            <div
              key={item.k}
              className={cn(
                "flex flex-col gap-1.5 p-6",
                idx % 2 === 1 && "md:border-s md:border-current/25",
                idx >= 2 && "border-t border-current/25",
              )}
            >
              <span className="font-mono-telemetry text-xs font-bold text-[#ff4d00]">{item.k}</span>
              <span className="font-display-marine text-lg font-bold">{item.v}</span>
            </div>
          ))}
        </div>
      </section>

      <footer
        className={cn(
          "border-t-2 px-4 py-6 text-xs font-bold sm:px-8",
          blueprint ? "border-[#f4f7fc]/35 bg-[#082459] text-[#dbe7ff]" : "border-[#1a1d21] bg-[#1a1d21] text-[#d6d8d5]",
        )}
      >
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
          <span className="text-[#ff4d00]">{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
