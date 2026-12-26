"use client";

import { useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Check, Sparkles } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { FLAGSHIP_EDITIONS } from "@/i18n/flagshipMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import {
  HalftoneBurst,
  useFlagshipScroll,
} from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface SymptomRow {
  id: string;
  title: string;
  tag: string;
  detail: string;
}

interface OrbitalNode {
  num: string;
  title: string;
  signal: string;
  detail: string;
  xPercent: number;
  yPercent: number;
}

interface SolisCopy {
  brand: string;
  ctaNav: string;
  heroTitle: string;
  heroSub: string;
  heroCta: string;
  heroStats: Array<{ value: string; label: string }>;
  symptomTitle: string;
  symptomSub: string;
  symptoms: SymptomRow[];
  orbitalHeading: string;
  orbitalSub: string;
  orbitalCore: string;
  nodes: OrbitalNode[];
  journeyHeading: string;
  fig1Label: string;
  fig1Title: string;
  fig2Label: string;
  fig2Title: string;
  fig2Doctor: string;
  fig2Role: string;
  fig2Note: string;
  fig3Label: string;
  fig3Title: string;
  fig3Week: string;
  fig3Desc: string;
  footerTitle: string;
  footerSub: string;
  emailPlaceholder: string;
  subscribeBtn: string;
  subscribedMsg: string;
  advisorCta: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, SolisCopy> = {
  fa: {
    brand: "سولیس بایو",
    ctaNav: "مشاوره تخصصی",
    heroTitle: "در هر فصل از زندگی، دوباره شبیه خودت احساس کن.",
    heroSub:
      "پزشکی طول عمر و پایش هوشمند هورمونی با آزمایشگاه دقیق، پزشکان متخصص و برنامهٔ شخصی‌سازی‌شده.",
    heroCta: "آغاز ارزیابی سلامت",
    heroStats: [
      { value: "1.3M", label: "پروفایل بیومارکر تحلیل‌شده" },
      { value: "7.4 yrs", label: "میانگین تأخیر در تشخیص سنتی" },
      { value: "73%", label: "بهبود کیفیت خواب در هفتهٔ ششم" },
      { value: "34", label: "شاخص دقیق هورمونی و متابولیک" },
    ],
    symptomTitle: "این نشانه‌ها را تصور نمی‌کنی.",
    symptomSub:
      "تغییرات خفیف انرژی، خواب و تمرکز اغلب نادیده گرفته می‌شوند — ما آن‌ها را با دادهٔ واقعی آزمایشگاهی به هم وصل می‌کنیم.",
    symptoms: [
      {
        id: "sleep",
        title: "اختلال خواب و بیداری نیمه‌شب",
        tag: "ریتم شبانه‌روزی",
        detail: "بررسی منحنی کورتیزول عصرگاهی و پروژسترون برای بازگرداندن خواب عمیق بدون داروهای سنگین.",
      },
      {
        id: "thermo",
        title: "گرگرفتگی و نوسان دما",
        tag: "تنظیم هیپوتالاموس",
        detail: "تعدیل نوسانات استرادیول با پایش مداوم و دوزبندی دقیق زیست‌همسان.",
      },
      {
        id: "fog",
        title: "مهِ ذهنی و افت تمرکز",
        tag: "شاخص کلیدی",
        detail: "سنجش هم‌زمان تیروئید (TSH)، فریتین، ویتامین D و استروژن برای بازگشت شفافیت شناختی.",
      },
      {
        id: "mood",
        title: "نوسان خلق و اضطراب پنهان",
        tag: "محور عصبی-غددی",
        detail: "هماهنگ‌سازی ریزمغذی‌های عصبی و راهنمایی مستمر پزشک اختصاصی در طول ماه.",
      },
      {
        id: "joints",
        title: "خشکی مفاصل و بازیابی کندتر",
        tag: "التهاب و استخوان",
        detail: "پایش تراکم استخوانی و شاخص‌های التهابی hs-CRP همراه با پروتکل حرکتی اختصاصی.",
      },
    ],
    orbitalHeading: "پنج ستون، یک بدنِ هم‌آهنگ.",
    orbitalSub: "روی هر یک از ۶ گرهٔ مداری کلیک کنید تا اثر سیگنال استروژن (E2) روی آن بخش را ببینید.",
    orbitalCore: "E2 — سیگنال مرکزی استروژن",
    nodes: [
      {
        num: "01",
        title: "مغز و تمرکز",
        signal: "گیرنده‌های هیپوکامپ",
        detail: "تأثیر مستقیم بر حافظهٔ کاری، شفافیت ذهن و تنظیم سروتونین.",
        xPercent: 18,
        yPercent: 18,
      },
      {
        num: "02",
        title: "ریتم خواب",
        signal: "ملاتونین و دمای هسته",
        detail: "پایدارسازی چرخهٔ REM و جلوگیری از بیداری ساعت ۳ بامداد.",
        xPercent: 82,
        yPercent: 20,
      },
      {
        num: "03",
        title: "قلب و عروق",
        signal: "انعطاف دیوارهٔ عروقی",
        detail: "محافظت از تعادل لیپیدها و کاهش التهاب خاموش عروقی.",
        xPercent: 14,
        yPercent: 50,
      },
      {
        num: "04",
        title: "متابولیسم",
        signal: "حساسیت به انسولین",
        detail: "تنظیم توزیع انرژی، قند ناشتا و پایداری توان روزانه.",
        xPercent: 86,
        yPercent: 50,
      },
      {
        num: "05",
        title: "پوست و کلاژن",
        signal: "تراکم درم و آبرسانی",
        detail: "حفظ سنتز کلاژن نوع ۱ و کشسانی طبیعی پوست.",
        xPercent: 20,
        yPercent: 82,
      },
      {
        num: "06",
        title: "استخوان و مفاصل",
        signal: "تعادل استئوبلاست",
        detail: "پشتیبانی بلندمدت از تراکم استخوانی و انعطاف مفاصل.",
        xPercent: 80,
        yPercent: 82,
      },
    ],
    journeyHeading: "مراقبتی که با شنیدنِ دقیق آغاز می‌شود.",
    fig1Label: "Fig. 01",
    fig1Title: "پنل آزمایشگاهی زنده",
    fig2Label: "Fig. 02",
    fig2Title: "پزشک اختصاصی طول عمر",
    fig2Doctor: "دکتر سارا نادری، MD",
    fig2Role: "فوق‌تخصص غدد و طب طول عمر",
    fig2Note: "جلسهٔ ویدئویی ۴۵ دقیقه‌ای برای بررسی ۳۴ شاخص خونی و تدوین نقشهٔ شخصی.",
    fig3Label: "Fig. 03",
    fig3Title: "پیشرفت پایش‌شده",
    fig3Week: "هفته ۶",
    fig3Desc: "بهبود مستند خواب عمیق، انرژی صبحگاهی و شفافیت تمرکز در ۶ هفتهٔ نخست.",
    footerTitle: "نیمهٔ دوم زندگی را با آگاهی در دست بگیر.",
    footerSub: "عضویت در نامهٔ ماهانهٔ پزشکی طول عمر و دسترسی زودهنگام به پنل خانگی بیومارکرها.",
    emailPlaceholder: "you@domain.com",
    subscribeBtn: "عضویت",
    subscribedMsg: "عضویت شما با موفقیت ثبت شد.",
    advisorCta: "گفت‌وگو با مشاور درمان",
    footerLeft: "سولیس بایو · کلینیک دیجیتال طول عمر و تعادل هورمونی",
    footerRight: "طراحی گرافیکی با الهام از Everwell Health در Dribbble",
  },
  en: {
    brand: "Solis Bio",
    ctaNav: "Care Advisor",
    heroTitle: "Feel more like yourself, in every phase.",
    heroSub:
      "Precision longevity and endocrine care combining deep biomarker labs, dedicated clinicians, and calm longitudinal guidance.",
    heroCta: "Begin Baseline Check",
    heroStats: [
      { value: "1.3M", label: "Biomarker panels modeled" },
      { value: "7.4 yrs", label: "Avg. delay in conventional care" },
      { value: "73%", label: "Report deeper sleep by week six" },
      { value: "34", label: "Hormone & metabolic markers tracked" },
    ],
    symptomTitle: "You're not imagining it.",
    symptomSub:
      "Subtle shifts in sleep, clarity, and recovery are biological signals—not guesswork. Select any row to inspect the clinical link.",
    symptoms: [
      {
        id: "sleep",
        title: "Sleep disruption",
        tag: "Circadian rhythm",
        detail: "Mapping evening cortisol curves alongside progesterone to restore unbroken deep-wave sleep.",
      },
      {
        id: "thermo",
        title: "Hot flashes & night warmth",
        tag: "Thermoregulation",
        detail: "Stabilizing hypothalamic temperature triggers with targeted, micro-dosed clinical protocols.",
      },
      {
        id: "fog",
        title: "Brain fog",
        tag: "Active focus",
        detail: "Correlating Estradiol, Thyroid (TSH), Ferritin, and Vitamin D to clear afternoon cognitive haze.",
      },
      {
        id: "mood",
        title: "Mood & quiet anxiety",
        tag: "Neuro-endocrine",
        detail: "Supporting neurotransmitter balance with ongoing clinician check-ins and nutritional precision.",
      },
      {
        id: "joints",
        title: "Joints & muscle recovery",
        tag: "Bone & inflammation",
        detail: "Tracking hs-CRP inflammation and bone turnover markers paired with strength longevity plans.",
      },
    ],
    orbitalHeading: "Five pillars, one you.",
    orbitalSub: "Select any orbital callout around the 0°–180° telemetry ring to inspect how the E2 signal connects the whole body.",
    orbitalCore: "E2 — estrogen signal",
    nodes: [
      {
        num: "01",
        title: "Brain & mood",
        signal: "Hippocampal receptors",
        detail: "Modulates executive memory, verbal clarity, and calm serotonin rhythm.",
        xPercent: 18,
        yPercent: 18,
      },
      {
        num: "02",
        title: "Sleep architecture",
        signal: "Core temperature & REM",
        detail: "Anchors deep restorative cycles and smooths 3 a.m. cortisol spikes.",
        xPercent: 82,
        yPercent: 20,
      },
      {
        num: "03",
        title: "Heart & vessels",
        signal: "Vascular elasticity",
        detail: "Supports lipid balance and healthy endothelial flexibility over decades.",
        xPercent: 14,
        yPercent: 50,
      },
      {
        num: "04",
        title: "Metabolism",
        signal: "Insulin sensitivity",
        detail: "Steadies fasting glucose, cellular energy output, and body composition.",
        xPercent: 86,
        yPercent: 50,
      },
      {
        num: "05",
        title: "Skin & collagen",
        signal: "Dermal density",
        detail: "Sustains Type-I collagen turnover and deep skin barrier hydration.",
        xPercent: 20,
        yPercent: 82,
      },
      {
        num: "06",
        title: "Bones & joints",
        signal: "Osteoblast turnover",
        detail: "Preserves long-term mineral density and comfortable joint mobility.",
        xPercent: 80,
        yPercent: 82,
      },
    ],
    journeyHeading: "Care that starts by listening.",
    fig1Label: "Fig. 01",
    fig1Title: "Live Biomarker Panel",
    fig2Label: "Fig. 02",
    fig2Title: "Dedicated Specialist",
    fig2Doctor: "Dr. Sara Naderi, MD",
    fig2Role: "Endocrinology & Longevity Lead",
    fig2Note: "45-minute unhurried video consultation reviewing all 34 blood markers and your personal protocol.",
    fig3Label: "Fig. 03",
    fig3Title: "Tracked Progression",
    fig3Week: "Week 6",
    fig3Desc: "Measurable improvement in deep sleep quality, morning clarity, and steady daily energy.",
    footerTitle: "Own your second half.",
    footerSub: "Join our monthly clinical longevity letter and early access to at-home biomarker panels.",
    emailPlaceholder: "you@domain.com",
    subscribeBtn: "Subscribe",
    subscribedMsg: "You're subscribed to the Solis clinical letter.",
    advisorCta: "Talk to a care advisor",
    footerLeft: "Solis Bio · Precision Longevity & Endocrine Care",
    footerRight: "Art-directed after Dribbble's Everwell showcase",
  },
  ar: {
    brand: "سوليس بايو",
    ctaNav: "مستشار الرعاية",
    heroTitle: "اشعري بأنكِ أكثر قرباً من ذاتكِ في كل مرحلة.",
    heroSub:
      "طب طول العمر وتوازن الهرمونات عبر فحوصات حيوية دقيقة وأطباء متخصصين ومتابعة هادئة مستمرة.",
    heroCta: "ابدئي التقييم الأساسي",
    heroStats: [
      { value: "1.3M", label: "تحليل مؤشرات حيوية" },
      { value: "7.4 yrs", label: "متوسط التأخر في التشخيص التقليدي" },
      { value: "73%", label: "تحسّن النوم العميق في الأسبوع ٦" },
      { value: "34", label: "مؤشراً هرمونياً واستقلابياً" },
    ],
    symptomTitle: "أنتِ لا تتخيلين هذه الأعراض.",
    symptomSub:
      "تغيرات النوم والصفاء الذهني إشارات حيوية حقيقية؛ نربطها ببيانات مخبرية دقيقة لا بالتخمين.",
    symptoms: [
      {
        id: "sleep",
        title: "اضطراب النوم والاستيقاظ الليلي",
        tag: "الإيقاع الحيوي",
        detail: "قراءة منحنى الكورتيزول المسائي لاستعادة النوم العميق المتواصل.",
      },
      {
        id: "thermo",
        title: "الهبّات الساخنة وتقلب الحرارة",
        tag: "التنظيم الحراري",
        detail: "موازنة الإشارات الحرارية عبر بروتوكولات سريرية دقيقة ومخصصة.",
      },
      {
        id: "fog",
        title: "ضبابية الذهن وتشتّت التركيز",
        tag: "مؤشر نشط",
        detail: "ربط الإستراديول والغدة الدرقية والحديد وفيتامين D لاستعادة الوضوح الذهني.",
      },
      {
        id: "mood",
        title: "تقلب المزاج والقلق الصامت",
        tag: "المحور العصبي",
        detail: "دعم التوازن العصبي عبر متابعة طبية شهرية وتغذية خلوية دقيقة.",
      },
      {
        id: "joints",
        title: "تيبّس المفاصل وبطء التعافي",
        tag: "العظام والالتهاب",
        detail: "مراقبة مؤشرات الالتهاب وكثافة العظام مع خطة حركة متوازنة.",
      },
    ],
    orbitalHeading: "خمس ركائز، جسدٌ واحد متناغم.",
    orbitalSub: "انقري على أي نقطة مدارية حول حلقة 0°–180° لاستعراض تأثير إشارة E2 الحيوية.",
    orbitalCore: "E2 — إشارة الإستروجين",
    nodes: [
      {
        num: "01",
        title: "الدماغ والمزاج",
        signal: "مستقبلات الذاكرة",
        detail: "يدعم الوضوح الذهني والتركيز وتوازن السيروتونين.",
        xPercent: 18,
        yPercent: 18,
      },
      {
        num: "02",
        title: "هندسة النوم",
        signal: "حرارة الجسم وREM",
        detail: "يثبّت دورات النوم العميق ويهدّئ استيقاظ الفجر.",
        xPercent: 82,
        yPercent: 20,
      },
      {
        num: "03",
        title: "القلب والأوعية",
        signal: "مرونة الشرايين",
        detail: "يحمي توازن الدهون ومرونة الأوعية على المدى الطويل.",
        xPercent: 14,
        yPercent: 50,
      },
      {
        num: "04",
        title: "الأيض والطاقة",
        signal: "حساسية الأنسولين",
        detail: "ينظّم استقرار السكر وتدفق الطاقة طوال النهار.",
        xPercent: 86,
        yPercent: 50,
      },
      {
        num: "05",
        title: "البشرة والكولاجين",
        signal: "كثافة الأدمة",
        detail: "يحافظ على تجدّد الكولاجين وترطيب البشرة الطبيعي.",
        xPercent: 20,
        yPercent: 82,
      },
      {
        num: "06",
        title: "العظام والمفاصل",
        signal: "تجدّد المعادن",
        detail: "يدعم متانة العظام ومرونة المفاصل المستدامة.",
        xPercent: 80,
        yPercent: 82,
      },
    ],
    journeyHeading: "رعايةٌ تبدأ بالإنصات الحقيقي.",
    fig1Label: "Fig. 01",
    fig1Title: "لوحة المختبر الحيّة",
    fig2Label: "Fig. 02",
    fig2Title: "الطبيبة المتخصصة",
    fig2Doctor: "د. سارة نادري، MD",
    fig2Role: "استشارية الغدد وطول العمر",
    fig2Note: "جلسة فيديو لمدة ٤٥ دقيقة لقراءة ٣٤ مؤشراً حيوياً وبناء خطتك الفردية.",
    fig3Label: "Fig. 03",
    fig3Title: "تقدّم مُقاس",
    fig3Week: "الأسبوع ٦",
    fig3Desc: "تحسّن موثّق في جودة النوم والنشاط الصباحي والصفاء الذهني.",
    footerTitle: "امتلكي نصفكِ الثاني بوعيٍ وهدوء.",
    footerSub: "اشتركي في رسالتنا السريرية الشهرية والوصول المبكر لمجموعات الفحص المنزلية.",
    emailPlaceholder: "you@domain.com",
    subscribeBtn: "اشتراك",
    subscribedMsg: "تم تسجيل اشتراككِ بنجاح.",
    advisorCta: "تحدثي مع مستشارة الرعاية",
    footerLeft: "سوليس بايو · عيادة طول العمر والتوازن الهرموني",
    footerRight: "مستوحى من عمل Everwell على Dribbble",
  },
};

export function SolisVitalView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = FLAGSHIP_EDITIONS["solis-vital"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [activeSymptom, setActiveSymptom] = useState(2);
  const [activeNode, setActiveNode] = useState(0);
  const [labValues, setLabValues] = useState([74, 58, 82, 66]);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;
  const selectedNode = copy.nodes[activeNode] ?? copy.nodes[0];

  const labRows = [
    { name: "Estradiol (E2)", unit: "pg/mL", range: "60–140" },
    { name: "FSH", unit: "mIU/mL", range: "12–28" },
    { name: "Vitamin D", unit: "ng/mL", range: "55–80" },
    { name: "Thyroid (TSH)", unit: "mIU/L", range: "1.1–2.0" },
  ];

  return (
    <div
      ref={rootRef}
      className="theme-solis-vital min-h-screen bg-[#291e17] font-sans-body text-[#fbf7f2]"
    >
      <TopNav
        brand={copy.brand}
        world="solis-vital"
        ctaLabel={copy.ctaNav}
        ctaHref="#halftone-footer"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. GOLDEN-HOUR MEADOW HERO WITH FLOATING CLINICAL STAT CALLOUTS */}
      <section className="relative min-h-[100svh] w-full overflow-hidden bg-[#291e17]">
        <img
          src={resolveAssetUrl("/art/solis-vital/hero-golden-meadow.webp")}
          alt={copy.brand}
          data-parallax="7"
          className={cn(
            "absolute inset-0 h-[112%] w-full object-cover object-center",
            dir === "rtl" && "-scale-x-100",
          )}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              dir === "rtl"
                ? "linear-gradient(250deg, rgba(41,30,23,0.84) 0%, rgba(41,30,23,0.44) 46%, rgba(41,30,23,0.12) 100%)"
                : "linear-gradient(110deg, rgba(41,30,23,0.84) 0%, rgba(41,30,23,0.44) 46%, rgba(41,30,23,0.12) 100%)",
          }}
        />

        <div className="relative z-20 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-between px-5 pb-12 pt-32 sm:px-8 sm:pb-16">
          <div data-hero-stagger className="max-w-2xl space-y-6">
            <h1 className="font-serif-editorial display-leading text-[clamp(2.6rem,6vw,5.4rem)] font-semibold text-[#fbf7f2] drop-shadow-[0_12px_36px_rgba(0,0,0,0.35)]">
              {copy.heroTitle}
            </h1>
            <p className="max-w-lg text-sm leading-relaxed text-[#f2e6da]/90 sm:text-base">
              {copy.heroSub}
            </p>
            <div>
              <a
                href="#orbital-map"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#fbf7f2] px-6 py-3.5 text-xs font-semibold text-[#291e17] shadow-lg transition hover:bg-[#e0bc9e] active:scale-[0.97]"
              >
                <span>{copy.heroCta}</span>
                <ArrowIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* 4 Floating Translucent Stat Callouts (Everwell hero signature) */}
          <div
            data-hero-stagger
            className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
          >
            {copy.heroStats.map((st) => (
              <div
                key={st.value}
                className="rounded-2xl border border-white/18 bg-[#291e17]/48 p-4 backdrop-blur-xl sm:p-5"
              >
                <p
                  dir="ltr"
                  className="font-display-marine text-2xl font-semibold text-[#fbf7f2] sm:text-4xl"
                >
                  {st.value}
                </p>
                <p className="mt-1.5 text-xs leading-snug text-[#e6d5c5]/85">
                  {st.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. CRISP ALABASTER SYMPTOM EDITORIAL SPLIT ("You're not imagining it.") */}
      <section className="bg-[#f9f7f4] px-5 py-20 text-[#141210] sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left anchored headline + rounded sunlit editorial portrait */}
            <div className="space-y-6 lg:col-span-5">
              <h2 className="font-serif-editorial display-leading text-4xl font-semibold text-[#141210] sm:text-5xl">
                {copy.symptomTitle}
              </h2>
              <p className="text-sm leading-relaxed text-[#575049] sm:text-base">
                {copy.symptomSub}
              </p>
              <div className="overflow-hidden rounded-[30px] bg-[#e9e2d8] shadow-[0_24px_60px_rgba(41,30,23,0.12)]">
                <img
                  src={resolveAssetUrl("/art/solis-vital/portrait-sunlit.webp")}
                  alt={copy.symptomTitle}
                  data-reveal-img
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </div>

            {/* Right interactive clinical symptom accordion */}
            <div className="flex flex-col justify-center lg:col-span-7">
              <div className="divide-y divide-[#141210]/12 border-y border-[#141210]/12">
                {copy.symptoms.map((sym, idx) => {
                  const active = idx === activeSymptom;
                  return (
                    <button
                      key={sym.id}
                      type="button"
                      onClick={() => setActiveSymptom(idx)}
                      className="block w-full cursor-pointer py-5 text-start transition-colors hover:bg-[#141210]/[0.02] sm:py-6"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span
                          className={cn(
                            "text-lg font-medium transition-colors sm:text-2xl",
                            active ? "text-[#141210]" : "text-[#635b53]",
                          )}
                        >
                          {sym.title}
                        </span>
                        <span
                          className={cn(
                            "shrink-0 rounded-full px-3.5 py-1 text-xs font-medium transition-all",
                            active
                              ? "bg-[#141210] text-white"
                              : "border border-[#141210]/16 text-[#6b6259]",
                          )}
                        >
                          {sym.tag}
                        </span>
                      </div>
                      {active && (
                        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#4f4841]">
                          {sym.detail}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHOLE-BODY ORBITAL BIOMARKER MAP (0°-180° Concentric Telemetry Ring) */}
      <section
        id="orbital-map"
        className="relative overflow-hidden px-5 py-24 text-[#fbf7f2] sm:px-8 sm:py-32"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, #7a4f34 0%, #3d2c21 44%, #291e17 100%)",
        }}
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif-editorial display-leading text-4xl font-semibold text-[#fbf7f2] sm:text-6xl">
              {copy.orbitalHeading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#e8d6c6]/85 sm:text-base">
              {copy.orbitalSub}
            </p>
          </div>

          {/* Concentric 0°-180° Orbital Telemetry Canvas + Backlit Silhouette */}
          <div className="relative mx-auto mt-12 flex aspect-[4/3] max-h-[620px] w-full max-w-4xl items-center justify-center sm:aspect-[16/10]">
            {/* Precision Concentric Degree Rings SVG */}
            <svg
              viewBox="0 0 640 420"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <circle
                cx="320"
                cy="210"
                r="192"
                fill="none"
                stroke="#e0bc9e"
                strokeOpacity="0.22"
                strokeDasharray="3 6"
              />
              <circle
                cx="320"
                cy="210"
                r="142"
                fill="none"
                stroke="#e0bc9e"
                strokeOpacity="0.34"
              />
              <circle
                cx="320"
                cy="210"
                r="92"
                fill="none"
                stroke="#e0bc9e"
                strokeOpacity="0.22"
              />
              <line x1="110" y1="210" x2="530" y2="210" stroke="#e0bc9e" strokeOpacity="0.16" />
              <line x1="320" y1="16" x2="320" y2="404" stroke="#e0bc9e" strokeOpacity="0.16" />
              <text
                x="320"
                y="14"
                textAnchor="middle"
                fill="#e0bc9e"
                fillOpacity="0.6"
                fontSize="10"
                direction="ltr"
                unicodeBidi="bidi-override"
              >
                0°
              </text>
              <text
                x="536"
                y="214"
                textAnchor="start"
                fill="#e0bc9e"
                fillOpacity="0.6"
                fontSize="10"
                direction="ltr"
                unicodeBidi="bidi-override"
              >
                90°
              </text>
              <text
                x="320"
                y="416"
                textAnchor="middle"
                fill="#e0bc9e"
                fillOpacity="0.6"
                fontSize="10"
                direction="ltr"
                unicodeBidi="bidi-override"
              >
                180°
              </text>
            </svg>

            {/* Centered Sculptural Warm-Rim Silhouette Plate */}
            <div className="relative z-10 h-64 w-52 overflow-hidden rounded-full border border-[#e0bc9e]/35 bg-[#291e17] shadow-[0_0_90px_rgba(224,188,158,0.24)] sm:h-80 sm:w-64">
              <img
                src={resolveAssetUrl("/art/solis-vital/silhouette-orbital.webp")}
                alt={copy.orbitalCore}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-3 bottom-4 rounded-full border border-[#e0bc9e]/35 bg-[#291e17]/80 px-3 py-1 text-center font-mono-telemetry text-[10px] text-[#e0bc9e] backdrop-blur-md">
                {copy.orbitalCore}
              </div>
            </div>

            {/* 6 Interactive Glowing Callout Nodes Around the Orbit (Desktop positioning) */}
            <div className="pointer-events-none absolute inset-0 z-20 hidden sm:block">
              {copy.nodes.map((node, idx) => {
                const active = idx === activeNode;
                return (
                  <button
                    key={node.num}
                    type="button"
                    onClick={() => setActiveNode(idx)}
                    style={{
                      left: `${node.xPercent}%`,
                      top: `${node.yPercent}%`,
                    }}
                    className={cn(
                      "pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full border px-3.5 py-2 text-xs font-medium backdrop-blur-xl transition-all duration-200 active:scale-95",
                      active
                        ? "border-[#fbf7f2] bg-[#fbf7f2] text-[#291e17] shadow-[0_0_28px_rgba(224,188,158,0.55)]"
                        : "border-[#e0bc9e]/35 bg-[#291e17]/72 text-[#fbf7f2] hover:border-[#e0bc9e]",
                    )}
                  >
                    <span dir="ltr" className="me-2 font-mono-telemetry opacity-70">
                      {node.num}
                    </span>
                    <span>{node.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile selector strip + Active Node Readout Card */}
          <div className="mt-6 flex flex-wrap justify-center gap-2 sm:hidden">
            {copy.nodes.map((node, idx) => (
              <button
                key={node.num}
                type="button"
                onClick={() => setActiveNode(idx)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs",
                  idx === activeNode
                    ? "border-[#fbf7f2] bg-[#fbf7f2] text-[#291e17]"
                    : "border-[#e0bc9e]/30 bg-[#291e17]/70 text-[#fbf7f2]",
                )}
              >
                {node.num} {node.title}
              </button>
            ))}
          </div>

          <div className="mx-auto mt-8 max-w-2xl rounded-3xl border border-[#e0bc9e]/28 bg-[#291e17]/75 p-6 backdrop-blur-xl sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-[#e0bc9e]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{selectedNode.signal}</span>
              </span>
              <span dir="ltr" className="font-mono-telemetry text-xs text-[#e0bc9e]/80">
                NODE {selectedNode.num} / 06
              </span>
            </div>
            <h3 className="mt-2 font-serif-editorial text-2xl font-semibold text-[#fbf7f2]">
              {selectedNode.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#e8d7c8]/88">
              {selectedNode.detail}
            </p>
          </div>
        </div>
      </section>

      {/* 4. CARE JOURNEY — 3 DARK-BRONZE GLASS CLINICAL CARDS (Fig. 01–03) */}
      <section className="bg-[#f9f7f4] px-5 py-20 text-[#141210] sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-serif-editorial display-leading max-w-xl text-4xl font-semibold text-[#141210] sm:text-5xl">
            {copy.journeyHeading}
          </h2>

          <div data-stagger-group className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Fig. 01 — Interactive Biomarker Sliders */}
            <div
              data-stagger-item
              className="flex flex-col justify-between rounded-[30px] bg-gradient-to-b from-[#49372a] to-[#291e17] p-7 text-[#fbf7f2] shadow-[0_24px_60px_rgba(41,30,23,0.18)]"
            >
              <div>
                <span dir="ltr" className="font-mono-telemetry text-xs text-[#e0bc9e]">
                  {copy.fig1Label}
                </span>
                <h3 className="mt-2 font-serif-editorial text-2xl font-semibold">
                  {copy.fig1Title}
                </h3>

                <div className="mt-6 space-y-4">
                  {labRows.map((row, idx) => (
                    <div key={row.name} className="space-y-1.5">
                      <div className="flex items-center justify-between font-mono-telemetry text-[11px]">
                        <span dir="ltr">{row.name}</span>
                        <span dir="ltr" className="text-[#e0bc9e]">
                          {labValues[idx]}% · {row.range} {row.unit}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={20}
                        max={98}
                        value={labValues[idx]}
                        aria-label={row.name}
                        onChange={(e) => {
                          const next = [...labValues];
                          next[idx] = Number(e.target.value);
                          setLabValues(next);
                        }}
                        className="h-1.5 w-full cursor-pointer accent-[#e0bc9e]"
                      />
                    </div>
                  ))}
                </div>
              </div>
              <p dir="ltr" className="mt-6 border-t border-white/12 pt-4 font-mono-telemetry text-[11px] text-[#e0bc9e]/80">
                OPTIMAL CLINICAL BAND · CLIA LAB
              </p>
            </div>

            {/* Fig. 02 — Specialist Video Profile */}
            <div
              data-stagger-item
              className="flex flex-col justify-between rounded-[30px] bg-gradient-to-b from-[#403025] to-[#241a14] p-7 text-[#fbf7f2] shadow-[0_24px_60px_rgba(41,30,23,0.18)]"
            >
              <div>
                <span dir="ltr" className="font-mono-telemetry text-xs text-[#e0bc9e]">
                  {copy.fig2Label}
                </span>
                <h3 className="mt-2 font-serif-editorial text-2xl font-semibold">
                  {copy.fig2Title}
                </h3>

                <div className="mt-6 flex items-center gap-4 rounded-2xl border border-white/14 bg-white/[0.06] p-4">
                  <img
                    src={resolveAssetUrl("/art/solis-vital/portrait-sunlit.webp")}
                    alt={copy.fig2Doctor}
                    className="h-16 w-16 rounded-full object-cover ring-2 ring-[#e0bc9e]/60"
                  />
                  <div>
                    <p className="text-sm font-semibold">{copy.fig2Doctor}</p>
                    <p className="mt-0.5 text-xs text-[#e0bc9e]">{copy.fig2Role}</p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#e8d7c8]/85">
                  {copy.fig2Note}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-white/12 pt-4 text-xs text-[#e0bc9e]">
                <span dir="ltr" className="font-mono-telemetry">
                  1:1 TELEHEALTH
                </span>
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
              </div>
            </div>

            {/* Fig. 03 — Week 6 Circular Progress Ring */}
            <div
              data-stagger-item
              className="flex flex-col justify-between rounded-[30px] bg-gradient-to-b from-[#49372a] to-[#291e17] p-7 text-[#fbf7f2] shadow-[0_24px_60px_rgba(41,30,23,0.18)]"
            >
              <div>
                <span dir="ltr" className="font-mono-telemetry text-xs text-[#e0bc9e]">
                  {copy.fig3Label}
                </span>
                <h3 className="mt-2 font-serif-editorial text-2xl font-semibold">
                  {copy.fig3Title}
                </h3>

                <div className="my-6 flex justify-center">
                  <div className="relative flex h-40 w-40 items-center justify-center">
                    <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
                      <circle
                        cx="60"
                        cy="60"
                        r="50"
                        fill="none"
                        stroke="rgba(224,188,158,0.18)"
                        strokeWidth="7"
                      />
                      <circle
                        cx="60"
                        cy="60"
                        r="50"
                        fill="none"
                        stroke="#e0bc9e"
                        strokeWidth="7"
                        strokeLinecap="round"
                        strokeDasharray="314"
                        strokeDashoffset="48"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span dir="ltr" className="font-display-marine text-3xl font-semibold text-white">
                        86%
                      </span>
                      <span className="text-xs text-[#e0bc9e]">{copy.fig3Week}</span>
                    </div>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[#e8d7c8]/85">
                  {copy.fig3Desc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. RADIATING HALFTONE-DOT HALO FOOTER ("Own your second half.") */}
      <footer
        id="halftone-footer"
        className="relative overflow-hidden px-5 pb-12 pt-24 text-[#fbf7f2] sm:px-8 sm:pt-32"
        style={{
          background:
            "radial-gradient(circle at 50% 44%, #8d5c3e 0%, #3a291e 42%, #18110c 100%)",
        }}
      >
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-serif-editorial display-leading text-4xl font-semibold text-[#fbf7f2] sm:text-6xl">
            {copy.footerTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#ead9ca]/85 sm:text-base">
            {copy.footerSub}
          </p>

          {/* Newsletter Bar */}
          {subscribed ? (
            <div className="mx-auto mt-7 inline-flex items-center gap-2 rounded-full border border-[#e0bc9e]/45 bg-[#291e17]/75 px-5 py-2.5 text-xs font-medium text-[#e0bc9e]">
              <Check className="h-4 w-4" />
              <span>{copy.subscribedMsg}</span>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
              }}
              className="mx-auto mt-8 flex max-w-md items-center gap-2 rounded-full border border-white/22 bg-white/10 p-1.5 backdrop-blur-xl"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={copy.emailPlaceholder}
                dir="ltr"
                className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm text-white placeholder:text-white/55 focus:outline-none"
              />
              <button
                type="submit"
                className="cursor-pointer rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#291e17] transition hover:bg-[#e0bc9e] active:scale-[0.97]"
              >
                {copy.subscribeBtn}
              </button>
            </form>
          )}

          {/* Centered Circular Sunlit Portrait Surrounded by Radiating Halftone Dot Burst */}
          <div className="relative mx-auto my-12 flex h-[340px] w-[340px] items-center justify-center sm:h-[440px] sm:w-[440px]">
            <HalftoneBurst
              color="#e0bc9e"
              className="pointer-events-none absolute inset-0 h-full w-full"
            />
            <div className="relative z-10 h-40 w-40 overflow-hidden rounded-full border-2 border-[#fbf7f2]/70 shadow-[0_0_72px_rgba(224,188,158,0.45)] sm:h-48 sm:w-48">
              <img
                src={resolveAssetUrl("/art/solis-vital/footer-halo-portrait.webp")}
                alt={copy.brand}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <a
            href="#orbital-map"
            className="inline-flex items-center gap-2 rounded-full border border-[#e0bc9e]/45 bg-[#291e17]/65 px-6 py-3 text-xs font-medium text-[#fbf7f2] backdrop-blur-md transition hover:bg-[#e0bc9e] hover:text-[#291e17]"
          >
            <span>{copy.advisorCta}</span>
            <ArrowIcon className="h-4 w-4" />
          </a>

          <div className="mt-16 flex flex-col gap-2 border-t border-white/12 pt-6 text-xs text-[#cdb8a6]/75 sm:flex-row sm:items-center sm:justify-between">
            <span>{copy.footerLeft}</span>
            <span>{copy.footerRight}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
