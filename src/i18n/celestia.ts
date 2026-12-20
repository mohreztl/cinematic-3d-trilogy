import type { Locale } from "./types";

export type EpochModeId = "sidereal" | "orbital" | "equinox";
export type AlloyEditionId = "maragheh" | "obsidianRose" | "platinum";

export interface CelestiaDictionary {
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
    epochLabel: string;
    alloyLabel: string;
    epochs: Record<EpochModeId, string>;
    alloys: Record<AlloyEditionId, string>;
  };
  armillary: {
    heading: string;
    body: string;
    metrics: { label: string; value: string; note: string }[];
  };
  geartrain: {
    heading: string;
    body: string;
    epochCards: Record<EpochModeId, { title: string; ratio: string; note: string }>;
  };
  alloys: {
    heading: string;
    body: string;
    editions: Record<AlloyEditionId, { name: string; rings: string; base: string }>;
  };
  acquisition: {
    heading: string;
    body: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    latitudeLabel: string;
    latitudes: string[];
    submit: string;
    confirmedTitle: string;
    confirmedBody: string;
    resetAction: string;
    validationError: string;
  };
}

export const CELESTIA_CONTENT: Record<Locale, CelestiaDictionary> = {
  fa: {
    brand: "سِلِستیا اسطرلاب",
    modelCode: "CELESTIA MARAGHEH-XII",
    chapters: [
      { id: "celestia-hero", label: "کره ذات‌الحلق" },
      { id: "celestia-rings", label: "حلقه‌های منقوش" },
      { id: "celestia-gears", label: "چرخ‌دنده‌های نجومی" },
      { id: "celestia-alloys", label: "آلیاژ و سنگ" },
      { id: "celestia-order", label: "سفارش کلکسیونی" },
    ],
    hero: {
      headline: "نظمِ کیهان، حکاکی‌شده بر پنج حلقهٔ برنج و فولاد کبود",
      lead: "سِلِستیا یک کرهٔ ذات‌الحلق و افلاک‌نمای مکانیکی تمام‌دستی است که با الهام از رصدخانهٔ مراغه و ساعت‌سازی پیچیده، مدار سیارات، میل دایرةالبروج و اعتدالین را با چرخ‌دنده‌های برنجی درگیر به نمایش می‌گذارد.",
      primaryCta: "سفارش نسخهٔ کلکسیونی",
      secondaryCta: "تماشای چرخ‌دنده‌های مکانیکی",
      specs: [
        { label: "قطعات مکانیکی", value: "۴۱۲ قطعه" },
        { label: "حلقه‌های منقوش", value: "۵ حلقه" },
        { label: "خطای نجومی", value: "۱ روز / ۱۲۲ سال" },
        { label: "مقیاس پایه", value: "۶۸ سانتی‌متر" },
      ],
    },
    hud: {
      epochLabel: "حرکت افلاک",
      alloyLabel: "نسخهٔ فلز",
      epochs: {
        sidereal: "نجومی آرام",
        orbital: "گردش سالانه",
        equinox: "هم‌ترازی اعتدال",
      },
      alloys: {
        maragheh: "برنج مراغه و لاجورد",
        obsidianRose: "رزگلد و ابسیدین",
        platinum: "پلاتین و یاقوت",
      },
    },
    armillary: {
      heading: "پنج حلقهٔ درجه‌بندی‌شده با میل دقیق ۲۳٫۴۴ درجه",
      body: "حلقه‌های نصف‌النهار، افق، استوای سماوی و دایرةالبروج با حکاکی لیزری-دستی هر ۵ درجه و شاخص‌های شبکه‌ای اسطرلاب، مسیر خورشید و چهار سیارهٔ سنگی و گازی را در فضا ترسیم می‌کنند.",
      metrics: [
        {
          label: "سیارات معدنی دست‌تراش",
          value: "لاجورد و عقیق",
          note: "زمین از سنگ لاجورد بدخشان، مریخ از عقیق سرخ و زحل با حلقهٔ برنجی.",
        },
        {
          label: "پایهٔ هشت‌ضلعی مرمر تیره",
          value: "۳۴ کیلوگرم",
          note: "تکیه‌گاه پایدار میزبان مکانیزم تمام‌نمای چرخ‌دنده‌های زیرین.",
        },
        {
          label: "کالیبراسیون عرض جغرافیایی",
          value: "اختصاصی شما",
          note: "زاویهٔ محور قطبی دقیقاً مطابق شهر سفارش‌دهنده تنظیم می‌شود.",
        },
      ],
    },
    geartrain: {
      heading: "مکانیزم چرخ‌دنده‌های برنجی درگیر با نسبت‌های نجومی",
      body: "زیر کرهٔ اصلی، مجموعهٔ چرخ‌دنده‌های دنده‌تراش‌شده با دست هر سیاره را با سرعت زاویه‌ای واقعی به گردش درمی‌آورد. حالت حرکت افلاک را تغییر دهید تا هم‌ترازی زنده را ببینید.",
      epochCards: {
        sidereal: {
          title: "گردش نجومی آرام (Sidereal)",
          ratio: "1 : 1440",
          note: "حرکت موقر و پیوستهٔ چرخ‌دنده‌ها و بازوهای سیاره‌ای برای فضای مطالعه.",
        },
        orbital: {
          title: "نمایش سال خورشیدی (Orbital)",
          ratio: "365.242 d",
          note: "افزایش شتاب مدار زمین، ماه، مریخ و زحل برای رصد هم‌نشینی سیارات.",
        },
        equinox: {
          title: "هم‌ترازی اعتدال بهاری (Equinox)",
          ratio: "0° Aries",
          note: "حلقه‌های گیمبال و بازوها در محور دقیق اعتدال نوروزی قفل و تراز می‌شوند.",
        },
      },
    },
    alloys: {
      heading: "سه ترکیب فلز و سنگ برای مجموعه‌داران و رصدخانه‌ها",
      body: "آلیاژ حلقه‌ها و فولاد حرارت‌دیده را مستقیماً روی مدل سه‌بعدی تعویض کنید.",
      editions: {
        maragheh: {
          name: "برنج کهنه‌کاری‌شدهٔ مراغه و فولاد آبی حرارتی",
          rings: "حلقه‌های برنج منقوش با دایرةالبروج فولاد کبود",
          base: "پایهٔ مرمر سیاه با اینلی برنج طلایی",
        },
        obsidianRose: {
          name: "طلای سرخ ۱۸ عیار و ابسیدین صیقلی",
          rings: "حلقه‌های رزگلد ساتن با شاخص‌های تیره",
          base: "پایهٔ ابسیدین آتشفشانی و چرخ‌دنده‌های مسی",
        },
        platinum: {
          name: "پلاتین برس‌خورده و یاقوت کبود شبانه",
          rings: "حلقه‌های پلاتین نقره‌ای با اکسنت کبود",
          base: "پایهٔ گرانیت خاکستری تیره و مکانیزم رودیوم",
        },
      },
    },
    acquisition: {
      heading: "سفارش ساخت اختصاصی بر اساس مختصات شهر شما",
      body: "سالانه تنها دوازده دستگاه سِلِستیا ساخته می‌شود و محور قطبی هر یک دقیقاً بر پایهٔ عرض جغرافیایی و آسمان محل نصب شما کالیبره می‌گردد.",
      nameLabel: "نام و نام خانوادگی",
      namePlaceholder: "مثلاً: دکتر بهرام مشیری",
      emailLabel: "پست الکترونیک",
      emailPlaceholder: "collector@observatory.org",
      latitudeLabel: "عرض جغرافیایی کالیبراسیون",
      latitudes: ["تهران (35.69° N)", "مراغه (37.39° N)", "دبی (25.20° N)", "ریاض (24.71° N)", "ژنو (46.20° N)"],
      submit: "ثبت درخواست کالیبراسیون اختصاصی",
      confirmedTitle: "درخواست ساخت کلکسیونی ثبت شد",
      confirmedBody:
        "استاد ساعت‌ساز سِلِستیا ظرف ۴۸ ساعت جدول کالیبراسیون آسمان شهر شما و برنامهٔ ساخت را ارسال می‌کند.",
      resetAction: "انتخاب شهر دیگر",
      validationError: "لطفاً نام و ایمیل معتبر خود را وارد کنید.",
    },
  },
  en: {
    brand: "Celestia Armillary",
    modelCode: "CELESTIA MARAGHEH-XII",
    chapters: [
      { id: "celestia-hero", label: "Armillary" },
      { id: "celestia-rings", label: "Engraved Rings" },
      { id: "celestia-gears", label: "Gear Train" },
      { id: "celestia-alloys", label: "Editions" },
      { id: "celestia-order", label: "Commission" },
    ],
    hero: {
      headline: "Celestial mechanics engraved across five brass and blued-steel rings",
      lead: "Celestia is a hand-finished mechanical grand armillary sphere and planetary orrery inspired by the Maragheh Observatory and Swiss grand horology—driven by an exposed involute brass gear train.",
      primaryCta: "Commission collector edition",
      secondaryCta: "Inspect exposed gear train",
      specs: [
        { label: "Hand-finished parts", value: "412" },
        { label: "Engraved rings", value: "5 nested" },
        { label: "Lunar accuracy", value: "1 day / 122 yr" },
        { label: "Instrument height", value: "68 cm" },
      ],
    },
    hud: {
      epochLabel: "Celestial drive",
      alloyLabel: "Metal edition",
      epochs: {
        sidereal: "Sidereal Calm",
        orbital: "Solar Year",
        equinox: "Equinox Align",
      },
      alloys: {
        maragheh: "Maragheh Brass",
        obsidianRose: "Rose Gold",
        platinum: "Platinum Blue",
      },
    },
    armillary: {
      heading: "Five graduated celestial rings inclined at 23.44°",
      body: "Meridian, horizon, equatorial, colure, and ecliptic bands carry deep-engraved 5° astronomical divisions framing a glowing solar core and four mineral planets gliding on stepped brass cantilevers.",
      metrics: [
        {
          label: "Hand-turned mineral spheres",
          value: "Lapis & Agate",
          note: "Badakhshan lapis-lazuli Earth, red jasper Mars, banded Saturn with translucent rings.",
        },
        {
          label: "Octagonal obsidian marble plinth",
          value: "34 kg",
          note: "Vibration-free architectural base housing the open-worked planetary differential.",
        },
        {
          label: "Bespoke latitude calibration",
          value: "Your Horizon",
          note: "The polar axis is permanently locked to the exact latitude of your library or gallery.",
        },
      ],
    },
    geartrain: {
      heading: "Exposed involute brass gear train synced to orbital ratios",
      body: "Beneath the sphere, skeletonized five-spoke brass wheels mesh continuously to drive Earth, Moon, Mars, and Saturn. Switch celestial drive modes to observe live mechanical synchronization.",
      epochCards: {
        sidereal: {
          title: "Sidereal Calm Drive",
          ratio: "1 : 1440",
          note: "Unhurried observatory cadence suited to quiet libraries and architectural studies.",
        },
        orbital: {
          title: "Accelerated Solar Year",
          ratio: "365.242 d",
          note: "Reveals conjunctions, retrograde geometry, and full planetary revolutions in seconds.",
        },
        equinox: {
          title: "Vernal Equinox Alignment",
          ratio: "0° Aries",
          note: "Gimbal rings and orbital arms glide into exact zero-degree vernal symmetry.",
        },
      },
    },
    alloys: {
      heading: "Three noble-metal & stone editions for collectors",
      body: "Switch finishes below to inspect live brushed brass, flame-blued steel, rose gold, or satin platinum reflections.",
      editions: {
        maragheh: {
          name: "Maragheh Horological Brass & Flame-Blued Steel",
          rings: "Engraved satin brass meridians paired with royal blued-steel ecliptic",
          base: "Honed Nero Marquina marble pedestal with brass fillets",
        },
        obsidianRose: {
          name: "18k Satin Rose Gold & Volcanic Obsidian",
          rings: "Warm rose-gold bands accented by blackened ruthenium pointers",
          base: "Polished obsidian plinth and copper-bronze gear wheels",
        },
        platinum: {
          name: "Brushed Platinum & Midnight Sapphire Steel",
          rings: "Cool architectural platinum scales paired with deep indigo blued accents",
          base: "Dark graphite granite plinth and rhodium-plated horology train",
        },
      },
    },
    acquisition: {
      heading: "Commission an instrument calibrated to your sky",
      body: "Twelve Celestia grand armillary spheres are crafted each year. Select your installation city to lock the polar axis and local horizon engraving.",
      nameLabel: "Full name",
      namePlaceholder: "e.g. Dr. Elena Rostova",
      emailLabel: "Email address",
      emailPlaceholder: "collector@observatory.org",
      latitudeLabel: "Calibration latitude",
      latitudes: ["Geneva (46.20° N)", "Dubai (25.20° N)", "Tehran (35.69° N)", "Maragheh (37.39° N)", "Riyadh (24.71° N)"],
      submit: "Request bespoke calibration",
      confirmedTitle: "Collector commission logged",
      confirmedBody:
        "Our master horologist will reply within 48 hours with your custom latitude engraving proof and workshop timeline.",
      resetAction: "Select another latitude",
      validationError: "Please enter your name and a valid email address.",
    },
  },
  ar: {
    brand: "سيليستيا الإسطرلاب",
    modelCode: "CELESTIA MARAGHEH-XII",
    chapters: [
      { id: "celestia-hero", label: "ذات الحلق" },
      { id: "celestia-rings", label: "الحلقات المنقوشة" },
      { id: "celestia-gears", label: "تروس الأفلاك" },
      { id: "celestia-alloys", label: "السبائك والأحجار" },
      { id: "celestia-order", label: "طلب مقتني" },
    ],
    hero: {
      headline: "نظام الكون منقوشاً على خمس حلقات من النحاس والفولاذ الأزرق",
      lead: "سيليستيا كرة ذات حلق ومجسّم أفلاك ميكانيكي مصنوع يدوياً بوحي من مرصد مراغة وفن الساعات الفاخرة، تحرّكه مجموعة تروس نحاسية مكشوفة بدقة فلكية عالية.",
      primaryCta: "اطلب إصدار المقتنين",
      secondaryCta: "عاين التروس المكشوفة",
      specs: [
        { label: "قطعة ميكانيكية", value: "412" },
        { label: "حلقات منقوشة", value: "5 حلقات" },
        { label: "الدقة القمرية", value: "يوم / 122 سنة" },
        { label: "الارتفاع الكلي", value: "68 سم" },
      ],
    },
    hud: {
      epochLabel: "حركة الأفلاك",
      alloyLabel: "إصدار المعدن",
      epochs: {
        sidereal: "دوران فلكي هادئ",
        orbital: "السنة الشمسية",
        equinox: "اصطفاف الاعتدال",
      },
      alloys: {
        maragheh: "نحاس مراغة ولازورد",
        obsidianRose: "ذهب وردي وأوبسيديان",
        platinum: "بلاتين وياقوت",
      },
    },
    armillary: {
      heading: "خمس حلقات فلكية مدرّجة بميل دقيق قدره 23.44 درجة",
      body: "تحمل حلقات الزوال والأفق وخط الاستواء السماوي ودائرة البروج تدريجات منقوشة كل 5 درجات تحيط بالشمس المضيئة وأربعة كواكب معدنية تدور على أذرع نحاسية.",
      metrics: [
        {
          label: "كواكب من الأحجار الكريمة",
          value: "لازورد وعقيق",
          note: "الأرض من حجر اللازورد، المريخ من العقيق الأحمر، وزحل بحلقاته الشفافة.",
        },
        {
          label: "قاعدة رخام أوبسيديان ثمانية",
          value: "34 كغ",
          note: "قاعدة ثابتة تحتضن مجموعة التروس التفاضلية المكشوفة أسفل الكرة.",
        },
        {
          label: "معايرة خط العرض الخاص بك",
          value: "أفق مدينتك",
          note: "يُضبط المحور القطبي بدقة دائمة على خط عرض مدينتك عند التصنيع.",
        },
      ],
    },
    geartrain: {
      heading: "تروس نحاسية متشابكة بنسب فلكية دقيقة",
      body: "أسفل الكرة تتعشّق التروس النحاسية المفرّغة لتدوير الأرض والقمر والمريخ وزحل. بدّل أنماط الحركة الفلكية لمشاهدة التزامن الميكانيكي الحي.",
      epochCards: {
        sidereal: {
          title: "الدوران الفلكي الهادئ",
          ratio: "1 : 1440",
          note: "إيقاع رصين يليق بالمكتبات الخاصة والمساحات المعمارية الهادئة.",
        },
        orbital: {
          title: "محاكاة السنة الشمسية",
          ratio: "365.242 d",
          note: "تسريع المدارات لمراقبة الاقترانات ودوران الكواكب الكامل خلال ثوانٍ.",
        },
        equinox: {
          title: "اصطفاف الاعتدال الربيعي",
          ratio: "0° Aries",
          note: "تنتظم الحلقات والأذرع المدارية في خط تماثل دقيق للاعتدال.",
        },
      },
    },
    alloys: {
      heading: "ثلاثة إصدارات من المعادن النبيلة والأحجار للمقتنين",
      body: "بدّل الإصدار المعدني مباشرة لمعاينة انعكاسات النحاس والفولاذ الأزرق والذهب الوردي والبلاتين.",
      editions: {
        maragheh: {
          name: "نحاس مراغة الساعاتي والفولاذ الأزرق الحراري",
          rings: "حلقات نحاس منقوشة مع دائرة بروج من الفولاذ الأزرق الملكي",
          base: "قاعدة رخام أسود مصقول بتطعيمات نحاسية",
        },
        obsidianRose: {
          name: "ذهب وردي عيار 18 وأوبسيديان مصقول",
          rings: "حلقات ذهب وردي ناعم مع مؤشرات روثينيوم داكنة",
          base: "قاعدة أوبسيديان بركاني وتروس نحاسية دافئة",
        },
        platinum: {
          name: "بلاتين مصقول وفولاذ ياقوتي ليلي",
          rings: "تدريجات بلاتين فضية باردة مع تفاصيل نيلية عميقة",
          base: "قاعدة غرانيت داكن ومجموعة تروس مطلية بالروديوم",
        },
      },
    },
    acquisition: {
      heading: "اطلب آلة فلكية مُعايرة خصيصاً لسماء مدينتك",
      body: "تُصنع اثنتا عشرة آلة سيليستيا فقط كل عام، وتُضبط كل قطعة على خط العرض الجغرافي لمكان اقتنائها.",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "مثال: د. عبدالله السديري",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "collector@observatory.org",
      latitudeLabel: "خط عرض المعايرة",
      latitudes: ["الرياض (24.71° N)", "دبي (25.20° N)", "جنيف (46.20° N)", "طهران (35.69° N)", "مراغة (37.39° N)"],
      submit: "طلب معايرة وإصدار مقتني",
      confirmedTitle: "تم تسجيل طلب إصدار المقتنين",
      confirmedBody:
        "سيتواصل معك كبير صانعي الساعات خلال 48 ساعة مع مخطط نقش خط العرض وجدول التنفيذ.",
      resetAction: "اختيار مدينة أخرى",
      validationError: "يرجى إدخال الاسم وبريد إلكتروني صحيح.",
    },
  },
};
