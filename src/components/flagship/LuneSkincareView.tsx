"use client";

import { useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Check, Minus, Plus, ShoppingBag, Sparkles } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { FLAGSHIP_EDITIONS } from "@/i18n/flagshipMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface RitualProduct {
  id: string;
  name: string;
  category: string;
  priceEur: number;
  volume: string;
  tag: string;
  note: string;
  image: string;
}

interface AuraMood {
  id: string;
  label: string;
  productId: string;
  gradient: string;
  message: string;
  ritualTip: string;
}

interface LuneCopy {
  brand: string;
  wordmarkBehind: string;
  ctaNav: string;
  heroSubline: string;
  heroFootnote: string;
  quickShopEyebrow: string;
  quickShopAll: string;
  addToBag: string;
  addedLabel: string;
  bagLabel: string;
  ticker: string[];
  editorialTitle: string;
  editorialBody: string;
  activesLabel: string;
  actives: Array<{ name: string; origin: string; role: string }>;
  products: RitualProduct[];
  auraTitle: string;
  auraSubtitle: string;
  auraBtn: string;
  moods: AuraMood[];
  pdpEyebrow: string;
  pdpDescription: string;
  pdpTextureLabel: string;
  pdpTextures: string[];
  footerNote: string;
  footerRight: string;
}

const COPY: Record<Locale, LuneCopy> = {
  fa: {
    brand: "لون·زِی",
    wordmarkBehind: "لون · زِی",
    ctaNav: "سبد مراقبت",
    heroSubline: "پوست به هیاهو نیاز ندارد؛ به یک سلامِ آرام و عمیق نیاز دارد.",
    heroFootnote: "فرمولاسیون گیاهیِ سردفشرده · شیشهٔ مات قابل شارژ · ساخت آتلیه",
    quickShopEyebrow: "انتخاب سریع روتین روز",
    quickShopAll: "مشاهدهٔ کل کلکسیون",
    addToBag: "افزودن به سبد",
    addedLabel: "به سبد اضافه شد",
    bagLabel: "سبد",
    ticker: [
      "سلامِ صبح",
      "سلامِ شب",
      "آرامشِ چشم",
      "گرمای گیاهی",
      "لمسِ آهسته",
      "هالهٔ شفاف",
    ],
    editorialTitle: "در آغوشِ نور، به نرمیِ مهِ سحرگاهی",
    editorialBody:
      "هر فرمول لون·زِی با اسکوالان زیتون، هیدروسول گل سرخِ سحرچین و سرامیدهای هم‌ساز با سدِ دفاعی پوست ساخته می‌شود؛ بدون اسانس تند و بدون سنگینی.",
    activesLabel: "شاخص ترکیبات فعال",
    actives: [
      { name: "اسکوالان سردفشرده", origin: "توسکانی", role: "قفل رطوبت بدون چربی" },
      { name: "هیدروسول گل محمدی", origin: "کاشان", role: "آرام‌سازی فوری قرمزی" },
      { name: "تانزی آبی و نیاسینامید", origin: "مراکش", role: "توازن بافت و درخشش" },
      { name: "کمپلکس سرامید NP", origin: "سوئیس", role: "ترمیم عمیق سد پوستی" },
    ],
    products: [
      {
        id: "lune-day",
        name: "کرم روزِ لون دِی",
        category: "کرم ترمیم سد پوستی",
        priceEur: 38,
        volume: "50 ml",
        tag: "پرفروش‌ترین",
        note: "بافت ابریشمی با عصارهٔ مریم‌گلی و سرامید برای لطافت ۲۴ ساعته.",
        image: "/art/lune-skincare/card-plinth.webp",
      },
      {
        id: "lune-again",
        name: "سرم گیاهیِ لون اِگِین",
        category: "سرم درخشش کهربایی",
        priceEur: 54,
        volume: "30 ml",
        tag: "عصارهٔ خالص",
        note: "قطره‌چکان ویتامین C پایدار و روغن دانهٔ انار برای شفافیت صبحگاهی.",
        image: "/art/lune-skincare/card-sunlight.webp",
      },
      {
        id: "warm-veil",
        name: "بالم آرامشِ وارم وِیل",
        category: "بالم شبانهٔ التیام‌بخش",
        priceEur: 42,
        volume: "40 ml",
        tag: "نسخهٔ آتلیه",
        note: "ترکیب موم گل یاس و بابونهٔ وحشی برای بازسازی عمیق هنگام خواب.",
        image: "/art/lune-skincare/card-smoke.webp",
      },
    ],
    auraTitle: "امروز پوستت چه حسی دارد؟",
    auraSubtitle: "حال‌وهوای امروزت را لمس کن تا طیف آسمان و روتین پیشنهادی زنده تغییر کند.",
    auraBtn: "افزودن روتین پیشنهادی",
    moods: [
      {
        id: "slow-morning",
        label: "صبحِ آهسته",
        productId: "lune-day",
        gradient: "radial-gradient(circle at 22% 28%, #c7d493 0%, #b6c2bc 48%, #d7b1a6 100%)",
        message: "رطوبت سبک و تنفس‌پذیر برای شروعِ بی‌شتابِ روز.",
        ritualTip: "دو بند انگشت روی پوست نم‌دار پس از شست‌وشو.",
      },
      {
        id: "long-day",
        label: "روزِ طولانی",
        productId: "warm-veil",
        gradient: "radial-gradient(circle at 75% 24%, #b58478 0%, #9b9fa3 52%, #c5b4a2 100%)",
        message: "آرام‌سازی تنش شهری و بازگرداندن نرمی سد دفاعی.",
        ritualTip: "لایه‌ای نازک روی گونه‌ها و پیشانی پیش از خواب.",
      },
      {
        id: "bright-hello",
        label: "درخششِ شفاف",
        productId: "lune-again",
        gradient: "radial-gradient(circle at 50% 20%, #e1c58e 0%, #c9b59d 48%, #b3b9b5 100%)",
        message: "نور طبیعی بدون زرق‌وبرق؛ شفافیت یکدست با سرم کهربایی.",
        ritualTip: "چهار قطره زیر کرم روز روی کل صورت و گردن.",
      },
      {
        id: "soft-dusk",
        label: "غروبِ ملایم",
        productId: "warm-veil",
        gradient: "radial-gradient(circle at 30% 70%, #dca5b8 0%, #c19e96 46%, #adb6b8 100%)",
        message: "تغذیهٔ آرام با رایحهٔ نامحسوس گیاهان شب‌بو.",
        ritualTip: "ماساژ آهسته با نوک انگشتان به سمت شقیقه‌ها.",
      },
      {
        id: "after-rain",
        label: "پس از باران",
        productId: "lune-day",
        gradient: "radial-gradient(circle at 70% 65%, #a8c4bd 0%, #c6d19a 50%, #d4cfc3 100%)",
        message: "طراوت خنک و قفل رطوبت در هوای تغییرفصل.",
        ritualTip: "ترکیب با دو اسپری هیدروسول گل سرخ.",
      },
      {
        id: "deep-rest",
        label: "استراحتِ عمیق",
        productId: "warm-veil",
        gradient: "radial-gradient(circle at 50% 75%, #c5978d 0%, #a59d99 50%, #c8c5b6 100%)",
        message: "بازسازی شبانه برای بیداری با پوستی یکدست و آرام.",
        ritualTip: "به‌عنوان ماسک خواب یک لایهٔ کامل بگذارید.",
      },
    ],
    pdpEyebrow: "نمای نزدیکِ محصول کلیدی",
    pdpDescription:
      "درِ تراورتنِ دست‌تراش و شیشهٔ سبز مریم‌گلی قابل شارژ مجدد — ساخته‌شده برای آن‌که روی میز شما مثل یک مجسمهٔ آرام بماند.",
    pdpTextureLabel: "نماهای استودیویی",
    pdpTextures: ["نمای پایهٔ کروم", "آفتاب تراورتن", "مهِ نقره‌ای", "افقِ آسمان"],
    footerNote: "لون·زِی · آزمایشگاه مراقبت پوستِ آرام و گیاهی",
    footerRight: "طراحی گرافیکی با الهام از Hey·Zé در Dribbble",
  },
  en: {
    brand: "Lune·Zé",
    wordmarkBehind: "Lune · Zé",
    ctaNav: "Ritual Bag",
    heroSubline: "Skin doesn't need loud. It needs a soft, luminous hello.",
    heroFootnote: "Cold-pressed botanical actives · Refillable frosted glass · Small-batch atelier",
    quickShopEyebrow: "Quick Ritual Selector",
    quickShopAll: "Explore All Formulations",
    addToBag: "Add to Bag",
    addedLabel: "Added to Bag",
    bagLabel: "Bag",
    ticker: [
      "DAY HELLO",
      "NIGHT HELLO",
      "EYE HELLO",
      "WARM HELLO",
      "SLOW HELLO",
      "CALM HELLO",
    ],
    editorialTitle: "Held, ever so softly, in atmospheric light.",
    editorialBody:
      "Every Lune·Zé formula blends cold-pressed olive squalane, dawn-harvested Damask rose hydrosol, and bio-identical ceramides—silky protection without weight or noise.",
    activesLabel: "Botanical Active Index",
    actives: [
      { name: "Cold-Pressed Squalane", origin: "Tuscany", role: "Weightless moisture seal" },
      { name: "Damask Rose Hydrosol", origin: "Kashan", role: "Immediate redness calm" },
      { name: "Blue Tansy & Niacinamide", origin: "Morocco", role: "Pore clarity & velvet tone" },
      { name: "Ceramide NP Complex", origin: "Zurich", role: "Deep barrier restoration" },
    ],
    products: [
      {
        id: "lune-day",
        name: "Lune Day Cream",
        category: "Barrier Moisture Cream",
        priceEur: 38,
        volume: "50 ml",
        tag: "Best Seller",
        note: "Whipped sage-infused ceramide cushion delivering 24-hour quiet hydration.",
        image: "/art/lune-skincare/card-plinth.webp",
      },
      {
        id: "lune-again",
        name: "Lune Again Serum",
        category: "Amber Glow Elixir",
        priceEur: 54,
        volume: "30 ml",
        tag: "Pure Active",
        note: "Stabilized botanical Vitamin C and pomegranate seed oil for sunlit radiance.",
        image: "/art/lune-skincare/card-sunlight.webp",
      },
      {
        id: "warm-veil",
        name: "Warm Veil Balm",
        category: "Restorative Night Tube",
        priceEur: 42,
        volume: "40 ml",
        tag: "Atelier Edit",
        note: "Wild chamomile and jasmine wax veil melting effortlessly on contact.",
        image: "/art/lune-skincare/card-smoke.webp",
      },
    ],
    auraTitle: "How does today feel?",
    auraSubtitle: "Touch a sky state to morph the atmospheric aura and match your daily ritual.",
    auraBtn: "Add Matched Ritual",
    moods: [
      {
        id: "slow-morning",
        label: "Slow Morning",
        productId: "lune-day",
        gradient: "radial-gradient(circle at 22% 28%, #c7d493 0%, #b6c2bc 48%, #d7b1a6 100%)",
        message: "Breathable, dewy comfort for unhurried daylight.",
        ritualTip: "Press gently into damp skin right after misting.",
      },
      {
        id: "long-day",
        label: "Long Day",
        productId: "warm-veil",
        gradient: "radial-gradient(circle at 75% 24%, #b58478 0%, #9b9fa3 52%, #c5b4a2 100%)",
        message: "Quiet barrier repair after city air and screen fatigue.",
        ritualTip: "Warm a pearl between palms and seal over cheeks.",
      },
      {
        id: "bright-hello",
        label: "Bright Greeting",
        productId: "lune-again",
        gradient: "radial-gradient(circle at 50% 20%, #e1c58e 0%, #c9b59d 48%, #b3b9b5 100%)",
        message: "Sunlit clarity without shimmer—pure amber luminosity.",
        ritualTip: "Layer four drops beneath Lune Day each morning.",
      },
      {
        id: "soft-dusk",
        label: "Soft Dusk",
        productId: "warm-veil",
        gradient: "radial-gradient(circle at 30% 70%, #dca5b8 0%, #c19e96 46%, #adb6b8 100%)",
        message: "Velvet evening nourishment with subtle nocturnal petals.",
        ritualTip: "Massage slowly upward toward the temples.",
      },
      {
        id: "after-rain",
        label: "After Rain",
        productId: "lune-day",
        gradient: "radial-gradient(circle at 70% 65%, #a8c4bd 0%, #c6d19a 50%, #d4cfc3 100%)",
        message: "Cool hydration balance through shifting seasonal winds.",
        ritualTip: "Pair with two mists of chilled rose hydrosol.",
      },
      {
        id: "deep-rest",
        label: "Deep Rest",
        productId: "warm-veil",
        gradient: "radial-gradient(circle at 50% 75%, #c5978d 0%, #a59d99 50%, #c8c5b6 100%)",
        message: "Overnight cocoon so morning skin wakes calm and even.",
        ritualTip: "Apply generously as an overnight sleeping veil.",
      },
    ],
    pdpEyebrow: "Signature Object Study",
    pdpDescription:
      "Hand-turned travertine stone cap over frosted refillable sage glass—crafted to linger on your vanity like quiet sculpture.",
    pdpTextureLabel: "Campaign Plates",
    pdpTextures: ["Chrome Plinth", "Travertine Sun", "Silver Mist", "Sky Horizon"],
    footerNote: "Lune·Zé · Atmospheric Botanical Skincare House",
    footerRight: "Art-directed after Dribbble's Hey·Zé showcase",
  },
  ar: {
    brand: "لون·زي",
    wordmarkBehind: "لون · زي",
    ctaNav: "حقيبة العناية",
    heroSubline: "البشرة لا تحتاج ضجيجاً؛ بل تحتاج تحيةً ناعمةً ومضيئة.",
    heroFootnote: "خلاصات نباتية معصورة على البارد · زجاج مصنفر قابل لإعادة التعبئة",
    quickShopEyebrow: "اختيار سريع للروتين",
    quickShopAll: "استعراض المجموعة كاملة",
    addToBag: "أضف إلى الحقيبة",
    addedLabel: "أُضيف إلى الحقيبة",
    bagLabel: "الحقيبة",
    ticker: [
      "تحية الصباح",
      "تحية المساء",
      "هدوء العين",
      "دفء نباتي",
      "لمسة بطيئة",
      "هالة صافية",
    ],
    editorialTitle: "احتواءٌ ناعم في ضوءٍ سماويّ هادئ",
    editorialBody:
      "تجمع تركيبات لون·زي بين السكوالين النباتي وماء الورد المقطّر فجراً والسيراميد الحيوي؛ ترطيب مخملي عميق بلا ثقل.",
    activesLabel: "فهرس المكوّنات الفعّالة",
    actives: [
      { name: "سكوالين الزيتون البارد", origin: "توسكانا", role: "حبس الرطوبة بخفة" },
      { name: "ماء الورد الدمشقي", origin: "كاشان", role: "تهدئة فورية للبشرة" },
      { name: "التانزي الأزرق والنياسيناميد", origin: "المغرب", role: "توازن النعومة والنقاء" },
      { name: "مركّب سيراميد NP", origin: "سويسرا", role: "ترميم الحاجز الطبيعي" },
    ],
    products: [
      {
        id: "lune-day",
        name: "كريم النهار لون داي",
        category: "كريم ترميم الحاجز",
        priceEur: 38,
        volume: "50 ml",
        tag: "الأكثر مبيعاً",
        note: "قوام مخملي بخلاصة المريمية والسيراميد لترطيب هادئ طوال اليوم.",
        image: "/art/lune-skincare/card-plinth.webp",
      },
      {
        id: "lune-again",
        name: "سيروم لون أغين",
        category: "إكسير الإشراقة العنبري",
        priceEur: 54,
        volume: "30 ml",
        tag: "خلاصة نقية",
        note: "فيتامين C نباتي مستقر وزيت بذور الرمان لصفاء صباحي مشرق.",
        image: "/art/lune-skincare/card-sunlight.webp",
      },
      {
        id: "warm-veil",
        name: "بلسم وارم فيل",
        category: "بلسم ليلي مهدّئ",
        priceEur: 42,
        volume: "40 ml",
        tag: "إصدار الأتيليه",
        note: "شمع الياسمين والبابونج البري لتجديد عميق أثناء النوم.",
        image: "/art/lune-skincare/card-smoke.webp",
      },
    ],
    auraTitle: "كيف تشعر بشرتك اليوم؟",
    auraSubtitle: "اختر مزاجك اليومي ليتحوّل تدرّج السماء ويُرشّح لك الروتين المثالي.",
    auraBtn: "أضف الروتين المقترح",
    moods: [
      {
        id: "slow-morning",
        label: "صباح بطيء",
        productId: "lune-day",
        gradient: "radial-gradient(circle at 22% 28%, #c7d493 0%, #b6c2bc 48%, #d7b1a6 100%)",
        message: "ترطيب نديّ خفيف لبداية يوم هادئة.",
        ritualTip: "يُوضع بلطف على بشرة رطبة بعد التنظيف.",
      },
      {
        id: "long-day",
        label: "يوم طويل",
        productId: "warm-veil",
        gradient: "radial-gradient(circle at 75% 24%, #b58478 0%, #9b9fa3 52%, #c5b4a2 100%)",
        message: "تهدئة إجهاد المدينة وإعادة النعومة الفورية.",
        ritualTip: "طبقة رقيقة قبل النوم على الخدين والجبين.",
      },
      {
        id: "bright-hello",
        label: "إشراقة صافية",
        productId: "lune-again",
        gradient: "radial-gradient(circle at 50% 20%, #e1c58e 0%, #c9b59d 48%, #b3b9b5 100%)",
        message: "توهّج طبيعي نقي بخلاصة السيروم العنبري.",
        ritualTip: "أربع قطرات تحت كريم النهار كل صباح.",
      },
      {
        id: "soft-dusk",
        label: "غسق ناعم",
        productId: "warm-veil",
        gradient: "radial-gradient(circle at 30% 70%, #dca5b8 0%, #c19e96 46%, #adb6b8 100%)",
        message: "تغذية مسائية مخملية بعبير أزهار خافت.",
        ritualTip: "تدليك هادئ بحركات تصاعدية.",
      },
      {
        id: "after-rain",
        label: "بعد المطر",
        productId: "lune-day",
        gradient: "radial-gradient(circle at 70% 65%, #a8c4bd 0%, #c6d19a 50%, #d4cfc3 100%)",
        message: "انتعاش متوازن يحفظ الرطوبة في تقلب الفصول.",
        ritualTip: "يُدمج مع رذاذ ماء الورد البارد.",
      },
      {
        id: "deep-rest",
        label: "راحة عميقة",
        productId: "warm-veil",
        gradient: "radial-gradient(circle at 50% 75%, #c5978d 0%, #a59d99 50%, #c8c5b6 100%)",
        message: "ترميم ليلي عميق لبشرة متجانسة عند الصباح.",
        ritualTip: "يُستخدم كقناع ليلي مريح قبل النوم.",
      },
    ],
    pdpEyebrow: "دراسة العبوة الأيقونية",
    pdpDescription:
      "غطاء من حجر الترافرتين المنحوت فوق زجاج مريمية مصنفر قابل لإعادة التعبئة — قطعة فنية هادئة على طاولتك.",
    pdpTextureLabel: "لوحات الحملة",
    pdpTextures: ["قاعدة الكروم", "شمس الترافرتين", "ضباب فضي", "أفق السماء"],
    footerNote: "لون·زي · دار العناية النباتية السماوية",
    footerRight: "مستوحى من عمل Hey·Zé على Dribbble",
  },
};

export function LuneSkincareView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = FLAGSHIP_EDITIONS["lune-skincare"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [quickIdx, setQuickIdx] = useState(0);
  const [selectedMoodIdx, setSelectedMoodIdx] = useState(0);
  const [pdpThumbIdx, setPdpThumbIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [bagCount, setBagCount] = useState(1);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;
  const quickProduct = copy.products[quickIdx] ?? copy.products[0];
  const activeMood = copy.moods[selectedMoodIdx] ?? copy.moods[0];
  const matchedProduct =
    copy.products.find((p) => p.id === activeMood.productId) ?? copy.products[0];

  const pdpImages = [
    "/art/lune-skincare/card-plinth.webp",
    "/art/lune-skincare/card-sunlight.webp",
    "/art/lune-skincare/card-smoke.webp",
    "/art/lune-skincare/hero-jar-aura.webp",
  ];

  const handleAdd = (id: string, amount = 1) => {
    setBagCount((c) => c + amount);
    setJustAddedId(id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === id ? null : curr));
    }, 1500);
  };

  return (
    <div
      ref={rootRef}
      className="theme-lune-skincare min-h-screen bg-[#eceae0] font-sans-body text-[#1c1b17]"
    >
      <TopNav
        brand={copy.brand}
        world="lune-skincare"
        ctaLabel={`${copy.bagLabel} (${bagCount})`}
        ctaHref="#pdp-study"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. FULL-BLEED ATMOSPHERIC HERO — Monumental Wordmark Framed Across Sky Over Studio Vessel */}
      <section className="relative min-h-[96svh] w-full overflow-hidden bg-[#bfb8ad]">
        <img
          src={resolveAssetUrl("/art/lune-skincare/hero-jar-aura.webp")}
          alt={copy.brand}
          data-parallax="7"
          className="absolute inset-0 h-[112%] w-full object-cover object-center"
        />

        {/* Subtle luminous atmospheric veil to harmonize upper sky with type */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(183,134,124,0.22) 0%, rgba(182,192,188,0.06) 44%, rgba(28,27,23,0.32) 100%)",
          }}
        />

        {/* Monumental edge-to-edge editorial wordmark suspended in the upper sky */}
        <div className="pointer-events-none absolute inset-x-0 top-[14vh] z-10 flex justify-center px-4 sm:top-[13.5vh]">
          <h1
            data-hero-stagger
            className="font-serif-editorial select-none text-center text-[clamp(4rem,14.5vw,13.5rem)] font-semibold leading-[0.88] tracking-[-0.04em] text-[#faf8f2]/90 mix-blend-soft-light drop-shadow-[0_12px_40px_rgba(28,27,23,0.18)]"
          >
            {copy.wordmarkBehind}
          </h1>
        </div>
        {/* Crisp secondary sharp echo of wordmark for high contrast legibility */}
        <div className="pointer-events-none absolute inset-x-0 top-[14vh] z-10 flex justify-center px-4 sm:top-[13.5vh]">
          <span
            aria-hidden="true"
            className="font-serif-editorial select-none text-center text-[clamp(4rem,14.5vw,13.5rem)] font-semibold leading-[0.88] tracking-[-0.04em] text-[#faf8f2]/42"
          >
            {copy.wordmarkBehind}
          </span>
        </div>

        {/* Bottom-anchored editorial statement + Frosted Quick-Shop Card */}
        <div className="relative z-20 mx-auto flex min-h-[96svh] max-w-7xl flex-col justify-end px-5 pb-10 pt-36 sm:px-8 sm:pb-12">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div data-hero-stagger className="space-y-4 lg:col-span-6">
              <p className="font-serif-editorial display-leading max-w-xl text-2xl font-medium text-[#faf8f2] drop-shadow-[0_2px_16px_rgba(28,27,23,0.45)] sm:text-4xl">
                {copy.heroSubline}
              </p>
              <p className="text-xs tracking-wide text-[#faf8f2]/85 sm:text-sm">
                {copy.heroFootnote}
              </p>
            </div>

            {/* Frosted Ivory Quick-Shop Glass Panel (Hey·Zé signature chrome) */}
            <div
              data-hero-stagger
              className="rounded-3xl border border-white/60 bg-[#faf8f2]/76 p-5 shadow-[0_24px_64px_rgba(28,27,23,0.22)] backdrop-blur-xl sm:p-6 lg:col-span-5 lg:col-start-8"
            >
              <div className="flex items-center justify-between gap-3 border-b border-[#1c1b17]/12 pb-3">
                <span className="text-xs font-medium text-[#57534a]">
                  {copy.quickShopEyebrow}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1c1b17]/8 px-2.5 py-1 text-xs font-medium text-[#1c1b17]">
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span dir="ltr">{bagCount}</span>
                </span>
              </div>

              {/* Quick product tabs */}
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {copy.products.map((prod, idx) => {
                  const active = idx === quickIdx;
                  return (
                    <button
                      key={prod.id}
                      type="button"
                      onClick={() => setQuickIdx(idx)}
                      className={cn(
                        "cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-all active:scale-[0.97]",
                        active
                          ? "bg-[#1c1b17] text-[#faf8f2]"
                          : "bg-[#1c1b17]/6 text-[#3e3b34] hover:bg-[#1c1b17]/12",
                      )}
                    >
                      {prod.name}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center gap-4">
                <img
                  src={resolveAssetUrl(quickProduct.image)}
                  alt={quickProduct.name}
                  className="h-16 w-16 shrink-0 rounded-2xl object-cover shadow-sm"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="truncate font-serif-editorial text-lg font-semibold text-[#1c1b17]">
                      {quickProduct.name}
                    </h2>
                    <span dir="ltr" className="font-mono-telemetry text-sm font-semibold text-[#1c1b17]">
                      €{quickProduct.priceEur}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#57534a]">
                    {quickProduct.note}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleAdd(quickProduct.id)}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1c1b17] px-4 py-2.5 text-xs font-medium text-[#faf8f2] transition-transform duration-150 hover:bg-[#312f28] active:scale-[0.97]"
                >
                  {justAddedId === quickProduct.id ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>{copy.addedLabel}</span>
                    </>
                  ) : (
                    <>
                      <span>{copy.addToBag}</span>
                      <span dir="ltr" className="font-mono-telemetry opacity-80">
                        €{quickProduct.priceEur}
                      </span>
                    </>
                  )}
                </button>
                <a
                  href="#collection"
                  className="inline-flex items-center gap-1 rounded-full border border-[#1c1b17]/20 px-3.5 py-2.5 text-xs font-medium text-[#1c1b17] transition hover:border-[#1c1b17]/50"
                >
                  <span>{copy.quickShopAll}</span>
                  <ArrowIcon className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SLIM ESPRESSO MARQUEE TICKER */}
      <div className="overflow-hidden border-y border-[#1c1b17]/15 bg-[#1c1b17] py-3.5 text-[#eceae0]">
        <div className="animate-marquee items-center gap-10">
          {[...copy.ticker, ...copy.ticker, ...copy.ticker].map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-10 whitespace-nowrap text-xs font-medium tracking-[0.18em] text-[#eceae0]/88"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#c5d28e]" />
            </span>
          ))}
        </div>
      </div>

      {/* 3. EDITORIAL SPLIT + 3-COLUMN MOODY CAMPAIGN SHOWCASE */}
      <section id="collection" className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Editorial Manifesto & Botanical Index */}
          <div className="relative flex flex-col justify-between lg:col-span-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -start-10 h-64 w-64 rounded-full opacity-55 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(197,210,142,0.55) 0%, rgba(183,134,124,0.28) 60%, transparent 100%)",
              }}
            />
            <div className="relative space-y-5">
              <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#1c1b17] sm:text-5xl">
                {copy.editorialTitle}
              </h2>
              <p className="text-sm leading-relaxed text-[#4f4c43] sm:text-base">
                {copy.editorialBody}
              </p>
            </div>

            <div className="relative mt-10 border-t border-[#1c1b17]/14 pt-6">
              <p className="text-xs font-medium text-[#6f6b5f]">{copy.activesLabel}</p>
              <dl className="mt-4 divide-y divide-[#1c1b17]/10">
                {copy.actives.map((act) => (
                  <div key={act.name} className="flex items-baseline justify-between gap-4 py-3 text-xs sm:text-sm">
                    <dt className="font-medium text-[#1c1b17]">{act.name}</dt>
                    <dd className="text-end text-[#5e5a4f]">
                      <span>{act.role}</span>
                      <span className="mx-1.5 opacity-40">/</span>
                      <span className="opacity-75">{act.origin}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* 3 Moody Studio Campaign Cards (Plinth, Travertine Sunlight, Silver Mist) */}
          <div
            data-stagger-group
            className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-8"
          >
            {copy.products.map((prod) => (
              <article
                key={prod.id}
                data-stagger-item
                className="group flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#1c1b17]/10 bg-[#f6f4ec] transition-shadow duration-300 hover:shadow-[0_24px_54px_rgba(28,27,23,0.12)]"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#d8d4c8]">
                  <img
                    src={resolveAssetUrl(prod.image)}
                    alt={prod.name}
                    data-reveal-img
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#faf8f2]/85 px-3 py-1 text-[11px] font-medium text-[#1c1b17] backdrop-blur-md">
                      {prod.tag}
                    </span>
                    <span
                      dir="ltr"
                      className="rounded-full bg-[#1c1b17]/78 px-2.5 py-1 font-mono-telemetry text-[11px] text-[#faf8f2] backdrop-blur-md"
                    >
                      €{prod.priceEur}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs text-[#6f6b5f]">{prod.category}</p>
                    <h3 className="mt-1 font-serif-editorial text-xl font-semibold text-[#1c1b17]">
                      {prod.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#57534a]">
                      {prod.note}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#1c1b17]/10 pt-3.5">
                    <span dir="ltr" className="font-mono-telemetry text-xs text-[#6f6b5f]">
                      {prod.volume}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleAdd(prod.id)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1c1b17] px-3.5 py-1.5 text-xs font-medium text-[#faf8f2] transition active:scale-[0.97]"
                    >
                      {justAddedId === prod.id ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                      <span>{justAddedId === prod.id ? copy.addedLabel : copy.addToBag}</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. LIVE INTERACTIVE SKY-MESH AURA SELECTOR ("How does today feel?") */}
      <section
        className="relative overflow-hidden py-24 transition-[background] duration-700 sm:py-32"
        style={{ background: activeMood.gradient }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.28)_0%,rgba(28,27,23,0.12)_100%)]"
        />

        <div className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-8">
          <h2 className="font-serif-editorial display-leading text-4xl font-semibold text-[#1c1b17] sm:text-6xl">
            {copy.auraTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#2c2a24]/85 sm:text-base">
            {copy.auraSubtitle}
          </p>

          {/* 6 Translucent Aura Mood Chips */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {copy.moods.map((mood, idx) => {
              const active = idx === selectedMoodIdx;
              return (
                <button
                  key={mood.id}
                  type="button"
                  onClick={() => setSelectedMoodIdx(idx)}
                  aria-pressed={active}
                  className={cn(
                    "cursor-pointer rounded-full border px-4 py-2 text-xs font-medium backdrop-blur-md transition-all duration-200 active:scale-[0.97] sm:px-5 sm:py-2.5 sm:text-sm",
                    active
                      ? "border-[#1c1b17] bg-[#1c1b17] text-[#faf8f2] shadow-lg"
                      : "border-white/55 bg-white/45 text-[#1c1b17] hover:bg-white/75",
                  )}
                >
                  {mood.label}
                </button>
              );
            })}
          </div>

          {/* Live Matched Ritual Frosted Card */}
          <div className="mx-auto mt-10 max-w-2xl rounded-[32px] border border-white/65 bg-[#faf8f2]/74 p-5 text-start shadow-[0_28px_72px_rgba(28,27,23,0.16)] backdrop-blur-2xl sm:p-7">
            <div className="flex flex-col items-center gap-5 sm:flex-row">
              <img
                src={resolveAssetUrl(matchedProduct.image)}
                alt={matchedProduct.name}
                className="h-32 w-28 shrink-0 rounded-2xl object-cover shadow-md sm:h-36 sm:w-32"
              />
              <div className="flex-1 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6f6b5f]">
                    <Sparkles className="h-3.5 w-3.5 text-[#8a6a52]" />
                    <span>{activeMood.label}</span>
                  </span>
                  <span dir="ltr" className="font-mono-telemetry text-sm font-semibold text-[#1c1b17]">
                    €{matchedProduct.priceEur}
                  </span>
                </div>
                <h3 className="font-serif-editorial text-2xl font-semibold text-[#1c1b17]">
                  {matchedProduct.name}
                </h3>
                <p className="text-sm text-[#3c3932]">{activeMood.message}</p>
                <p className="text-xs text-[#646055]">{activeMood.ritualTip}</p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => handleAdd(matchedProduct.id)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1c1b17] px-5 py-2.5 text-xs font-medium text-[#faf8f2] transition hover:bg-[#34322b] active:scale-[0.97]"
                  >
                    {justAddedId === matchedProduct.id ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>{copy.addedLabel}</span>
                      </>
                    ) : (
                      <>
                        <span>{copy.auraBtn}</span>
                        <Plus className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ASYMMETRIC STAGGERED PDP OBJECT STUDY */}
      <section
        id="pdp-study"
        className="relative overflow-hidden py-20 sm:py-28"
        style={{
          background:
            "linear-gradient(135deg, #f3ede4 0%, #e7e5dc 52%, #dce2e0 100%)",
        }}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Undulating staggered vertical thumbnail trail */}
            <div className="flex flex-row justify-center gap-3 lg:col-span-2 lg:flex-col lg:gap-4">
              {pdpImages.map((src, idx) => {
                const active = idx === pdpThumbIdx;
                return (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setPdpThumbIdx(idx)}
                    aria-label={copy.pdpTextures[idx]}
                    className={cn(
                      "cursor-pointer overflow-hidden rounded-2xl border-2 transition-all duration-200 active:scale-[0.96]",
                      idx % 2 === 1 ? "lg:translate-x-4" : "lg:translate-x-0",
                      active
                        ? "border-[#1c1b17] shadow-lg scale-105"
                        : "border-white/70 opacity-75 hover:opacity-100",
                    )}
                  >
                    <img
                      src={resolveAssetUrl(src)}
                      alt={copy.pdpTextures[idx]}
                      className="h-16 w-16 object-cover sm:h-20 sm:w-20"
                    />
                  </button>
                );
              })}
            </div>

            {/* Oversized Rounded Hero Campaign Frame */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[36px] border border-white/70 bg-[#d9d5ca] shadow-[0_32px_80px_rgba(28,27,23,0.16)]">
                <img
                  src={resolveAssetUrl(pdpImages[pdpThumbIdx])}
                  alt={copy.products[0].name}
                  className="aspect-[4/5] w-full object-cover transition-opacity duration-300"
                />
              </div>
            </div>

            {/* Minimalist Tactile Purchase Controls */}
            <div className="space-y-6 lg:col-span-5">
              <p className="text-xs font-medium text-[#6f6b5f]">
                {copy.pdpEyebrow} — {copy.pdpTextures[pdpThumbIdx]}
              </p>
              <h2 className="font-serif-editorial display-leading text-4xl font-semibold text-[#1c1b17] sm:text-5xl">
                {copy.products[0].name}
              </h2>
              <p className="text-sm leading-relaxed text-[#4f4c43] sm:text-base">
                {copy.pdpDescription}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <div className="inline-flex items-center gap-3 rounded-full border border-[#1c1b17]/20 bg-white/65 px-3 py-2 backdrop-blur-md">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#1c1b17] transition hover:bg-[#1c1b17]/10 active:scale-95"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span dir="ltr" className="min-w-6 text-center font-mono-telemetry text-sm font-semibold">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(9, q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#1c1b17] transition hover:bg-[#1c1b17]/10 active:scale-95"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleAdd("pdp-main", qty)}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#1c1b17] px-6 py-3.5 text-sm font-medium text-[#faf8f2] transition hover:bg-[#33312a] active:scale-[0.97]"
                >
                  {justAddedId === "pdp-main" ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>{copy.addedLabel}</span>
                    </>
                  ) : (
                    <>
                      <span>{copy.addToBag}</span>
                      <span dir="ltr" className="font-mono-telemetry opacity-85">
                        €{copy.products[0].priceEur * qty}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1c1b17]/14 bg-[#eceae0] px-5 py-8 text-xs text-[#5d594e] sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerNote}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
