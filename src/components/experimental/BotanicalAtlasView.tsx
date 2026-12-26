"use client";

import { useRef, useState } from "react";
import { BookOpen, Compass, Leaf } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EXPERIMENTAL_EDITIONS } from "@/i18n/experimentalMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface BotanicalSpecimen {
  id: "fritillaria" | "fern" | "ginkgo" | "damask";
  tab: string;
  latin: string;
  common: string;
  elevation: string;
  season: string;
  note: string;
  pins: Array<{ x: number; y: number; label: string; detail: string }>;
}

interface AtlasCopy {
  brand: string;
  ctaNav: string;
  folioHeaderLeft: string;
  folioHeaderRight: string;
  heroTitle: string;
  heroSub: string;
  pinPrompt: string;
  drawerHeading: string;
  drawerSub: string;
  specimens: BotanicalSpecimen[];
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, AtlasCopy> = {
  fa: {
    brand: "هرباریوم ۱۸۸۹",
    ctaNav: "کشوی نمونه‌ها",
    folioHeaderLeft: "اطلس گیاه‌شناسی میدانی · چاپ سنگی شماره ۱۴",
    folioHeaderRight: "مجموعهٔ زاگرس، البرز و باغ‌های گیاه‌شناسی",
    heroTitle: "کتابِ بازِ گیاهانِ فشرده، مرکبِ سپیا و رگبرگ‌های ثبت‌شده.",
    heroSub:
      "چیدمان دوصفحه‌ای الهام‌گرفته از اطلس‌های گیاه‌شناسی قرن نوزدهم روی کاغذ پوستی کهنه؛ روی پین‌های شماره‌دار پلیتِ سمت چپ کلیک کنید تا تشریح دقیق نمونه نمایش داده شود.",
    pinPrompt: "روی پین‌های شماره‌دار روی پلیت کلیک کنید",
    drawerHeading: "کشوی چوبی نمونه‌های خشک‌شده (۴ گونهٔ نادر)",
    drawerSub: "با انتخاب هر پوشهٔ آرشیو، صفحهٔ کتاب باز می‌شود و نقاشی تشریحی گونهٔ جدید روی کاغذ پوستی ظاهر می‌گردد.",
    specimens: [
      {
        id: "fritillaria",
        tab: "TAB. XIV",
        latin: "Fritillaria imperialis",
        common: "لالهٔ واژگون زاگرس",
        elevation: "ارتفاع ۲٬۴۰۰ متر · دامنه‌های سنگی",
        season: "فروردین — اردیبهشت",
        note: "گونهٔ بومی فلات ایران با تاج برگ سبز بر فراز زنگوله‌های واژگون؛ در سال ۱۸۸۹ توسط گیاه‌شناسان میدانی ثبت و پرس شد.",
        pins: [
          { x: 50, y: 20, label: "تاج برگ فوقانی", detail: "خوشهٔ برگ‌های نیزه‌ای که از گل‌آذین در برابر آفتاب کوهستان محافظت می‌کند." },
          { x: 35, y: 46, label: "جام واژگون", detail: "شش گلبرگ آویخته با غده‌های شهد مرواریدی در پایهٔ جام." },
          { x: 50, y: 80, label: "ساقه و پیازچه", detail: "ساقهٔ توپر فیبری با ذخیرهٔ رطوبت برای رشد سریع پس از ذوب برف." },
        ],
      },
      {
        id: "fern",
        tab: "TAB. XIX",
        latin: "Adiantum capillus-veneris",
        common: "پرسیاوشان چشمه‌های آهکی",
        elevation: "ارتفاع ۹۰۰ متر · دیوارهای مرطوب",
        season: "چهارفصل",
        note: "سرخس ظریف با دمبرگ سیاه براق و برگچه‌های بادبزنی ضدآب؛ قطرات آب بدون خیس کردن سطح برگ روی آن می‌غلتند.",
        pins: [
          { x: 60, y: 26, label: "برگچهٔ بادبزنی", detail: "ساختار میکروسکوپی آب‌گریز با حاشیهٔ دندانه‌دار هاگ‌دار." },
          { x: 46, y: 55, label: "دمبرگ آبنوسی", detail: "ساقهٔ باریک و فنری به رنگ سیاه براق که در نسیم خم می‌شود." },
          { x: 42, y: 82, label: "ریزوم خزنده", detail: "ریشهٔ افقی چسبیده به سنگ‌های خزه‌بستهٔ کنار چشمه." },
        ],
      },
      {
        id: "ginkgo",
        tab: "TAB. XXIII",
        latin: "Ginkgo biloba",
        common: "ژنکو — فسیل زندهٔ ۲۷۰ میلیون ساله",
        elevation: "باغ‌های کهن · خاک شنی عمیق",
        season: "آبان — برگ‌ریزان طلایی",
        note: "تنها بازماندهٔ تیرهٔ ژنکوها از دوران ژوراسیک؛ رگبرگ‌های دوشاخه و موازی آن هیچ شبکهٔ متقاطعی ندارند.",
        pins: [
          { x: 48, y: 28, label: "رگبرگ دوشاخه", detail: "انشعابات دوتایی منظم که از دمبرگ تا لبهٔ برگ بدون اتصال عرضی امتداد می‌یابند." },
          { x: 64, y: 44, label: "شکاف میانی پهنک", detail: "پهنک دولپی بادبزنی که در پاییز به رنگ زعفران خالص درمی‌آید." },
          { x: 50, y: 78, label: "دمبرگ کشیده", detail: "انعطاف بالا در برابر بادهای شدید پاییزی." },
        ],
      },
      {
        id: "damask",
        tab: "TAB. XXXI",
        latin: "Rosa × damascena",
        common: "گل محمدی کاشان",
        elevation: "ارتفاع ۱٬۸۵۰ متر · کوهپایهٔ قمصر",
        season: "اردیبهشت — برداشت سحرگاهی",
        note: "چیده شده پیش از طلوع آفتاب برای حفظ بالاترین غلظت اسانس سیترونلول و ژرانیول در گلبرگ‌های ۳۰لایه.",
        pins: [
          { x: 50, y: 30, label: "گلبرگ‌های متراکم", detail: "سی تا سی‌وشش گلبرگ مخملی با غدد عطر در سطح داخلی." },
          { x: 64, y: 58, label: "برگ پنج‌برگچه‌ای", detail: "حاشیهٔ اره‌ای ظریف و بافت چرمی مقاوم به خشکی کوهپایه." },
          { x: 46, y: 78, label: "نهنج و خار قوسی", detail: "کاسبرگ‌های کشیده با پرزهای معطر رزینی." },
        ],
      },
    ],
    footerLeft: "هرباریوم ۱۸۸۹ · اطلس گیاه‌شناسی دوصفحه‌ای و آرشیو علمی",
    footerRight: "طراحی کتاب باز با خط عطف واقعی و پلیت‌های تشریحی SVG",
  },
  en: {
    brand: "Herbarium 1889",
    ctaNav: "Specimen Drawer",
    folioHeaderLeft: "BOTANICAL FIELD FOLIO · PLATE XIV",
    folioHeaderRight: "ZAGROS, ALBORZ & ROYAL HERBARIUM ARCHIVE",
    heroTitle: "Pressed Flora, Sepia Ink & Open Naturalist Pages.",
    heroSub:
      "Structured as a genuine 19th-century double-page collector folio with a recessed spine gutter—click the numbered brass pins on the plate to inspect anatomical field notes.",
    pinPrompt: "Click numbered anatomical pins on the engraved plate",
    drawerHeading: "Mahogany Specimen Cabinet (4 Rare Plates)",
    drawerSub: "Pull any archival folder below to turn the folio spread and examine a new copperplate engraving.",
    specimens: [
      {
        id: "fritillaria",
        tab: "TAB. XIV",
        latin: "Fritillaria imperialis",
        common: "Crown Imperial of Zagros",
        elevation: "2,400 m · Limestone Scree",
        season: "April — Early May",
        note: "Native mountain lily crowned by a leafy tuft above nodding vermilion bells; pressed in spring 1889 during high-altitude alpine surveys.",
        pins: [
          { x: 50, y: 20, label: "Apical Leaf Crown", detail: "Lanceolate bracts shielding the inverted bell cluster from intense alpine UV." },
          { x: 35, y: 46, label: "Inverted Bell Perianth", detail: "Six pendulous tepals carrying pearlescent nectar glands at their inner base." },
          { x: 50, y: 80, label: "Fibrous Scape & Bulb", detail: "Thick stem storing moisture for rapid emergence right after snowmelt." },
        ],
      },
      {
        id: "fern",
        tab: "TAB. XIX",
        latin: "Adiantum capillus-veneris",
        common: "Maidenhair Spring Fern",
        elevation: "900 m · Calcareous Grottoes",
        season: "Perennial",
        note: "Delicate fern with glossy ebony rachis and super-hydrophobic fan pinnules that shed spring droplets without wetting.",
        pins: [
          { x: 60, y: 26, label: "Hydrophobic Pinnule", detail: "Fan-shaped leaflet fringed with sori along its delicately lobed upper rim." },
          { x: 46, y: 55, label: "Ebony Wire Rachis", detail: "Hair-fine black glossy stem resilient to constant waterfall mist." },
          { x: 42, y: 82, label: "Creeping Rhizome", detail: "Anchored directly into moss-covered travertine spring ledges." },
        ],
      },
      {
        id: "ginkgo",
        tab: "TAB. XXIII",
        latin: "Ginkgo biloba",
        common: "Ginkgo — Jurassic Living Fossil",
        elevation: "Ancient Temple Groves",
        season: "November — Saffron Canopy",
        note: "Sole surviving species of an order 270 million years old, distinguished by dichotomous parallel venation with zero cross-veins.",
        pins: [
          { x: 48, y: 28, label: "Dichotomous Venation", detail: "Forking veins radiate cleanly from petiole to margin without reticulation." },
          { x: 64, y: 44, label: "Bilobed Fan Blade", detail: "Central cleft divides the blade into twin saffron-gold autumn lobes." },
          { x: 50, y: 78, label: "Slender Petiole", detail: "Flexible stalk permitting flutter that reduces wind tear." },
        ],
      },
      {
        id: "damask",
        tab: "TAB. XXXI",
        latin: "Rosa × damascena",
        common: "Kashan Damask Rose",
        elevation: "1,850 m · Highland Foothills",
        season: "May — Dawn Harvest",
        note: "Gathered before sunrise while volatile citronellol and geraniol oils peak inside thirty-six velvety petals.",
        pins: [
          { x: 50, y: 30, label: "Multi-Petal Corolla", detail: "Dense fragrant rosette yielding pure steam-distilled otto." },
          { x: 64, y: 58, label: "Serrated Pinnate Leaf", detail: "Five toothed leaflets adapted to arid mountain insolation." },
          { x: 46, y: 78, label: "Resinous Calyx", detail: "Elongated sepals studded with aromatic glandular hairs." },
        ],
      },
    ],
    footerLeft: "Herbarium 1889 · Double-Page Naturalist Atlas & Field Archive",
    footerRight: "Open folio book architecture with interactive engraved SVG plates",
  },
  ar: {
    brand: "هيرباريوم ١٨٨٩",
    ctaNav: "درج العينات",
    folioHeaderLeft: "أطلس النباتات الميداني · اللوحة ١٤",
    folioHeaderRight: "أرشيف زاغروس والحدائق النباتية الملكية",
    heroTitle: "كتابٌ مفتوحٌ للنباتات المجففة، حبرُ السيبيا وعروق الأوراق.",
    heroSub:
      "مصمم ككتاب علمي مفتوح من القرن التاسع عشر على ورق برشمان عتيق بظلّ عطف وسطي؛ انقر على الدبابيس المرقّمة فوق اللوحة لقراءة التشريح الدقيق.",
    pinPrompt: "انقر على الدبابيس المرقّمة فوق اللوحة التشريحية",
    drawerHeading: "درج العينات الخشبي (٤ فصائل نادرة)",
    drawerSub: "اختر أي ملف من الأرشيف لتقليب صفحات الأطلس واستعراض نقش نباتي جديد.",
    specimens: [
      {
        id: "fritillaria",
        tab: "TAB. XIV",
        latin: "Fritillaria imperialis",
        common: "إكليل الإمبراطور الجبلي",
        elevation: "٢٬٤٠٠ م · منحدرات كلسية",
        season: "نيسان — أيار",
        note: "زهرة جبلية نادرة تتدلّى أجراسها القرمزية تحت تاج من الأوراق الخضراء؛ جُففت في ربيع ١٨٨٩.",
        pins: [
          { x: 50, y: 20, label: "التاج الورقي العلوي", detail: "خصلة أوراق تحمي الأجراس المتدلية من شمس المرتفعات." },
          { x: 35, y: 46, label: "الجرس المقلوب", detail: "ست بتلات متدلية تحمل قطرات رحيق لؤلؤية عند القاعدة." },
          { x: 50, y: 80, label: "الساق الليفية", detail: "ساق سميكة تختزن الرطوبة لنمو سريع بعد ذوبان الثلج." },
        ],
      },
      {
        id: "fern",
        tab: "TAB. XIX",
        latin: "Adiantum capillus-veneris",
        common: "سرخس كزبرة البئر",
        elevation: "٩٠٠ م · ينابيع صخرية",
        season: "دائم الخضرة",
        note: "سرخس رقيق بساق سوداء لامعة وأوراق مروحية طاردة للماء تنزلق عنها قطرات الندى.",
        pins: [
          { x: 60, y: 26, label: "وريقة مروحية", detail: "بنية مجهرية طاردة للماء بحواف تحمل الأبواغ." },
          { x: 46, y: 55, label: "الساق الأبنوسية", detail: "عرق أسود دقيق ومرن يقاوم رذاذ الشلالات." },
          { x: 42, y: 82, label: "الجذمور الزاحف", detail: "يتثبّت مباشرة في الصخور المكسوّة بالطحلب." },
        ],
      },
      {
        id: "ginkgo",
        tab: "TAB. XXIII",
        latin: "Ginkgo biloba",
        common: "الجنكة — أحفورة حيّة",
        elevation: "البساتين العتيقة",
        season: "تشرين الثاني — ذهب الخريف",
        note: "النوع الوحيد الباقي منذ ٢٧٠ مليون سنة بعروق متفرّعة ثنائياً دون تشابك عرضي.",
        pins: [
          { x: 48, y: 28, label: "تعريق ثنائي متوازٍ", detail: "تتفرع العروق بدقة هندسية من العنق حتى الحافة." },
          { x: 64, y: 44, label: "نصل ثنائي الفص", detail: "يتحول في الخريف إلى أصفر زعفراني نقي." },
          { x: 50, y: 78, label: "العنق المرن", detail: "يسمح بحركة الورقة في الريح دون تمزق." },
        ],
      },
      {
        id: "damask",
        tab: "TAB. XXXI",
        latin: "Rosa × damascena",
        common: "الوردة المحمدية العطرية",
        elevation: "١٬٨٥٠ م · سفوح جبلية",
        season: "أيار — حصاد الفجر",
        note: "تُقطف قبل الشروق لحفظ أعلى تركيز من الزيوت العطرية داخل ٣٦ بتلة مخملية.",
        pins: [
          { x: 50, y: 30, label: "بتلات كثيفة عطرية", detail: "غدد عطرية عالية التركيز للتقطير بالبخار." },
          { x: 64, y: 58, label: "ورقة مسنّنة", detail: "خمس وريقات جلدية تتحمل جفاف الجبال." },
          { x: 46, y: 78, label: "الكأس العطري", detail: "سبلات ممتدة ذات شعيرات راتنجية فواحة." },
        ],
      },
    ],
    footerLeft: "هيرباريوم ١٨٨٩ · أطلس نباتي مفتوح وأرشيف علمي",
    footerRight: "تخطيط كتاب مزدوج الصفحات مع لوحات تشريحية SVG تفاعلية",
  },
};

function BotanicalEngraving({ id }: { id: BotanicalSpecimen["id"] }) {
  if (id === "fritillaria") {
    return (
      <svg viewBox="0 0 360 440" className="h-full w-full">
        {/* Hairline engraving frame */}
        <rect x="16" y="16" width="328" height="408" fill="none" stroke="#2e241c" strokeOpacity="0.28" strokeWidth="1" />
        {/* Stem */}
        <path d="M180 392 C178 300 182 210 180 112" stroke="#1f4037" strokeWidth="4.5" fill="none" strokeLinecap="round" />
        {/* Bulb */}
        <ellipse cx="180" cy="396" rx="28" ry="18" fill="#d9c6a3" stroke="#2e241c" strokeWidth="1.5" />
        <path d="M164 410 Q155 426 146 432 M180 414 V434 M196 410 Q206 426 216 432" stroke="#5b4735" strokeWidth="1.2" fill="none" />
        {/* Stem leaves */}
        <path d="M180 320 C130 302 108 274 96 246 C128 264 156 286 180 308 Z" fill="#2c594b" fillOpacity="0.82" stroke="#1f4037" strokeWidth="1.2" />
        <path d="M180 286 C230 268 256 240 268 214 C234 232 206 254 180 274 Z" fill="#2c594b" fillOpacity="0.82" stroke="#1f4037" strokeWidth="1.2" />
        {/* Inverted Crown Imperial Bells */}
        {[
          { cx: 126, rot: 14 },
          { cx: 162, rot: 4 },
          { cx: 198, rot: -4 },
          { cx: 234, rot: -14 },
        ].map((b) => (
          <g key={b.cx} transform={`translate(${b.cx}, 196) rotate(${b.rot})`}>
            <path d="M0 -42 C-18 -24 -24 14 -16 40 C-6 34 6 34 16 40 C24 14 18 -24 0 -42 Z" fill="#c85a2b" fillOpacity="0.88" stroke="#2e241c" strokeWidth="1.3" />
            <path d="M0 -40 V34 M-8 -28 Q-12 6 -8 35 M8 -28 Q12 6 8 35" stroke="#2e241c" strokeOpacity="0.4" strokeWidth="0.9" fill="none" />
            <line x1="-5" y1="36" x2="-6" y2="50" stroke="#c88a2b" strokeWidth="1.5" />
            <line x1="5" y1="36" x2="6" y2="50" stroke="#c88a2b" strokeWidth="1.5" />
          </g>
        ))}
        {/* Crown tuft */}
        {[-36, -20, -6, 8, 22, 36].map((ang) => (
          <path
            key={ang}
            d="M180 128 C172 92 174 66 180 42 C186 66 188 92 180 128 Z"
            fill="#1f4037"
            fillOpacity="0.88"
            stroke="#162e27"
            strokeWidth="1"
            transform={`rotate(${ang}, 180, 128)`}
          />
        ))}
      </svg>
    );
  }
  if (id === "fern") {
    return (
      <svg viewBox="0 0 360 440" className="h-full w-full">
        <rect x="16" y="16" width="328" height="408" fill="none" stroke="#2e241c" strokeOpacity="0.28" strokeWidth="1" />
        {/* Main ebony rachis */}
        <path d="M150 404 C156 310 176 210 218 76" stroke="#1e1915" strokeWidth="2.8" fill="none" />
        <path d="M152 380 C110 315 86 245 78 158" stroke="#1e1915" strokeWidth="2.2" fill="none" />
        {/* Delicate fan pinnules */}
        {[
          [165, 322, -28], [178, 272, 24], [190, 224, -22], [202, 178, 26], [212, 130, -18], [218, 92, 12],
          [124, 305, -42], [104, 254, 18], [90, 206, -34], [82, 162, 16], [148, 248, -32], [238, 198, 35],
        ].map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x},${y}) rotate(${r})`}>
            <path d="M0 0 C-18 -8 -26 -24 -16 -36 C-6 -32 0 -42 10 -36 C24 -26 18 -8 0 0 Z" fill="#2b5848" fillOpacity="0.84" stroke="#19332a" strokeWidth="1" />
            <path d="M0 0 L-10 -28 M0 0 L0 -32 M0 0 L10 -28" stroke="#f2ead7" strokeOpacity="0.45" strokeWidth="0.7" />
          </g>
        ))}
        {/* Rhizome */}
        <path d="M110 404 C138 394 176 396 208 408" stroke="#4d3d2f" strokeWidth="5" strokeLinecap="round" fill="none" />
      </svg>
    );
  }
  if (id === "ginkgo") {
    return (
      <svg viewBox="0 0 360 440" className="h-full w-full">
        <rect x="16" y="16" width="328" height="408" fill="none" stroke="#2e241c" strokeOpacity="0.28" strokeWidth="1" />
        <path d="M180 398 C178 320 180 264 180 218" stroke="#4d3d2f" strokeWidth="3.5" fill="none" />
        {/* Large Bilobed Golden Ginkgo Fan */}
        <path
          d="M180 226 C116 202 68 152 68 106 C86 78 138 74 174 114 L180 144 L186 114 C222 74 274 78 292 106 C292 152 244 202 180 226 Z"
          fill="#c88a2b"
          fillOpacity="0.85"
          stroke="#2e241c"
          strokeWidth="1.6"
        />
        {/* Dichotomous radiating veins */}
        {[-52, -38, -24, -12, 12, 24, 38, 52].map((deg) => (
          <line
            key={deg}
            x1="180"
            y1="220"
            x2={180 + Math.sin((deg * Math.PI) / 180) * 124}
            y2={220 - Math.cos((deg * Math.PI) / 180) * 124}
            stroke="#2e241c"
            strokeOpacity="0.38"
            strokeWidth="0.9"
          />
        ))}
        {/* Secondary smaller green leaf */}
        <g transform="translate(115, 290) rotate(-32) scale(0.48)">
          <path d="M0 0 C-64 -24 -112 -74 -112 -120 C-94 -148 -42 -152 -6 -112 L0 -82 L6 -112 C42 -152 94 -148 112 -120 C112 -74 64 -24 0 0 Z" fill="#1f4037" fillOpacity="0.82" stroke="#2e241c" strokeWidth="2" />
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 360 440" className="h-full w-full">
      <rect x="16" y="16" width="328" height="408" fill="none" stroke="#2e241c" strokeOpacity="0.28" strokeWidth="1" />
      <path d="M174 404 C170 326 184 252 180 184" stroke="#1f4037" strokeWidth="3.5" fill="none" />
      {/* Pinnate leaves */}
      <ellipse cx="136" cy="282" rx="34" ry="16" transform="rotate(-24 136 282)" fill="#2a5747" stroke="#1b392e" strokeWidth="1.2" />
      <ellipse cx="222" cy="262" rx="36" ry="17" transform="rotate(22 222 262)" fill="#2a5747" stroke="#1b392e" strokeWidth="1.2" />
      <ellipse cx="144" cy="336" rx="28" ry="13" transform="rotate(-18 144 336)" fill="#2a5747" stroke="#1b392e" strokeWidth="1.2" />
      {/* Layered Damask Rose Blossom */}
      {[62, 50, 38, 26, 14].map((r, i) => (
        <circle
          key={r}
          cx="180"
          cy="142"
          r={r}
          fill={i % 2 === 0 ? "#b84a5c" : "#d67282"}
          fillOpacity={0.78 + i * 0.04}
          stroke="#2e241c"
          strokeWidth="1.1"
          strokeDasharray={i === 0 ? "none" : "18 5"}
        />
      ))}
      <circle cx="180" cy="142" r="7" fill="#c88a2b" />
    </svg>
  );
}

export function BotanicalAtlasView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = EXPERIMENTAL_EDITIONS["botanical-atlas"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [specIdx, setSpecIdx] = useState(0);
  const [pinIdx, setPinIdx] = useState(0);

  const spec = copy.specimens[specIdx] ?? copy.specimens[0];
  const activePin = spec.pins[pinIdx] ?? spec.pins[0];

  return (
    <div
      ref={rootRef}
      className="theme-botanical-atlas min-h-screen bg-[#e8dec7] font-sans-body text-[#2e241c]"
      style={{
        backgroundImage: "radial-gradient(rgba(46,36,28,0.06) 1px, transparent 0)",
        backgroundSize: "18px 18px",
      }}
    >
      <TopNav
        brand={copy.brand}
        world="botanical-atlas"
        ctaLabel={copy.ctaNav}
        ctaHref="#specimen-drawer"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. OPEN 1889 DOUBLE-PAGE BOTANICAL HERBARIUM BOOK SPREAD */}
      <section className="mx-auto max-w-[1400px] px-4 pb-12 pt-24 sm:px-8 sm:pt-28">
        <div className="relative grid grid-cols-1 overflow-hidden border border-[#2e241c]/35 bg-[#f2ead7] shadow-[0_32px_90px_rgba(46,36,28,0.22)] lg:grid-cols-2">
          {/* Recessed Center Book Spine Shadow (Desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-12 -translate-x-1/2 lg:block"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(46,36,28,0.14) 44%, rgba(46,36,28,0.28) 50%, rgba(46,36,28,0.12) 56%, transparent 100%)",
            }}
          />

          {/* PAGE 1: Taxonomic Title, Field Monograph & Active Pin Annotation */}
          <div className="flex flex-col justify-between border-b border-[#2e241c]/20 p-7 sm:p-12 lg:border-b-0">
            <div>
              <div className="flex items-center justify-between border-b border-[#2e241c]/25 pb-3 font-mono-telemetry text-[11px] text-[#5e4d3e]">
                <span>{copy.folioHeaderLeft}</span>
                <span dir="ltr">{spec.tab}</span>
              </div>

              <h1
                data-hero-stagger
                className="mt-7 font-serif-editorial display-leading text-[clamp(2.1rem,3.6vw,3.35rem)] font-bold text-[#1f4037]"
              >
                {copy.heroTitle}
              </h1>

              <p data-hero-stagger className="mt-4 text-sm leading-relaxed text-[#4f4236] sm:text-base">
                {copy.heroSub}
              </p>

              {/* Current Specimen Taxonomic Card */}
              <div className="mt-7 border-y border-[#2e241c]/25 py-5">
                <div dir="ltr" className="font-serif-editorial text-2xl italic text-[#1f4037]">
                  {spec.latin}
                </div>
                <div className="mt-1 text-base font-bold text-[#2e241c]">{spec.common}</div>
                <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-xs text-[#6a5847]">
                  <span>{spec.elevation}</span>
                  <span>{spec.season}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#3f342a]">{spec.note}</p>
              </div>
            </div>

            {/* Active Anatomical Pin Note Box */}
            <div className="mt-6 border border-[#1f4037]/30 bg-[#ece2ca] p-5">
              <div className="flex items-center justify-between text-xs font-bold text-[#1f4037]">
                <span className="inline-flex items-center gap-2">
                  <Compass className="h-4 w-4 text-[#c88a2b]" />
                  <span>{activePin.label}</span>
                </span>
                <span dir="ltr" className="font-mono-telemetry text-[#c88a2b]">
                  FIG. 0{pinIdx + 1}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#3a2f25]">{activePin.detail}</p>
            </div>
          </div>

          {/* PAGE 2: Illustrated Copperplate Botanical Engraving + Clickable Numbered Pins */}
          <div className="relative flex flex-col justify-between bg-[#f6efe0] p-7 sm:p-12">
            <div className="flex items-center justify-between border-b border-[#2e241c]/25 pb-3 font-mono-telemetry text-[11px] text-[#5e4d3e]">
              <span>{copy.folioHeaderRight}</span>
              <span dir="ltr">SCALE 1:1 · {spec.tab}</span>
            </div>

            <div className="relative mx-auto my-4 aspect-[9/11] w-full max-w-[400px]">
              <BotanicalEngraving id={spec.id} />

              {/* Interactive Brass Taxonomic Pins */}
              {spec.pins.map((pin, idx) => (
                <button
                  key={pin.label}
                  type="button"
                  onClick={() => setPinIdx(idx)}
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                  className={cn(
                    "absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 font-mono-telemetry text-xs font-bold shadow-md transition-transform active:scale-90",
                    pinIdx === idx
                      ? "scale-110 border-[#2e241c] bg-[#c88a2b] text-[#1c1610]"
                      : "border-[#f2ead7] bg-[#1f4037] text-[#f2ead7] hover:scale-105",
                  )}
                >
                  {idx + 1}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-[#2e241c]/25 pt-3 text-xs text-[#6a5847]">
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5 text-[#1f4037]" />
                <span>{copy.pinPrompt}</span>
              </span>
              <span dir="ltr" className="font-mono-telemetry">ANNO 1889</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MAHOGANY HERBARIUM SPECIMEN DRAWER */}
      <section id="specimen-drawer" className="mx-auto max-w-[1400px] px-4 pb-20 pt-4 sm:px-8">
        <div className="mb-6 flex flex-col justify-between gap-2 border-b border-[#2e241c]/30 pb-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif-editorial text-2xl font-bold text-[#1f4037] sm:text-3xl">
              {copy.drawerHeading}
            </h2>
            <p className="mt-1 text-sm text-[#57493c]">{copy.drawerSub}</p>
          </div>
          <Leaf className="h-5 w-5 text-[#1f4037]" />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {copy.specimens.map((item, idx) => {
            const active = idx === specIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSpecIdx(idx);
                  setPinIdx(0);
                }}
                className={cn(
                  "flex flex-col justify-between border p-5 text-start transition-all active:scale-[0.98]",
                  active
                    ? "border-[#1f4037] bg-[#1f4037] text-[#f2ead7] shadow-[0_14px_34px_rgba(31,64,55,0.28)]"
                    : "border-[#2e241c]/25 bg-[#f2ead7] text-[#2e241c] hover:border-[#1f4037]",
                )}
              >
                <div>
                  <div className="flex items-center justify-between font-mono-telemetry text-[11px]">
                    <span dir="ltr" className={active ? "text-[#e5b869]" : "text-[#c88a2b]"}>
                      {item.tab}
                    </span>
                    <span className={active ? "text-[#f2ead7]/70" : "text-[#6a5847]"}>
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="mt-3 font-serif-editorial text-lg font-bold">{item.common}</div>
                  <div dir="ltr" className={cn("mt-0.5 font-serif-editorial text-sm italic", active ? "text-[#d5e3dc]" : "text-[#5f4f40]")}>
                    {item.latin}
                  </div>
                </div>
                <div className={cn("mt-4 border-t pt-2.5 text-[11px]", active ? "border-white/20 text-[#f2ead7]/85" : "border-[#2e241c]/15 text-[#6a5847]")}>
                  {item.season}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-[#2e241c]/25 bg-[#1f4037] px-4 py-6 text-xs text-[#f2ead7] sm:px-8">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3">
          <span className="font-semibold text-[#e5b869]">{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
