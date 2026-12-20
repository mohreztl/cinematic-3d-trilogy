import type { Locale } from "./types";

export type GlassClarityId = "pearl" | "crystal" | "mist";

export interface AuraGlassDictionary {
  brand: string;
  tagline: string;
  hero: {
    headline: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
  };
  clarityLabel: string;
  clarities: Record<GlassClarityId, string>;
  widgets: {
    focusTitle: string;
    focusStatus: string;
    focusDuration: string;
    ambientTitle: string;
    ambientValue: string;
    spatialTitle: string;
    spatialNote: string;
    calendarTitle: string;
    calendarEvents: { time: string; label: string }[];
  };
  featuresHeading: string;
  features: { title: string; metric: string; body: string }[];
  pricingHeading: string;
  pricingLead: string;
  tiers: { name: string; price: string; note: string; items: string[]; cta: string; highlighted?: boolean }[];
  waitlist: {
    heading: string;
    body: string;
    placeholder: string;
    submit: string;
    confirmed: string;
    validationError: string;
  };
}

export const AURA_GLASS_CONTENT: Record<Locale, AuraGlassDictionary> = {
  fa: {
    brand: "آئورا گلس",
    tagline: "سیستم‌عامل فضایی · شیشهٔ اپتیکال روز",
    hero: {
      headline: "رابط کاربری که از نور، عمق و شیشهٔ مات ساخته شده است",
      lead: "آئورا گلس محیط کاری فضایی شما را در لایه‌های شیشهٔ مرواریدی شفاف با شکست نور زنده سازمان می‌دهد؛ بدون شلوغی پنجره‌ها، با خوانایی بی‌نقص در نور روز.",
      primaryCta: "دریافت نسخهٔ دسترسی زودهنگام",
      secondaryCta: "آزمایش لایه‌های شیشه",
    },
    clarityLabel: "شفافیت شیشه",
    clarities: {
      pearl: "مرواریدی مات",
      crystal: "کریستال شفاف",
      mist: "مه روشن",
    },
    widgets: {
      focusTitle: "جلسهٔ تمرکز عمیق",
      focusStatus: "اعلان‌ها معلق",
      focusDuration: "۴۲:۰۰",
      ambientTitle: "نور محیطی اتاق",
      ambientValue: "۵۲۰۰K · طبیعی",
      spatialTitle: "صدای فضایی ۳۶۰°",
      spatialNote: "نویز باران آرام · کالیبره‌شده با عمق پنجره",
      calendarTitle: "برنامهٔ امروز",
      calendarEvents: [
        { time: "۱۰:۳۰", label: "بازبینی طراحی فضایی" },
        { time: "۱۳:۰۰", label: "ارائهٔ سیستم دیزاین سه‌زبانه" },
        { time: "۱۶:۱۵", label: "تست رندر WebGL روی موبایل" },
      ],
    },
    featuresHeading: "سه اصل شیشه‌مورفیسم اپتیکال در آئورا",
    features: [
      {
        title: "شکست نور واقعی در پس‌زمینه",
        metric: "24px Blur · 180% Sat",
        body: "منشورهای سه‌بعدی زنده پشت کارت‌های شیشه‌ای حرکت می‌کنند تا عمق واقعی فضا هنگام اسکرول حس شود.",
      },
      {
        title: "کنتراست نوشتاری بالای ۱۰ به ۱",
        metric: "WCAG AAA",
        body: "جوهر سرمه‌ای تیره روی شیشهٔ مرواریدی روشن، خوانایی دقیق را در هر زاویهٔ نور حفظ می‌کند.",
      },
      {
        title: "لبه‌های نوری یک‌پیکسلی",
        metric: "Specular Rim",
        body: "درخشش ظریف لبهٔ بالایی هر پنل، حس ضخامت واقعی ورق شیشهٔ تراش‌خورده را منتقل می‌کند.",
      },
    ],
    pricingHeading: "اشتراک‌های ساده برای استودیوها و تیم‌های محصول",
    pricingLead: "همهٔ پلن‌ها با پشتیبانی بومی راست‌به‌چپ، فونت‌های کامل و شیدرهای تعاملی عرضه می‌شوند.",
    tiers: [
      {
        name: "فردی",
        price: "رایگان",
        note: "برای طراحان و توسعه‌دهندگان مستقل",
        items: ["فضای کاری فضایی نامحدود", "۳ حالت شفافیت شیشه", "همگام‌سازی فوری تقویم و تمرکز"],
        cta: "شروع رایگان",
      },
      {
        name: "استودیو پرو",
        price: "۲۹ دلار / ماه",
        note: "برای تیم‌های طراحی و معماری محصول",
        items: ["همکاری زنده روی بوم شیشه‌ای", "کتابخانهٔ کامل کامپوننت‌های اپتیکال", "پشتیبانی سه‌زبانه فارسی، انگلیسی و عربی"],
        cta: "انتخاب استودیو پرو",
        highlighted: true,
      },
    ],
    waitlist: {
      heading: "عضویت در موج نخست انتشار آئورا گلس",
      body: "ایمیل خود را ثبت کنید تا دعوت‌نامهٔ نصب دسکتاپ و نسخهٔ وب فضایی برایتان ارسال شود.",
      placeholder: "you@studio.design",
      submit: "ثبت دعوت‌نامه",
      confirmed: "ایمیل شما در فهرست اولویت آئورا گلس ثبت شد.",
      validationError: "لطفاً یک ایمیل معتبر وارد کنید.",
    },
  },
  en: {
    brand: "Aura Glass",
    tagline: "Spatial OS · Daylight Optical Glass",
    hero: {
      headline: "An interface sculpted from daylight, depth, and frosted glass",
      lead: "Aura Glass organizes your spatial workspace across layered pearlescent glass panes with live optical refraction—eliminating chrome clutter while preserving crisp legibility.",
      primaryCta: "Request early access",
      secondaryCta: "Test glass clarity",
    },
    clarityLabel: "Glass clarity",
    clarities: {
      pearl: "Frosted Pearl",
      crystal: "Clear Crystal",
      mist: "Bright Mist",
    },
    widgets: {
      focusTitle: "Deep Focus Session",
      focusStatus: "Notifications silenced",
      focusDuration: "42:00",
      ambientTitle: "Room Luminance",
      ambientValue: "5200K · Daylight",
      spatialTitle: "360° Spatial Audio",
      spatialNote: "Soft rain texture · calibrated to pane depth",
      calendarTitle: "Today's Rhythm",
      calendarEvents: [
        { time: "10:30", label: "Spatial UI architecture review" },
        { time: "13:00", label: "Trilingual typography critique" },
        { time: "16:15", label: "WebGL mobile framerate audit" },
      ],
    },
    featuresHeading: "Three principles of optical glassmorphism in Aura",
    features: [
      {
        title: "Real refractive depth behind every pane",
        metric: "24px Blur · 180% Sat",
        body: "Live 3D glass prisms and silk light ribbons drift behind frosted layers so surfaces feel physically suspended.",
      },
      {
        title: "Effortless AAA daylight legibility",
        metric: "10.4 : 1 Contrast",
        body: "Deep slate ink over luminous pearl acrylic preserves crisp readability without dark heavy overlays.",
      },
      {
        title: "Micro-beveled specular glass rims",
        metric: "1px Specular Rim",
        body: "Directional top-edge highlights convey tactile glass thickness and quiet hierarchy.",
      },
    ],
    pricingHeading: "Transparent tiers for independent makers and studios",
    pricingLead: "Every plan includes full RTL/LTR layout parity, live refractive backdrops, and workspace sync.",
    tiers: [
      {
        name: "Solo",
        price: "Free",
        note: "For independent designers & engineers",
        items: ["Unlimited spatial glass canvases", "3 live optical clarity presets", "Focus timer & ambient audio deck"],
        cta: "Start free",
      },
      {
        name: "Studio Pro",
        price: "$29 / mo",
        note: "For product teams shipping spatial apps",
        items: ["Multiplayer shared glass canvases", "Full optical token & shader library", "Native Persian, English & Arabic parity"],
        cta: "Choose Studio Pro",
        highlighted: true,
      },
    ],
    waitlist: {
      heading: "Join the first wave of Aura Glass",
      body: "Leave your email to receive desktop and spatial-web invitations as seats open.",
      placeholder: "you@studio.design",
      submit: "Request invite",
      confirmed: "You are on the priority list for Aura Glass.",
      validationError: "Please enter a valid email address.",
    },
  },
  ar: {
    brand: "أورا غلاس",
    tagline: "نظام مكاني · زجاج بصري نهاري",
    hero: {
      headline: "واجهة مصوغة من ضوء النهار والعمق والزجاج المصقول",
      lead: "تنظّم أورا غلاس مساحة عملك المكانية عبر طبقات زجاج لؤلؤي شفاف بانكسار ضوئي حيّ، لتزيل الفوضى البصرية مع وضوح قراءة فائق.",
      primaryCta: "اطلب الوصول المبكر",
      secondaryCta: "اختبر شفافية الزجاج",
    },
    clarityLabel: "صفاء الزجاج",
    clarities: {
      pearl: "لؤلؤي مطفي",
      crystal: "كريستال صافٍ",
      mist: "ضباب مشرق",
    },
    widgets: {
      focusTitle: "جلسة تركيز عميق",
      focusStatus: "الإشعارات صامتة",
      focusDuration: "42:00",
      ambientTitle: "إضاءة الغرفة",
      ambientValue: "5200K · ضوء نهاري",
      spatialTitle: "صوت مكاني 360°",
      spatialNote: "همس مطر هادئ · مضبوط على عمق النوافذ",
      calendarTitle: "إيقاع اليوم",
      calendarEvents: [
        { time: "10:30", label: "مراجعة معمارية الواجهة المكانية" },
        { time: "13:00", label: "جلسة خطوط عربية وفارسية وإنجليزية" },
        { time: "16:15", label: "اختبار سلاسة WebGL على الهاتف" },
      ],
    },
    featuresHeading: "ثلاث ركائز لتصميم الزجاج البصري في أورا",
    features: [
      {
        title: "عمق انكساري حي خلف كل لوحة",
        metric: "24px Blur · 180% Sat",
        body: "تتحرك موشورات ثلاثية الأبعاد خلف البطاقات الزجاجية لتمنحك إحساساً ملموساً بالطبقات والعمق.",
      },
      {
        title: "وضوح قراءة بمعيار AAA في ضوء النهار",
        metric: "10.4 : 1 تباين",
        body: "حبر أردوازي داكن فوق زجاج لؤلؤي مشرق يضمن راحة العين في كل جلسة عمل.",
      },
      {
        title: "حواف ضوئية مصقولة بدقة بكسل واحد",
        metric: "حافة لامعة 1px",
        body: "إضاءة علوية دقيقة تُظهر سماكة اللوح الزجاجي وتدرّج الأهمية بهدوء.",
      },
    ],
    pricingHeading: "باقات واضحة للمستقلين واستوديوهات التصميم",
    pricingLead: "تشمل جميع الباقات دعماً أصيلاً للاتجاهين RTL وLTR وخلفيات زجاجية حيّة.",
    tiers: [
      {
        name: "فردي",
        price: "مجاناً",
        note: "للمصممين والمطورين المستقلين",
        items: ["مساحات زجاجية غير محدودة", "3 أوضاع شفافية حيّة", "مؤقّت تركيز ولوحة صوت مكاني"],
        cta: "ابدأ مجاناً",
      },
      {
        name: "استوديو برو",
        price: "29$ / شهرياً",
        note: "لفرق المنتجات والتصميم المكاني",
        items: ["عمل جماعي مباشر على الألواح", "مكتبة رموز ومظللات زجاجية كاملة", "توافق كامل للعربية والفارسية والإنجليزية"],
        cta: "اختر استوديو برو",
        highlighted: true,
      },
    ],
    waitlist: {
      heading: "انضم إلى الدفعة الأولى من أورا غلاس",
      body: "أدخل بريدك الإلكتروني لتصلك دعوة تجربة النسخة المكتبية والويب المكاني.",
      placeholder: "you@studio.design",
      submit: "اطلب الدعوة",
      confirmed: "تم تسجيل بريدك بنجاح في قائمة الأولوية.",
      validationError: "يرجى إدخال بريد إلكتروني صحيح.",
    },
  },
};
