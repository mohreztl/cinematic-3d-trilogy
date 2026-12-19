import type { Locale } from "./types";

export type SunPresetId = "dawn" | "zenith" | "golden" | "twilight";
export type StoneFinishId = "travertine" | "sandstone" | "obsidian";

export interface QasrCommission {
  id: string;
  name: string;
  location: string;
  year: string;
  area: string;
  description: string;
  sunPreset: SunPresetId;
}

export interface QasrDictionary {
  brand: string;
  chapters: { id: string; label: string }[];
  hero: {
    headline: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    coordinates: string;
  };
  hud: {
    sunLabel: string;
    stoneLabel: string;
    sunPresets: Record<SunPresetId, string>;
    stoneFinishes: Record<StoneFinishId, string>;
  };
  geometry: {
    heading: string;
    body: string;
    specs: { label: string; value: string }[];
  };
  materiality: {
    heading: string;
    body: string;
    finishes: Record<
      StoneFinishId,
      { name: string; origin: string; note: string }
    >;
  };
  commissions: {
    heading: string;
    lead: string;
    inspectLight: string;
    items: QasrCommission[];
  };
  consultation: {
    heading: string;
    body: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    regionLabel: string;
    regions: string[];
    briefLabel: string;
    briefPlaceholder: string;
    submit: string;
    confirmedTitle: string;
    confirmedBody: string;
    resetAction: string;
    validationError: string;
  };
}

export const QASR_CONTENT: Record<Locale, QasrDictionary> = {
  fa: {
    brand: "قصرِ نور",
    chapters: [
      { id: "qasr-hero", label: "آستانه" },
      { id: "qasr-geometry", label: "هندسهٔ نور" },
      { id: "qasr-material", label: "سنگ و برنز" },
      { id: "qasr-works", label: "پروژه‌ها" },
      { id: "qasr-consult", label: "سفارش بنا" },
    ],
    hero: {
      headline: "معماری، تراشِ سایه در دلِ آفتاب است",
      lead: "دفتر معماری قصرِ نور فضاهای یکپارچهٔ سنگی، گنبدهای پارامتریک مقرنس و حیاط‌های آبی را بر پایهٔ مدار دقیق خورشید در خاورمیانه طراحی و اجرا می‌کند.",
      primaryCta: "رزرو گفت‌وگوی معماری",
      secondaryCta: "مطالعهٔ هندسهٔ گنبد",
      coordinates: "۲۶٫۶۰۸° شمالی · ۳۷٫۹۲۳° شرقی — العُلا / کاشان / مسقط",
    },
    hud: {
      sunLabel: "زاویهٔ خورشید",
      stoneLabel: "جنس سنگ",
      sunPresets: {
        dawn: "سپیده‌دم",
        zenith: "ظهر کویر",
        golden: "ساعت طلایی",
        twilight: "شفق",
      },
      stoneFinishes: {
        travertine: "تراورتن عباس‌آباد",
        sandstone: "ماسهٔ سرخ العُلا",
        obsidian: "بازالت دودی",
      },
    },
    geometry: {
      heading: "گنبدی که ساعت را با سایه اندازه می‌گیرد",
      body: "صد و بیست تیغهٔ تراش‌خوردهٔ سنگ و برنز با الگوریتم خورشیدی چیده شده‌اند تا در گرم‌ترین ظهر تابستان، هوای خنک حوض میانی را حفظ کنند و در غروب، نوارهای طلایی دقیق بر کف بتابانند.",
      specs: [
        { label: "قطر نورگیر مرکزی", value: "۶٫۴ متر" },
        { label: "تیغه‌های مقرنس", value: "۱۲۰ واحد" },
        { label: "عمق حوض آینه", value: "۳۸ سانتی‌متر" },
        { label: "کاهش دمای غیرفعال", value: "۱۱°C-" },
      ],
    },
    materiality: {
      heading: "سنگِ صیقل‌خورده، برنز چکش‌کاری‌شده و آبِ ساکن",
      body: "هر بنا بدون پوشش مصنوعی طراحی می‌شود؛ سنگ در برابر باد و آفتاب کهنه‌کاری طبیعی می‌پذیرد و سطح برنز به مرور رنگِ کهربایی عمیق‌تری به خود می‌گیرد. متریال را مستقیماً روی مدل سه‌بعدی امتحان کنید.",
      finishes: {
        travertine: {
          name: "تراورتن استخوانیِ برش موج‌دار",
          origin: "معدن عباس‌آباد، ایران",
          note: "تخلخل طبیعی برای جذب طنین صدا و بازتاب نرم نور ظهر.",
        },
        sandstone: {
          name: "ماسه‌سنگ اُخرایی دست‌تراش",
          origin: "فلات العُلا، عربستان",
          note: "رنگ گرمِ خاک کویر با جرم حرارتی بالا برای شب‌های سرد.",
        },
        obsidian: {
          name: "بازالت آتشفشانیِ نیمه‌مات",
          origin: "کوهستان حَجَر، عُمان",
          note: "کنتراست چشمگیر در کنار رگه‌های برنز صیقلی و نورپردازی شب.",
        },
      },
    },
    commissions: {
      heading: "آثار برگزیدهٔ اجرا و در دست ساخت",
      lead: "با انتخاب هر پروژه، زاویهٔ تابش و نور صحنهٔ سه‌بعدی بر اساس اقلیم آن بنا تنظیم می‌شود.",
      inspectLight: "مشاهدهٔ نور این پروژه",
      items: [
        {
          id: "alula",
          name: "حیاط سکوت العُلا",
          location: "العُلا، عربستان سعودی",
          year: "۲۰۲۵",
          area: "۲٬۴۰۰ متر مربع",
          description:
            "اقامتگاه خصوصی تراش‌خورده در امتداد صخره‌های شنی با راهروهای بادگیر و حوض بازتابندهٔ ۱۸ متری.",
          sunPreset: "golden",
        },
        {
          id: "kashan",
          name: "پاویون افق کاشان",
          location: "دشت کاشان، ایران",
          year: "۲۰۲۴",
          area: "۱٬۶۵۰ متر مربع",
          description:
            "بازخوانی گودال‌باغچهٔ سنتی با سقف مشبک تراورتن و تصفیهٔ آکوستیک طبیعی با جریان آرام آب.",
          sunPreset: "zenith",
        },
        {
          id: "muscat",
          name: "گالری جزرومد مسقط",
          location: "ساحل مسقط، عُمان",
          year: "۲۰۲۶",
          area: "۳٬۸۰۰ متر مربع",
          description:
            "فضای نمایشگاهی بر لبهٔ صخرهٔ دریایی که در زمان شفق، نور اقیانوس را از زیر طاق‌های بازالتی عبور می‌دهد.",
          sunPreset: "twilight",
        },
      ],
    },
    consultation: {
      heading: "آغاز طراحی بنای اختصاصی شما",
      body: "سالانه تنها چهار پروژهٔ مسکونی و فرهنگی در خاورمیانه و مدیترانه پذیرفته می‌شود. مشخصات زمین و چشم‌انداز خود را برای دریافت دفترچهٔ مطالعات نور ارسال کنید.",
      nameLabel: "نام و نام خانوادگی",
      namePlaceholder: "مثلاً: آرش سپهری",
      emailLabel: "پست الکترونیک",
      emailPlaceholder: "name@domain.com",
      regionLabel: "موقعیت پروژه",
      regions: ["تهران / کاشان", "دبی / ابوظبی", "ریاض / العُلا", "مسقط / دوحه", "سایر مناطق"],
      briefLabel: "شرح کوتاه زمین و کاربری",
      briefPlaceholder: "مساحت تقریبی، توپوگرافی یا نوع فضای مورد نظر...",
      submit: "ثبت درخواست جلسهٔ معماری",
      confirmedTitle: "درخواست مطالعهٔ اولیه ثبت شد",
      confirmedBody:
        "شریک ارشد طراحی ظرف ۴۸ ساعت با بستهٔ مطالعات خورشیدی و زمان جلسهٔ خصوصی با شما تماس می‌گیرد.",
      resetAction: "ثبت درخواست جدید",
      validationError: "لطفاً نام و نشانی ایمیل معتبر را وارد کنید.",
    },
  },
  en: {
    brand: "Qasr Al-Noor",
    chapters: [
      { id: "qasr-hero", label: "Threshold" },
      { id: "qasr-geometry", label: "Solar Vault" },
      { id: "qasr-material", label: "Stone & Brass" },
      { id: "qasr-works", label: "Commissions" },
      { id: "qasr-consult", label: "Commission" },
    ],
    hero: {
      headline: "Architecture is the carving of shade inside sunlight",
      lead: "Qasr Al-Noor designs monolithic travertine sanctuaries, parametric Muqarnas vaults, and thermal water courtyards calibrated to the exact solar arc of the desert.",
      primaryCta: "Request architectural consultation",
      secondaryCta: "Inspect vault geometry",
      coordinates: "26.608° N · 37.923° E — AlUla / Kashan / Muscat",
    },
    hud: {
      sunLabel: "Solar altitude",
      stoneLabel: "Stone finish",
      sunPresets: {
        dawn: "Dawn",
        zenith: "High Noon",
        golden: "Golden Hour",
        twilight: "Twilight",
      },
      stoneFinishes: {
        travertine: "Honed Travertine",
        sandstone: "AlUla Ochre",
        obsidian: "Hajar Basalt",
      },
    },
    geometry: {
      heading: "A vault that measures the afternoon in shadow",
      body: "One hundred and twenty carved travertine and brushed-brass ribs are oriented to seasonal solstice angles, shielding the shallow mirror basin at midday while drawing razor-sharp light meridians at dusk.",
      specs: [
        { label: "Oculus diameter", value: "6.4 m" },
        { label: "Parametric ribs", value: "120 units" },
        { label: "Mirror basin depth", value: "38 cm" },
        { label: "Passive cooling delta", value: "-11°C" },
      ],
    },
    materiality: {
      heading: "Honed limestone, hand-burnished bronze, still water",
      body: "Every wall is left uncoated so wind, sun, and mineral mist patina the surfaces naturally across decades. Switch the quarry stone live to inspect its reflectance on the pavilion.",
      finishes: {
        travertine: {
          name: "Vein-cut Bone Travertine",
          origin: "Abbasabad Quarry, Iran",
          note: "Open sedimentary pores soften courtyard acoustics and diffuse harsh midday glare.",
        },
        sandstone: {
          name: "Hand-dressed Ochre Sandstone",
          origin: "AlUla Plateau, Saudi Arabia",
          note: "High thermal mass retains desert warmth through clear winter nights.",
        },
        obsidian: {
          name: "Honed Volcanic Basalt",
          origin: "Al Hajar Range, Oman",
          note: "Deep mineral contrast beside milled bronze ribs under twilight illumination.",
        },
      },
    },
    commissions: {
      heading: "Selected built & in-progress sanctuaries",
      lead: "Select any commission to align the live 3D pavilion to its site solar study.",
      inspectLight: "Preview site lighting",
      items: [
        {
          id: "alula",
          name: "Courtyard of Silence",
          location: "AlUla, Saudi Arabia",
          year: "2025",
          area: "2,400 m²",
          description:
            "A private cliffside residence carved along sandstone canyons with natural wind-tower corridors and an 18-meter reflecting basin.",
          sunPreset: "golden",
        },
        {
          id: "kashan",
          name: "Kashan Horizon Pavilion",
          location: "Kashan Plain, Iran",
          year: "2024",
          area: "1,650 m²",
          description:
            "A contemporary sunken garden courtyard crowned by a perforated travertine dome and quiet gravitational water channels.",
          sunPreset: "zenith",
        },
        {
          id: "muscat",
          name: "Muscat Tidal Gallery",
          location: "Muscat Coast, Oman",
          year: "2026",
          area: "3,800 m²",
          description:
            "A coastal cultural pavilion framed in dark Hajar basalt that captures twilight sea reflections beneath cantilevered stone arches.",
          sunPreset: "twilight",
        },
      ],
    },
    consultation: {
      heading: "Begin a private architectural commission",
      body: "Our atelier accepts four residential and cultural commissions per year across the Middle East and Mediterranean. Share your site details to receive a preliminary solar dossier.",
      nameLabel: "Full name",
      namePlaceholder: "e.g. Layla Al-Mansoor",
      emailLabel: "Email address",
      emailPlaceholder: "name@domain.com",
      regionLabel: "Site region",
      regions: ["Dubai / Abu Dhabi", "Riyadh / AlUla", "Tehran / Kashan", "Muscat / Doha", "Mediterranean"],
      briefLabel: "Site & program overview",
      briefPlaceholder: "Approximate plot area, terrain, and architectural intent...",
      submit: "Request private consultation",
      confirmedTitle: "Preliminary dossier request received",
      confirmedBody:
        "A senior design partner will respond within 48 hours with a site solar brief and private review schedule.",
      resetAction: "Submit another inquiry",
      validationError: "Please enter your name and a valid email address.",
    },
  },
  ar: {
    brand: "قصر النور",
    chapters: [
      { id: "qasr-hero", label: "العتبة" },
      { id: "qasr-geometry", label: "هندسة الضوء" },
      { id: "qasr-material", label: "الحجر والبرونز" },
      { id: "qasr-works", label: "الأعمال" },
      { id: "qasr-consult", label: "استشارة معمارية" },
    ],
    hero: {
      headline: "العمارة هي نحتُ الظلّ في قلب الشمس",
      lead: "يصمّم مرسم قصر النور ملاذات حجرية متكاملة وقباب مقرنصات بارامترية وأفنية مائية مضبوطة بدقة على مسار الشمس في الصحراء.",
      primaryCta: "اطلب استشارة معمارية",
      secondaryCta: "استكشف هندسة القبة",
      coordinates: "26.608° شمالاً · 37.923° شرقاً — العلا / كاشان / مسقط",
    },
    hud: {
      sunLabel: "ارتفاع الشمس",
      stoneLabel: "خامة الحجر",
      sunPresets: {
        dawn: "الفجر",
        zenith: "الظهيرة",
        golden: "الساعة الذهبية",
        twilight: "الشفق",
      },
      stoneFinishes: {
        travertine: "ترافرتين مصقول",
        sandstone: "حجر العلا الرملي",
        obsidian: "بازلت جبال الحجر",
      },
    },
    geometry: {
      heading: "قبة تقيس ساعات النهار بخطوط الظل",
      body: "مائة وعشرون ضلعاً منحوتاً من الترافرتين والبرونز المصقول مرتّبة وفق زوايا الانقلاب الشمسي، تحمي برودة حوض المرآة وقت الظهيرة وترسم أشعة ذهبية دقيقة عند الغروب.",
      specs: [
        { label: "قطر الفتحة السماوية", value: "6.4 م" },
        { label: "أضلاع المقرنصات", value: "120 وحدة" },
        { label: "عمق حوض المرآة", value: "38 سم" },
        { label: "التبريد السلبي", value: "-11°C" },
      ],
    },
    materiality: {
      heading: "حجر جيري مصقول وبرونز مطروق وماء ساكن",
      body: "تُترك كل جدارية دون طلاء صناعي ليمنحها الهواء والشمس عتقاً طبيعياً عبر العقود. بدّل خامة الحجر مباشرة لمعاينة انعكاس الضوء على الجناح ثلاثي الأبعاد.",
      finishes: {
        travertine: {
          name: "ترافرتين عاجي مقطوع طولياً",
          origin: "محجر عباس آباد، إيران",
          note: "مسام طبيعية تمتص صدى الفناء وتوزّع ضوء الظهيرة بنعومة.",
        },
        sandstone: {
          name: "حجر رملي مُغري منحوت يدوياً",
          origin: "هضبة العلا، السعودية",
          note: "كتلة حرارية عالية تحفظ الدفء في ليالي الصحراء الصافية.",
        },
        obsidian: {
          name: "بازلت بركاني نصف مطفي",
          origin: "سلسلة جبال الحجر، عُمان",
          note: "تباين معدني عميق بجانب البرونز المصقول تحت إضاءة الشفق.",
        },
      },
    },
    commissions: {
      heading: "مشاريع مختارة منفّذة وقيد الإنشاء",
      lead: "اختر أي مشروع لضبط إضاءة الشمس في النموذج ثلاثي الأبعاد وفق دراسة موقعه.",
      inspectLight: "معاينة إضاءة الموقع",
      items: [
        {
          id: "alula",
          name: "فناء السكون في العلا",
          location: "العلا، المملكة العربية السعودية",
          year: "2025",
          area: "2,400 م²",
          description:
            "ملاذ سكني خاص منحوت بمحاذاة الصخور الرملية مع ممرات تهوية طبيعية وحوض عاكس بطول 18 متراً.",
          sunPreset: "golden",
        },
        {
          id: "kashan",
          name: "جناح أفق كاشان",
          location: "سهل كاشان، إيران",
          year: "2024",
          area: "1,650 م²",
          description:
            "إعادة صياغة معاصرة للفناء الغائر تعلوها قبة ترافرتين مثقّبة وقنوات ماء هادئة.",
          sunPreset: "zenith",
        },
        {
          id: "muscat",
          name: "معرض المدّ والجزر في مسقط",
          location: "ساحل مسقط، سلطنة عُمان",
          year: "2026",
          area: "3,800 م²",
          description:
            "جناح ثقافي ساحلي من البازلت الداكن يلتقط انعكاسات البحر عند الغسق تحت عقود حجرية معلّقة.",
          sunPreset: "twilight",
        },
      ],
    },
    consultation: {
      heading: "ابدأ تصميم مشروعك المعماري الخاص",
      body: "يقبل المرسم أربعة مشاريع سكنية وثقافية فقط سنوياً في الشرق الأوسط والمتوسط. شاركنا تفاصيل أرضك لتصلك دراسة شمسية أولية.",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "مثال: طارق المنصور",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "name@domain.com",
      regionLabel: "موقع المشروع",
      regions: ["الرياض / العلا", "دبي / أبوظبي", "مسقط / الدوحة", "طهران / كاشان", "حوض المتوسط"],
      briefLabel: "نبذة عن الأرض والبرنامج المعماري",
      briefPlaceholder: "المساحة التقريبية، طبيعة الموقع، والوظيفة المطلوبة...",
      submit: "إرسال طلب الاستشارة المعمارية",
      confirmedTitle: "تم استلام طلب الدراسة الأولية",
      confirmedBody:
        "سيتواصل معك الشريك التصميمي خلال 48 ساعة مع ملخص الدراسة الشمسية وموعد الجلسة الخاصة.",
      resetAction: "إرسال طلب جديد",
      validationError: "يرجى إدخال الاسم وعنوان بريد إلكتروني صحيح.",
    },
  },
};
