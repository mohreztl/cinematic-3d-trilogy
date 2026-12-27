"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Flame, Volume2, VolumeX } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EASTERN_EDITIONS } from "@/i18n/easternMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import type { Locale } from "@/i18n/types";

interface LanternChapter {
  roman: string;
  title: string;
  whisper: string;
  elevation: number;
  angle: number;
}

interface LanternCopy {
  brand: string;
  ctaNav: string;
  soundOn: string;
  soundOff: string;
  heroTitle: string;
  heroSub: string;
  selectPrompt: string;
  chapters: LanternChapter[];
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, LanternCopy> = {
  fa: {
    brand: "نه فانوس",
    ctaNav: "کاوش ۹ فانوس",
    soundOn: "صدا روشن",
    soundOff: "صدا خاموش",
    heroTitle: "هر بریف یک چهره دارد؛ نه فانوس در مهِ منارهٔ سنگی.",
    heroSub:
      "الهام‌گرفته از Nine Lanterns استودیوی Ferayna لهستان؛ صحنهٔ کامل سه‌بعدی Three.js شامل برج بازالت مه‌آلود و ۹ فانوس آتشین که با کلیک روی هر کدام دوربین به شکل مارپیچی به آن ارتفاع پرواز می‌کند.",
    selectPrompt: "فانوس دلخواه را انتخاب کنید تا دوربین سه‌بعدی دور مناره بچرخد:",
    chapters: [
      { roman: "I", title: "فانوسِ سکوت", whisper: "آغاز شب در پای برج بازالتی؛ اولین جرقهٔ ایده در سکوت شکل می‌گیرد.", elevation: -2.2, angle: 0.0 },
      { roman: "II", title: "فانوسِ طراح", whisper: "خطوط سنگی و پیچک‌ها دور استخوان‌بندی بریف می‌پیچند.", elevation: -1.65, angle: 0.72 },
      { roman: "III", title: "فانوسِ شیدر", whisper: "مه حجم‌دار و نور کهربایی #FF8C2B به بافت تاریک جان می‌بخشند.", elevation: -1.1, angle: 1.44 },
      { roman: "IV", title: "فانوسِ ریتم", whisper: "حرکت مارپیچی دوربین بدون برش خشک، تماشاگر را در قصه نگه می‌دارد.", elevation: -0.55, angle: 2.16 },
      { roman: "V", title: "فانوسِ هسته", whisper: "میانهٔ برج؛ تعادل کامل بین زیبایی گوتیک و سرعت ۶۰ فریم.", elevation: 0.0, angle: 2.88 },
      { roman: "VI", title: "فانوسِ صدا", whisper: "زنگ ملایم کهربایی با Web Audio فضا را ملموس و زنده می‌کند.", elevation: 0.55, angle: 3.6 },
      { roman: "VII", title: "فانوسِ تایپ", whisper: "تایپوگرافی کشیدهٔ سریف در برابر سادگی بی‌ادعای رابط کاربری.", elevation: 1.1, angle: 4.32 },
      { roman: "VIII", title: "فانوسِ جزییات", whisper: "اخگرهای شناور در باد شبانه که با حرکت ماوس منحرف می‌شوند.", elevation: 1.65, angle: 5.04 },
      { roman: "IX", title: "فانوسِ تاج", whisper: "قلهٔ مناره؛ جایی که هر ۹ داستان در یک تجربهٔ ماندگار یکی می‌شوند.", elevation: 2.2, angle: 5.76 },
    ],
    footerLeft: "نه فانوس · دیورامای گوتیک تعاملی WebGL",
    footerRight: "Three.js 3D Spire + 9 Ember Lanterns · #0C0F0E / #FF8C2B",
  },
  en: {
    brand: "Nine Lanterns",
    ctaNav: "Explore 9 Lanterns",
    soundOn: "Sound on",
    soundOff: "Sound off",
    heroTitle: "Every brief has a face—nine embers circling a mossy spire.",
    heroSub:
      "Inspired by Poland's Ferayna Honorable Mention—a real-time Three.js diorama of a twisted basalt stone spire draped in smoky fog (#0C0F0E) and 9 glowing ember lanterns (#FF8C2B). Select any lantern to spiral-orbit the camera.",
    selectPrompt: "Select a lantern (I–IX) to fly the Three.js camera around the spire:",
    chapters: [
      { roman: "I", title: "Lantern of Silence", whisper: "At the mossy foot of the spire, the first ember kindles in stillness.", elevation: -2.2, angle: 0.0 },
      { roman: "II", title: "Lantern of Structure", whisper: "Twisted basalt tiers carve rhythm out of darkness before ornament begins.", elevation: -1.65, angle: 0.72 },
      { roman: "III", title: "Lantern of Fog", whisper: "Exponential atmospheric haze separates foreground embers from deep stone.", elevation: -1.1, angle: 1.44 },
      { roman: "IV", title: "Lantern of Orbit", whisper: "Continuous spiral camera interpolation turns static sections into ascension.", elevation: -0.55, angle: 2.16 },
      { roman: "V", title: "Lantern of the Core", whisper: "Mid-spire equilibrium where gothic drama meets featherweight 60 FPS WebGL.", elevation: 0.0, angle: 2.88 },
      { roman: "VI", title: "Lantern of Resonance", whisper: "Warm harmonic bell tones synthesized on the fly via Web Audio.", elevation: 0.55, angle: 3.6 },
      { roman: "VII", title: "Lantern of Ink", whisper: "Tall condensed editorial serif floating quietly over obsidian velvet.", elevation: 1.1, angle: 4.32 },
      { roman: "VIII", title: "Lantern of Sparks", whisper: "Drifting ember particles answering pointer turbulence in the night air.", elevation: 1.65, angle: 5.04 },
      { roman: "IX", title: "Lantern of the Crown", whisper: "At the summit of the spire, all nine faces align into a single signature world.", elevation: 2.2, angle: 5.76 },
    ],
    footerLeft: "Nine Lanterns · Interactive Gothic WebGL Diorama",
    footerRight: "Three.js Spiral Spire & 9 Glowing Lanterns · #0C0F0E / #FF8C2B",
  },
  ar: {
    brand: "الفوانيس التسعة",
    ctaNav: "استكشاف الفوانيس",
    soundOn: "الصوت مفعّل",
    soundOff: "الصوت صامت",
    heroTitle: "لكلّ فكرةٍ وجه؛ تسعة فوانيس متوهّجة حول برجٍ حجريّ ضبابي.",
    heroSub:
      "مستوحى من عمل Ferayna البولندي الفائز في Awwwards؛ مشهد Three.js ثلاثي الأبعاد لبرج بازلتي ملتفّ تحوم حوله ٩ فوانيس كهرمانية (#FF8C2B) وسط ضباب ليلي (#0C0F0E).",
    selectPrompt: "اختر فانوساً (I–IX) لتحليق الكاميرا حلزونياً حول البرج:",
    chapters: [
      { roman: "I", title: "فانوس السكون", whisper: "عند قاعدة البرج الحجري تبدأ الشرارة الأولى في هدوء الليل.", elevation: -2.2, angle: 0.0 },
      { roman: "II", title: "فانوس البنية", whisper: "طبقات البازلت الملتفة تنحت الإيقاع المعماري للعمل.", elevation: -1.65, angle: 0.72 },
      { roman: "III", title: "فانوس الضباب", whisper: "ضباب حجمي يفصل وهج الكهرمان عن عمق الحجر الداكن.", elevation: -1.1, angle: 1.44 },
      { roman: "IV", title: "فانوس المدار", whisper: "حركة كاميرا حلزونية ناعمة تحوّل التصفح إلى صعود سينمائي.", elevation: -0.55, angle: 2.16 },
      { roman: "V", title: "فانوس القلب", whisper: "منتصف البرج حيث يتوازن الأسلوب القوطي مع سلاسة WebGL.", elevation: 0.0, angle: 2.88 },
      { roman: "VI", title: "فانوس الصدى", whisper: "نغمات جرس دافئة تُولَّد لحظياً عبر Web Audio API.", elevation: 0.55, angle: 3.6 },
      { roman: "VII", title: "فانوس الحرف", whisper: "خطوط Serif طويلة تطفو بهدوء فوق مخمل الليل الداكن.", elevation: 1.1, angle: 4.32 },
      { roman: "VIII", title: "فانوس الجمر", whisper: "شرارات متصاعدة تستجيب لحركة المؤشر في هواء الليل.", elevation: 1.65, angle: 5.04 },
      { roman: "IX", title: "فانوس القمة", whisper: "ذروة المنارة حيث تتحد الفصول التسعة في تجربة خالدة.", elevation: 2.2, angle: 5.76 },
    ],
    footerLeft: "الفوانيس التسعة · ديوراما قوطية تفاعلية WebGL",
    footerRight: "برج Three.js مع ٩ فوانيس متوهّجة · #0C0F0E / #FF8C2B",
  },
};

export function NineLanternsView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = EASTERN_EDITIONS["nine-lanterns"];
  const rootRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<AudioContext | null>(null);

  const [activeIdx, setActiveIdx] = useState(4);
  const [soundOn, setSoundOn] = useState(false);
  const targetChapterRef = useRef(copy.chapters[4]);
  const activeChapter = copy.chapters[activeIdx] ?? copy.chapters[0];
  targetChapterRef.current = activeChapter;

  useFlagshipScroll(rootRef);

  const playChime = useCallback(
    (idx: number) => {
      if (!soundOn || typeof window === "undefined") return;
      try {
        const Ctor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!audioRef.current) audioRef.current = new Ctor();
        const ctx = audioRef.current;
        const notes = [196, 220, 246.9, 293.7, 329.6, 392, 440, 493.9, 587.3];
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(notes[idx % notes.length], ctx.currentTime);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.1);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 1.15);
      } catch {
        // Ignore
      }
    },
    [soundOn],
  );

  // Full Three.js Spiral Spire + 9 Glowing Ember Lanterns + Volumetric Fog + Embers
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c0f0e);
    scene.fog = new THREE.FogExp2(0x0c0f0e, 0.085);

    const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / Math.max(1, mount.clientHeight), 0.1, 60);
    camera.position.set(0, 0, 7.2);

    scene.add(new THREE.AmbientLight(0x28322e, 1.3));
    const moonLight = new THREE.DirectionalLight(0x88a89d, 1.2);
    moonLight.position.set(-5, 8, 4);
    scene.add(moonLight);

    // Sculpted twisted basalt stone spire
    const spireGroup = new THREE.Group();
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x1e2421, roughness: 0.88, metalness: 0.08, flatShading: true });
    for (let i = 0; i < 14; i++) {
      const ratio = i / 13;
      const rad = 1.35 * (1 - ratio * 0.72);
      const tier = new THREE.Mesh(new THREE.CylinderGeometry(rad * 0.88, rad, 0.56, 7), stoneMat);
      tier.position.set(Math.sin(i * 0.55) * 0.16, -2.9 + i * 0.46, Math.cos(i * 0.55) * 0.16);
      tier.rotation.y = i * 0.42;
      spireGroup.add(tier);
    }
    scene.add(spireGroup);

    // 9 Glowing Ember Lanterns arranged in a spiral
    const lanterns: Array<{ group: THREE.Group; core: THREE.Mesh; light: THREE.PointLight; baseY: number; angle: number }> = [];
    const shellMat = new THREE.MeshStandardMaterial({ color: 0x2a180d, roughness: 0.55, metalness: 0.35 });

    for (let i = 0; i < 9; i++) {
      const ang = i * 0.72;
      const y = -2.2 + i * 0.55;
      const rad = 2.05 + (i % 2) * 0.25;
      const lg = new THREE.Group();
      lg.position.set(Math.cos(ang) * rad, y, Math.sin(ang) * rad);

      const coreMat = new THREE.MeshStandardMaterial({
        color: 0xff8c2b,
        emissive: 0xff8c2b,
        emissiveIntensity: 2.2,
        roughness: 0.25,
      });
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 1), coreMat);
      const cage = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.025, 8, 18), shellMat);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.18, 6), shellMat);
      cap.position.y = 0.28;

      const pt = new THREE.PointLight(0xff8c2b, 3.2, 5.2);
      lg.add(core, cage, cap, pt);
      scene.add(lg);
      lanterns.push({ group: lg, core, light: pt, baseY: y, angle: ang });
    }

    // Floating ember dust particles
    const emberCount = 220;
    const emberPos = new Float32Array(emberCount * 3);
    for (let i = 0; i < emberCount; i++) {
      emberPos[i * 3] = (Math.random() - 0.5) * 10;
      emberPos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      emberPos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    const emberGeo = new THREE.BufferGeometry();
    emberGeo.setAttribute("position", new THREE.BufferAttribute(emberPos, 3));
    const emberMat = new THREE.PointsMaterial({ color: 0xffe29a, size: 0.055, transparent: true, opacity: 0.75 });
    const embers = new THREE.Points(emberGeo, emberMat);
    scene.add(embers);

    const onResize = () => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / Math.max(1, mount.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("resize", onResize);

    const timer = new THREE.Timer();
    timer.connect(document);
    let camAngle = targetChapterRef.current.angle;
    let camY = targetChapterRef.current.elevation;

    renderer.setAnimationLoop(() => {
      timer.update();
      const t = timer.getElapsed();
      const target = targetChapterRef.current;

      camAngle += (target.angle - camAngle) * 0.045;
      camY += (target.elevation - camY) * 0.045;

      const orbitRadius = 6.2;
      camera.position.set(
        Math.cos(camAngle + t * 0.06) * orbitRadius,
        camY + Math.sin(t * 0.7) * 0.12,
        Math.sin(camAngle + t * 0.06) * orbitRadius,
      );
      camera.lookAt(0, camY * 0.75, 0);

      lanterns.forEach((l, i) => {
        l.group.position.y = l.baseY + Math.sin(t * 1.4 + i) * 0.14;
        l.core.rotation.y = t * 0.8 + i;
        const isCurrent = Math.abs(l.baseY - target.elevation) < 0.1;
        l.light.intensity = (isCurrent ? 6.5 : 2.2) + Math.sin(t * 4.2 + i) * 0.45;
      });

      embers.rotation.y = t * 0.05;
      embers.position.y = Math.sin(t * 0.4) * 0.3;

      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      timer.dispose();
      window.removeEventListener("resize", onResize);
      emberGeo.dispose();
      emberMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-[#0c0f0e] text-[#f2efe9] font-sans-body">
      <TopNav
        brand={copy.brand}
        world="nine-lanterns"
        ctaLabel={copy.ctaNav}
        ctaHref="#lantern-selector"
        accentClass={meta.navAccentBtn}
      />

      {/* Full-Viewport Interactive 3D Lantern Spire Stage */}
      <section className="relative min-h-[92svh] flex flex-col justify-between pt-24 pb-10 px-6 sm:px-10 overflow-hidden">
        <div ref={mountRef} className="absolute inset-0 h-full w-full" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, rgba(12,15,14,0.08) 0%, rgba(12,15,14,0.72) 78%, rgba(12,15,14,0.94) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono-telemetry text-xs tracking-widest text-[#ff8c2b]">
            {meta.romanIndex} · SPIRAL SPIRE DIORAMA
          </span>
          <button
            type="button"
            onClick={() => setSoundOn((s) => !s)}
            className="inline-flex items-center gap-2 rounded-full border border-[#ff8c2b]/35 bg-[#1e2421]/80 px-4 py-1.5 text-xs text-[#f2efe9] backdrop-blur-md transition-transform active:scale-[0.97] hover:border-[#ff8c2b]"
          >
            {soundOn ? <Volume2 className="h-3.5 w-3.5 text-[#ff8c2b]" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span>{soundOn ? copy.soundOn : copy.soundOff}</span>
          </button>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl mt-auto pt-36 space-y-8">
          <div className="max-w-3xl space-y-4" data-hero-stagger>
            <h1 className="font-serif-editorial text-4xl sm:text-6xl lg:text-[4.25rem] font-normal leading-[1.06] tracking-tight text-[#f2efe9]">
              {copy.heroTitle}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[#f2efe9]/78">{copy.heroSub}</p>
          </div>

          {/* Active Chapter Lore Card + 9 Lantern Orbit Controls */}
          <div
            id="lantern-selector"
            className="rounded-3xl border border-[#ff8c2b]/28 bg-[#1e2421]/78 p-6 sm:p-8 backdrop-blur-md space-y-5"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 font-mono-telemetry text-xs text-[#ff8c2b]">
                  <Flame className="h-3.5 w-3.5" />
                  <span>LANTERN {activeChapter.roman} / IX</span>
                </div>
                <h2 className="font-serif-editorial text-2xl sm:text-3xl text-[#ffe29a]">{activeChapter.title}</h2>
                <p className="text-sm leading-relaxed text-[#f2efe9]/85 max-w-2xl">{activeChapter.whisper}</p>
              </div>
              <span className="font-mono-telemetry text-xs text-[#f2efe9]/60">{copy.selectPrompt}</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {copy.chapters.map((ch, idx) => (
                <button
                  key={ch.roman}
                  type="button"
                  onClick={() => {
                    setActiveIdx(idx);
                    playChime(idx);
                  }}
                  className={`h-11 min-w-[3.1rem] rounded-full px-3 font-serif-editorial text-base transition-all duration-200 active:scale-[0.95] ${
                    idx === activeIdx
                      ? "bg-[#ff8c2b] text-[#0c0f0e] font-semibold shadow-[0_0_24px_rgba(255,140,43,0.55)]"
                      : "border border-[#ff8c2b]/30 bg-[#0c0f0e]/60 text-[#f2efe9] hover:border-[#ffe29a]"
                  }`}
                >
                  {ch.roman}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#ff8c2b]/18 px-6 py-8 text-xs text-[#f2efe9]/65">
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-4">
          <span>{copy.footerLeft}</span>
          <span className="font-mono-telemetry text-[#ff8c2b]">{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
