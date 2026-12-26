"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, X } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { FLAGSHIP_EDITIONS } from "@/i18n/flagshipMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import {
  AcidFluidShaderBand,
  FilmGrainOverlay,
  useFlagshipScroll,
} from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface MonolithProject {
  code: string;
  initials: string;
  title: string;
  stamp: string;
  client: string;
  discipline: string;
  year: string;
  summary: string;
  image: string;
}

interface MonolithCopy {
  brand: string;
  masthead: string;
  ctaNav: string;
  railLeft: string;
  railCenter: string;
  railRight: string;
  bioLeft: string;
  bioRight: string;
  stageLabel: string;
  aboutBtn: string;
  aboutTitle: string;
  aboutBody: string;
  aboutSpecs: Array<{ k: string; v: string }>;
  indexHeading: string;
  indexSub: string;
  colProject: string;
  colClient: string;
  colYear: string;
  shaderSub: string;
  footerLeft: string;
  footerRight: string;
  projects: MonolithProject[];
}

const COPY: Record<Locale, MonolithCopy> = {
  fa: {
    brand: "کیارش استودیو",
    masthead: "کیارش استودیو",
    ctaNav: "آرشیو پروژه‌ها",
    railLeft: "کارگردانی هنری و وب تعاملی",
    railCenter: "تهران · برلین · دبی",
    railRight: "©2026",
    bioLeft:
      "استودیوی مستقل طراحی بصری، شیدرهای WebGL و تایپوگرافی سینماتیک برای برندهایی که قالب تکراری را نمی‌پذیرند.",
    bioRight:
      "هر پروژه مانند یک پوستر زنده ساخته می‌شود؛ کنتراست قاطع، فضای منفی حساب‌شده و حرکتِ مبتنی بر فیزیک.",
    stageLabel: "انتخابگر فضاییِ مونولیت · روی عنوان‌ها حرکت کنید",
    aboutBtn: "درباره استودیو",
    aboutTitle: "معماریِ تصویر، صدا و کد",
    aboutBody:
      "ما بین پوستر چاپی سوئیسی و موتورهای رندر سه‌بعدی پل می‌زنیم. از هویت بصری و عکاسی کارگردانی‌شده تا تجربه‌های وب‌جی‌ال با ۶۰ فریم بر ثانیه.",
    aboutSpecs: [
      { k: "جوایز", v: "14× SOTD / FWA" },
      { k: "تخصص", v: "WebGL · Art Direction" },
      { k: "وضعیت", v: "پذیرش پروژه Q3" },
    ],
    indexHeading: "فهرست کامل آثار",
    indexSub: "برای مشاهدهٔ جزئیات و تصویر کامل هر پروژه کلیک کنید",
    colProject: "پروژه",
    colClient: "کارفرما / حوزه",
    colYear: "سال",
    shaderSub: "نشانگر را روی موج اسیدی حرکت دهید · KIARASH STUDIO",
    footerLeft: "کیارش استودیو · پورتفولیوی پوستری و مونولیت فضایی",
    footerRight: "الهام‌گرفته از Surya Aditya (Obys) و Belen Jones در Awwwards",
    projects: [
      {
        code: "P.01",
        initials: "SL",
        title: "سولاریس کروم",
        stamp: "AWWWARDS SOTD",
        client: "گالری مدرن برلین",
        discipline: "اینستالیشن کروم و هویت بصری",
        year: "2026",
        summary: "مجسمهٔ ریبون کروم مایع در فضای بتنی بروتالیست با نورپردازی استودیویی و میکروسایت WebGL.",
        image: "/art/monolith-folio/monolith-fashion.webp",
      },
      {
        code: "P.02",
        initials: "AS",
        title: "آکوستیکِ اوبسیدین",
        stamp: "SOUND LAB",
        client: "آتلیه صدای نوردیک",
        discipline: "کارگردانی سه‌بعدی و سینث وب",
        year: "2026",
        summary: "پوستر سه‌بعدی پره‌های آکوستیک دودی و گوی‌های نقره‌ای معلق با رفلکس سبز اسیدی.",
        image: "/art/monolith-folio/monolith-sound.webp",
      },
      {
        code: "P.03",
        initials: "CL",
        title: "نورِ بتنی",
        stamp: "CINEMA ARCHIVE",
        client: "جشنواره فیلم معماری",
        discipline: "کمپین سینمایی و مونوگراف",
        year: "2025",
        summary: "پلهٔ مارپیچ بتنی شکافته‌شده با یک پرتو نور تنگستن؛ سایت ادیتوریال و کاتالوگ تعاملی.",
        image: "/art/monolith-folio/monolith-cinema.webp",
      },
      {
        code: "P.04",
        initials: "AM",
        title: "سیلوئتِ کهربایی",
        stamp: "DIRECTOR CUT",
        client: "مستند پرترهٔ تهران",
        discipline: "پوستر آنالوگ و تایپوگرافی",
        year: "2025",
        summary: "پرترهٔ نورِ پس‌زمینه با گرین فیلم ۳۵ میلی‌متری و ناوبری تمام‌صفحهٔ بدون حواس‌پرتی.",
        image: "/art/monolith-folio/hero-silhouette.webp",
      },
      {
        code: "P.05",
        initials: "CV",
        title: "موزهٔ فرم",
        stamp: "EXHIBITION",
        client: "بنیاد هنر معاصر",
        discipline: "طراحی فضایی و آرشیو",
        year: "2025",
        summary: "تجربهٔ گشت‌وگذار نمایشگاهی با تایپوگرافی خط‌دور و انتقال‌های بدون برش.",
        image: "/art/monolith-folio/monolith-fashion.webp",
      },
      {
        code: "P.06",
        initials: "ML",
        title: "لابراتوار موج",
        stamp: "GLSL R&D",
        client: "پژوهش داخلی استودیو",
        discipline: "شیدرهای تعاملی و موشن",
        year: "2026",
        summary: "مجموعه‌ای از آزمایش‌های گرافیکی با شیدرهای اعوجاج رنگ و تایپوگرافی واکنش‌گر.",
        image: "/art/monolith-folio/monolith-sound.webp",
      },
    ],
  },
  en: {
    brand: "Kiarash Studio",
    masthead: "KIARASH STUDIO",
    ctaNav: "Selected Index",
    railLeft: "ART DIRECTION & CREATIVE DEV",
    railCenter: "TEHRAN / BERLIN / DUBAI",
    railRight: "©2026",
    bioLeft:
      "Independent visual direction practice crafting sculptural typography, art-directed CGI, and tactile WebGL surfaces for bold cultural brands.",
    bioRight:
      "Every flagship is engineered like a living poster: severe monochrome polarity, physical Z-depth, and spring-calibrated motion.",
    stageLabel: "Spatial Monolith Index — Hover or select titles",
    aboutBtn: "About Studio",
    aboutTitle: "Architecture of image, sound & code",
    aboutBody:
      "We bridge Swiss print-poster discipline and real-time GPU craft—from studio photography direction and 3D emblems to 60fps interactive launches.",
    aboutSpecs: [
      { k: "Recognition", v: "14× SOTD / FWA" },
      { k: "Focus", v: "WebGL · Art Direction" },
      { k: "Availability", v: "Booking Q3 2026" },
    ],
    indexHeading: "Selected Archive",
    indexSub: "Select any numbered row to expand the studio plate and monograph brief",
    colProject: "PROJECT",
    colClient: "CLIENT / SCOPE",
    colYear: "YEAR",
    shaderSub: "MOVE POINTER TO WARP ACID FIELD · KIARASH STUDIO",
    footerLeft: "Kiarash Studio · Monochrome Poster & Spatial Monolith",
    footerRight: "Inspired by Awwwards SOTD Surya Aditya (Obys) & Belen Jones",
    projects: [
      {
        code: "P.01",
        initials: "SL",
        title: "SOLARIS CHROME",
        stamp: "AWWWARDS SOTD",
        client: "Kunsthalle Berlin",
        discipline: "Liquid Chrome Installation & Web",
        year: "2026",
        summary: "Iridescent chrome ribbon suspended inside a brutalist cobalt gallery, translated into a spatial WebGL launch.",
        image: "/art/monolith-folio/monolith-fashion.webp",
      },
      {
        code: "P.02",
        initials: "AS",
        title: "OBSIDIAN WAVE",
        stamp: "SOUND LAB",
        client: "Nordic Audio Lab",
        discipline: "3D Sculpture & Audio Identity",
        year: "2026",
        summary: "Smoked acrylic acoustic fins and levitating brushed spheres edged in electric acid lime.",
        image: "/art/monolith-folio/monolith-sound.webp",
      },
      {
        code: "P.03",
        initials: "CL",
        title: "CONCRETE BEAM",
        stamp: "CINEMA ARCHIVE",
        client: "ArchFilm Biennial",
        discipline: "Cinema Campaign & Monograph",
        year: "2025",
        summary: "Monochrome spiral concrete staircase slashed by a single tungsten cinema shaft.",
        image: "/art/monolith-folio/monolith-cinema.webp",
      },
      {
        code: "P.04",
        initials: "AM",
        title: "AMBER HALO",
        stamp: "DIRECTOR CUT",
        client: "Portrait Film Series",
        discipline: "Analog Poster & Editorial",
        year: "2025",
        summary: "Backlit 35mm silhouette film-grain identity paired with stark negative space.",
        image: "/art/monolith-folio/hero-silhouette.webp",
      },
      {
        code: "P.05",
        initials: "CV",
        title: "FORM PAVILION",
        stamp: "EXHIBITION",
        client: "Contemporary Art Trust",
        discipline: "Spatial Direction & Archive",
        year: "2025",
        summary: "Stroke-outlined monumental index overlapping sculptural exhibition captures.",
        image: "/art/monolith-folio/monolith-fashion.webp",
      },
      {
        code: "P.06",
        initials: "ML",
        title: "PLASMA STUDY",
        stamp: "GLSL R&D",
        client: "Internal Motion Lab",
        discipline: "Fluid Shaders & Kinetic Type",
        year: "2026",
        summary: "Real-time chromatic displacement bands reacting smoothly to pointer velocity.",
        image: "/art/monolith-folio/monolith-sound.webp",
      },
    ],
  },
  ar: {
    brand: "استوديو كيارش",
    masthead: "استوديو كيارش",
    ctaNav: "فهرس الأعمال",
    railLeft: "إخراج فني وتطوير تفاعلي",
    railCenter: "طهران · برلين · دبي",
    railRight: "©2026",
    bioLeft:
      "استوديو مستقل للتوجيه البصري، تايبوغرافي الملصقات وتجارب WebGL للعلامات الثقافية الجريئة.",
    bioRight:
      "نُصمّم كل موقع كملصق حيّ: تباين أحادي حاد، فضاء سلبي مدروس وحركة فيزيائية دقيقة.",
    stageLabel: "مؤشّر المونوليث الفضائي — مرّر فوق العناوين",
    aboutBtn: "عن الاستوديو",
    aboutTitle: "عمارة الصورة والصوت والكود",
    aboutBody:
      "نصل بين صرامة الملصق السويسري وقوة التصيير الفوري على الويب، من الإخراج الفوتوغرافي إلى إطلاقات 60fps.",
    aboutSpecs: [
      { k: "الجوائز", v: "14× SOTD / FWA" },
      { k: "التخصص", v: "WebGL · Art Direction" },
      { k: "التفرّغ", v: "حجوزات Q3 2026" },
    ],
    indexHeading: "فهرس الأرشيف الكامل",
    indexSub: "انقر على أي سطر مرقّم لعرض اللوحة الاستوديوية وملخص المشروع",
    colProject: "المشروع",
    colClient: "العميل / التخصص",
    colYear: "السنة",
    shaderSub: "حرّك المؤشر فوق الموجة اللونية · KIARASH STUDIO",
    footerLeft: "استوديو كيارش · ملصق أحادي اللون ومونوليث فضائي",
    footerRight: "مستوحى من Surya Aditya (Obys) وBelen Jones",
    projects: [
      {
        code: "P.01",
        initials: "SL",
        title: "سولاريس كروم",
        stamp: "AWWWARDS SOTD",
        client: "معرض برلين الحديث",
        discipline: "تركيب كرومي وهوية بصرية",
        year: "2026",
        summary: "شريط كروم سائل معلق داخل فضاء خرساني بروتالي مع تجربة ويب فضائية.",
        image: "/art/monolith-folio/monolith-fashion.webp",
      },
      {
        code: "P.02",
        initials: "AS",
        title: "موجة الأوبسيديان",
        stamp: "SOUND LAB",
        client: "مختبر الصوت الشمالي",
        discipline: "نحت ثلاثي الأبعاد وهوية صوتية",
        year: "2026",
        summary: "شفرات أكريليك مدخّنة وكرات فضية معلّقة بحواف خضراء مشعّة.",
        image: "/art/monolith-folio/monolith-sound.webp",
      },
      {
        code: "P.03",
        initials: "CL",
        title: "شعاع الخرسانة",
        stamp: "CINEMA ARCHIVE",
        client: "بينالي سينما العمارة",
        discipline: "حملة سينمائية ومونوغراف",
        year: "2025",
        summary: "درج خرساني حلزوني يقطعه شعاع ضوء سينمائي دافئ وتجربة أرشيفية.",
        image: "/art/monolith-folio/monolith-cinema.webp",
      },
      {
        code: "P.04",
        initials: "AM",
        title: "هالة العنبر",
        stamp: "DIRECTOR CUT",
        client: "سلسلة أفلام بورتريه",
        discipline: "ملصق تماثلي وتايبوغرافي",
        year: "2025",
        summary: "بورتريه إضاءة خلفية بحبيبات فيلم 35مم وسط مساحة سوداء مطلقة.",
        image: "/art/monolith-folio/hero-silhouette.webp",
      },
      {
        code: "P.05",
        initials: "CV",
        title: "جناح الشكل",
        stamp: "EXHIBITION",
        client: "مؤسسة الفن المعاصر",
        discipline: "توجيه فضائي وأرشيف",
        year: "2025",
        summary: "عناوين مفرّغة عملاقة تتداخل مع لقطات المعارض النحتية.",
        image: "/art/monolith-folio/monolith-fashion.webp",
      },
      {
        code: "P.06",
        initials: "ML",
        title: "مختبر البلازما",
        stamp: "GLSL R&D",
        client: "أبحاث الاستوديو",
        discipline: "مظلّلات تفاعلية وحركة",
        year: "2026",
        summary: "موجات لونية تتجاوب لحظياً مع حركة المؤشر في المتصفح.",
        image: "/art/monolith-folio/monolith-sound.webp",
      },
    ],
  },
};

export function MonolithFolioView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = FLAGSHIP_EDITIONS["monolith-folio"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [activeMonolithIdx, setActiveMonolithIdx] = useState(0);
  const [expandedRow, setExpandedRow] = useState<number>(0);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [tilt, setTilt] = useState({ rx: -4, ry: 12 });
  const [clock, setClock] = useState("23:45 CET");

  useEffect(() => {
    const updateClock = () => {
      try {
        const str = new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
          timeZone: "Europe/Berlin",
        }).format(new Date());
        setClock(`BERLIN CET ${str}`);
      } catch {
        setClock("BERLIN CET 00:00:00");
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  const activeProject = copy.projects[activeMonolithIdx] ?? copy.projects[0];
  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  return (
    <div
      ref={rootRef}
      className="theme-monolith-folio min-h-screen bg-black font-sans-body text-white"
    >
      <FilmGrainOverlay opacity={0.055} />

      <TopNav
        brand={copy.brand}
        world="monolith-folio"
        ctaLabel={copy.ctaNav}
        ctaHref="#archive-index"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. OBYS MONOCHROME FILM-POSTER HERO — Massive Edge-to-Edge Masthead & Backlit Silhouette */}
      <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-black px-4 pb-10 pt-24 sm:px-8 sm:pt-28">
        <div>
          <h1
            data-hero-stagger
            className="font-poster-condensed w-full text-center text-[clamp(3rem,11.6vw,11.8rem)] font-bold leading-[0.88] tracking-[-0.04em] text-white"
          >
            {copy.masthead}
          </h1>

          {/* Hairline micro-annotation metadata rail */}
          <div
            data-hero-stagger
            className="mt-4 flex flex-wrap items-center justify-between gap-3 border-y border-white/20 py-2.5 font-mono-telemetry text-[11px] tracking-wider text-white/70"
          >
            <span>{copy.railLeft}</span>
            <span className="hidden sm:inline">{copy.railCenter}</span>
            <span dir="ltr">{copy.railRight}</span>
          </div>
        </div>

        {/* Split-column editorial bio flanking bottom-centered backlit film silhouette */}
        <div className="mx-auto mt-10 grid w-full max-w-7xl grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <p
            data-hero-stagger
            className="text-xs leading-relaxed text-white/72 sm:text-sm lg:col-span-3 lg:pb-6"
          >
            {copy.bioLeft}
          </p>

          <div className="flex justify-center lg:col-span-6">
            <div className="relative w-full max-w-[420px] overflow-hidden border border-white/15 bg-black shadow-[0_0_120px_rgba(245,158,11,0.18)]">
              <img
                src={resolveAssetUrl("/art/monolith-folio/hero-silhouette.webp")}
                alt={copy.brand}
                data-parallax="6"
                className="aspect-[3/4] w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/90 via-black/30 to-transparent p-5">
                <span dir="ltr" className="font-poster-condensed text-3xl font-bold tracking-tight text-white">
                  KS
                </span>
                <span dir="ltr" className="font-mono-telemetry text-[11px] text-[#b9ff3b]">
                  35MM · BACKLIT EDITION
                </span>
              </div>
            </div>
          </div>

          <p
            data-hero-stagger
            className="text-xs leading-relaxed text-white/72 sm:text-sm lg:col-span-3 lg:pb-6 lg:text-end"
          >
            {copy.bioRight}
          </p>
        </div>
      </section>

      {/* 2. BELEN JONES PERIWINKLE SPATIAL MONOLITH STAGE — Outlined Titles Overlapping 3D Tilting Monolith */}
      <section
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          setTilt({ rx: -ny * 18, ry: nx * 24 });
        }}
        className="relative min-h-[92svh] overflow-hidden bg-[#c0c8de] px-5 py-16 text-[#1e251d] sm:px-8 sm:py-24"
      >
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10">
          {/* Top floating chrome controls */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono-telemetry text-xs tracking-wider text-[#1e251d]/75">
              {copy.stageLabel}
            </span>
            <button
              type="button"
              onClick={() => setAboutOpen((v) => !v)}
              className="cursor-pointer rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#1e251d] shadow-[0_10px_28px_rgba(30,37,29,0.14)] transition hover:-translate-y-0.5 active:scale-[0.97]"
            >
              {copy.aboutBtn}
            </button>
          </div>

          {/* Core Spatial Overlap: Giant Outlined Stack + Center 3D Monolith */}
          <div className="relative grid grid-cols-1 items-center gap-8 py-4 lg:grid-cols-12">
            {/* Oversized stacked titles (Active solid dark olive, inactive hairline outline) */}
            <div className="relative z-20 flex flex-col gap-1 lg:col-span-7">
              {copy.projects.map((proj, idx) => {
                const active = idx === activeMonolithIdx;
                return (
                  <button
                    key={proj.code}
                    type="button"
                    onMouseEnter={() => setActiveMonolithIdx(idx)}
                    onClick={() => setActiveMonolithIdx(idx)}
                    className={cn(
                      "group flex cursor-pointer items-baseline gap-4 text-start transition-transform duration-200",
                      active ? "translate-x-2" : "hover:translate-x-1",
                    )}
                  >
                    <span
                      dir="ltr"
                      className="font-mono-telemetry text-xs text-[#1e251d]/65"
                    >
                      {proj.code}
                    </span>
                    <span
                      className={cn(
                        "font-poster-condensed text-[clamp(2.2rem,6vw,5.4rem)] font-bold leading-[0.98] tracking-[-0.03em] transition-colors",
                        active
                          ? "text-[#1e251d]"
                          : "text-stroke-monolith hover:text-[#1e251d]/50",
                      )}
                    >
                      {proj.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Tilting 3D Perspective Glossy Display Monolith */}
            <div className="relative z-10 flex justify-center lg:col-span-5 lg:-ms-16">
              <div
                style={{
                  perspective: "1100px",
                }}
                className="w-full max-w-[440px]"
              >
                <div
                  style={{
                    transform: `rotateX(${tilt.rx.toFixed(1)}deg) rotateY(${tilt.ry.toFixed(1)}deg)`,
                    transition: "transform 180ms cubic-bezier(0.23, 1, 0.32, 1)",
                    transformStyle: "preserve-3d",
                  }}
                  className="relative overflow-hidden rounded-[24px] border-2 border-[#1e251d]/85 bg-[#0e1014] p-3 shadow-[0_38px_80px_rgba(20,28,45,0.42)]"
                >
                  {/* Top pink editorial stamp */}
                  <div className="mb-2.5 flex items-center justify-between gap-2 px-1.5">
                    <span
                      dir="ltr"
                      className="rounded-sm bg-[#ff5ca8] px-2.5 py-0.5 font-mono-telemetry text-[10px] font-semibold tracking-widest text-black"
                    >
                      {activeProject.stamp}
                    </span>
                    <span dir="ltr" className="font-mono-telemetry text-[11px] text-white/70">
                      {activeProject.code} / {activeProject.year}
                    </span>
                  </div>

                  {/* Mapped live project media face */}
                  <div className="overflow-hidden rounded-[16px] bg-black">
                    <img
                      src={resolveAssetUrl(activeProject.image)}
                      alt={activeProject.title}
                      className="aspect-square w-full object-cover transition-transform duration-500"
                    />
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-3 px-1.5 pb-1 text-white">
                    <div>
                      <p className="text-xs font-semibold">{activeProject.client}</p>
                      <p className="text-[11px] text-white/65">{activeProject.discipline}</p>
                    </div>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#b9ff3b] text-black">
                      <ArrowIcon className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom live clock bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1e251d]/18 pt-4 font-mono-telemetry text-xs text-[#1e251d]/80">
            <span>{activeProject.summary}</span>
            <span dir="ltr" className="font-semibold">
              {clock}
            </span>
          </div>
        </div>

        {/* Elevated Pure-White Studio Bio Overlay (Belen Jones pattern) */}
        {aboutOpen && (
          <div className="fixed inset-x-4 bottom-6 z-50 mx-auto max-w-xl rounded-3xl border border-[#1e251d]/15 bg-white p-6 text-[#1e251d] shadow-[0_36px_96px_rgba(0,0,0,0.34)] sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-poster-condensed text-2xl font-bold sm:text-3xl">
                {copy.aboutTitle}
              </h3>
              <button
                type="button"
                onClick={() => setAboutOpen(false)}
                aria-label="Close"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#1e251d]/8 text-[#1e251d] hover:bg-[#1e251d]/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#3e463d]">
              {copy.aboutBody}
            </p>
            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[#1e251d]/12 pt-4">
              {copy.aboutSpecs.map((sp) => (
                <div key={sp.k}>
                  <p className="text-[11px] text-[#5e665d]">{sp.k}</p>
                  <p dir="ltr" className="mt-1 font-mono-telemetry text-xs font-semibold text-[#1e251d]">
                    {sp.v}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 3. STARK WHITE BRUTALIST NUMBERED PROJECT INDEX (P.01 – P.06, Obys) */}
      <section
        id="archive-index"
        className="bg-white px-5 py-20 text-[#0a0a0a] sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 pb-8 sm:flex-row sm:items-end">
            <h2 className="font-poster-condensed text-4xl font-bold tracking-tight sm:text-6xl">
              {copy.indexHeading}
            </h2>
            <p className="text-xs text-[#555] sm:text-sm">{copy.indexSub}</p>
          </div>

          <div className="hidden grid-cols-12 border-t border-black py-2.5 font-mono-telemetry text-[11px] tracking-widest text-black/55 sm:grid">
            <span className="col-span-5">{copy.colProject}</span>
            <span className="col-span-5">{copy.colClient}</span>
            <span className="col-span-2 text-end">{copy.colYear}</span>
          </div>

          <div className="divide-y divide-black border-y border-black">
            {copy.projects.map((proj, idx) => {
              const open = expandedRow === idx;
              return (
                <div key={proj.code} className="transition-colors hover:bg-black/[0.025]">
                  <button
                    type="button"
                    onClick={() => setExpandedRow(open ? -1 : idx)}
                    className="grid w-full cursor-pointer grid-cols-1 items-center gap-3 py-5 text-start sm:grid-cols-12 sm:py-6"
                  >
                    <div className="flex items-baseline gap-4 sm:col-span-5">
                      <span
                        dir="ltr"
                        className="font-poster-condensed text-3xl font-bold tracking-tight sm:text-5xl"
                      >
                        {proj.code} / {proj.initials}
                      </span>
                      <span className="text-base font-semibold sm:text-lg">
                        {proj.title}
                      </span>
                    </div>

                    <div className="text-xs text-black/70 sm:col-span-5 sm:text-sm">
                      <span className="font-medium text-black">{proj.client}</span>
                      <span className="mx-2 opacity-35">|</span>
                      <span>{proj.discipline}</span>
                    </div>

                    <div className="flex items-center justify-between sm:col-span-2 sm:justify-end sm:gap-3">
                      <span dir="ltr" className="font-mono-telemetry text-xs font-semibold">
                        {proj.year}
                      </span>
                      <ArrowIcon
                        className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          open && "rotate-45",
                        )}
                      />
                    </div>
                  </button>

                  {open && (
                    <div className="grid grid-cols-1 items-center gap-6 pb-7 pt-2 sm:grid-cols-12">
                      <div className="sm:col-span-5">
                        <img
                          src={resolveAssetUrl(proj.image)}
                          alt={proj.title}
                          className="aspect-[16/10] w-full object-cover"
                        />
                      </div>
                      <div className="space-y-3 sm:col-span-7">
                        <span
                          dir="ltr"
                          className="inline-block bg-black px-2.5 py-1 font-mono-telemetry text-[10px] tracking-widest text-[#b9ff3b]"
                        >
                          {proj.stamp}
                        </span>
                        <p className="max-w-xl text-sm leading-relaxed text-black/80 sm:text-base">
                          {proj.summary}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE WARPED ACID-LIME FLUID SHADER BAND (Obys Finale) */}
      <AcidFluidShaderBand monogram="KS" subtitle={copy.shaderSub} />

      <footer className="bg-black px-5 py-7 text-xs text-white/60 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
