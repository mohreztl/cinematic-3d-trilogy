import type { Locale } from "./types";

export type CircuitThemeId = "neotokyo" | "miami" | "acid";

export interface DriftlineDictionary {
  brand: string;
  tagline: string;
  hero: {
    headline: string;
    lead: string;
    primaryCta: string;
    nitroCta: string;
    nitroActiveLabel: string;
  };
  hud: {
    circuitLabel: string;
    circuits: Record<CircuitThemeId, string>;
    speedUnit: string;
    nitroLabel: string;
    lapLabel: string;
    reduceShake: string;
    sfxToggle: string;
  };
  telemetry: {
    heading: string;
    body: string;
    records: { rank: string; driver: string; circuit: string; time: string; craft: string }[];
  };
  craftHeading: string;
  craftSpecs: { tag: string; title: string; body: string }[];
  pass: {
    heading: string;
    body: string;
    placeholder: string;
    submit: string;
    confirmed: string;
    validationError: string;
  };
}

export const DRIFTLINE_CONTENT: Record<Locale, DriftlineDictionary> = {
  fa: {
    brand: "دریفت‌لاین ۲۰۹۹",
    tagline: "مسابقهٔ آرکید ضدگرانش · بزرگراه نئونی",
    hero: {
      headline: "با سرعت ۱۴۲۰ کیلومتر بر ساعت روی بزرگراه نئونیِ بی‌انتها پرواز کن",
      lead: "دریفت‌لاین ۲۰۹۹ یک بازی مسابقه‌ای آرکید با سفینه‌های ضدگرانش، دریفت مغناطیسی در پیچ‌های ۹۰ درجه، بوست نیتروی پلاسمایی و موسیقی سینث‌ویو زنده است.",
      primaryCta: "دریافت پاس دسترسی زودهنگام",
      nitroCta: "تزریق نیترو بوست",
      nitroActiveLabel: "نیترو فعال · 1,420 KM/H",
    },
    hud: {
      circuitLabel: "پیست نئونی",
      circuits: {
        neotokyo: "نئوتوکیو سایان",
        miami: "غروب میامی",
        acid: "زیرزمین اسید",
      },
      speedUnit: "KM/H",
      nitroLabel: "ذخیرهٔ نیترو",
      lapLabel: "بهترین دور",
      reduceShake: "کاهش لرزش",
      sfxToggle: "صدای توربین",
    },
    telemetry: {
      heading: "جدول رکوردداران جهانی پیست‌های ضدگرانش",
      body: "زمان‌های رسمی فصل آزمایشی؛ با تغییر پیست در پایین صفحه، نورپردازی بزرگراه سه‌بعدی و دروازه‌های سرعت را زنده تغییر دهید.",
      records: [
        { rank: "#01", driver: "KAIRO-X", circuit: "نئوتوکیو سایان", time: "01:14.082", craft: "AG-99 APEX" },
        { rank: "#02", driver: "SARA_V", circuit: "غروب میامی", time: "01:14.419", craft: "AG-99 PULSE" },
        { rank: "#03", driver: "TARIQ-99", circuit: "زیرزمین اسید", time: "01:14.895", craft: "AG-99 VIPER" },
      ],
    },
    craftHeading: "مهندسیِ سفینهٔ مسابقه‌ای AG-99 Interceptor",
    craftSpecs: [
      {
        tag: "MAG-DRIFT",
        title: "دریفت مغناطیسی در پیچ‌های عمودی",
        body: "کویل‌های زیربدنه روی ریل انرژی قفل می‌شوند تا در سرعت بالای ۱۰۰۰ کیلومتر بدون افت شتاب دریفت بکشید.",
      },
      {
        tag: "PLASMA NITRO",
        title: "تزریق دوگانهٔ پلاسمای نیترو",
        body: "پر کردن نوار نیترو از طریق دریفت‌های دقیق و آزادسازی انفجاری در مسیرهای مستقیم برای سبقت لحظهٔ آخر.",
      },
      {
        tag: "120 FPS ARCADE",
        title: "گیم‌پلی ۱۲۰ فریم با رقابت آنلاین ۳۲ نفره",
        body: "مسابقات هم‌زمان کراس‌پلی با لابی فوری، حالت Time Attack و شبح رکورد جهانی روی مسیر.",
      },
    ],
    pass: {
      heading: "دریافت پاس آرکید فصل صفر دریفت‌لاین ۲۰۹۹",
      body: "ایمیل خود را وارد کنید تا کد ورود به تست آنلاین و اسکین اختصاصی نئون را دریافت کنید.",
      placeholder: "racer@driftline2099.gg",
      submit: "دریافت پاس مسابقه",
      confirmed: "پاس فصل صفر دریفت‌لاین ۲۰۹۹ برای ایمیل شما رزرو شد.",
      validationError: "لطفاً یک ایمیل معتبر وارد کنید.",
    },
  },
  en: {
    brand: "Driftline 2099",
    tagline: "Anti-Gravity Arcade Racer · Neon Highway",
    hero: {
      headline: "Carve neon skylines at 1,420 km/h in zero-friction anti-gravity combat",
      lead: "Driftline 2099 fuses razor-tight magnetic cornering, explosive twin-cone plasma nitro, and endless synthwave megacity circuits built for pure 120 fps arcade speed.",
      primaryCta: "Claim Early Access pass",
      nitroCta: "Ignite nitro boost",
      nitroActiveLabel: "NITRO ENGAGED · 1,420 KM/H",
    },
    hud: {
      circuitLabel: "Neon circuit",
      circuits: {
        neotokyo: "Neo-Tokyo Cyan",
        miami: "Miami Sunset",
        acid: "Acid Underground",
      },
      speedUnit: "KM/H",
      nitroLabel: "Nitro reserve",
      lapLabel: "Best split",
      reduceShake: "Reduce shake",
      sfxToggle: "Turbine SFX",
    },
    telemetry: {
      heading: "Global anti-gravity circuit leaderboard",
      body: "Verified Season Zero time-attack ghosts. Switch neon circuits below to transform the scrolling GLSL highway and speed gates in real time.",
      records: [
        { rank: "#01", driver: "KAIRO-X", circuit: "Neo-Tokyo Cyan", time: "01:14.082", craft: "AG-99 APEX" },
        { rank: "#02", driver: "SARA_V", circuit: "Miami Sunset", time: "01:14.419", craft: "AG-99 PULSE" },
        { rank: "#03", driver: "TARIQ-99", circuit: "Acid Underground", time: "01:14.895", craft: "AG-99 VIPER" },
      ],
    },
    craftHeading: "Built around the AG-99 Interceptor chassis",
    craftSpecs: [
      {
        tag: "MAG-DRIFT",
        title: "Magnetic rail-lock cornering",
        body: "Undercarriage repulsor pads bite into glowing track conduits so you can drift 90° hairpins above Mach 1.",
      },
      {
        tag: "PLASMA NITRO",
        title: "Twin-nozzle overdrive surge",
        body: "Chain apex drifts to fill the nitro reserve, then trigger instant FOV warp punch on the final straight.",
      },
      {
        tag: "120 FPS ARCADE",
        title: "32-craft cross-play grid",
        body: "Zero-latency matchmaking, daily ghost trials, and live global split telemetry across PC and consoles.",
      },
    ],
    pass: {
      heading: "Claim your Driftline 2099 Season Zero pass",
      body: "Enter your email to unlock the closed arcade beta and an exclusive neon underglow chassis livery.",
      placeholder: "racer@driftline2099.gg",
      submit: "Claim arcade pass",
      confirmed: "Your Season Zero pass for Driftline 2099 is reserved.",
      validationError: "Please enter a valid email address.",
    },
  },
  ar: {
    brand: "دريفت لاين 2099",
    tagline: "سباق آركيد مضاد للجاذبية · طريق النيون",
    hero: {
      headline: "انطلق بسرعة 1,420 كيلومتراً فوق طرق النيون اللانهائية",
      lead: "تجمع دريفت لاين 2099 بين الانجراف المغناطيسي الدقيق، ونبضات نيترو البلازما المتفجرة، وحلبات سايبرنك سريعة مصممة لمتعة الآركيد بمعدل 120 إطاراً.",
      primaryCta: "احصل على تذكرة الوصول المبكر",
      nitroCta: "إشعال بوست النيترو",
      nitroActiveLabel: "نيترو نشط · 1,420 KM/H",
    },
    hud: {
      circuitLabel: "حلبة النيون",
      circuits: {
        neotokyo: "نيو-طوكيو سماوي",
        miami: "غروب ميامي",
        acid: "النفق الحمضي",
      },
      speedUnit: "KM/H",
      nitroLabel: "مخزون النيترو",
      lapLabel: "أفضل لفة",
      reduceShake: "تقليل الاهتزاز",
      sfxToggle: "صوت التوربين",
    },
    telemetry: {
      heading: "لوحة صدارة حلبات السباق العالمية",
      body: "أرقام قياسية موثّقة للموسم التمهيدي؛ بدّل الحلبة في الأسفل لتغيير إضاءة الطريق ثلاثي الأبعاد وبوابات السرعة فوراً.",
      records: [
        { rank: "#01", driver: "KAIRO-X", circuit: "نيو-طوكيو سماوي", time: "01:14.082", craft: "AG-99 APEX" },
        { rank: "#02", driver: "SARA_V", circuit: "غروب ميامي", time: "01:14.419", craft: "AG-99 PULSE" },
        { rank: "#03", driver: "TARIQ-99", circuit: "النفق الحمضي", time: "01:14.895", craft: "AG-99 VIPER" },
      ],
    },
    craftHeading: "هندسة مركبة السباق AG-99 Interceptor",
    craftSpecs: [
      {
        tag: "MAG-DRIFT",
        title: "انجراف مغناطيسي في المنعطفات الحادة",
        body: "تثبت ملفات الرفع السفلية المركبة فوق مسار الطاقة للانعطاف بسرعات تفوق الصوت دون فقدان التسارع.",
      },
      {
        tag: "PLASMA NITRO",
        title: "اندفاع نيترو بلازمي مزدوج",
        body: "اشحن خزان النيترو عبر الانجرافات المتتالية وأطلقه في المستقيم الأخير لتجاوز المنافسين.",
      },
      {
        tag: "120 FPS ARCADE",
        title: "سباق جماعي لـ 32 مركبة بمعدل 120 إطاراً",
        body: "لعب مشترك فوري وتحديات زمنية يومية مع عرض شبح الرقم القياسي العالمي مباشرة على الحلبة.",
      },
    ],
    pass: {
      heading: "احجز تذكرة الموسم التمهيدي لدريفت لاين 2099",
      body: "أدخل بريدك الإلكتروني لاستلام دعوة البيتا المفتوحة وتصميم إضاءة نيون حصري للمركبة.",
      placeholder: "racer@driftline2099.gg",
      submit: "احجز تذكرة السباق",
      confirmed: "تم حجز تذكرتك للموسم التمهيدي من دريفت لاين 2099 بنجاح.",
      validationError: "يرجى إدخال بريد إلكتروني صحيح.",
    },
  },
};
