import type { Locale } from "./types";

export type NacelleViewId = "assembled" | "cutaway" | "core";
export type ThrottleId = "idle" | "cruise" | "afterburn";

export interface KazeDictionary {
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
    viewLabel: string;
    throttleLabel: string;
    views: Record<NacelleViewId, string>;
    throttles: Record<ThrottleId, string>;
  };
  fan: {
    heading: string;
    body: string;
    metrics: { label: string; value: string; note: string }[];
  };
  core: {
    heading: string;
    body: string;
    telemetry: Record<
      ThrottleId,
      { rpm: string; thrust: string; egt: string; note: string }
    >;
    rpmLabel: string;
    thrustLabel: string;
    egtLabel: string;
  };
  nozzle: {
    heading: string;
    body: string;
    specs: { label: string; value: string }[];
  };
  briefing: {
    heading: string;
    body: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    programLabel: string;
    programs: string[];
    submit: string;
    confirmedTitle: string;
    confirmedBody: string;
    resetAction: string;
    validationError: string;
  };
}

export const KAZE_CONTENT: Record<Locale, KazeDictionary> = {
  fa: {
    brand: "کازه آئرو",
    modelCode: "KAZE TF-900X",
    chapters: [
      { id: "kaze-hero", label: "پیشرانه توربوفن" },
      { id: "kaze-fan", label: "پره‌های تیتانیوم" },
      { id: "kaze-core", label: "هسته و احتراق" },
      { id: "kaze-nozzle", label: "نازل متغیر" },
      { id: "kaze-brief", label: "پرونده فنی" },
    ],
    hero: {
      headline: "تراکمِ ۴۸ به ۱ در قلبِ تیتانیوم و اینکونل",
      lead: "توربوفن هیبریدی کازه TF-900X با ۲۴ پرهٔ پهنِ کربن-تیتانیوم، کمپرسور محوری سه‌طبقه و نازل اگزوز متغیرِ ۱۸پتاله برای جت‌های مافوق‌صوت نسل جدید با سوخت هیدروژن پایدار مهندسی شده است.",
      primaryCta: "دریافت پروندهٔ فنی",
      secondaryCta: "باز کردن برش هسته (Cutaway)",
      specs: [
        { label: "رانش حداکثر", value: "148 kN" },
        { label: "نسبت تراکم", value: "48 : 1" },
        { label: "پره‌های فن جلو", value: "۲۴ پره" },
        { label: "کاهش آلایندگی", value: "−۶۴٪ NOx" },
      ],
    },
    hud: {
      viewLabel: "نمای بدنه",
      throttleLabel: "قدرت موتور",
      views: {
        assembled: "پوسته کامل",
        cutaway: "برش مهندسی",
        core: "هسته خالص",
      },
      throttles: {
        idle: "آرام ۲۲٪",
        cruise: "کروز ۰٫۸۸ ماخ",
        afterburn: "تمام‌قدرت ۱۰۰٪",
      },
    },
    fan: {
      heading: "۲۴ پرهٔ تیتانیومِ تاب‌خورده با لبهٔ حملهٔ ماشین‌کاری‌شده",
      body: "هر پرهٔ فن با زاویهٔ پیچش سه‌بعدی از کامپوزیت کربن و لبهٔ تیتانیوم ساخته شده تا جریان هوای مافوق‌صوت را با حداقل صدای ورودی به کانال بای‌پس و کمپرسور مرکزی هدایت کند.",
      metrics: [
        {
          label: "قطر فن ورودی",
          value: "۲٫۱۸ متر",
          note: "تراش آیرودینامیکی برای نسبت بای‌پس بهینه در ارتفاع ۴۵ هزار پا.",
        },
        {
          label: "حالت برش مهندسی زنده",
          value: "Cutaway",
          note: "پوستهٔ کربنی بالا باز می‌شود تا خطوط سوخت و هستهٔ طلایی نمایان شوند.",
        },
        {
          label: "خنک‌کاری فیلمی توربین",
          value: "۱٬۶۸۰°C",
          note: "پره‌های تک‌کریستال نیکل-اینکونل مقاوم در برابر دمای فوق‌بالا.",
        },
      ],
    },
    core: {
      heading: "تله‌متری زندهٔ دور موتور، محفظهٔ احتراق و اگزوز",
      body: "تراتل را تغییر دهید تا سرعت چرخش فن و کمپرسور، درخشش محفظهٔ احتراق حلقوی، زاویهٔ ۱۸ پتال نازل عقب و امواج شوک الماسی اگزوز زنده تغییر کنند.",
      rpmLabel: "دور هسته (N2)",
      thrustLabel: "نیروی رانش",
      egtLabel: "دمای اگزوز (EGT)",
      telemetry: {
        idle: {
          rpm: "4,200 RPM",
          thrust: "18 kN",
          egt: "465°C",
          note: "حالت زمینی کم‌صدا با حداقل مصرف سوخت و نازل کاملاً باز.",
        },
        cruise: {
          rpm: "12,850 RPM",
          thrust: "96 kN",
          egt: "840°C",
          note: "پیمایش پیوسته در ۰٫۸۸ ماخ با بیشترین بازده حرارتی و احتراق پایدار.",
        },
        afterburn: {
          rpm: "16,900 RPM",
          thrust: "148 kN",
          egt: "1,190°C",
          note: "رانش حداکثری با انقباض پتال‌های نازل و تشکیل الماس‌های شوک پلاسما.",
        },
      },
    },
    nozzle: {
      heading: "نازل همگرا-واگرای متغیر با ۱۸ پتال تیتانیومی مفصلی",
      body: "عملگرهای الکتروهیدرودینامیکی قطر خروجی اگزوز را متناسب با ارتفاع و سرعت تنظیم می‌کنند تا امواج شوک خروجی بدون اتلاف انرژی به رانش مستقیم تبدیل شوند.",
      specs: [
        { label: "تعداد پتال‌های نازل", value: "۱۸ واحد" },
        { label: "جنس محفظه اگزوز", value: "Inconel 718" },
        { label: "لوله‌های سوخت هسته", value: "تیتانیوم بافته" },
        { label: "وزن خشک پیشرانه", value: "۲٬۱۴۰ کیلوگرم" },
      ],
    },
    briefing: {
      heading: "درخواست پروندهٔ مهندسی و جلسهٔ فنی کازه آئرو",
      body: "مستندات کامل CAD، منحنی‌های رانش در ارتفاع و برنامهٔ تست زمینی برای تیم‌های هوانوردی و شرکای صنعتی قابل ارائه است.",
      nameLabel: "نام و عنوان شغلی",
      namePlaceholder: "مثلاً: مهندس کیوان ناصری",
      emailLabel: "پست الکترونیک سازمانی",
      emailPlaceholder: "propulsion@aerospace.com",
      programLabel: "بخش همکاری",
      programs: ["ادغام بدنهٔ جت تجاری مافوق‌صوت", "توسعهٔ پیشرانهٔ هیدروژنی پایدار", "تست توربین و مواد تک‌کریستال"],
      submit: "ارسال درخواست پروندهٔ فنی",
      confirmedTitle: "درخواست پروندهٔ فنی ثبت شد",
      confirmedBody:
        "تیم مهندسی پیشرانهٔ کازه ظرف ۲۴ ساعت بستهٔ مشخصات و زمان جلسهٔ فنی را ارسال می‌کند.",
      resetAction: "ثبت درخواست جدید",
      validationError: "لطفاً نام و ایمیل معتبر خود را وارد کنید.",
    },
  },
  en: {
    brand: "Kaze Aero",
    modelCode: "KAZE TF-900X",
    chapters: [
      { id: "kaze-hero", label: "Turbofan" },
      { id: "kaze-fan", label: "Titanium Fan" },
      { id: "kaze-core", label: "Core & Plume" },
      { id: "kaze-nozzle", label: "Variable Nozzle" },
      { id: "kaze-brief", label: "Tech Dossier" },
    ],
    hero: {
      headline: "48:1 pressure ratio forged in titanium and Inconel",
      lead: "The Kaze TF-900X hybrid-electric turbofan unites 24 wide-chord twisted titanium fan blades, a three-stage high-pressure core, and an 18-petal variable nozzle built for sustainable supersonic flight.",
      primaryCta: "Request technical dossier",
      secondaryCta: "Open live cutaway view",
      specs: [
        { label: "Peak thrust", value: "148 kN" },
        { label: "Pressure ratio", value: "48 : 1" },
        { label: "Fan blades", value: "24 swept" },
        { label: "NOx reduction", value: "-64%" },
      ],
    },
    hud: {
      viewLabel: "Nacelle",
      throttleLabel: "Throttle",
      views: {
        assembled: "Full Nacelle",
        cutaway: "Cutaway",
        core: "Exposed Core",
      },
      throttles: {
        idle: "Idle 22%",
        cruise: "Mach 0.88",
        afterburn: "Full Burn 100%",
      },
    },
    fan: {
      heading: "Twenty-four twisted wide-chord titanium blades",
      body: "Each fan blade combines hollow-core carbon acoustics with CNC-machined titanium leading edges, ingesting laminar intake air while driving dual counter-rotating compressor spools behind the spinner.",
      metrics: [
        {
          label: "Intake fan diameter",
          value: "2.18 m",
          note: "Sculpted bypass ratio calibrated for 45,000 ft super-cruise.",
        },
        {
          label: "Live engineering cutaway",
          value: "Split Shell",
          note: "Retract the carbon cowling live to inspect braided fuel lines and rotors.",
        },
        {
          label: "Turbine inlet rating",
          value: "1,680°C",
          note: "Single-crystal Inconel blades with laser-drilled film cooling channels.",
        },
      ],
    },
    core: {
      heading: "Live spool telemetry, combustor glow & shock-diamond plume",
      body: "Step the throttle below to accelerate the 24-blade fan and inner rotors, ignite the annular combustor, contract the 18 exhaust petals, and project Mach shock diamonds.",
      rpmLabel: "Core speed (N2)",
      thrustLabel: "Net thrust",
      egtLabel: "Exhaust temp (EGT)",
      telemetry: {
        idle: {
          rpm: "4,200 RPM",
          thrust: "18 kN",
          egt: "465°C",
          note: "Quiet ground idle with wide-open nozzle geometry and minimal fuel burn.",
        },
        cruise: {
          rpm: "12,850 RPM",
          thrust: "96 kN",
          egt: "840°C",
          note: "Optimal Mach 0.88 thermal efficiency with balanced blue-amber core combustion.",
        },
        afterburn: {
          rpm: "16,900 RPM",
          thrust: "148 kN",
          egt: "1,190°C",
          note: "Maximum wet thrust: variable petals converge and plasma Mach diamonds lock.",
        },
      },
    },
    nozzle: {
      heading: "Eighteen articulated titanium convergent-divergent petals",
      body: "Electro-hydraulic ring actuators modulate exit area continuously across altitude bands, converting supersonic exhaust velocity directly into clean forward thrust.",
      specs: [
        { label: "Nozzle petals", value: "18 articulated" },
        { label: "Hot-section alloy", value: "Inconel 718" },
        { label: "Core manifolds", value: "Braided Ti-6Al" },
        { label: "Dry mass", value: "2,140 kg" },
      ],
    },
    briefing: {
      heading: "Request the TF-900X propulsion engineering dossier",
      body: "Full altitude thrust decks, nacelle CAD envelopes, and test-cell schedules are available to airframe partners and propulsion teams.",
      nameLabel: "Name & role",
      namePlaceholder: "e.g. Dr. Kenji Takahashi",
      emailLabel: "Work email",
      emailPlaceholder: "propulsion@aerospace.com",
      programLabel: "Program focus",
      programs: ["Supersonic Business Airframe Integration", "Sustainable Hydrogen Core Program", "Single-Crystal Hot Section Materials"],
      submit: "Request engineering dossier",
      confirmedTitle: "Technical briefing logged",
      confirmedBody:
        "Our chief propulsion liaison will send the TF-900X specification pack and NDA review slot within 24 hours.",
      resetAction: "Submit another inquiry",
      validationError: "Please enter your name and a valid work email.",
    },
  },
  ar: {
    brand: "كازي أيرو",
    modelCode: "KAZE TF-900X",
    chapters: [
      { id: "kaze-hero", label: "المحرك التوربيني" },
      { id: "kaze-fan", label: "شفرات التيتانيوم" },
      { id: "kaze-core", label: "النواة والاحتراق" },
      { id: "kaze-nozzle", label: "الفوهة المتغيرة" },
      { id: "kaze-brief", label: "الملف الهندسي" },
    ],
    hero: {
      headline: "نسبة ضغط 48:1 مصاغة من التيتانيوم والإنكونيل",
      lead: "يجمع محرك كازي TF-900X التوربيني بين 24 شفرة تيتانيوم عريضة ملتوية وضاغط محوري ثلاثي المراحل وفوهة عادم متغيرة من 18 بتلة للطيران الأسرع من الصوت بوقود مستدام.",
      primaryCta: "اطلب الملف الهندسي",
      secondaryCta: "افتح المقطع العرضي الحي",
      specs: [
        { label: "الدفع الأقصى", value: "148 kN" },
        { label: "نسبة الضغط", value: "48 : 1" },
        { label: "شفرات المروحة", value: "24 شفرة" },
        { label: "خفض الانبعاثات", value: "-64% NOx" },
      ],
    },
    hud: {
      viewLabel: "عرض الهيكل",
      throttleLabel: "قدرة الدفع",
      views: {
        assembled: "الغلاف الكامل",
        cutaway: "مقطع هندسي",
        core: "النواة المكشوفة",
      },
      throttles: {
        idle: "هادئ 22%",
        cruise: "إبحار 0.88 ماخ",
        afterburn: "دفع كامل 100%",
      },
    },
    fan: {
      heading: "أربع وعشرون شفرة تيتانيوم ملتوية بحواف مصقولة",
      body: "تجمع كل شفرة بين خفة ألياف الكربون وصلابة حواف التيتانيوم لتوجيه تدفّق الهواء بدقة نحو مجرى التمرير والضاغط متعدد المراحل خلف المخروط الأمامي.",
      metrics: [
        {
          label: "قطر مروحة السحب",
          value: "2.18 م",
          note: "هندسة انسيابية مضبوطة للتحليق على ارتفاع 45 ألف قدم.",
        },
        {
          label: "مقطع هندسي حي (Cutaway)",
          value: "غلاف مفتوح",
          note: "افتح الغلاف الكربوني فوراً لمعاينة أنابيب الوقود والنواة الدوّارة.",
        },
        {
          label: "تحمّل حرارة التوربين",
          value: "1,680°C",
          note: "شفرات إنكونيل أحادية البلورة بقنوات تبريد بالليزر.",
        },
      ],
    },
    core: {
      heading: "بيانات الدوران الحيّة وتوهّج غرفة الاحتراق والعادم",
      body: "بدّل مستوى الدفع لملاحظة تسارع المروحة، وتوهّج غرفة الاحتراق الحلقية، وانقباض بتلات الفوهة الخلفية وتشكّل ماسات الصدمة الفوق صوتية.",
      rpmLabel: "سرعة النواة (N2)",
      thrustLabel: "قوة الدفع",
      egtLabel: "حرارة العادم",
      telemetry: {
        idle: {
          rpm: "4,200 RPM",
          thrust: "18 kN",
          egt: "465°C",
          note: "تشغيل أرضي هادئ مع فوهة مفتوحة بالكامل واستهلاك أدنى للوقود.",
        },
        cruise: {
          rpm: "12,850 RPM",
          thrust: "96 kN",
          egt: "840°C",
          note: "كفاءة حرارية مثالية عند 0.88 ماخ مع احتراق أزرق عنبري متوازن.",
        },
        afterburn: {
          rpm: "16,900 RPM",
          thrust: "148 kN",
          egt: "1,190°C",
          note: "أقصى دفع: تنقبض بتلات الفوهة وتتوهّج موجات البلازما الخلفية.",
        },
      },
    },
    nozzle: {
      heading: "ثماني عشرة بتلة تيتانيوم مفصلية متغيرة الفتحة",
      body: "تعدّل المشغّلات الحلقية قطر فوهة العادم باستمرار وفق الارتفاع والسرعة لتحويل طاقة الغازات مباشرة إلى دفع أمامي نقي.",
      specs: [
        { label: "بتلات الفوهة", value: "18 وحدة" },
        { label: "سبيكة القسم الساخن", value: "Inconel 718" },
        { label: "أنابيب النواة", value: "تيتانيوم مضفور" },
        { label: "الوزن الجاف", value: "2,140 كغ" },
      ],
    },
    briefing: {
      heading: "اطلب الملف الهندسي لمحرك كازي TF-900X",
      body: "تتوفر منحنيات الدفع التفصيلية ونماذج الأبعاد وجداول الاختبارات الأرضية لشركاء صناعة الطيران.",
      nameLabel: "الاسم والمنصب",
      namePlaceholder: "مثال: م. عمر الحربي",
      emailLabel: "البريد الإلكتروني المهني",
      emailPlaceholder: "propulsion@aerospace.com",
      programLabel: "مجال التعاون",
      programs: ["دمج محركات الطائرات الأسرع من الصوت", "برنامج نواة الهيدروجين المستدام", "سبائك القسم الساخن أحادية البلورة"],
      submit: "إرسال طلب الملف الهندسي",
      confirmedTitle: "تم استلام طلب الملف الهندسي",
      confirmedBody:
        "سيتواصل معك فريق هندسة الدفع خلال 24 ساعة مع حزمة المواصفات وموعد الإحاطة الفنية.",
      resetAction: "إرسال طلب جديد",
      validationError: "يرجى إدخال الاسم وبريد إلكتروني مهني صحيح.",
    },
  },
};
