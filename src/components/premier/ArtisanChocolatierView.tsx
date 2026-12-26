"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Award, Sparkles } from "lucide-react";
import { createPhotoStudioEnvironment } from "@/lib/three/studioEnv";
import { TopNav } from "@/components/shared/TopNav";
import { PREMIER_EDITIONS } from "@/i18n/premierMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface OriginBar {
  id: string;
  pct: string;
  name: string;
  region: string;
  barHex: string;
  foilHex: string;
  note: string;
  radar: [number, number, number, number, number]; // fruity, floral, roast, nutty, spice
}

interface CacaoCopy {
  brand: string;
  ctaNav: string;
  atelierTag: string;
  heroTitle: string;
  heroSub: string;
  originLabel: string;
  radarAxes: [string, string, string, string, string];
  origins: OriginBar[];
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, CacaoCopy> = {
  fa: {
    brand: "مِزون کاکائو",
    ctaNav: "جعبهٔ فویل مسی",
    atelierTag: "SINGLE-ORIGIN BEAN-TO-BAR · STONE CONCHED 72H",
    heroTitle: "کاکائوی تک‌خاستگاه، تمپرِ براق و فویلِ مس.",
    heroSub:
      "شکلات‌سازی اوت‌کوتور با آسیاب سنگی ۷۲ ساعته؛ بین ۴ خاستگاه نادر جابه‌جا شوید تا رنگ و درخشش تبلت سه‌بعدی Three.js و نمودار رادار ۵محورهٔ طعم زنده تغییر کند.",
    originLabel: "انتخاب خاستگاه و درصد کاکائو (۳D زنده)",
    radarAxes: ["میوه‌ای", "گلی", "برشته", "آجیلی", "ادویه‌ای"],
    origins: [
      { id: "madagascar", pct: "64%", name: "ماداگاسکار سامبیرانو", region: "Sambirano Valley", barHex: "#4e281a", foilHex: "#c97848", note: "اسیدیتهٔ ظریف تمشک سرخ، ترنج و پایان مخملی کرهٔ کاکائو خالص.", radar: [94, 78, 52, 46, 58] },
      { id: "ecuador", pct: "72%", name: "اکوادور آریبا ناسیونال", region: "Esmeraldas", barHex: "#361910", foilHex: "#d69a62", note: "عطر شکوفهٔ یاس، چوب سدر و تعادل کلاسیک تلخی و رایحهٔ گلی.", radar: [64, 95, 74, 62, 68] },
      { id: "peru", pct: "85%", name: "پرو پیورا گرند کرو", region: "Piura Highlands", barHex: "#210e09", foilHex: "#b86b3a", note: "برشتگی عمیق دانهٔ اسپرسو، فلفل سیاه و بافت ترد با شکست شیشه‌ای.", radar: [44, 52, 96, 72, 88] },
      { id: "pistachio", pct: "40%", name: "پرالین پستهٔ دامغان", region: "Roasted Damghan", barHex: "#7b5333", foilHex: "#7d9b6b", note: "شکلات شیر کاراملی‌شده با مغز پستهٔ برشته و نمک دریایی فلور دو سل.", radar: [38, 46, 62, 98, 52] },
    ],
    footerLeft: "مِزون کاکائو · شکلات‌سازی تک‌خاستگاه و جعبه‌های فویل مسی",
    footerRight: "تبلت شکلات برجستهٔ ۳D در Three.js + رادار طعم ۵محوره SVG",
  },
  en: {
    brand: "Maison Cacao",
    ctaNav: "Copper Coffret",
    atelierTag: "SINGLE-ORIGIN BEAN-TO-BAR · STONE CONCHED 72H",
    heroTitle: "Tempered Velvet Snap & Copper-Foil Terroir.",
    heroSub:
      "72-hour granite-conched haute chocolaterie—switch between four rare harvests to transform our glossy 3D Three.js embossed bar and live 5-axis SVG flavor radar.",
    originLabel: "Select Harvest Origin & Cacao % (Live 3D)",
    radarAxes: ["Fruity", "Floral", "Roast", "Nutty", "Spiced"],
    origins: [
      { id: "madagascar", pct: "64%", name: "Madagascar Sambirano", region: "Sambirano Valley", barHex: "#4e281a", foilHex: "#c97848", note: "Bright wild raspberry acidity, bergamot zest, and silky pure cacao butter finish.", radar: [94, 78, 52, 46, 58] },
      { id: "ecuador", pct: "72%", name: "Ecuador Arriba Nacional", region: "Esmeraldas", barHex: "#361910", foilHex: "#d69a62", note: "White jasmine blossom, cedarwood warmth, and refined dark balance.", radar: [64, 95, 74, 62, 68] },
      { id: "peru", pct: "85%", name: "Peru Piura Grand Cru", region: "Piura Highlands", barHex: "#210e09", foilHex: "#b86b3a", note: "Deep espresso crema, crushed black peppercorn, and crystalline tempered snap.", radar: [44, 52, 96, 72, 88] },
      { id: "pistachio", pct: "40%", name: "Roasted Pistachio Praline", region: "Damghan Harvest", barHex: "#7b5333", foilHex: "#7d9b6b", note: "Caramelized milk couverture layered with green stone-ground pistachio & fleur de sel.", radar: [38, 46, 62, 98, 52] },
    ],
    footerLeft: "Maison Cacao · Single-Origin Haute Chocolaterie",
    footerRight: "Real-Time Glossy 3D Three.js Bar + 5-Axis SVG Flavor Radar",
  },
  ar: {
    brand: "ميزون كاكاو",
    ctaNav: "علبة النحاس",
    atelierTag: "SINGLE-ORIGIN BEAN-TO-BAR · STONE CONCHED 72H",
    heroTitle: "شوكولاتةٌ أحاديةُ المنشأ بلمعانٍ مخملي ورقائق نحاس.",
    heroSub:
      "شوكولاتة حرفية مطحونة بالحجر ٧٢ ساعة؛ بدّل بين ٤ محاصيل نادرة لتتغيّر درجة تحميص لوح الشوكولاتة ثلاثي الأبعاد ورادار النكهات الخماسي حياً.",
    originLabel: "اختر المنشأ ونسبة الكاكاو (ثلاثي الأبعاد حي)",
    radarAxes: ["فاكهي", "زهري", "محمّص", "مكسّرات", "توابل"],
    origins: [
      { id: "madagascar", pct: "64%", name: "مدغشقر سامبيرانو", region: "Sambirano Valley", barHex: "#4e281a", foilHex: "#c97848", note: "نغمات التوت البري والبرغموت مع قوام زبدة الكاكاو المخملي.", radar: [94, 78, 52, 46, 58] },
      { id: "ecuador", pct: "72%", name: "الإكوادور أريبا", region: "Esmeraldas", barHex: "#361910", foilHex: "#d69a62", note: "أريج زهر الياسمين وخشب الأرز بتوازن كلاسيكي داكن.", radar: [64, 95, 74, 62, 68] },
      { id: "peru", pct: "85%", name: "بيرو بيورا غراند كرو", region: "Piura Highlands", barHex: "#210e09", foilHex: "#b86b3a", note: "تحميص الإسبريسو العميق والفلفل الأسود مع كسرة زجاجية مقرمشة.", radar: [44, 52, 96, 72, 88] },
      { id: "pistachio", pct: "40%", name: "برالين الفستق المحمّص", region: "Damghan Harvest", barHex: "#7b5333", foilHex: "#7d9b6b", note: "شوكولاتة مكرملة مع فستق أخضر مطحون بالحجر ورشّة ملح بحري.", radar: [38, 46, 62, 98, 52] },
    ],
    footerLeft: "ميزون كاكاو · دار الشوكولاتة الحرفية أحادية المنشأ",
    footerRight: "لوح شوكولاتة ثلاثي الأبعاد حي + رادار نكهات SVG خماسي",
  },
};

export function ArtisanChocolatierView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = PREMIER_EDITIONS["artisan-chocolatier"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const barMatRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const foilMatRef = useRef<THREE.MeshStandardMaterial | null>(null);

  useFlagshipScroll(rootRef);
  const [originIdx, setOriginIdx] = useState(0);
  const origin = copy.origins[originIdx] ?? copy.origins[0];

  // Mount Three.js Sculpted Glossy Tempered Chocolate Bar + Copper Foil Sleeve
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#1b0e09");

    const camera = new THREE.PerspectiveCamera(35, host.clientWidth / Math.max(1, host.clientHeight), 0.1, 30);
    camera.position.set(0, 0.25, 5.9);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.32;
    host.appendChild(renderer.domElement);

    const envTex = createPhotoStudioEnvironment(renderer, "horologyGold");
    scene.environment = envTex;
    scene.environmentIntensity = 1.35;

    scene.add(new THREE.AmbientLight("#ffedd8", 0.95));
    const key = new THREE.DirectionalLight("#fff6ea", 3.1);
    key.position.set(4, 5, 6);
    scene.add(key);

    const copperRim = new THREE.DirectionalLight("#f2a472", 2.4);
    copperRim.position.set(-4, -1.5, 4);
    scene.add(copperRim);

    const barGroup = new THREE.Group();
    const chocMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#4e281a"),
      roughness: 0.18,
      metalness: 0.04,
      clearcoat: 0.85,
      clearcoatRoughness: 0.14,
    });
    barMatRef.current = chocMat;

    // Base slab
    const baseGeo = new THREE.BoxGeometry(2.1, 3.1, 0.18);
    barGroup.add(new THREE.Mesh(baseGeo, chocMat));

    // 3x5 Sculpted Beveled Chocolate Squares
    const pipGeo = new THREE.CylinderGeometry(0.24, 0.31, 0.14, 4);
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 3; col++) {
        const pip = new THREE.Mesh(pipGeo, chocMat);
        pip.rotation.x = Math.PI / 2;
        pip.rotation.y = Math.PI / 4;
        pip.position.set((col - 1) * 0.64, (row - 2) * 0.58, 0.14);
        barGroup.add(pip);
      }
    }

    // Metallic Copper Foil Lower Wrapper Sleeve
    const foilGeo = new THREE.BoxGeometry(2.18, 1.15, 0.32);
    const foilMat = new THREE.MeshStandardMaterial({
      color: "#c97848",
      metalness: 0.9,
      roughness: 0.24,
    });
    foilMatRef.current = foilMat;
    const foil = new THREE.Mesh(foilGeo, foilMat);
    foil.position.set(0, -1.04, 0.03);
    barGroup.add(foil);

    barGroup.rotation.z = -0.14;
    scene.add(barGroup);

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
      t += 0.011;
      barGroup.rotation.y = Math.sin(t) * 0.48;
      barGroup.rotation.x = Math.cos(t * 0.7) * 0.14;
      renderer.render(scene, camera);
      raf = window.requestAnimationFrame(animate);
    };
    raf = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      baseGeo.dispose();
      pipGeo.dispose();
      chocMat.dispose();
      foilGeo.dispose();
      foilMat.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, []);

  useEffect(() => {
    if (barMatRef.current) {
      barMatRef.current.color.set(origin.barHex);
      barMatRef.current.needsUpdate = true;
    }
    if (foilMatRef.current) {
      foilMatRef.current.color.set(origin.foilHex);
      foilMatRef.current.needsUpdate = true;
    }
  }, [origin]);

  // 5-Axis SVG Tasting Radar Geometry
  const cx = 130;
  const cy = 122;
  const maxR = 82;
  const radarPoints = origin.radar
    .map((val, i) => {
      const ang = -Math.PI / 2 + (i * Math.PI * 2) / 5;
      const r = (val / 100) * maxR;
      return `${(cx + Math.cos(ang) * r).toFixed(1)},${(cy + Math.sin(ang) * r).toFixed(1)}`;
    })
    .join(" ");

  return (
    <div
      ref={rootRef}
      className="theme-artisan-chocolatier min-h-screen bg-[#24130d] font-sans-body text-[#f6ede4]"
    >
      <TopNav
        brand={copy.brand}
        world="artisan-chocolatier"
        ctaLabel={copy.ctaNav}
        ctaHref="#flavor-radar"
        accentClass={meta.navAccentBtn}
      />

      <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-24 sm:px-10 sm:pt-28">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Three.js Glossy Tempered Chocolate Bar */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[32px] border border-[#c97848]/35 bg-[#1b0e09] shadow-[0_32px_90px_rgba(0,0,0,0.5)]">
              <div ref={hostRef} className="h-[460px] w-full sm:h-[540px]" />
              <div className="flex items-center justify-between border-t border-[#c97848]/25 bg-[#160b07] px-6 py-4 font-mono-telemetry text-xs">
                <span className="inline-flex items-center gap-2 font-bold text-[#c97848]">
                  <Award className="h-4 w-4" />
                  <span>{origin.name}</span>
                </span>
                <span dir="ltr" className="text-[#f6ede4]">{origin.pct} CACAO · {origin.region}</span>
              </div>
            </div>
          </div>

          {/* Right Couture Typography + Origin Selector + Live 5-Axis SVG Flavor Radar */}
          <div id="flavor-radar" className="space-y-6 lg:col-span-6">
            <div dir="ltr" className="inline-flex items-center gap-2 font-mono-telemetry text-[11px] font-bold tracking-widest text-[#c97848]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{copy.atelierTag}</span>
            </div>

            <h1
              data-hero-stagger
              className="font-serif-editorial display-leading text-[clamp(2.35rem,4.2vw,4rem)] font-bold text-[#f6ede4]"
            >
              {copy.heroTitle}
            </h1>

            <p data-hero-stagger className="text-sm leading-relaxed text-[#d4bfb2] sm:text-base">
              {copy.heroSub}
            </p>

            {/* Cream Tasting Sheet Panel (Split-Tone Luxury Contrast!) */}
            <div className="grid grid-cols-1 items-center gap-6 rounded-[28px] border border-[#c97848]/40 bg-[#f6ede4] p-6 text-[#24130d] sm:grid-cols-12">
              <div className="space-y-3 sm:col-span-7">
                <div className="text-xs font-bold text-[#9c5328]">{copy.originLabel}</div>
                <div className="grid grid-cols-2 gap-2">
                  {copy.origins.map((o, idx) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => setOriginIdx(idx)}
                      className={cn(
                        "rounded-2xl border p-3 text-start transition active:scale-[0.97]",
                        originIdx === idx
                          ? "border-[#24130d] bg-[#24130d] text-[#f6ede4]"
                          : "border-[#24130d]/15 bg-white text-[#24130d] hover:border-[#c97848]",
                      )}
                    >
                      <div dir="ltr" className={cn("font-mono-telemetry text-xs font-black", originIdx === idx ? "text-[#c97848]" : "text-[#9c5328]")}>
                        {o.pct}
                      </div>
                      <div className="mt-0.5 text-xs font-bold">{o.name}</div>
                    </button>
                  ))}
                </div>
                <p className="pt-1 text-xs leading-relaxed text-[#4f3429]">{origin.note}</p>
              </div>

              {/* Live 5-Axis SVG Tasting Radar */}
              <div className="flex flex-col items-center sm:col-span-5">
                <svg viewBox="0 0 260 245" className="w-full max-w-[230px]">
                  {[0.35, 0.68, 1].map((scale) => {
                    const ringPts = [0, 1, 2, 3, 4]
                      .map((i) => {
                        const ang = -Math.PI / 2 + (i * Math.PI * 2) / 5;
                        return `${(cx + Math.cos(ang) * maxR * scale).toFixed(1)},${(cy + Math.sin(ang) * maxR * scale).toFixed(1)}`;
                      })
                      .join(" ");
                    return <polygon key={scale} points={ringPts} fill="none" stroke="#24130d" strokeOpacity="0.18" strokeWidth="1" />;
                  })}
                  <polygon points={radarPoints} fill={origin.foilHex} fillOpacity="0.38" stroke={origin.foilHex} strokeWidth="2.5" />
                  {copy.radarAxes.map((lbl, i) => {
                    const ang = -Math.PI / 2 + (i * Math.PI * 2) / 5;
                    const lx = cx + Math.cos(ang) * (maxR + 24);
                    const ly = cy + Math.sin(ang) * (maxR + 20);
                    return (
                      <text key={lbl} x={lx} y={ly} textAnchor="middle" fill="#24130d" fontSize="11" fontWeight="bold">
                        {lbl}
                      </text>
                    );
                  })}
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#c97848]/25 bg-[#160b07] px-5 py-6 text-xs text-[#bfa596] sm:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
          <span className="font-semibold text-[#c97848]">{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
