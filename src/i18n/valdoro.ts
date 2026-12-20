import type { Locale } from "./types";

export type BrewStageId = "preinfusion" | "extract" | "steam";
export type ChassisFinishId = "chrome" | "obsidian" | "copper";

export interface ValdoroDictionary {
  brand: string;
  modelCode: string;
  chapters: { id: string; label: string }[];
  hero: {
    headline: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    specs: { label: string; value: string }[];
  };
  hud: {
    stageLabel: string;
    finishLabel: string;
    stages: Record<BrewStageId, string>;
    finishes: Record<ChassisFinishId, string>;
  };
  thermals: {
    heading: string;
    body: string;
    metrics: { label: string; value: string; note: string }[];
  };
  extraction: {
    heading: string;
    body: string;
    pressureLabel: string;
    tempLabel: string;
    flowLabel: string;
    stageNotes: Record<BrewStageId, { bar: string; temp: string; flow: string; note: string }>;
  };
  craft: {
    heading: string;
    body: string;
    finishes: Record<ChassisFinishId, { name: string; body: string; trim: string }>;
  };
  order: {
    heading: string;
    body: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    editionLabel: string;
    editions: string[];
    submit: string;
    confirmedTitle: string;
    confirmedBody: string;
    resetAction: string;
    validationError: string;
  };
}

export const VALDORO_CONTENT: Record<Locale, ValdoroDictionary> = {
  fa: {
    brand: "والدورو",
    modelCode: "VALDORO LEVA-IX",
    chapters: [
      { id: "valdoro-hero", label: "ماشین اهرمی" },
      { id: "valdoro-thermal", label: "هدگروپ و بویلر" },
      { id: "valdoro-brew", label: "پروفایل ۹ بار" },
      { id: "valdoro-craft", label: "کروم و گردو" },
      { id: "valdoro-order", label: "سفارش دست‌ساز" },
    ],
    hero: {
      headline: "فشارِ ۹ بار، تراش‌خورده در کرومِ آینه‌ای و چوبِ گردو",
      lead: "والدورو LEVA-IX یک ماشین اسپرسوساز اهرمی دو‌بویلر با هدگروپ برنجی یکپارچه، دو گیج آنالوگ مستقل و کنترل دمای PID با دقت ۰٫۱ درجه برای عصاره‌گیری کرمای مخملی است.",
      primaryCta: "ثبت سفارش دست‌ساز",
      secondaryCta: "تست عصاره‌گیری زنده",
      specs: [
        { label: "فشار عصاره‌گیری", value: "9.0 bar" },
        { label: "پایداری دما", value: "±0.1°C" },
        { label: "جرم هدگروپ برنجی", value: "۴٫۶ کیلوگرم" },
        { label: "بویلر بخار", value: "۲٫۴ لیتر" },
      ],
    },
    hud: {
      stageLabel: "مرحلهٔ عصاره‌گیری",
      finishLabel: "پوشش بدنه",
      stages: {
        preinfusion: "پیش‌خیساندن ۳ بار",
        extract: "عصاره‌گیری ۹ بار",
        steam: "بخار خشک",
      },
      finishes: {
        chrome: "کروم آینه‌ای",
        obsidian: "ابسیدین و برنج",
        copper: "مس دست‌کوب",
      },
    },
    thermals: {
      heading: "هدگروپ ترموسیفون برنجی و بویلرهای مستقل فولاد ضدزنگ",
      body: "چرخش مداوم آب داغ میان بویلر عصاره‌گیری و هدگروپ چهارونیم‌کیلویی، شوک حرارتی را هنگام اتصال پرتافیلتر حذف می‌کند و تلخی سوخته را از فنجان دور نگه می‌دارد.",
      metrics: [
        {
          label: "پرتافیلتر بدون کف (Naked)",
          value: "۵۸٫۵۵ میلی‌متر",
          detail: "",
          note: "تراش‌خورده از فولاد جراحی با دستهٔ خراطی‌شدهٔ چوب گردوی کهنه.",
        } as { label: string; value: string; note: string },
        {
          label: "گیج‌های دوگانهٔ فشار",
          value: "Boiler / Brew",
          note: "نمایش آنی فشار بویلر بخار و فشار لحظه‌ای روی کیک قهوه.",
        },
        {
          label: "لولهٔ بخار ضدداغی چهارسوراخه",
          value: "۱٫۳۵ bar",
          note: "میکروفوم ابریشمی در ۱۱ ثانیه بدون رقیق‌شدن شیر.",
        },
      ],
    },
    extraction: {
      heading: "عصاره‌گیری زنده — اهرم و عقربهٔ فشار را کنترل کنید",
      body: "مرحله را تغییر دهید تا اهرم مکانیکی، عقربهٔ گیج ۹ بار، ریزش شیرهٔ قهوه در لیوان دوجداره و بخار نازل به صورت زنده روی مدل سه‌بعدی اجرا شوند.",
      pressureLabel: "فشار گروه",
      tempLabel: "دمای آب",
      flowLabel: "نرخ جریان",
      stageNotes: {
        preinfusion: {
          bar: "3.0 bar",
          temp: "93.2°C",
          flow: "1.2 ml/s",
          note: "پیش‌خیساندن ملایم کیک قهوه برای حذف کانال‌زنی و آزادسازی عطرهای گُلی.",
        },
        extract: {
          bar: "9.0 bar",
          temp: "93.4°C",
          flow: "2.1 ml/s",
          note: "عصاره‌گیری کامل در ۹ بار با ریزش پیوستهٔ کرمای ببری درون فنجان بلورین.",
        },
        steam: {
          bar: "1.35 bar",
          temp: "126.0°C",
          flow: "Dry Steam",
          note: "تخلیهٔ بخار خشک پرفشار از نازل مفصلی برای بافت‌دهی ابریشمی شیر.",
        },
      },
    },
    craft: {
      heading: "فولاد صیقل‌خورده، برنج ماشین‌کاری‌شده و گردوی ایتالیایی",
      body: "تمام پنل‌های بدنه بدون پلاستیک و با اتصالات پیچی پنهان مونتاژ می‌شوند. روکش بدنه را مستقیماً روی دستگاه سه‌بعدی مقایسه کنید.",
      finishes: {
        chrome: {
          name: "فولاد ضدزنگ ۳۱۶ با صیقل آینه‌ای",
          body: "پنج مرحله پرداخت دستی تا شفافیت آینه",
          trim: "اهرم و دستهٔ چوب گردوی روغن‌کاری‌شده",
        },
        obsidian: {
          name: "مشکی ابسیدین مات با جزئیات برنج طلایی",
          body: "پوشش سرامیکی ضد اثر انگشت مقاوم به حرارت",
          trim: "شیر بخار و قاب گیج‌های برنج ماشین‌کاری‌شده",
        },
        copper: {
          name: "مس آتلیه‌ای گرم با سینی فولاد تیره",
          body: "ورق مس خالص با لاک محافظ ضدتیرگی",
          trim: "دسته‌های چوب گردوی دودی و پیچ‌های برنزی",
        },
      },
    },
    order: {
      heading: "ثبت سفارش مونتاژ فردی والدورو LEVA-IX",
      body: "هر دستگاه با شمارهٔ شاسی اختصاصی ظرف شش هفته در کارگاه ما مونتاژ، کالیبره و آزمایش فشار می‌شود.",
      nameLabel: "نام و نام خانوادگی",
      namePlaceholder: "مثلاً: پرهام شریفی",
      emailLabel: "پست الکترونیک",
      emailPlaceholder: "barista@domain.com",
      editionLabel: "نسخهٔ مورد نظر",
      editions: ["نسخهٔ خانگی پرچمدار (۲۲۰ ولت · مخزن داخلی)", "نسخهٔ اتصال مستقیم به آب شهری + فیلتر", "نسخهٔ کافهٔ تخصصی (پکیج کامل پرتافیلتر)"],
      submit: "ثبت درخواست ساخت اختصاصی",
      confirmedTitle: "درخواست سفارش والدورو ثبت شد",
      confirmedBody:
        "مشاور فنی والدورو ظرف ۲۴ ساعت مشخصات برق، فیلتراسیون آب و زمان تحویل کارگاهی را ارسال می‌کند.",
      resetAction: "تغییر مشخصات سفارش",
      validationError: "لطفاً نام و ایمیل معتبر خود را وارد کنید.",
    },
  },
  en: {
    brand: "Caffè Valdoro",
    modelCode: "VALDORO LEVA-IX",
    chapters: [
      { id: "valdoro-hero", label: "Lever Flagship" },
      { id: "valdoro-thermal", label: "Thermal Core" },
      { id: "valdoro-brew", label: "9-Bar Profile" },
      { id: "valdoro-craft", label: "Chrome & Walnut" },
      { id: "valdoro-order", label: "Commission" },
    ],
    hero: {
      headline: "Nine bars of pressure machined in mirror steel and walnut",
      lead: "The Valdoro LEVA-IX pairs a 4.6 kg solid brass thermosyphon grouphead, dual PID stainless boilers, and twin analog manometers for tactile espresso extraction.",
      primaryCta: "Commission your machine",
      secondaryCta: "Trigger live 9-bar shot",
      specs: [
        { label: "Brew pressure", value: "9.0 bar" },
        { label: "PID stability", value: "±0.1°C" },
        { label: "Brass group", value: "4.6 kg" },
        { label: "Steam boiler", value: "2.4 L" },
      ],
    },
    hud: {
      stageLabel: "Extraction",
      finishLabel: "Chassis",
      stages: {
        preinfusion: "Pre-Infusion 3 bar",
        extract: "9-Bar Shot",
        steam: "Dry Steam",
      },
      finishes: {
        chrome: "Mirror Chrome",
        obsidian: "Obsidian & Brass",
        copper: "Atelier Copper",
      },
    },
    thermals: {
      heading: "Thermosyphon brass mass & dual insulated stainless boilers",
      body: "Continuous thermal circulation keeps 4.6 kilograms of chromed brass locked at 93.4°C so every shot pulls evenly from first tiger-striped drop to final crema dome.",
      metrics: [
        {
          label: "58.55 mm naked portafilter",
          value: "316 Steel",
          note: "CNC-milled competition basket paired with hand-turned walnut handle.",
        },
        {
          label: "Twin oil-damped manometers",
          value: "Boiler / Brew",
          note: "Simultaneous live readout of 1.35 bar steam reserve and group pressure.",
        },
        {
          label: "Cool-touch articulated steam wand",
          value: "4-Hole Tip",
          note: "Vortexes glossy microfoam in 11 seconds with zero water condensation.",
        },
      ],
    },
    extraction: {
      heading: "Live extraction telemetry — actuate the lever and gauges",
      body: "Switch stages below to watch the spring lever pull, the 9-bar pressure needle sweep, tiger-striped espresso pour into the double-wall glass, or dry steam vent from the wand.",
      pressureLabel: "Group pressure",
      tempLabel: "Brew temperature",
      flowLabel: "Flow rate",
      stageNotes: {
        preinfusion: {
          bar: "3.0 bar",
          temp: "93.2°C",
          flow: "1.2 ml/s",
          note: "Gentle line-pressure blooming saturates the puck evenly before peak ramp.",
        },
        extract: {
          bar: "9.0 bar",
          temp: "93.4°C",
          flow: "2.1 ml/s",
          note: "Full 9-bar mechanical pull drawing dense hazelnut crema into crystal glass.",
        },
        steam: {
          bar: "1.35 bar",
          temp: "126.0°C",
          flow: "Dry Steam",
          note: "High-pressure dry steam jet active through the articulated stainless tip.",
        },
      },
    },
    craft: {
      heading: "Hand-polished 316 steel, turned brass, oiled Italian walnut",
      body: "Zero exterior plastics—every cheek panel, grate, and bezel is machined metal. Compare live studio finishes directly on the 3D machine.",
      finishes: {
        chrome: {
          name: "Mirror-Polished 316 Stainless Steel",
          body: "Five-stage hand buffing for distortion-free reflections",
          trim: "Hand-oiled Italian walnut lever & portafilter grip",
        },
        obsidian: {
          name: "Matte Obsidian Ceramic & Brushed Brass",
          body: "Fingerprint-resistant high-temp architectural coating",
          trim: "Machined brass bezels, rails, and rotary valve collars",
        },
        copper: {
          name: "Warm Atelier Copper & Smoked Steel",
          body: "Solid architectural copper shell with satin clear seal",
          trim: "Smoked walnut grips and bronzed stainless drip grate",
        },
      },
    },
    order: {
      heading: "Reserve a hand-assembled Valdoro LEVA-IX",
      body: "Each numbered chassis is built to order over six weeks and bench-calibrated across 200 thermal cycles before crating.",
      nameLabel: "Full name",
      namePlaceholder: "e.g. Marco Bellini",
      emailLabel: "Email address",
      emailPlaceholder: "barista@domain.com",
      editionLabel: "Configuration",
      editions: ["Home Flagship (220V · Internal Reservoir)", "Direct Plumbed Rotary + Mineral Filter", "Boutique Barista Suite (Full Portafilter Kit)"],
      submit: "Request build allocation",
      confirmedTitle: "Atelier build request received",
      confirmedBody:
        "Our workshop engineer will reach out within 24 hours with voltage specs, water chemistry setup, and dispatch schedule.",
      resetAction: "Adjust configuration",
      validationError: "Please enter your name and a valid email address.",
    },
  },
  ar: {
    brand: "فالدورو",
    modelCode: "VALDORO LEVA-IX",
    chapters: [
      { id: "valdoro-hero", label: "آلة الذراع" },
      { id: "valdoro-thermal", label: "الرأس والغلاية" },
      { id: "valdoro-brew", label: "استخلاص 9 بار" },
      { id: "valdoro-craft", label: "الكروم والجوز" },
      { id: "valdoro-order", label: "الطلب الخاص" },
    ],
    hero: {
      headline: "تسعة بار من الضغط منحوتة في الكروم المرآتي وخشب الجوز",
      lead: "تجمع فالدورو LEVA-IX بين رأس استخلاص نحاسي صلب بوزن 4.6 كغ وغلايتين مستقلتين من الفولاذ وعدّادي ضغط تماثليين لتحضير إسبريسو بكريما مخملية متوازنة.",
      primaryCta: "اطلب تصنيع آلتك",
      secondaryCta: "جرّب الاستخلاص الحي",
      specs: [
        { label: "ضغط الاستخلاص", value: "9.0 bar" },
        { label: "ثبات الحرارة", value: "±0.1°C" },
        { label: "وزن رأس النحاس", value: "4.6 كغ" },
        { label: "غلاية البخار", value: "2.4 لتر" },
      ],
    },
    hud: {
      stageLabel: "مرحلة التحضير",
      finishLabel: "طلاء الهيكل",
      stages: {
        preinfusion: "ترطيب 3 بار",
        extract: "استخلاص 9 بار",
        steam: "بخار جاف",
      },
      finishes: {
        chrome: "كروم مرآتي",
        obsidian: "أوبسيديان ونحاس",
        copper: "نحاس أتيليه",
      },
    },
    thermals: {
      heading: "كتلة نحاسية بنظام ثيرموسيفون وغلايتان معزولتان",
      body: "يحفظ الدوران الحراري المستمر حرارة 4.6 كغ من النحاس المطلي بالكروم عند 93.4°C بدقة متناهية لمنح استخلاص متجانس من القطرة الأولى حتى الكريما الذهبية.",
      metrics: [
        {
          label: "بورتافلتر مكشوف 58.55 مم",
          value: "فولاذ 316",
          note: "مخروط بدقة CNC مع مقبض خشب جوز إيطالي مخروط يدوياً.",
        },
        {
          label: "عدّادا ضغط مزدوجان",
          value: "Boiler / Brew",
          note: "قراءة فورية لضغط البخار 1.35 بار وضغط الاستخلاص الفعلي.",
        },
        {
          label: "عصا بخار باردة الملمس",
          value: "4 فتحات",
          note: "تكوّن رغوة حليب حريرية خلال 11 ثانية دون تكاثف مائي.",
        },
      ],
    },
    extraction: {
      heading: "تحكم حي بالاستخلاص — حرّك الذراع وعدّاد الضغط",
      body: "بدّل المراحل أدناه لمشاهدة ذراع السحب، وحركة إبرة عدّاد 9 بار، وتدفّق الإسبريسو في الكوب الزجاجي المزدوج، أو اندفاع البخار الجاف مباشرة.",
      pressureLabel: "ضغط المجموعة",
      tempLabel: "حرارة الماء",
      flowLabel: "معدل التدفق",
      stageNotes: {
        preinfusion: {
          bar: "3.0 bar",
          temp: "93.2°C",
          flow: "1.2 ml/s",
          note: "ترطيب هادئ لقرص القهوة لإطلاق الزيوت العطرية قبل ارتفاع الضغط.",
        },
        extract: {
          bar: "9.0 bar",
          temp: "93.4°C",
          flow: "2.1 ml/s",
          note: "استخلاص كامل عند 9 بار يتدفّق بكريما بندقية كثيفة داخل الكوب البلوري.",
        },
        steam: {
          bar: "1.35 bar",
          temp: "126.0°C",
          flow: "Dry Steam",
          note: "ضغط بخار جاف عبر العصا الفولاذية المفصلية لتبخير احترافي.",
        },
      },
    },
    craft: {
      heading: "فولاذ 316 مصقول، نحاس مخروط، وخشب جوز إيطالي",
      body: "هيكل معدني بالكامل دون أي بلاستيك خارجي. بدّل التشطيبات مباشرة لمعاينة الانعكاسات على النموذج ثلاثي الأبعاد.",
      finishes: {
        chrome: {
          name: "فولاذ مقاوم للصدأ 316 بصقل مرآتي",
          body: "خمس مراحل تلميع يدوي لانعكاسات صافية كالمرآة",
          trim: "ذراع ومقبض من خشب الجوز الإيطالي المعالج بالزيت",
        },
        obsidian: {
          name: "سيراميك أوبسيديان مطفي مع نحاس مصقول",
          body: "طلاء معماري مقاوم للحرارة وبصمات الأصابع",
          trim: "إطارات عدّادات وصمامات بخار من النحاس المخروط",
        },
        copper: {
          name: "نحاس أتيليه دافئ مع فولاذ داكن",
          body: "غلاف نحاسي صلب بطبقة حماية شفافة",
          trim: "مقابض جوز مدخّن وشبكة تصريف برونزية",
        },
      },
    },
    order: {
      heading: "احجز تجميع آلتك الخاصة فالدورو LEVA-IX",
      body: "تُجمّع كل آلة مرقّمة حسب الطلب خلال ستة أسابيع وتخضع لمعايرة حرارية وضغط شاملة قبل الشحن.",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "مثال: راشد السويدي",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "barista@domain.com",
      editionLabel: "نسخة الإعداد",
      editions: ["الإصدار المنزلي الرائد (220V · خزان داخلي)", "توصيل مباشر بخط المياه + فلتر معادن", "باقة باريستا الاحترافية الكاملة"],
      submit: "إرسال طلب التصنيع الخاص",
      confirmedTitle: "تم تسجيل طلب تصنيع فالدورو",
      confirmedBody:
        "سيتواصل معك مهندس الورشة خلال 24 ساعة لتأكيد مواصفات الجهد الكهربائي وموعد التسليم.",
      resetAction: "تعديل المواصفات",
      validationError: "يرجى إدخال الاسم وبريد إلكتروني صحيح.",
    },
  },
};
