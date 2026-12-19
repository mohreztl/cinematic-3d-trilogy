import type { Locale } from "./types";

export type DriveModeId = "gt" | "track" | "tunnel";
export type PaintFinishId = "titanium" | "obsidian" | "crimson" | "glacier";

export interface KinetaDictionary {
  brand: string;
  modelCode: string;
  chapters: { id: string; label: string }[];
  hero: {
    headline: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    stats: { label: string; value: string }[];
  };
  hud: {
    modeLabel: string;
    paintLabel: string;
    modes: Record<DriveModeId, string>;
    paints: Record<PaintFinishId, string>;
  };
  aero: {
    heading: string;
    body: string;
    metrics: { label: string; value: string; note: string }[];
  };
  powertrain: {
    heading: string;
    body: string;
    sliderTitle: string;
    speedLabel: string;
    kmhUnit: string;
    downforceLabel: string;
    kgUnit: string;
    torqueLabel: string;
    nmUnit: string;
    wingStatusActive: string;
    wingStatusCruise: string;
  };
  coachwork: {
    heading: string;
    body: string;
    finishes: Record<PaintFinishId, { name: string; finish: string; caliper: string }>;
  };
  allocation: {
    heading: string;
    body: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    marketLabel: string;
    markets: string[];
    submit: string;
    confirmedTitle: string;
    confirmedBody: string;
    resetAction: string;
    validationError: string;
  };
}

export const KINETA_CONTENT: Record<Locale, KinetaDictionary> = {
  fa: {
    brand: "کینتا ایوو",
    modelCode: "KINETA EVO-R",
    chapters: [
      { id: "kineta-hero", label: "کوپه الکتریکی" },
      { id: "kineta-aero", label: "تونل باد فعال" },
      { id: "kineta-power", label: "سه موتور و گشتاور" },
      { id: "kineta-paint", label: "رنگ و بدنه کربن" },
      { id: "kineta-alloc", label: "سهمیه ساخت" },
    ],
    hero: {
      headline: "تراش‌خورده توسط جریان هوا، بی‌نیاز از احتراق",
      lead: "کینتا EVO-R یک هایپر-جی‌تی تمام‌الکتریکی با شاسی یکپارچهٔ فیبر کربن، سه موتور بردار گشتاور و آیرودینامیک فعال است که با ضریب پسار ۰٫۱۹ و شتاب ۱٫۹ ثانیه مرز فیزیک جاده را جابه‌جا می‌کند.",
      primaryCta: "درخواست سهمیهٔ تولید",
      secondaryCta: "مشاهدهٔ تونل باد زنده",
      stats: [
        { label: "۰ تا ۱۰۰ کیلومتر", value: "۱٫۹ ثانیه" },
        { label: "حداکثر توان", value: "۱٬۲۸۰ اسب" },
        { label: "ضریب پسار هوا", value: "0.19 Cd" },
        { label: "بُرد WLTP", value: "۶۸۰ کیلومتر" },
      ],
    },
    hud: {
      modeLabel: "حالت رانندگی",
      paintLabel: "رنگ بدنه",
      modes: {
        gt: "گرند تورر",
        track: "پیست فعال",
        tunnel: "تونل باد",
      },
      paints: {
        titanium: "تیتانیوم مایع",
        obsidian: "کربن ابسیدین",
        crimson: "لاکی قرمزی",
        glacier: "سفید یخچالی",
      },
    },
    aero: {
      heading: "آیرودینامیک زنده با کانال‌های زیربدنه و بال عقب فعال",
      body: "در حالت تونل باد، خطوط جریان آرام هوا را زنده روی کاپوت کشیده، سقف قطره‌ای و اسپویلر عقب ببینید. در سرعت‌های بالا، بال عقب تا ۱۷ درجه زاویه می‌گیرد تا ۵۴۰ کیلوگرم نیروی روبه‌پایین تولید کند.",
      metrics: [
        {
          label: "حداکثر نیروی داون‌فورس",
          value: "۵۴۰ کیلوگرم",
          note: "تولیدشده در سرعت ۲۵۰ کیلومتر بر ساعت بدون افزایش آشفتگی.",
        },
        {
          label: "ضریب پسار در حالت کروز",
          value: "0.19 Cd",
          note: "جمع‌شدن کامل اسپویلر و بسته‌شدن دریچه‌های خنک‌کاری جلو.",
        },
        {
          label: "واکنش ترمز هوایی",
          value: "۱۴۰ میلی‌ثانیه",
          note: "تغییر زاویهٔ آنی بال عقب هنگام ترمزگیری سنگین در پیست.",
        },
      ],
    },
    powertrain: {
      heading: "توزیع گشتاور سه‌موتوره و شبیه‌ساز نیروی هوا",
      body: "سرعت خودرو را روی اسلایدر تنظیم کنید تا افزایش نیروی روبه‌پایین، گشتاور فعال چرخ‌ها و ارتفاع اسپویلر عقب سه‌بعدی را هم‌زمان مشاهده کنید.",
      sliderTitle: "تله‌متری زندهٔ سرعت و آیرودینامیک",
      speedLabel: "سرعت پیمایش",
      kmhUnit: "km/h",
      downforceLabel: "داون‌فورس فعال",
      kgUnit: "kg",
      torqueLabel: "گشتاور چرخ",
      nmUnit: "Nm",
      wingStatusActive: "اسپویلر فعال در وضعیت پیست: نیروی چسبندگی حداکثری درگیر است.",
      wingStatusCruise: "پروفیل کم‌پسار گرند تورر: جریان آرام برای حداکثر بُرد باتری.",
    },
    coachwork: {
      heading: "بدنهٔ مونوکوک کربن با هشت لایه رنگ سرامیکی",
      body: "هر کینتا EVO-R به صورت دست‌ساز رنگ‌آمیزی و صیقل داده می‌شود. پوشش بدنه را زنده تغییر دهید تا بازتاب نور تونل روی خطوط گلگیرها دگرگون شود.",
      finishes: {
        titanium: {
          name: "تیتانیوم مایع متالیک",
          finish: "پیگمنت آلومینیوم میکرونی با لاک براق",
          caliper: "کالیپر سرامیکی قرمز سیگنال",
        },
        obsidian: {
          name: "کربن ابسیدین مات",
          finish: "بافت کربن نمایان با پوشش ساتن ضدخش",
          caliper: "کالیپر طلایی تیتانیومی",
        },
        crimson: {
          name: "لاکی قرمزی کینتا",
          finish: "هفت لایه رنگ عمیق با عمق آینه‌ای",
          caliper: "کالیپر مشکی آنودایز",
        },
        glacier: {
          name: "مروارید یخچالی",
          finish: "سفید صدفی با ته‌رنگ یخی سرد",
          caliper: "کالیپر آبی آیرودینامیک",
        },
      },
    },
    allocation: {
      heading: "ثبت درخواست سهمیهٔ سری نخست (۹۹ دستگاه)",
      body: "تولید سال نخست کینتا EVO-R به ۹۹ شاسی شماره‌گذاری‌شده محدود است. منطقهٔ تحویل خود را انتخاب کنید تا دعوت‌نامهٔ پیکربندی اختصاصی برایتان ارسال شود.",
      nameLabel: "نام و نام خانوادگی",
      namePlaceholder: "مثلاً: مازیار فرهادی",
      emailLabel: "پست الکترونیک",
      emailPlaceholder: "driver@domain.com",
      marketLabel: "مرکز تحویل",
      markets: ["دبی — نمایشگاه DIFC", "ریاض — مرکز عملکرد", "تهران — تحویل ویژه", "مونیخ — کارخانهٔ کینتا", "ژنو — سالن اختصاصی"],
      submit: "ثبت درخواست سهمیهٔ ساخت",
      confirmedTitle: "درخواست سهمیه ثبت شد",
      confirmedBody:
        "مشاور اختصاصی سری تولید کینتا ظرف ۲۴ ساعت شمارهٔ پرونده و زمان جلسهٔ پیکربندی را ارسال می‌کند.",
      resetAction: "ویرایش درخواست",
      validationError: "لطفاً نام و ایمیل معتبر خود را وارد کنید.",
    },
  },
  en: {
    brand: "Kineta Evo",
    modelCode: "KINETA EVO-R",
    chapters: [
      { id: "kineta-hero", label: "Hyper-GT" },
      { id: "kineta-aero", label: "Wind Tunnel" },
      { id: "kineta-power", label: "Tri-Motor" },
      { id: "kineta-paint", label: "Coachwork" },
      { id: "kineta-alloc", label: "Allocation" },
    ],
    hero: {
      headline: "Sculpted by laminar air, unburdened by combustion",
      lead: "The Kineta EVO-R pairs a carbon monocoque tub, tri-motor torque vectoring, and active underbody aero to deliver 0–100 km/h in 1.9 seconds with a razor-clean 0.19 drag coefficient.",
      primaryCta: "Request build allocation",
      secondaryCta: "Inspect live wind tunnel",
      stats: [
        { label: "0–100 km/h", value: "1.9 s" },
        { label: "Peak output", value: "1,280 hp" },
        { label: "Drag coeff.", value: "0.19 Cd" },
        { label: "WLTP range", value: "680 km" },
      ],
    },
    hud: {
      modeLabel: "Aero mode",
      paintLabel: "Coachwork",
      modes: {
        gt: "Range GT",
        track: "Track Aero",
        tunnel: "Wind Tunnel",
      },
      paints: {
        titanium: "Liquid Titanium",
        obsidian: "Obsidian Carbon",
        crimson: "Signal Crimson",
        glacier: "Glacier Pearl",
      },
    },
    aero: {
      heading: "Active aerodynamics sculpted across every millimeter",
      body: "Engage Wind Tunnel mode to watch live laminar flow ribbons trace the low nose, teardrop canopy, and active rear wing. Above 160 km/h the carbon wing deploys to generate 540 kg of downforce.",
      metrics: [
        {
          label: "Peak active downforce",
          value: "540 kg",
          detail: "",
          note: "Sustained at 250 km/h via venturi floor tunnels and active rear blade.",
        } as { label: string; value: string; note: string },
        {
          label: "Low-drag cruise profile",
          value: "0.19 Cd",
          note: "Rear wing retracts flush while front cooling louvers seal automatically.",
        },
        {
          label: "Airbrake deployment",
          value: "140 ms",
          note: "Electro-hydraulic actuators pitch the wing to 34° under threshold braking.",
        },
      ],
    },
    powertrain: {
      heading: "Tri-motor torque vectoring & live aero telemetry",
      body: "Drag the speed slider to inspect real-time downforce, active wheel torque, and live 3D rear-wing actuation.",
      sliderTitle: "Live velocity & aero simulator",
      speedLabel: "Simulated speed",
      kmhUnit: "km/h",
      downforceLabel: "Active downforce",
      kgUnit: "kg",
      torqueLabel: "Vector torque",
      nmUnit: "Nm",
      wingStatusActive: "Active Track Aero engaged: high-downforce rear blade deployed.",
      wingStatusCruise: "Low-drag GT profile: flush wing for maximum touring range.",
    },
    coachwork: {
      heading: "Pre-preg carbon body under eight-stage ceramic paint",
      body: "Every shell is hand-blocked and finished in liquid-metal pigments. Toggle coachwork below to inspect live clearcoat reflections across the fenders.",
      finishes: {
        titanium: {
          name: "Liquid Titanium Metallic",
          finish: "Fine-flake milled aluminum under glass clearcoat",
          caliper: "Signal Crimson carbon-ceramic calipers",
        },
        obsidian: {
          name: "Satin Obsidian Carbon",
          finish: "Exposed herringbone weave with matte ceramic shield",
          caliper: "Anodized titanium-gold calipers",
        },
        crimson: {
          name: "Kineta Signal Crimson",
          finish: "Seven-stage deep lacquer over tinted metallic base",
          caliper: "Stealth anodized black calipers",
        },
        glacier: {
          name: "Glacier Alabaster Pearl",
          finish: "Cool mineral pearl with crisp blue specular shift",
          caliper: "Aero ice-blue ceramic calipers",
        },
      },
    },
    allocation: {
      heading: "Reserve a First-Series allocation (99 chassis)",
      body: "First-year production of the Kineta EVO-R is capped at ninety-nine numbered chassis. Submit your delivery hub to receive a private commissioning dossier.",
      nameLabel: "Full name",
      namePlaceholder: "e.g. Julian Vance",
      emailLabel: "Email address",
      emailPlaceholder: "driver@domain.com",
      marketLabel: "Delivery studio",
      markets: ["Dubai DIFC", "Munich Atelier", "Geneva Salon", "Riyadh Performance Hub", "Tokyo Aoyama"],
      submit: "Request private allocation",
      confirmedTitle: "Allocation inquiry logged",
      confirmedBody:
        "Our client commissioning director will respond within 24 hours with chassis build windows and track preview dates.",
      resetAction: "Modify inquiry",
      validationError: "Please enter your name and a valid email address.",
    },
  },
  ar: {
    brand: "كينيتا إيفو",
    modelCode: "KINETA EVO-R",
    chapters: [
      { id: "kineta-hero", label: "الكوبيه الكهربائية" },
      { id: "kineta-aero", label: "نفق الرياح" },
      { id: "kineta-power", label: "الدفع الثلاثي" },
      { id: "kineta-paint", label: "الطلاء والكربون" },
      { id: "kineta-alloc", label: "حجز الإنتاج" },
    ],
    hero: {
      headline: "منحوتة بتيارات الهواء، متحرّرة من الاحتراق",
      lead: "تجمع كينيتا EVO-R بين هيكل كربوني أحادي وثلاثة محركات كهربائية بتوزيع عزم نشط وديناميكا هوائية فائقة لتحقيق تسارع 0–100 كم/س خلال 1.9 ثانية بمعامل سحب 0.19 فقط.",
      primaryCta: "اطلب تخصيص مركبة",
      secondaryCta: "عاين نفق الرياح الحي",
      stats: [
        { label: "0–100 كم/س", value: "1.9 ث" },
        { label: "القوة القصوى", value: "1,280 حصان" },
        { label: "معامل السحب", value: "0.19 Cd" },
        { label: "المدى WLTP", value: "680 كم" },
      ],
    },
    hud: {
      modeLabel: "وضع القيادة",
      paintLabel: "طلاء الهيكل",
      modes: {
        gt: "غراند تورر",
        track: "الحلبة النشط",
        tunnel: "نفق الرياح",
      },
      paints: {
        titanium: "تيتانيوم سائل",
        obsidian: "كربون أوبسيديان",
        crimson: "قرمزي لامع",
        glacier: "لؤلؤ جليدي",
      },
    },
    aero: {
      heading: "ديناميكا هوائية حية بقنوات سفلية وجناح خلفي نشط",
      body: "فعّل وضع نفق الرياح لمتابعة خطوط التدفق الانسيابي للهواء فوق المقدمة والسقف القطري والجناح الخلفي. فوق 160 كم/س يرتفع الجناح الكربوني لتوليد 540 كغ من القوة السفلية.",
      metrics: [
        {
          label: "أقصى قوة سفلية",
          value: "540 كغ",
          note: "تتولّد عند سرعة 250 كم/س عبر أنفاق فنتوري والجناح الخلفي.",
        },
        {
          label: "معامل سحب الإبحار",
          value: "0.19 Cd",
          note: "يندمج الجناح تماماً مع الهيكل وتنغلق فتحات التبريد تلقائياً.",
        },
        {
          label: "استجابة الكبح الهوائي",
          value: "140 مللي ث",
          note: "يميل الجناح فوراً بزاوية 34 درجة عند الكبح القوي في الحلبة.",
        },
      ],
    },
    powertrain: {
      heading: "توزيع عزم ثلاثي المحركات ومحاكي القوة السفلية",
      body: "حرّك شريط السرعة لمتابعة القوة السفلية وعزم العجلات وارتفاع الجناح الخلفي على النموذج ثلاثي الأبعاد مباشرة.",
      sliderTitle: "محاكي السرعة والديناميكا الهوائية",
      speedLabel: "السرعة المحاكاة",
      kmhUnit: "كم/س",
      downforceLabel: "القوة السفلية",
      kgUnit: "كغ",
      torqueLabel: "العزم النشط",
      nmUnit: "نيوتن.م",
      wingStatusActive: "وضع الحلبة النشط مفعّل: الجناح الخلفي مرتفع لأقصى تماسك.",
      wingStatusCruise: "وضع السفر منخفض المقاومة: انسيابية قصوى لأطول مدى.",
    },
    coachwork: {
      heading: "هيكل كربوني تحت ثماني طبقات من الطلاء السيراميكي",
      body: "يُصقل كل هيكل يدوياً ويُطلى بأصباغ معدنية سائلة. بدّل اللون أدناه لمعاينة انعكاسات إضاءة النفق على منحنيات الهيكل.",
      finishes: {
        titanium: {
          name: "تيتانيوم سائل معدني",
          finish: "رقائق ألمنيوم دقيقة تحت طبقة حماية زجاجية",
          caliper: "مكابح كربون-سيراميك باللون القرمزي",
        },
        obsidian: {
          name: "كربون أوبسيديان مطفي",
          finish: "نسيج كربون ظاهر مع طبقة ساتان مقاومة",
          caliper: "مكابح ذهبية تيتانيومية",
        },
        crimson: {
          name: "قرمزي كينيتا اللامع",
          finish: "سبع طبقات طلاء عميق بلمعان مرآتي",
          caliper: "مكابح سوداء مؤكسدة",
        },
        glacier: {
          name: "لؤلؤ جليدي بارد",
          finish: "أبيض معدني بلمسة زرقاء ثلجية",
          caliper: "مكابح زرقاء ديناميكية",
        },
      },
    },
    allocation: {
      heading: "احجز حصتك من السلسلة الأولى (99 مركبة)",
      body: "يقتصر إنتاج السنة الأولى من كينيتا EVO-R على تسع وتسعين مركبة مرقّمة. اختر مركز التسليم لتصلك دعوة التخصيص الخاصة.",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "مثال: خالد الدوسري",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "driver@domain.com",
      marketLabel: "مركز التسليم",
      markets: ["دبي — مركز DIFC", "الرياض — صالون الأداء", "ميونخ — مصنع كينيتا", "جنيف — الصالة الخاصة", "الدوحة — لوسيل"],
      submit: "إرسال طلب تخصيص مركبة",
      confirmedTitle: "تم تسجيل طلب التخصيص",
      confirmedBody:
        "سيتواصل معك مدير التخصيص خلال 24 ساعة مع جدول مواعيد التصنيع وتجربة الحلبة الخاصة.",
      resetAction: "تعديل الطلب",
      validationError: "يرجى إدخال الاسم وبريد إلكتروني صحيح.",
    },
  },
};
