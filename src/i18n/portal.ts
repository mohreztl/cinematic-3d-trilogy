import type { Locale } from "./types";
import {
  STUDIO_EDITIONS,
  VOLUME_EIGHT_SLUGS,
  VOLUME_SEVEN_SLUGS,
  type StudioEditionSlug,
} from "./studioEditions";
import {
  INSPIRED_EDITIONS,
  INSPIRED_EDITION_SLUGS,
  type InspiredEditionSlug,
} from "./inspiredMeta";
import {
  FLAGSHIP_EDITIONS,
  FLAGSHIP_SLUGS,
  type FlagshipSlug,
} from "./flagshipMeta";
import {
  MASTERPIECE_EDITIONS,
  MASTERPIECE_SLUGS,
  type MasterpieceSlug,
} from "./masterpieceMeta";
import {
  VANGUARD_EDITIONS,
  VANGUARD_SLUGS,
  type VanguardSlug,
} from "./vanguardMeta";
import {
  EXPERIMENTAL_EDITIONS,
  EXPERIMENTAL_SLUGS,
  type ExperimentalSlug,
} from "./experimentalMeta";
import {
  PREMIER_EDITIONS,
  PREMIER_SLUGS,
  type PremierSlug,
} from "./premierMeta";
import {
  EASTERN_EDITIONS,
  EASTERN_SLUGS,
  type EasternSlug,
} from "./easternMeta";
import {
  EASTERN_WAVE2_EDITIONS,
  EASTERN_WAVE2_SLUGS,
  type EasternWave2Slug,
} from "./easternWave2Meta";

export interface PortalWorldCard {
  slug:
    | "qasr"
    | "nereid"
    | "soraia"
    | "aurum"
    | "kineta"
    | "verdant"
    | "valdoro"
    | "kaze"
    | "celestia"
    | "sonata"
    | "monolith"
    | "kronos"
    | "aura-glass"
    | "lumen-vault"
    | "velvet-cloud"
    | "valkyrie"
    | "emberfall"
    | "driftline"
    | StudioEditionSlug
    | InspiredEditionSlug
    | FlagshipSlug
    | MasterpieceSlug
    | VanguardSlug
    | ExperimentalSlug
    | PremierSlug
    | EasternSlug
    | EasternWave2Slug;
  volume: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16;
  romanIndex: string;
  brand: string;
  discipline: string;
  title: string;
  summary: string;
  craftNote: string;
  cta: string;
  paletteAccent: string;
  paletteBg: string;
}

function buildStudioEditionCards(
  locale: Locale,
  slugs: StudioEditionSlug[],
  volume: 7 | 8,
): PortalWorldCard[] {
  const enterPrefix =
    locale === "fa" ? "ورود به " : locale === "ar" ? "ادخل " : "Enter ";
  return slugs.map((slug) => {
    const ed = STUDIO_EDITIONS[slug];
    const c = ed.copy[locale];
    return {
      slug,
      volume,
      romanIndex: ed.romanIndex,
      brand: c.brand,
      discipline: c.discipline,
      title: c.heroTitle,
      summary: c.heroLead,
      craftNote: c.editionNote,
      cta: `${enterPrefix}${c.brand}`,
      paletteAccent: ed.palette.accent,
      paletteBg: ed.palette.bg,
    };
  });
}

function buildInspiredCards(locale: Locale): PortalWorldCard[] {
  const enterPrefix =
    locale === "fa" ? "ورود به " : locale === "ar" ? "ادخل " : "Enter ";
  return INSPIRED_EDITION_SLUGS.map((slug) => {
    const ed = INSPIRED_EDITIONS[slug];
    return {
      slug,
      volume: 9,
      romanIndex: ed.romanIndex,
      brand: ed.brand[locale],
      discipline: ed.discipline[locale],
      title: ed.title[locale],
      summary: ed.summary[locale],
      craftNote: ed.craftNote[locale],
      cta: `${enterPrefix}${ed.brand[locale]}`,
      paletteAccent: ed.paletteAccent,
      paletteBg: ed.paletteBg,
    };
  });
}

function buildFlagshipCards(locale: Locale): PortalWorldCard[] {
  const enterPrefix =
    locale === "fa" ? "ورود به " : locale === "ar" ? "ادخل " : "Enter ";
  return FLAGSHIP_SLUGS.map((slug) => {
    const ed = FLAGSHIP_EDITIONS[slug];
    return {
      slug,
      volume: 10,
      romanIndex: ed.romanIndex,
      brand: ed.brand[locale],
      discipline: ed.discipline[locale],
      title: ed.title[locale],
      summary: ed.summary[locale],
      craftNote: ed.craftNote[locale],
      cta: `${enterPrefix}${ed.brand[locale]}`,
      paletteAccent: ed.paletteAccent,
      paletteBg: ed.paletteBg,
    };
  });
}

function buildMasterpieceCards(locale: Locale): PortalWorldCard[] {
  const enterPrefix =
    locale === "fa" ? "ورود به " : locale === "ar" ? "ادخل " : "Enter ";
  return MASTERPIECE_SLUGS.map((slug) => {
    const ed = MASTERPIECE_EDITIONS[slug];
    return {
      slug,
      volume: 11,
      romanIndex: ed.romanIndex,
      brand: ed.brand[locale],
      discipline: ed.discipline[locale],
      title: ed.title[locale],
      summary: ed.summary[locale],
      craftNote: ed.craftNote[locale],
      cta: `${enterPrefix}${ed.brand[locale]}`,
      paletteAccent: ed.paletteAccent,
      paletteBg: ed.paletteBg,
    };
  });
}

function buildVanguardCards(locale: Locale): PortalWorldCard[] {
  const enterPrefix =
    locale === "fa" ? "ورود به " : locale === "ar" ? "ادخل " : "Enter ";
  return VANGUARD_SLUGS.map((slug) => {
    const ed = VANGUARD_EDITIONS[slug];
    return {
      slug,
      volume: 12,
      romanIndex: ed.romanIndex,
      brand: ed.brand[locale],
      discipline: ed.discipline[locale],
      title: ed.title[locale],
      summary: ed.summary[locale],
      craftNote: ed.craftNote[locale],
      cta: `${enterPrefix}${ed.brand[locale]}`,
      paletteAccent: ed.paletteAccent,
      paletteBg: ed.paletteBg,
    };
  });
}

function buildExperimentalCards(locale: Locale): PortalWorldCard[] {
  const enterPrefix =
    locale === "fa" ? "ورود به " : locale === "ar" ? "ادخل " : "Enter ";
  return EXPERIMENTAL_SLUGS.map((slug) => {
    const ed = EXPERIMENTAL_EDITIONS[slug];
    return {
      slug,
      volume: 13,
      romanIndex: ed.romanIndex,
      brand: ed.brand[locale],
      discipline: ed.discipline[locale],
      title: ed.title[locale],
      summary: ed.summary[locale],
      craftNote: ed.craftNote[locale],
      cta: `${enterPrefix}${ed.brand[locale]}`,
      paletteAccent: ed.paletteAccent,
      paletteBg: ed.paletteBg,
    };
  });
}

function buildPremierCards(locale: Locale): PortalWorldCard[] {
  const enterPrefix =
    locale === "fa" ? "ورود به " : locale === "ar" ? "ادخل " : "Enter ";
  return PREMIER_SLUGS.map((slug) => {
    const ed = PREMIER_EDITIONS[slug];
    return {
      slug,
      volume: 14,
      romanIndex: ed.romanIndex,
      brand: ed.brand[locale],
      discipline: ed.discipline[locale],
      title: ed.title[locale],
      summary: ed.summary[locale],
      craftNote: ed.craftNote[locale],
      cta: `${enterPrefix}${ed.brand[locale]}`,
      paletteAccent: ed.paletteAccent,
      paletteBg: ed.paletteBg,
    };
  });
}

function buildEasternWave1Cards(locale: Locale): PortalWorldCard[] {
  const enterPrefix =
    locale === "fa" ? "ورود به " : locale === "ar" ? "ادخل " : "Enter ";
  return EASTERN_SLUGS.map((slug) => {
    const ed = EASTERN_EDITIONS[slug];
    return {
      slug,
      volume: 15,
      romanIndex: ed.romanIndex,
      brand: ed.brand[locale],
      discipline: ed.discipline[locale],
      title: ed.title[locale],
      summary: ed.summary[locale],
      craftNote: ed.craftNote[locale],
      cta: `${enterPrefix}${ed.brand[locale]}`,
      paletteAccent: ed.paletteAccent,
      paletteBg: ed.paletteBg,
    };
  });
}

function buildEasternWave2Cards(locale: Locale): PortalWorldCard[] {
  const enterPrefix =
    locale === "fa" ? "ورود به " : locale === "ar" ? "ادخل " : "Enter ";
  return EASTERN_WAVE2_SLUGS.map((slug) => {
    const ed = EASTERN_WAVE2_EDITIONS[slug];
    return {
      slug,
      volume: 16,
      romanIndex: ed.romanIndex,
      brand: ed.brand[locale],
      discipline: ed.discipline[locale],
      title: ed.title[locale],
      summary: ed.summary[locale],
      craftNote: ed.craftNote[locale],
      cta: `${enterPrefix}${ed.brand[locale]}`,
      paletteAccent: ed.paletteAccent,
      paletteBg: ed.paletteBg,
    };
  });
}

export interface PortalDictionary {
  metaTitle: string;
  metaDescription: string;
  studioName: string;
  backToGallery: string;
  interactiveHint: string;
  scrollHint: string;
  heroTitle: string;
  heroSubtitle: string;
  volumeOneTitle: string;
  volumeTwoTitle: string;
  volumeThreeTitle: string;
  volumeFourTitle: string;
  volumeFiveTitle: string;
  volumeSixTitle: string;
  volumeSevenTitle: string;
  volumeEightTitle: string;
  volumeNineTitle: string;
  volumeTenTitle: string;
  volumeElevenTitle: string;
  volumeTwelveTitle: string;
  volumeThirteenTitle: string;
  volumeFourteenTitle: string;
  volumeFifteenTitle: string;
  volumeSixteenTitle: string;
  worlds: PortalWorldCard[];
  colophonLeft: string;
  colophonRight: string;
  reduceMotionNote: string;
}

export const PORTAL_CONTENT: Record<Locale, PortalDictionary> = {
  fa: {
    metaTitle: "سه‌گانهٔ سینماتیک سه‌بعدی | قصرِ نور · نِرِئید · ثریا",
    metaDescription:
      "سه تجربهٔ وب سه‌بعدی سینماتیک و سه‌زبانه در معماری نور، مهندسی دریایی الکتریکی و عطرسازی هنری.",
    studioName: "آتلیه سه‌گانه",
    backToGallery: "بازگشت به گالری",
    interactiveHint: "نشانگر را حرکت دهید یا اسکرول کنید",
    scrollHint: "برای حرکت دوربین اسکرول کنید",
    heroTitle: "صدوچهارده قالبِ سه‌زبانه — ۲۰ برندهٔ اروپای شرقی Awwwards 2026 + ۹۴ دنیای ۳D و GLSL",
    heroSubtitle:
      "کلکسیون ۱۱۴ لندینگ پیج پرمیوم شامل ۲۰ اثر جدید الهام‌گرفته و ارتقایافته از برندگان Awwwards اروپای شرقی (اکتبر–دسامبر ۲۰۲۶): شبکهٔ سوئیسی Baseline، معماری مه WebGL، پهپاد LiDAR سه‌بعدی، جزیرهٔ بامبوک، شیدر شنگرفی، دیوار فلوئو، رادار UAV، نه فانوس، استیج نوکتورْن، شیدر ASCII، کلکسیون مداری، هندسهٔ صوت کلادنی، توروس نعنایی، بروتالیسم موزاییکی، مورف ذرات، تقویم ۲۴ در، دشت پیکسل‌آرت، کرایو ۳D و عمارت کد.",
    volumeOneTitle: "مجموعهٔ نخست · نور، دریا و کیمیاگری",
    volumeTwoTitle: "مجموعهٔ دوم · صدا، باد و زیست‌کره",
    volumeThreeTitle: "مجموعهٔ سوم · واقع‌گرایی استودیویی و CAD مکانیکی",
    volumeFourTitle: "مجموعهٔ چهارم · پیانو کنسرتی، لوستر کوانتومی و ربات ۶ محوره",
    volumeFiveTitle: "مجموعهٔ پنجم · Glassmorphism اپتیکال (روز، دودی و دوطیفی)",
    volumeSixTitle: "مجموعهٔ ششم · سبک بازی AAA (مِکا، فانتزی تاریک و مسابقهٔ نئونی)",
    volumeSevenTitle: "مجموعهٔ هفتم · ۱۰ مدل واقعی GLB/PBR (ساعت، خودرو، کلاه‌خود، کفش، عینک، دوربین، مبلمان، کهربا، بلور و شطرنج)",
    volumeEightTitle: "مجموعهٔ هشتم · ۱۰ مدل موزه‌ای و دیزاین GLB/PBR (مرمر، برنز، کشتی، لوستر، ساعت ۱۹۵۴، اپالین، کاناپه، بوم‌باکس، چینی و فانوس)",
    volumeNineTitle: "مجموعهٔ نهم · ۱۰ ایده از Dribbble، Awwwards و YouTube",
    volumeTenTitle: "مجموعهٔ دهم · ۶ پرچمدار گرافیکی Dribbble، Awwwards SOTD و Godly",
    volumeElevenTitle: "مجموعهٔ یازدهم · ۱۰ شاهکار تخصصی (املاک، خودرو، میشلن، ساعت، هوانوردی، سخت‌افزار AI، عطر، مبلمان، سینما و ریزورت)",
    volumeTwelveTitle: "مجموعهٔ دوازدهم · ۱۰ پالت و سبک متنوع (آبی کلاین، ماچا، سینث Web Audio، یخ قطبی، تراکوتا، شنگرفی، فرابنفش، زمردی، مرجانی و نیلی)",
    volumeThirteenTitle: "مجموعهٔ سیزدهم · ۱۰ قالب خلاقانه و آزمایشی (ریسوگراف، اوریگامی ۳D، کنسول پیکسل، هرباریوم ۱۸۸۹، باوهاوس، رامن نئون، کویر ۲۴ ساعته، چرخ سفال ۳D، ماریانا و بلوپرینت CAD)",
    volumeFourteenTitle: "مجموعهٔ چهاردهم · ۱۰ قالب پرمیوم و فوق‌متنوع (الماس ۳D، گرند کرو، قطار آلپ، مجسمهٔ کینتیک، ابریشم GLSL و هتل مداری)",
    volumeFifteenTitle: "مجموعهٔ پانزدهم (جدید · موج اول اروپای شرقی · ۳ برنده SOTD + ۷ برنده HM) · Baseline، آربور، پهپاد LiDAR، بامبوک ۳D، مِلون شیدر، دیوار فلوئو، والکیری HUD، نه فانوس، استیج نوکتورْن و زادهٔ کد ASCII",
    volumeSixteenTitle: "مجموعهٔ شانزدهم (جدید · موج دوم اروپای شرقی · ۳ برنده HM + ۷ نامزد شاخص) · همول اوربیتال، اِوِیک بزیه، فیزیک کلادنی، مِیل‌استرایک، دوپ بروتالیست، سیگنال لب، تقویم ۲۴ هدیه، پراگ پیکسل، فوزیو کرایو ۳D و عمارت کد",
    worlds: [
      {
        slug: "qasr",
        volume: 1,
        romanIndex: "I",
        brand: "قصرِ نور",
        discipline: "معماری سنگ و نور",
        title: "پاویون کویریِ مقرنس و حوض آینه",
        summary:
          "گنبد پارامتریک از سنگ تراورتن صیقلی با بازی زندهٔ زاویهٔ خورشید، شکست نور روی آب و تغییر آنی متریال سنگ.",
        craftNote: "شیدر کاستیک آب · پرتو خورشید زنده · کنترل ساعت روز",
        cta: "ورود به قصرِ نور",
        paletteAccent: "#D4A15A",
        paletteBg: "#1A140F",
      },
      {
        slug: "nereid",
        volume: 1,
        romanIndex: "II",
        brand: "نِرِئید",
        discipline: "مهندسی دریایی الکتریکی",
        title: "شناور هیدروفویل کربنیِ بی‌صدا",
        summary:
          "پروانهٔ الکتریکی بدون آلایندگی بر فراز امواج شبیه‌سازی‌شدهٔ گِرستنر؛ با سوئیچ زندهٔ حالت پرواز روی بال‌های زیرآبی.",
        craftNote: "شیدر امواج اقیانوس · پرواز هیدروفویل زنده · محاسبه‌گر بُرد",
        cta: "ورود به نِرِئید",
        paletteAccent: "#38D9C0",
        paletteBg: "#06101C",
      },
      {
        slug: "soraia",
        volume: 1,
        romanIndex: "III",
        brand: "ثریا آتلیه",
        discipline: "عطرسازی هنری و کیمیاگری گیاهی",
        title: "شیشهٔ کریستالیِ زعفران، رز و کُندر",
        summary:
          "فلاکون تراش‌خورده با شکست نور واقعی، باز شدن درپوش همگام با اسکرول، تغییر زندهٔ سه عصاره و حکاکی اختصاصی.",
        craftNote: "کریستال فیزیکی · مایع متحرک GLSL · حکاکی زندهٔ پلاک",
        cta: "ورود به ثریا آتلیه",
        paletteAccent: "#E39A3B",
        paletteBg: "#130B12",
      },
      {
        slug: "aurum",
        volume: 2,
        romanIndex: "IV",
        brand: "اوروم آکوستیکا",
        discipline: "صدای مرجع آنالوگ و لامپی",
        title: "صفحه‌گردان برنجیِ شناور و لامپ ۳۰۰B",
        summary:
          "پلاتر برنجی هجده‌کیلویی با بازوی کربنی متحرک، دو لامپ فروزان کلاس A، حلقه‌های هارمونیک زنده و سنتز صدای محیطی.",
        craftNote: "بازوی متحرک · لامپ ۳۰۰B فروزان · سنتز صدای Web Audio",
        cta: "ورود به اوروم آکوستیکا",
        paletteAccent: "#E0B46A",
        paletteBg: "#14110E",
      },
      {
        slug: "kineta",
        volume: 2,
        romanIndex: "V",
        brand: "کینتا ایوو",
        discipline: "هایپر-جی‌تی الکتریکی و آیرودینامیک",
        title: "کوپه کربنی در تونل باد زنده",
        summary:
          "خودروی الکتریکی ۱٬۲۸۰ اسبی با بال عقب فعال، چرخ‌های توربینی، خطوط زندهٔ جریان هوا و پیکربندی آنی رنگ سرامیکی.",
        craftNote: "خطوط تونل باد GLSL · اسپویلر فعال · شبیه‌ساز داون‌فورس",
        cta: "ورود به کینتا ایوو",
        paletteAccent: "#FF453A",
        paletteBg: "#0D1016",
      },
      {
        slug: "verdant",
        volume: 2,
        romanIndex: "VI",
        brand: "وردانت بایوم",
        discipline: "معماری زنده و باغ شیشه‌ای",
        title: "زیست‌کرهٔ ژئودزیک مس و بلور",
        summary:
          "گنبد شیشه‌ای بدون ستون با درختان سه‌بعدیِ مواج، سه ریزارقلیم زنده، چرخهٔ شبنم و گرده‌های زیست‌تاب معلق.",
        craftNote: "گنبد ژئودزیک مس · سه ریزارقلیم زنده · مه زیست‌تاب",
        cta: "ورود به وردانت بایوم",
        paletteAccent: "#43D18E",
        paletteBg: "#081713",
      },
      {
        slug: "valdoro",
        volume: 3,
        romanIndex: "VII",
        brand: "والدورو",
        discipline: "اسپرسوساز اهرمی پرچمدار",
        title: "هدگروپ E61 کروم آینه‌ای، گیج زنده و کرما",
        summary:
          "مدل صنعتی چندقطعه با اهرم فنری متحرک، عقربهٔ زندهٔ فشار ۹ بار، پرتافیلتر گردویی و ریزش واقعی اسپرسو درون لیوان دوجداره.",
        craftNote: "استودیو کروم HDRI · گیج فشار متحرک · ریزش کرما و بخار",
        cta: "ورود به والدورو",
        paletteAccent: "#D99F54",
        paletteBg: "#0D0B0A",
      },
      {
        slug: "kaze",
        volume: 3,
        romanIndex: "VIII",
        brand: "کازه آئرو",
        discipline: "پیشرانه توربوفن مافوق‌صوت",
        title: "۲۴ پرهٔ تیتانیوم، برش هسته و نازل متغیر",
        summary:
          "موتور جت توربوفن با پره‌های تاب‌خوردهٔ تیتانیوم، بازشدن زندهٔ پوستهٔ برش‌خورده، ۱۸ پتال نازل متحرک و شعلهٔ شوک الماسی.",
        craftNote: "برش مهندسی زنده · ۲۴ پره تیتانیوم · اگزوز پلاسما GLSL",
        cta: "ورود به کازه آئرو",
        paletteAccent: "#4DA6FF",
        paletteBg: "#080B10",
      },
      {
        slug: "celestia",
        volume: 3,
        romanIndex: "IX",
        brand: "سِلِستیا اسطرلاب",
        discipline: "افلاک‌نمای مکانیکی و ذات‌الحلق",
        title: "۵ حلقهٔ منقوش برنج و چرخ‌دنده‌های درگیر",
        summary:
          "کرهٔ ذات‌الحلق نجومی با الهام از رصدخانهٔ مراغه؛ حلقه‌های درجه‌بندی‌شده، چرخ‌دنده‌های دنده‌تراش‌شدهٔ درگیر و سیارات لاجوردی.",
        craftNote: "چرخ‌دندهٔ واقعی CAD · حلقه‌های منقوش · هم‌ترازی اعتدال",
        cta: "ورود به سِلِستیا",
        paletteAccent: "#DFB262",
        paletteBg: "#070912",
      },
      {
        slug: "sonata",
        volume: 4,
        romanIndex: "X",
        brand: "سونات ایمپریال",
        discipline: "گرند پیانوی کنسرتی",
        title: "لاک آبنوس آینه‌ای، چنگ برنزی و ۸۸ کلید متحرک",
        summary:
          "مدل دقیق گرند پیانو با درپوش لولایی متحرک، ۴۸ سیم طلایی کشیده، سه پدال برنجی و موج آرپژ زنده روی کلیدهای ۸۸گانه.",
        craftNote: "درپوش لولایی زنده · ۸۸ کلید متحرک · لاک آینه‌ای HDRI",
        cta: "ورود به سونات ایمپریال",
        paletteAccent: "#D8AC60",
        paletteBg: "#09080A",
      },
      {
        slug: "monolith",
        volume: 4,
        romanIndex: "XI",
        brand: "مونولیت کرایو",
        discipline: "لوستر برودتی کوانتومی ۱۵mK",
        title: "۵ طبقه طلای ۲۴ عیار و ۳۶ خط کواکسیال RF",
        summary:
          "یخچال رقیق‌سازی کوانتومی با پنج صفحهٔ مسِ طلااندود، کلاف کابل‌های مایکروویو، سپر خلأ تیتانیومی متحرک و پالس حرارتی.",
        craftNote: "سپر خلأ متحرک · کابل‌های کواکسیال طلا · پالس ۱۵mK",
        cta: "ورود به مونولیت کرایو",
        paletteAccent: "#3DB8FF",
        paletteBg: "#060A12",
      },
      {
        slug: "kronos",
        volume: 4,
        romanIndex: "XII",
        brand: "کرونوس رباتیک",
        discipline: "بازوی رباتیک دقیق ۶ محوره",
        title: "مفاصل هارمونیک تیتانیوم و اسکنر لیزری",
        summary:
          "ربات صنعتی شش‌محوره با کینماتیک سلسله‌مراتبی واقعی، گریپر سه‌انگشتی، مجرای فلکس بافته و ۳ برنامهٔ حرکتی و لیزری زنده.",
        craftNote: "کینماتیک واقعی 6-DOF · گریپر سروو · اسکن لیزری زنده",
        cta: "ورود به کرونوس رباتیک",
        paletteAccent: "#2DD4BF",
        paletteBg: "#0A0D12",
      },
      {
        slug: "aura-glass",
        volume: 5,
        romanIndex: "XIII",
        brand: "آئورا گلس",
        discipline: "Glassmorphism روز · سیستم‌عامل فضایی",
        title: "شیشهٔ مرواریدی روشن و منشورهای سه‌بعدی",
        summary:
          "قالب شیشه‌مورفیسم روشن با شکست نور واقعی روی منشورهای سه‌بعدی، کنترل زندهٔ شفافیت شیشه و ویجت‌های فضایی.",
        craftNote: "شیشهٔ مرواریدی روز · ۳ حالت شفافیت · منشور زنده WebGL",
        cta: "ورود به آئورا گلس",
        paletteAccent: "#5B8CFF",
        paletteBg: "#EEF2F8",
      },
      {
        slug: "lumen-vault",
        volume: 5,
        romanIndex: "XIV",
        brand: "لومن والت",
        discipline: "Glassmorphism دودی · خزانهٔ دیجیتال",
        title: "شیشهٔ ابسیدین زمردی و کارت شیشه‌ای سه‌بعدی",
        summary:
          "پنل مدیریت ثروت با کارت شیشه‌ای واکنش‌گر به نشانگر، پس‌زمینهٔ ریبون مایع زمردی و شبیه‌ساز زندهٔ بازدهی خزانه.",
        craftNote: "کارت شیشه‌ای تیلت سه‌بعدی · شبیه‌ساز بازده · شیشه ابسیدین",
        cta: "ورود به لومن والت",
        paletteAccent: "#10B981",
        paletteBg: "#060A10",
      },
      {
        slug: "velvet-cloud",
        volume: 5,
        romanIndex: "XV",
        brand: "ولوت کلاود",
        discipline: "Glassmorphism دوطیفی · سینمای عصبی",
        title: "شیشهٔ دوطیفی غروب و میز کارگردانی AI",
        summary:
          "استودیوی سینمای هوش مصنوعی با شیشه‌های دوطیفی شفاف، پس‌زمینهٔ منشوری غروب/فرابنفش و انتخابگر زندهٔ لنز و صحنه.",
        craftNote: "شیشهٔ دوطیفی · ۳ طیف نور زنده · میز کارگردانی",
        cta: "ورود به ولوت کلاود",
        paletteAccent: "#F472B6",
        paletteBg: "#0D0814",
      },
      {
        slug: "valkyrie",
        volume: 6,
        romanIndex: "XVI",
        brand: "والکری زیرو",
        discipline: "بازی اکشن مِکا · Sci-Fi",
        title: "آشیانهٔ مِکای ۱۸ متری با سپر فرسنل و لرزش ضربه",
        summary:
          "سایت لانچ بازی اکشن مِکا با ریل‌گان‌های شانه، گنبد سپر انرژی GLSL، شلیک آزمایشی با لرزش Trauma و Hit-Stop و آشیانهٔ شخصی‌سازی.",
        craftNote: "شیدر سپر فرسنل · Hit-Stop و Trauma Shake · HUD تاکتیکی",
        cta: "ورود به والکری زیرو",
        paletteAccent: "#F59E0B",
        paletteBg: "#070B11",
      },
      {
        slug: "emberfall",
        volume: 6,
        romanIndex: "XVII",
        brand: "امبرفال",
        discipline: "بازی فانتزی تاریک · Action-RPG",
        title: "محراب شمشیر رونیک مذاب و تاجِ خاکستر",
        summary:
          "تجربهٔ اکشن-نقش‌آفرینی Soulslike با شمشیر رونیکِ شیدر گدازه، تاج معلق آهنی، ۳ دمش جادویی زنده و برگهٔ انتخاب کلاس مبارز.",
        craftNote: "شیدر رون مذاب · ذرات اخگر · انتخابگر کلاس RPG",
        cta: "ورود به امبرفال",
        paletteAccent: "#F97316",
        paletteBg: "#0C0706",
      },
      {
        slug: "driftline",
        volume: 6,
        romanIndex: "XVIII",
        brand: "دریفت‌لاین ۲۰۹۹",
        discipline: "بازی مسابقه‌ای آرکید · Cyberpunk",
        title: "سفینهٔ ضدگرانش روی بزرگراه نئونی بی‌انتها",
        summary:
          "مسابقهٔ سایبرپانک پرسرعت با بزرگراه شیدر بی‌انتها، تزریق زندهٔ نیترو بوست (۱۴۲۰ کیلومتر بر ساعت)، تغییر پیست و جدول رکوردها.",
        craftNote: "بزرگراه GLSL بی‌نهایت · نیترو بوست با FOV Punch · ۳ پیست",
        cta: "ورود به دریفت‌لاین ۲۰۹۹",
        paletteAccent: "#06B6D4",
        paletteBg: "#060412",
      },
      ...buildStudioEditionCards("fa", VOLUME_SEVEN_SLUGS, 7),
      ...buildStudioEditionCards("fa", VOLUME_EIGHT_SLUGS, 8),
      ...buildInspiredCards("fa"),
      ...buildFlagshipCards("fa"),
      ...buildMasterpieceCards("fa"),
      ...buildVanguardCards("fa"),
      ...buildExperimentalCards("fa"),
      ...buildPremierCards("fa"),
      ...buildEasternWave1Cards("fa"),
      ...buildEasternWave2Cards("fa"),
    ],
    colophonLeft: "رندر زندهٔ Three.js · بدون وابستگی به دارایی خارجی",
    colophonRight: "طراحی‌شده برای فارسی، انگلیسی و عربی با جهت‌دهی بومی",
    reduceMotionNote: "حرکت آرام بر اساس تنظیمات سیستم فعال است",
  },
  en: {
    metaTitle: "Cinematic 3D Trilogy | Qasr Al-Noor · Nereid · Soraia",
    metaDescription:
      "Three trilingual real-time 3D WebGL landing experiences across monolithic architecture, electric hydrofoil vessels, and haute parfumerie.",
    studioName: "Atelier Trois",
    backToGallery: "All Worlds",
    interactiveHint: "Move cursor or scroll to direct the camera",
    scrollHint: "Scroll to glide through chapters",
    heroTitle: "One hundred fourteen trilingual templates — 20 Eastern European Awwwards 2026 Editions & 94 3D/GLSL Worlds",
    heroSubtitle:
      "A curated showcase of 114 live trilingual landing pages led by 20 upgraded Eastern European Awwwards 2026 editions (3 SOTD, 10 Honorable Mentions & 7 Top Nominees) engineered with Three.js, custom GLSL shaders, Chladni physics, pixel-art canvas & Web Audio.",
    volumeOneTitle: "Volume I · Light, Ocean & Alchemy",
    volumeTwoTitle: "Volume II · Sound, Wind & Biosphere",
    volumeThreeTitle: "Volume III · Studio Photorealism & Precision CAD",
    volumeFourTitle: "Volume IV · Concert Grand, Cryo Chandelier & 6-Axis Robotics",
    volumeFiveTitle: "Volume V · Optical Glassmorphism (Daylight, Obsidian & Dichroic)",
    volumeSixTitle: "Volume VI · AAA Game Editions (Mecha, Dark Fantasy RPG & Cyber Racer)",
    volumeSevenTitle: "Volume VII · 10 Studio PBR GLB Editions (Horology, Concept GT, Aerospace, Optics & Fine Art)",
    volumeEightTitle: "Volume VIII · 10 Museum & Atelier PBR GLB Editions (Marble, Bronze, Maritime, Chandeliers, Audio & Ceramics)",
    volumeNineTitle: "Volume IX · 10 Dribbble, Awwwards & YouTube Ideas",
    volumeTenTitle: "Volume X · 6 Graphic Flagships (Dribbble, Awwwards SOTD & Godly)",
    volumeElevenTitle: "Volume XI · 10 Vertical Masterpieces (Estates, Hypercar, Michelin, Horology, Aviation, AI, Parfumerie, Furniture, Cinema & Resort)",
    volumeTwelveTitle: "Volume XII · 10 Chromatic Palettes & Styles (Klein Blue, Matcha, Web Audio Synth, Glacial Ice, Terracotta, Vermilion, BioLab, Emerald Bank, Coral Run & Indigo Orchestra)",
    volumeThirteenTitle: "Volume XIII · 10 Experimental Creative Worlds (Risograph, 3D Origami, Retro Pixel OS, 1889 Herbarium, Bauhaus, Neon Ramen, Desert Oculus, 3D Pottery Wheel, Abyss & Blueprint CAD)",
    volumeFourteenTitle: "Volume XIV · 10 Ultra-Premium & High-Diversity Worlds (3D Diamond, Grand Cru, Alpine Rail, Kinetic Mobile & GLSL Silk)",
    volumeFifteenTitle: "Volume XV (New · Eastern Europe Wave 1 · 3 SOTD + 7 HM Winners) · Baseline Swiss, Arbor Mist, Aevion LiDAR, Bambuk 3D, Melon Shader, Kinetik Wall, Valkyrie HUD, Nine Lanterns, Nocturne Stage & Born From Code",
    volumeSixteenTitle: "Volume XVI (New · Eastern Europe Wave 2 · 3 HM + 7 Top Nominees) · Hamol Orbital, Awake Bezier, Chladni Physics, MailStrike Torus, Dope Brutalist, Signal Lab, Advent 24, Prague Pixel, Fusio Cryo 3D & Atelier Puszta",
    worlds: [
      {
        slug: "qasr",
        volume: 1,
        romanIndex: "I",
        brand: "Qasr Al-Noor",
        discipline: "Architectural Light & Monolith",
        title: "Parametric Muqarnas Pavilion & Mirror Basin",
        summary:
          "A vaulted travertine desert sanctuary with live solar-angle choreography, real-time water caustics, and interactive stone finishes.",
        craftNote: "GLSL water caustics · Live sun altitude · Material study",
        cta: "Enter Qasr Al-Noor",
        paletteAccent: "#D4A15A",
        paletteBg: "#1A140F",
      },
      {
        slug: "nereid",
        volume: 1,
        romanIndex: "II",
        brand: "Nereid Yachts",
        discipline: "Electric Hydrofoil Marine",
        title: "Zero-Emission Carbon Hydrofoil Tender",
        summary:
          "A silent electric super-tender gliding above procedural Gerstner swells, with live foil-flight actuation and hull finish tuning.",
        craftNote: "Gerstner wave shader · Live foil flight · Range telemetry",
        cta: "Enter Nereid",
        paletteAccent: "#38D9C0",
        paletteBg: "#06101C",
      },
      {
        slug: "soraia",
        volume: 1,
        romanIndex: "III",
        brand: "Soraia Atelier",
        discipline: "Haute Parfumerie & Botanical Alchemy",
        title: "Crystal Flacon of Saffron, Rose & Frankincense",
        summary:
          "Physical refractive glass, scroll-choreographed magnetic uncapping, swirling liquid shader, and live monogram plaque engraving.",
        craftNote: "Physical crystal · Liquid GLSL serum · Live engraving",
        cta: "Enter Soraia Atelier",
        paletteAccent: "#E39A3B",
        paletteBg: "#130B12",
      },
      {
        slug: "aurum",
        volume: 2,
        romanIndex: "IV",
        brand: "Aurum Acoustica",
        discipline: "Reference Analog Audio & Valves",
        title: "Magnetic-Float Brass Turntable & 300B Triodes",
        summary:
          "An 18.4 kg machined brass platter with articulated carbon tonearm, glowing Class-A vacuum tubes, harmonic wave rings, and optional Web Audio synthesis.",
        craftNote: "Articulated tonearm · Glowing 300B valves · Web Audio synth",
        cta: "Enter Aurum Acoustica",
        paletteAccent: "#E0B46A",
        paletteBg: "#14110E",
      },
      {
        slug: "kineta",
        volume: 2,
        romanIndex: "V",
        brand: "Kineta Evo",
        discipline: "Electric Hyper-GT & Active Aero",
        title: "Carbon Coupe in a Live Wind Tunnel",
        summary:
          "A 1,280 hp tri-motor electric coupe with animated GLSL laminar airflow ribbons, active rear wing actuation, and ceramic paint tuning.",
        craftNote: "GLSL wind streamlines · Active rear wing · Downforce sim",
        cta: "Enter Kineta Evo",
        paletteAccent: "#FF453A",
        paletteBg: "#0D1016",
      },
      {
        slug: "verdant",
        volume: 2,
        romanIndex: "VI",
        brand: "Verdant Biome",
        discipline: "Living Glasshouse Architecture",
        title: "Geodesic Copper & Crystal Biosphere",
        summary:
          "A column-free geodesic glass conservatory sheltering swaying procedural canopy foliage, three live microclimates, and bioluminescent dew mist.",
        craftNote: "Copper geodesic dome · Live microclimates · Biolume pollen",
        cta: "Enter Verdant Biome",
        paletteAccent: "#43D18E",
        paletteBg: "#081713",
      },
      {
        slug: "valdoro",
        volume: 3,
        romanIndex: "VII",
        brand: "Caffè Valdoro",
        discipline: "Flagship Lever Espresso Machine",
        title: "Mirror Chrome E61 Group, Live Gauges & Crema",
        summary:
          "Multi-part industrial CAD espresso flagship with articulated spring lever, sweeping 9-bar analog manometers, walnut portafilter, and live pouring espresso & steam.",
        craftNote: "Softbox chrome HDRI · Live pressure needles · Pouring crema",
        cta: "Enter Caffè Valdoro",
        paletteAccent: "#D99F54",
        paletteBg: "#0D0B0A",
      },
      {
        slug: "kaze",
        volume: 3,
        romanIndex: "VIII",
        brand: "Kaze Aero",
        discipline: "Supersonic Titanium Turbofan",
        title: "24 Twisted Blades, Live Cutaway & Variable Nozzle",
        summary:
          "High-bypass titanium jet engine with 24 swept fan blades, retracting cutaway carbon nacelle, braided core manifolds, 18 pivoting petals, and shock-diamond exhaust.",
        craftNote: "Live cutaway cowling · 24 titanium blades · Mach exhaust shader",
        cta: "Enter Kaze Aero",
        paletteAccent: "#4DA6FF",
        paletteBg: "#080B10",
      },
      {
        slug: "celestia",
        volume: 3,
        romanIndex: "IX",
        brand: "Celestia Armillary",
        discipline: "Grand Mechanical Orrery & Astrolabe",
        title: "5 Engraved Brass Rings & Meshing Spur Gears",
        summary:
          "Observatory-grade mechanical armillary inspired by Maragheh and Swiss grand horology—featuring deep-engraved degree rings, skeletonized meshing gears, and mineral planets.",
        craftNote: "Involute CAD gear train · Engraved degree scales · Equinox align",
        cta: "Enter Celestia",
        paletteAccent: "#DFB262",
        paletteBg: "#070912",
      },
      {
        slug: "sonata",
        volume: 4,
        romanIndex: "X",
        brand: "Sonata Imperial",
        discipline: "Concert Grand Piano Atelier",
        title: "Mirror Ebony Lacquer, Bronze Harp & 88 Animated Keys",
        summary:
          "Sculpted concert grand with articulating lid & brass prop stick, sand-cast golden harp, 48 stretched strings, triple brass pedals, and a live 88-key arpeggio wave.",
        craftNote: "Articulating lid · Animated 88 keys · Softbox lacquer HDRI",
        cta: "Enter Sonata Imperial",
        paletteAccent: "#D8AC60",
        paletteBg: "#09080A",
      },
      {
        slug: "monolith",
        volume: 4,
        romanIndex: "XI",
        brand: "Monolith Cryo",
        discipline: "15 mK Quantum Dilution Chandelier",
        title: "5 Gold-Plated Copper Tiers & 36 RF Coax Loops",
        summary:
          "Photorealistic gold cryogenic chandelier with five OFHC copper plates, semi-rigid coaxial RF harnesses, attenuators, thermal pulse glow, and retractable vacuum shield.",
        craftNote: "Retractable vacuum can · Gold RF looms · Live 15 mK thermal",
        cta: "Enter Monolith Cryo",
        paletteAccent: "#3DB8FF",
        paletteBg: "#060A12",
      },
      {
        slug: "kronos",
        volume: 4,
        romanIndex: "XII",
        brand: "Kronos Robotics",
        discipline: "6-Axis Precision Titanium Robotic Arm",
        title: "Harmonic Ceramic Joints & Coaxial Laser Metrology",
        summary:
          "Hierarchical 6-DOF industrial manipulator with articulated shoulder, elbow, wrist, three-finger servo gripper, flex conduit, and live laser scanning programs.",
        craftNote: "True 6-DOF hierarchy · Servo gripper · Live laser scanner",
        cta: "Enter Kronos Robotics",
        paletteAccent: "#2DD4BF",
        paletteBg: "#0A0D12",
      },
      {
        slug: "aura-glass",
        volume: 5,
        romanIndex: "XIII",
        brand: "Aura Glass",
        discipline: "Daylight Glassmorphism · Spatial OS",
        title: "Frosted Pearl Panes over Live 3D Prisms",
        summary:
          "Bright optical glassmorphism workspace with live blur/clarity switcher, spatial widgets, AAA daylight ink contrast, and real-time refracting 3D prisms behind panes.",
        craftNote: "Daylight frosted glass · 3 clarity modes · Live 3D prisms",
        cta: "Enter Aura Glass",
        paletteAccent: "#5B8CFF",
        paletteBg: "#EEF2F8",
      },
      {
        slug: "lumen-vault",
        volume: 5,
        romanIndex: "XIV",
        brand: "Lumen Vault",
        discipline: "Smoked Glassmorphism · Private Treasury",
        title: "Obsidian Emerald Glass & 3D Tilting Vault Card",
        summary:
          "Institutional wealth experience with cursor-tilting frosted glass card, liquid emerald WebGL backdrop, and interactive multi-asset treasury yield allocator.",
        craftNote: "3D tilting glass card · Live yield allocator · Smoked obsidian",
        cta: "Enter Lumen Vault",
        paletteAccent: "#10B981",
        paletteBg: "#060A10",
      },
      {
        slug: "velvet-cloud",
        volume: 5,
        romanIndex: "XV",
        brand: "Velvet Cloud",
        discipline: "Dichroic Glassmorphism · Neural Cinema",
        title: "Sunset Prism Glass & AI Director Studio",
        summary:
          "Spatial AI film engine layered in warm dichroic glass panes over rotating iridescent WebGL glass toruses with live optical lens and mood spectrum controls.",
        craftNote: "Dichroic prism glass · 3 live spectrums · Director deck",
        cta: "Enter Velvet Cloud",
        paletteAccent: "#F472B6",
        paletteBg: "#0D0814",
      },
      {
        slug: "valkyrie",
        volume: 6,
        romanIndex: "XVI",
        brand: "Valkyrie Zero",
        discipline: "Sci-Fi Mecha Action Game",
        title: "Orbital Warframe Hangar & Fresnel Hex Shield",
        summary:
          "AAA mecha launch site featuring articulated shoulder railguns, GLSL Fresnel energy dome, trauma camera shake & hit-stop salvo test, and live loadout telemetry.",
        craftNote: "Fresnel shield shader · Trauma shake & hit-stop · Tactical HUD",
        cta: "Enter Valkyrie Zero",
        paletteAccent: "#F59E0B",
        paletteBg: "#070B11",
      },
      {
        slug: "emberfall",
        volume: 6,
        romanIndex: "XVII",
        brand: "Emberfall",
        discipline: "Dark Fantasy Action-RPG",
        title: "Runic Basalt Greatsword & Cinder Crown Shrine",
        summary:
          "Soulslike dark fantasy showcase with molten GLSL rune blade, levitating iron crown, rising ember sparks, live relic infusions, and playable RPG class selector.",
        craftNote: "Molten rune shader · Forge hit-stop · RPG class sheet",
        cta: "Enter Emberfall",
        paletteAccent: "#F97316",
        paletteBg: "#0C0706",
      },
      {
        slug: "driftline",
        volume: 6,
        romanIndex: "XVIII",
        brand: "Driftline 2099",
        discipline: "Cyberpunk Arcade Racer",
        title: "AG-99 Anti-Gravity Interceptor & Neon Highway",
        summary:
          "High-velocity synthwave arcade racer with endless scrolling GLSL neon grid, live plasma nitro overdrive (1,420 km/h) with FOV punch, and circuit switcher.",
        craftNote: "Scrolling GLSL highway · Nitro FOV punch · 3 neon circuits",
        cta: "Enter Driftline 2099",
        paletteAccent: "#06B6D4",
        paletteBg: "#060412",
      },
      ...buildStudioEditionCards("en", VOLUME_SEVEN_SLUGS, 7),
      ...buildStudioEditionCards("en", VOLUME_EIGHT_SLUGS, 8),
      ...buildInspiredCards("en"),
      ...buildFlagshipCards("en"),
      ...buildMasterpieceCards("en"),
      ...buildVanguardCards("en"),
      ...buildExperimentalCards("en"),
      ...buildPremierCards("en"),
      ...buildEasternWave1Cards("en"),
      ...buildEasternWave2Cards("en"),
    ],
    colophonLeft: "Real-time Three.js & custom GLSL · Procedural PBR materials",
    colophonRight: "Native RTL & LTR typography across Persian, English, and Arabic",
    reduceMotionNote: "Calm camera motion active per system preference",
  },
  ar: {
    metaTitle: "الثلاثية السينمائية ثلاثية الأبعاد | قصر النور · نيريد · ثريا",
    metaDescription:
      "ثلاث تجارب ويب سينمائية ثلاثية الأبعاد بثلاث لغات في عمارة الضوء واليخوت الكهربائية المجنّحة والعطور الفاخرة.",
    studioName: "أتيليه الثلاثية",
    backToGallery: "العودة للمعرض",
    interactiveHint: "حرّك المؤشر أو مرّر لتوجيه الكاميرا",
    scrollHint: "مرّر للتنقل بين المشاهد",
    heroTitle: "مئة وأربعة عشر قالباً ثلاثي اللغات — ٢٠ فائزاً من أوروبا الشرقية Awwwards 2026 و٩٤ عالماً تفاعلياً",
    heroSubtitle:
      "مجموعة من ١١٤ صفحة هبوط تتصدرها ٢٠ تحفة مستوحاة ومطوّرة من فائزي Awwwards أوروبا الشرقية (أكتوبر–ديسمبر ٢٠٢٦) بمحرّكات Three.js ومظلّلات GLSL وفيزياء كلادني الصوتية.",
    volumeOneTitle: "المجموعة الأولى · الضوء والبحر والكيمياء",
    volumeTwoTitle: "المجموعة الثانية · الصوت والريح والمحيط الحيوي",
    volumeThreeTitle: "المجموعة الثالثة · الواقعية الاستوديوية والهندسة الميكانيكية",
    volumeFourTitle: "المجموعة الرابعة · بيانو الحفلات، ثريا الكوانتم وذراع الروبوت",
    volumeFiveTitle: "المجموعة الخامسة · Glassmorphism بصري (النهاري، المدخّن والطيفي)",
    volumeSixTitle: "المجموعة السادسة · أسلوب ألعاب AAA (ميكا، فانتازيا مظلمة وسباق نيون)",
    volumeSevenTitle: "المجموعة السابعة · ١٠ قوالب GLB/PBR واقعية",
    volumeEightTitle: "المجموعة الثامنة · ١٠ قوالب متاحف وأتيليه GLB/PBR",
    volumeNineTitle: "المجموعة التاسعة · ١٠ أفكار من Dribbble وAwwwards وYouTube",
    volumeTenTitle: "المجموعة العاشرة · ٦ أعمال غرافيكية رائدة من Dribbble وAwwwards SOTD",
    volumeElevenTitle: "المجموعة الحادية عشرة · ١٠ تحف قطاعية (العقارات، الهايبركار، ميشلان، التوربيون، الطيران، عتاد AI، العطور، الأثاث، السينما والمنتجع)",
    volumeTwelveTitle: "المجموعة الثانية عشرة · ١٠ لوحات لونية وأساليب متنوعة",
    volumeThirteenTitle: "المجموعة الثالثة عشرة · ١٠ قوالب إبداعية وتجريبية متباينة",
    volumeFourteenTitle: "المجموعة الرابعة عشرة · ١٠ قوالب فائقة الفخامة والتنوع",
    volumeFifteenTitle: "المجموعة الخامسة عشرة (جديد · الموجة الأولى لأوروبا الشرقية · ٣ SOTD + ٧ HM) · بيسلاين، أربور، إيفيون لايدار، بامبوك ٣D، ميلون شيدر، جدار الفن، فالكيري، الفوانيس التسعة، مسرح نوكتورن ومولود من الكود",
    volumeSixteenTitle: "المجموعة السادسة عشرة (جديد · الموجة الثانية لأوروبا الشرقية · ٣ HM + ٧ مرشحين) · هامول أوربيتال، أويك، فيزياء كلادني، ميل سترايك، دوب بروتاليست، سيغنال لاب، تقويم ٢٤، براغ بيكسل، فوزيو كرايو وقصر الكود",
    worlds: [
      {
        slug: "qasr",
        volume: 1,
        romanIndex: "I",
        brand: "قصر النور",
        discipline: "عمارة الحجر والضوء",
        title: "جناح المقرنصات البارامتري وحوض المرآة",
        summary:
          "قبة صحراوية من حجر الترافرتين المصقول مع تحكم حي بزاوية الشمس وانعكاسات الماء وتبديل فوري للخامات الحجرية.",
        craftNote: "مظلّل انكسار الماء · زاوية شمس حية · دراسة الخامات",
        cta: "ادخل قصر النور",
        paletteAccent: "#D4A15A",
        paletteBg: "#1A140F",
      },
      {
        slug: "nereid",
        volume: 1,
        romanIndex: "II",
        brand: "نيريد",
        discipline: "هندسة اليخوت الكهربائية",
        title: "قارب هيدروفويل كربوني صامت",
        summary:
          "إبحار كهربائي خالٍ من الانبعاثات فوق أمواج محيطية حيّة، مع تبديل فوري لوضع التحليق فوق الأجنحة المائية.",
        craftNote: "مظلّل أمواج المحيط · تحليق مائي حي · حاسبة المدى",
        cta: "ادخل نيريد",
        paletteAccent: "#38D9C0",
        paletteBg: "#06101C",
      },
      {
        slug: "soraia",
        volume: 1,
        romanIndex: "III",
        brand: "ثريا أتيليه",
        discipline: "العطور الرفيعة وكيمياء النبات",
        title: "قارورة الكريستال للزعفران والورد واللبان",
        summary:
          "زجاج كريستالي بانكسار ضوئي فيزيائي، ورفع الغطاء المغناطيسي مع التمرير، وتبديل حي لثلاث خلاصات مع نقش شخصي.",
        craftNote: "كريستال فيزيائي · سائل حي GLSL · نقش فوري للوحة",
        cta: "ادخل ثريا أتيليه",
        paletteAccent: "#E39A3B",
        paletteBg: "#130B12",
      },
      {
        slug: "aurum",
        volume: 2,
        romanIndex: "IV",
        brand: "أوروم أكوستيكا",
        discipline: "الصوت التماثلي المرجعي والصمامات",
        title: "مشغّل أسطوانات نحاسي معلق وصمامات 300B",
        summary:
          "قرص نحاسي بوزن 18.4 كغ مع ذراع كربونية متحركة، صمامات متوهّجة من الفئة A، موجات هارمونية حية وتوليف صوتي اختياري.",
        craftNote: "ذراع كربونية حية · صمامات 300B · توليف Web Audio",
        cta: "ادخل أوروم أكوستيكا",
        paletteAccent: "#E0B46A",
        paletteBg: "#14110E",
      },
      {
        slug: "kineta",
        volume: 2,
        romanIndex: "V",
        brand: "كينيتا إيفو",
        discipline: "هايبر-جي تي كهربائية ونفق رياح",
        title: "كوبيه كربونية في نفق رياح حي",
        summary:
          "سيارة كهربائية بقوة 1,280 حصاناً مع خطوط تدفق هواء GLSL حية وجناح خلفي نشط وتبديل فوري لطلاء السيراميك.",
        craftNote: "خطوط نفق الرياح · جناح خلفي نشط · محاكي القوة السفلية",
        cta: "ادخل كينيتا إيفو",
        paletteAccent: "#FF453A",
        paletteBg: "#0D1016",
      },
      {
        slug: "verdant",
        volume: 2,
        romanIndex: "VI",
        brand: "فيردانت بايوم",
        discipline: "العمارة النباتية الحية",
        title: "محيط حيوي جيوديسي من النحاس والبلور",
        summary:
          "قبة زجاجية حرة الامتداد تحتضن شجرة حيوية متمايلة، ثلاثة مناخات مصغّرة حية وضباب ندى متوهّج.",
        craftNote: "قبة نحاسية جيوديسية · مناخات حية · ضباب مضيء",
        cta: "ادخل فيردانت بايوم",
        paletteAccent: "#43D18E",
        paletteBg: "#081713",
      },
      {
        slug: "valdoro",
        volume: 3,
        romanIndex: "VII",
        brand: "فالدورو",
        discipline: "آلة إسبريسو فاخرة بذراع",
        title: "كروم مرآتي E61 وعدّادات ضغط حيّة وتدفّق كريما",
        summary:
          "نموذج صناعي متعدد القطع بذراع ميكانيكية متحركة، عدّادات 9 بار حيّة، مقبض جوز إيطالي وتدفّق إسبريسو حقيقي داخل كوب بلوري.",
        craftNote: "إضاءة استوديو HDRI · عدّادات ضغط حيّة · تدفّق كريما وبخار",
        cta: "ادخل فالدورو",
        paletteAccent: "#D99F54",
        paletteBg: "#0D0B0A",
      },
      {
        slug: "kaze",
        volume: 3,
        romanIndex: "VIII",
        brand: "كازي أيرو",
        discipline: "محرك توربوفن فوق صوتي",
        title: "24 شفرة تيتانيوم ومقطع هندسي حي وفوهة متغيرة",
        summary:
          "محرك نفاث من التيتانيوم بـ 24 شفرة ملتوية، غلاف كربوني يفتح كمقطع هندسي حي، 18 بتلة فوهة متحركة ولهب صدمات ماسي.",
        craftNote: "مقطع هندسي حي · 24 شفرة تيتانيوم · لهب بلازما GLSL",
        cta: "ادخل كازي أيرو",
        paletteAccent: "#4DA6FF",
        paletteBg: "#080B10",
      },
      {
        slug: "celestia",
        volume: 3,
        romanIndex: "IX",
        brand: "سيليستيا الإسطرلاب",
        discipline: "مجسّم أفلاك ميكانيكي وذات الحلق",
        title: "5 حلقات نحاس منقوشة وتروس فلكية متشابكة",
        summary:
          "كرة ذات حلق ميكانيكية مستوحاة من مرصد مراغة والساعات المعقّدة؛ حلقات مدرّجة وتروس مفرّغة متشابكة وكواكب من اللازورد.",
        craftNote: "تروس CAD حقيقية · حلقات منقوشة · اصطفاف الاعتدال",
        cta: "ادخل سيليستيا",
        paletteAccent: "#DFB262",
        paletteBg: "#070912",
      },
      {
        slug: "sonata",
        volume: 4,
        romanIndex: "X",
        brand: "سوناتا إمبريال",
        discipline: "بيانو الحفلات الكبير",
        title: "أبنوس مرآتي، قيثارة برونزية و88 مفتاحاً حياً",
        summary:
          "بيانو حفلات بغطاء مفصلي متحرك و48 وتراً مذهّباً وثلاث دواسات نحاسية وحركة عزف حية عبر المفاتيح الثمانية والثمانين.",
        craftNote: "غطاء مفصلي حي · 88 مفتاحاً متحركاً · طلاء مرآتي HDRI",
        cta: "ادخل سوناتا إمبريال",
        paletteAccent: "#D8AC60",
        paletteBg: "#09080A",
      },
      {
        slug: "monolith",
        volume: 4,
        romanIndex: "XI",
        brand: "مونوليث كرايو",
        discipline: "ثريا التبريد الكوانتي 15mK",
        title: "5 ألواح ذهب عيار 24 و36 خط RF محوري",
        summary:
          "مبرّد كوانتي مطلي بالذهب بخمس طبقات نحاس وكابلات ميكروويف محورية ودرع فراغ تيتانيومي قابل للرفع وتدرّج حراري حي.",
        craftNote: "درع فراغ متحرك · خطوط RF ذهبية · نبض 15mK",
        cta: "ادخل مونوليث كرايو",
        paletteAccent: "#3DB8FF",
        paletteBg: "#060A12",
      },
      {
        slug: "kronos",
        volume: 4,
        romanIndex: "XII",
        brand: "كرونوس للروبوتات",
        discipline: "ذراع روبوتية سداسية المحاور",
        title: "مفاصل تيتانيوم وسيراميك وماسح ليزري",
        summary:
          "ذراع صناعية بحركة هرمية حقيقية لستة محاور وقابض ثلاثي الأصابع و3 برامج حركية ومسح ليزري فيروزي حي.",
        craftNote: "حركة هرمية 6-DOF · قابض سيرفو · مسح ليزري حي",
        cta: "ادخل كرونوس للروبوتات",
        paletteAccent: "#2DD4BF",
        paletteBg: "#0A0D12",
      },
      {
        slug: "aura-glass",
        volume: 5,
        romanIndex: "XIII",
        brand: "أورا غلاس",
        discipline: "Glassmorphism نهاري · نظام مكاني",
        title: "ألواح زجاج لؤلؤي فوق موشورات ثلاثية الأبعاد",
        summary:
          "واجهة زجاجية نهارية مشرقة مع تحكم حي بصفاء الزجاج وودجات مكانية وتباين قراءة AAA فوق موشورات WebGL حيّة.",
        craftNote: "زجاج لؤلؤي نهاري · 3 درجات صفاء · موشورات WebGL",
        cta: "ادخل أورا غلاس",
        paletteAccent: "#5B8CFF",
        paletteBg: "#EEF2F8",
      },
      {
        slug: "lumen-vault",
        volume: 5,
        romanIndex: "XIV",
        brand: "لومن فولت",
        discipline: "Glassmorphism مدخّن · خزينة رقمية",
        title: "زجاج أوبسيديان زمردي وبطاقة زجاجية مائلة",
        summary:
          "منصة إدارة ثروات ببطاقة زجاجية تتفاعل مع المؤشر وخلفية زمردية سائلة ومحاكي عائد خزينة حي.",
        craftNote: "بطاقة زجاجية ثلاثية الأبعاد · محاكي عائد · زجاج مدخّن",
        cta: "ادخل لومن فولت",
        paletteAccent: "#10B981",
        paletteBg: "#060A10",
      },
      {
        slug: "velvet-cloud",
        volume: 5,
        romanIndex: "XV",
        brand: "فيلفيت كلاود",
        discipline: "Glassmorphism طيفي · سينما عصبية",
        title: "زجاج غسق طيفي واستوديو إخراج AI",
        summary:
          "استوديو سينما عصبية بألواح زجاجية طيفية دافئة فوق حلقات زجاجية دوّارة مع تحكم فوري بالعدسة وطيف الإضاءة.",
        craftNote: "زجاج ثنائي الطيف · 3 أطياف حية · طاولة إخراج",
        cta: "ادخل فيلفيت كلاود",
        paletteAccent: "#F472B6",
        paletteBg: "#0D0814",
      },
      {
        slug: "valkyrie",
        volume: 6,
        romanIndex: "XVI",
        brand: "فالكيري زيرو",
        discipline: "لعبة أكشن ميكا · خيال علمي",
        title: "حظيرة الميكا المدارية ودرع فرسنل السداسي",
        summary:
          "موقع إطلاق لعبة أكشن ميكا بمدافع ريل-غان، وقبة طاقة GLSL، واختبار إطلاق مع اهتزاز Trauma وتجميد Hit-Stop ومؤشرات تجهيز حية.",
        craftNote: "مظلّل درع فرسنل · Hit-Stop واهتزاز · واجهة HUD تكتيكية",
        cta: "ادخل فالكيري زيرو",
        paletteAccent: "#F59E0B",
        paletteBg: "#070B11",
      },
      {
        slug: "emberfall",
        volume: 6,
        romanIndex: "XVII",
        brand: "إمبرفول",
        discipline: "لعبة فانتازيا مظلمة · Action-RPG",
        title: "محراب السيف الروني المصهور وتاج الرماد",
        summary:
          "تجربة Soulslike فانتازية بسيف روني متوهج وتاج حديدي معلّق وشرارات جمر متصاعدة مع 3 سحر للنصل واختيار فئة المقاتل.",
        craftNote: "مظلّل الرون المصهور · شرارات جمر · ورقة فئات RPG",
        cta: "ادخل إمبرفول",
        paletteAccent: "#F97316",
        paletteBg: "#0C0706",
      },
      {
        slug: "driftline",
        volume: 6,
        romanIndex: "XVIII",
        brand: "دريفت لاين 2099",
        discipline: "لعبة سباق آركيد · سايبرنك",
        title: "مركبة مضادة للجاذبية فوق طريق النيون اللانهائي",
        summary:
          "سباق آركيد فائق السرعة فوق طريق GLSL نيون متدفق مع بوست نيترو فوري (1,420 كم/س) وتبديل فوري للحلبات ولوحة صدارة.",
        craftNote: "طريق GLSL لانهائي · نيترو مع تمدد FOV · 3 حلبات نيون",
        cta: "ادخل دريفت لاين 2099",
        paletteAccent: "#06B6D4",
        paletteBg: "#060412",
      },
      ...buildStudioEditionCards("ar", VOLUME_SEVEN_SLUGS, 7),
      ...buildStudioEditionCards("ar", VOLUME_EIGHT_SLUGS, 8),
      ...buildInspiredCards("ar"),
      ...buildFlagshipCards("ar"),
      ...buildMasterpieceCards("ar"),
      ...buildVanguardCards("ar"),
      ...buildExperimentalCards("ar"),
      ...buildPremierCards("ar"),
      ...buildEasternWave1Cards("ar"),
      ...buildEasternWave2Cards("ar"),
    ],
    colophonLeft: "تصيير Three.js حيّ ومظللات GLSL وخامات إجرائية كاملة",
    colophonRight: "خطوط أصيلة للغة العربية والفارسية والإنجليزية باتجاه طبيعي",
    reduceMotionNote: "الحركة الهادئة مفعّلة وفق تفضيلات النظام",
  },
};
