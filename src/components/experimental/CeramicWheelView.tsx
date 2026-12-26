"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Flame, RotateCw, Sliders } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EXPERIMENTAL_EDITIONS } from "@/i18n/experimentalMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface GlazeSpec {
  id: string;
  name: string;
  color: string;
  roughness: number;
  clearcoat: number;
  kilnTemp: number;
}

interface CeramicCopy {
  brand: string;
  ctaNav: string;
  tag: string;
  heroTitle: string;
  heroSub: string;
  rimLabel: string;
  bellyLabel: string;
  heightLabel: string;
  glazeLabel: string;
  spinLabel: string;
  kilnLabel: string;
  clayWeightLabel: string;
  volumeLabel: string;
  glazes: GlazeSpec[];
  notesHeading: string;
  notes: Array<{ title: string; body: string }>;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, CeramicCopy> = {
  fa: {
    brand: "کارگاه گِل و کوره",
    ctaNav: "سفارش ظرف اختصاصی",
    tag: "چرخ سفالگری سه‌بعدی زنده · کورهٔ ۱۲۴۰ درجه",
    heroTitle: "خاکِ خام را روی چرخ زنده بتراشید و در لعاب کوره بپزید.",
    heroSub:
      "کارگاه سفالگری دست‌ساز؛ همین حالا با ۳ اسلایدر دهانه، انحنای شکم و ارتفاع، ظرف سرامیکی سه‌بعدی را روی چرخ Three.js شکل دهید و ۵ لعاب معدنی واقعی را تست کنید.",
    rimLabel: "گشادی دهانهٔ ظرف",
    bellyLabel: "انحنای شکم ظرف",
    heightLabel: "ارتفاع بدنه",
    glazeLabel: "انتخاب لعاب معدنی کوره",
    spinLabel: "چرخش چرخ سفالگری",
    kilnLabel: "دمای پخت کوره",
    clayWeightLabel: "وزن خاک رس خام",
    volumeLabel: "حجم تقریبی ظرف",
    glazes: [
      { id: "celadon", name: "سلادون یشمی", color: "#6f8f7b", roughness: 0.22, clearcoat: 0.92, kilnTemp: 1280 },
      { id: "terracotta", name: "سفال پخته خام", color: "#b85d3b", roughness: 0.78, clearcoat: 0.08, kilnTemp: 1120 },
      { id: "tenmoku", name: "تِنموکو ابسیدین", color: "#1d1a18", roughness: 0.16, clearcoat: 1.0, kilnTemp: 1300 },
      { id: "shino", name: "شینو کرم خاکستری", color: "#dfd5c3", roughness: 0.34, clearcoat: 0.62, kilnTemp: 1250 },
      { id: "cobalt", name: "لاجورد خاکستر چوب", color: "#274a7a", roughness: 0.24, clearcoat: 0.88, kilnTemp: 1265 },
    ],
    notesHeading: "فرآیند پخت و شیمی لعاب استودیو",
    notes: [
      { title: "خاک رس آهن‌دار کوهستان", body: "ورز داده‌شده با دست به روش مارپیچی برای خروج کامل حباب‌های هوا پیش از چرخ." },
      { title: "پخت احیایی در کورهٔ ۱۲۸۰ درجه", body: "اکسید مس و آهن در فضای کم‌اکسیژن کوره، عمق لعاب سلادون و لاجورد را آشکار می‌کنند." },
      { title: "تولید تک‌نسخه با مُهر سفالگر", body: "ابعاد و منحنی انتخابی شما مستقیماً به الگوی برش چوبی کارگاه تبدیل می‌شود." },
    ],
    footerLeft: "کارگاه گِل و کوره · استودیو سرامیک دست‌ساز و شیمی لعاب",
    footerRight: "چرخ سفالگری سه‌بعدی زنده با Three.js LatheGeometry + PBR Clearcoat",
  },
  en: {
    brand: "Clay & Kiln",
    ctaNav: "Commission Vessel",
    tag: "LIVE 3D POTTERY WHEEL · 1,280°C REDUCTION KILN",
    heroTitle: "Throw Raw Stoneware Live on the Wheel.",
    heroSub:
      "Shape a real spinning 3D ceramic vessel right in the browser with our Three.js LatheGeometry wheel—sculpt rim flare, belly curvature, height, and test 5 physical kiln glazes.",
    rimLabel: "Rim Flare Radius",
    bellyLabel: "Belly Curvature",
    heightLabel: "Vessel Height",
    glazeLabel: "Mineral Kiln Glaze Chemistry",
    spinLabel: "Wheel Rotation",
    kilnLabel: "Kiln Firing Temp",
    clayWeightLabel: "Raw Clay Mass",
    volumeLabel: "Vessel Capacity",
    glazes: [
      { id: "celadon", name: "Jade Celadon", color: "#6f8f7b", roughness: 0.22, clearcoat: 0.92, kilnTemp: 1280 },
      { id: "terracotta", name: "Raw Terracotta", color: "#b85d3b", roughness: 0.78, clearcoat: 0.08, kilnTemp: 1120 },
      { id: "tenmoku", name: "Tenmoku Obsidian", color: "#1d1a18", roughness: 0.16, clearcoat: 1.0, kilnTemp: 1300 },
      { id: "shino", name: "Warm Shino", color: "#dfd5c3", roughness: 0.34, clearcoat: 0.62, kilnTemp: 1250 },
      { id: "cobalt", name: "Wood-Ash Cobalt", color: "#274a7a", roughness: 0.24, clearcoat: 0.88, kilnTemp: 1265 },
    ],
    notesHeading: "Wheelcraft & Reduction Kiln Chemistry",
    notes: [
      { title: "High-Iron Mountain Clay", body: "Spiral-wedged stoneware speckled with natural grog for tactile acoustic warmth." },
      { title: "1,280°C Reduction Firing", body: "Starved-oxygen kiln flames draw deep jade celadon and oil-spot tenmoku depth from raw minerals." },
      { title: "Bespoke Profile Throwing", body: "Every slider curve exports exact millimeter rib dimensions for our master potter's wheel." },
    ],
    footerLeft: "Clay & Kiln · Tactile Stoneware & Mineral Glaze Atelier",
    footerRight: "Real-Time Three.js LatheGeometry Wheel & Physical PBR Clearcoat",
  },
  ar: {
    brand: "طين وفرن",
    ctaNav: "طلب إناء مخصّص",
    tag: "عجلة فخّار ثلاثية الأبعاد حيّة · فرن ١٢٨٠°",
    heroTitle: "انحتِ الفخّار الخام حياً على العجلة واختبر طلاء الفرن.",
    heroSub:
      "استوديو خزف حسّي يتيح لك نحت إناء ثلاثي الأبعاد يدور حياً عبر Three.js بتعديل الفوهة والبطن والارتفاع واختبار ٥ طلاءات معدنية.",
    rimLabel: "اتساع الفوهة",
    bellyLabel: "انحناء جسم الإناء",
    heightLabel: "ارتفاع الإناء",
    glazeLabel: "اختيار طلاء الفرن المعدني",
    spinLabel: "دوران العجلة",
    kilnLabel: "حرارة الفرن",
    clayWeightLabel: "وزن الطين الخام",
    volumeLabel: "السعة التقريبية",
    glazes: [
      { id: "celadon", name: "سيلادون يشمي", color: "#6f8f7b", roughness: 0.22, clearcoat: 0.92, kilnTemp: 1280 },
      { id: "terracotta", name: "فخّار خام", color: "#b85d3b", roughness: 0.78, clearcoat: 0.08, kilnTemp: 1120 },
      { id: "tenmoku", name: "تنموكو أسود", color: "#1d1a18", roughness: 0.16, clearcoat: 1.0, kilnTemp: 1300 },
      { id: "shino", name: "شينو كريمي", color: "#dfd5c3", roughness: 0.34, clearcoat: 0.62, kilnTemp: 1250 },
      { id: "cobalt", name: "كوبالت رماد الخشب", color: "#274a7a", roughness: 0.24, clearcoat: 0.88, kilnTemp: 1265 },
    ],
    notesHeading: "حرفة العجلة وكيمياء التزجيج",
    notes: [
      { title: "طين جبلي غني بالحديد", body: "يعجن يدوياً لطرد فقاعات الهواء ومنح القطعة صلابة ورنيناً طبيعياً." },
      { title: "حرق اختزالي عند ١٢٨٠ درجة", body: "تُبرز اللهب قليل الأكسجين عمق ألوان السيلادون والكوبالت المعدنية." },
      { title: "قطعة فريدة بختم الخزّاف", body: "تُحوّل منحنيات تصميمك مباشرة إلى قالب قياس خشبي في ورشتنا." },
    ],
    footerLeft: "طين وفرن · أتيليه الخزف اليدوي وكيمياء الطلاء",
    footerRight: "عجلة فخّار Three.js LatheGeometry حية مع طلاء PBR Clearcoat",
  },
};

function buildVesselGeometry(rim: number, belly: number, height: number): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [];
  const steps = 28;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const y = t * height - height * 0.5;
    // Foot -> belly swell -> waist -> rim flare
    const foot = 0.44;
    const swell = Math.sin(t * Math.PI * 0.92) * belly;
    const neckPinch = Math.exp(-Math.pow((t - 0.82) / 0.14, 2)) * 0.24;
    const rimFlare = Math.pow(Math.max(0, (t - 0.78) / 0.22), 1.8) * rim;
    const r = Math.max(0.18, foot + swell - neckPinch + rimFlare);
    pts.push(new THREE.Vector2(r, y));
  }
  // Add small inner lip for thickness realism
  const topR = pts[pts.length - 1].x;
  const topY = pts[pts.length - 1].y;
  pts.push(new THREE.Vector2(Math.max(0.14, topR - 0.08), topY));
  pts.push(new THREE.Vector2(Math.max(0.12, topR - 0.11), topY - 0.25));
  return new THREE.LatheGeometry(pts, 64);
}

export function CeramicWheelView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = EXPERIMENTAL_EDITIONS["ceramic-wheel"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const vesselMeshRef = useRef<THREE.Mesh | null>(null);
  const matRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const spinningRef = useRef(true);

  useFlagshipScroll(rootRef);

  const [rim, setRim] = useState(0.32);
  const [belly, setBelly] = useState(0.62);
  const [height, setHeight] = useState(2.2);
  const [glazeIdx, setGlazeIdx] = useState(0);
  const [spinning, setSpinning] = useState(true);

  const glaze = copy.glazes[glazeIdx] ?? copy.glazes[0];

  useEffect(() => {
    spinningRef.current = spinning;
  }, [spinning]);

  // Mount Three.js 3D Spinning Pottery Wheel Scene
  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#e4dbd0");

    const camera = new THREE.PerspectiveCamera(36, host.clientWidth / Math.max(1, host.clientHeight), 0.1, 50);
    camera.position.set(0, 1.35, 5.1);
    camera.lookAt(0, -0.05, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    host.appendChild(renderer.domElement);

    // Warm studio pottery lighting
    scene.add(new THREE.AmbientLight("#fff6eb", 0.72));
    const keyLight = new THREE.DirectionalLight("#fff5e6", 2.3);
    keyLight.position.set(4, 6, 4.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight("#c9e0d5", 1.25);
    rimLight.position.set(-4.5, 3, -3.5);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight("#e8b08a", 0.9, 14);
    fillLight.position.set(-2.5, -1, 3.5);
    scene.add(fillLight);

    // Wooden Pottery Wheel Bat Turntable
    const wheelGroup = new THREE.Group();
    const batGeo = new THREE.CylinderGeometry(1.55, 1.62, 0.18, 64);
    const batMat = new THREE.MeshStandardMaterial({ color: "#8c694a", roughness: 0.76, metalness: 0.04 });
    const bat = new THREE.Mesh(batGeo, batMat);
    bat.position.y = -1.25;
    wheelGroup.add(bat);

    const ringGeo = new THREE.TorusGeometry(1.2, 0.014, 12, 64);
    const ringMat = new THREE.MeshStandardMaterial({ color: "#5e4530", roughness: 0.85 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -1.155;
    wheelGroup.add(ring);

    const initGeo = buildVesselGeometry(0.32, 0.62, 2.2);
    const vesselMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#6f8f7b"),
      roughness: 0.22,
      metalness: 0.05,
      clearcoat: 0.92,
      clearcoatRoughness: 0.16,
      side: THREE.DoubleSide,
    });
    const vessel = new THREE.Mesh(initGeo, vesselMat);
    vessel.position.y = -0.06;
    wheelGroup.add(vessel);
    scene.add(wheelGroup);

    vesselMeshRef.current = vessel;
    matRef.current = vesselMat;

    const handleResize = () => {
      if (!host) return;
      const w = host.clientWidth;
      const h = Math.max(1, host.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(host);

    // Render immediate first frame
    renderer.render(scene, camera);

    let raf = 0;
    const animate = () => {
      if (spinningRef.current) {
        wheelGroup.rotation.y += 0.016;
      }
      renderer.render(scene, camera);
      raf = window.requestAnimationFrame(animate);
    };
    raf = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      batGeo.dispose();
      batMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      vessel.geometry.dispose();
      vesselMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Live parametric geometry update whenever sliders move
  useEffect(() => {
    const mesh = vesselMeshRef.current;
    if (!mesh) return;
    const nextGeo = buildVesselGeometry(rim, belly, height);
    mesh.geometry.dispose();
    mesh.geometry = nextGeo;
    mesh.position.y = -1.16 + height * 0.5;
  }, [rim, belly, height]);

  // Live glaze PBR material update
  useEffect(() => {
    const mat = matRef.current;
    if (!mat) return;
    mat.color.set(glaze.color);
    mat.roughness = glaze.roughness;
    mat.clearcoat = glaze.clearcoat;
    mat.needsUpdate = true;
  }, [glaze]);

  const clayGrams = Math.round(420 + belly * 380 + height * 165 + rim * 120);
  const volumeMl = Math.round(310 + belly * 520 + height * 210);

  return (
    <div
      ref={rootRef}
      className="theme-ceramic-wheel min-h-screen bg-[#ede6dc] font-sans-body text-[#262320]"
    >
      <TopNav
        brand={copy.brand}
        world="ceramic-wheel"
        ctaLabel={copy.ctaNav}
        ctaHref="#studio-notes"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. LIVE THREE.JS SPINNING POTTERY WHEEL + SCULPTING CONTROLS */}
      <section className="mx-auto max-w-[1440px] px-5 pb-14 pt-24 sm:px-10 sm:pt-28">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Sculpting Typography & Controls */}
          <div className="space-y-6 lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#262320]/20 bg-[#f6f1e9] px-3.5 py-1 font-mono-telemetry text-[11px] font-bold text-[#b85d3b]">
              <Flame className="h-3.5 w-3.5" />
              <span>{copy.tag}</span>
            </div>

            <h1
              data-hero-stagger
              className="font-serif-editorial display-leading text-[clamp(2.35rem,4.1vw,3.85rem)] font-bold text-[#262320]"
            >
              {copy.heroTitle}
            </h1>

            <p data-hero-stagger className="text-sm leading-relaxed text-[#575049] sm:text-base">
              {copy.heroSub}
            </p>

            {/* Parametric Pottery Lathe Sliders */}
            <div className="space-y-4 rounded-3xl border border-[#262320]/15 bg-[#f7f2ea] p-6">
              <div className="flex items-center justify-between text-xs font-bold text-[#6f8f7b]">
                <span className="inline-flex items-center gap-1.5">
                  <Sliders className="h-3.5 w-3.5" />
                  <span>PARAMETRIC LATHE PROFILE</span>
                </span>
                <button
                  type="button"
                  onClick={() => setSpinning((s) => !s)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#262320]/20 bg-white px-3 py-1 text-[11px] font-bold text-[#262320] transition active:scale-95"
                >
                  <RotateCw className={cn("h-3 w-3", spinning && "animate-spin")} />
                  <span>{copy.spinLabel}: {spinning ? "ON" : "PAUSE"}</span>
                </button>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-semibold">
                    <span>{copy.rimLabel}</span>
                    <span dir="ltr" className="font-mono-telemetry">{Math.round(rim * 100)}%</span>
                  </div>
                  <input type="range" min={0.05} max={0.75} step={0.02} value={rim} onChange={(e) => setRim(Number(e.target.value))} className="w-full accent-[#b85d3b]" />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold">
                    <span>{copy.bellyLabel}</span>
                    <span dir="ltr" className="font-mono-telemetry">{Math.round(belly * 100)}%</span>
                  </div>
                  <input type="range" min={0.18} max={0.95} step={0.02} value={belly} onChange={(e) => setBelly(Number(e.target.value))} className="w-full accent-[#6f8f7b]" />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold">
                    <span>{copy.heightLabel}</span>
                    <span dir="ltr" className="font-mono-telemetry">{(height * 10).toFixed(0)} cm</span>
                  </div>
                  <input type="range" min={1.45} max={2.7} step={0.05} value={height} onChange={(e) => setHeight(Number(e.target.value))} className="w-full accent-[#262320]" />
                </div>
              </div>

              {/* 5 Real Mineral Kiln Glazes */}
              <div className="space-y-2 border-t border-[#262320]/12 pt-4">
                <div className="text-xs font-bold">{copy.glazeLabel}</div>
                <div className="flex flex-wrap gap-2">
                  {copy.glazes.map((g, idx) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setGlazeIdx(idx)}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition active:scale-95",
                        glazeIdx === idx
                          ? "border-[#262320] bg-[#262320] text-[#f7f2ea]"
                          : "border-[#262320]/20 bg-white text-[#262320] hover:border-[#262320]",
                      )}
                    >
                      <span className="h-3.5 w-3.5 rounded-full border border-black/25" style={{ backgroundColor: g.color }} />
                      <span>{g.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Live 3D Three.js Pottery Wheel Stage */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[32px] border border-[#262320]/18 bg-[#e4dbd0] shadow-[0_32px_90px_rgba(38,35,32,0.14)]">
              <div ref={canvasHostRef} className="h-[460px] w-full sm:h-[540px]" />

              {/* Bottom Kiln & Clay Telemetry Bar */}
              <div className="grid grid-cols-3 divide-x divide-[#262320]/15 border-t border-[#262320]/15 bg-[#f7f2ea]/95 px-4 py-4 text-center">
                <div>
                  <div className="text-[11px] text-[#6d645b]">{copy.kilnLabel}</div>
                  <div dir="ltr" className="mt-0.5 font-mono-telemetry text-base font-bold text-[#b85d3b]">
                    {glaze.kilnTemp}°C
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#6d645b]">{copy.clayWeightLabel}</div>
                  <div dir="ltr" className="mt-0.5 font-mono-telemetry text-base font-bold text-[#262320]">
                    {clayGrams} g
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#6d645b]">{copy.volumeLabel}</div>
                  <div dir="ltr" className="mt-0.5 font-mono-telemetry text-base font-bold text-[#6f8f7b]">
                    {volumeMl} mL
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STUDIO CRAFT NOTES */}
      <section id="studio-notes" className="mx-auto max-w-[1440px] px-5 pb-20 pt-4 sm:px-10">
        <h2 className="font-serif-editorial text-2xl font-bold sm:text-3xl">{copy.notesHeading}</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {copy.notes.map((n, idx) => (
            <article key={n.title} className="rounded-3xl border border-[#262320]/15 bg-[#f7f2ea] p-7">
              <div dir="ltr" className="font-mono-telemetry text-xs font-bold text-[#b85d3b]">
                0{idx + 1}
              </div>
              <h3 className="mt-3 font-serif-editorial text-xl font-bold">{n.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#575049]">{n.body}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#262320]/15 bg-[#262320] px-5 py-6 text-xs text-[#ede6dc] sm:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
          <span className="font-bold text-[#a3c4af]">{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
