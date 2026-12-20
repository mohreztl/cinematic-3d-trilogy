import type { Locale } from "./types";

export type MechStanceId = "assault" | "aegis" | "overdrive";
export type MechCoatId = "valkyrie" | "gunmetal" | "crimson";

export interface ValkyrieDictionary {
  brand: string;
  tagline: string;
  hero: {
    headline: string;
    lead: string;
    primaryCta: string;
    fireCta: string;
    statusOnline: string;
  };
  hud: {
    stanceLabel: string;
    stances: Record<MechStanceId, string>;
    coatLabel: string;
    coats: Record<MechCoatId, string>;
    reactorLabel: string;
    shieldLabel: string;
    reduceShake: string;
    sfxToggle: string;
    popLabel: Record<MechStanceId, string>;
  };
  loadout: {
    heading: string;
    body: string;
    stats: { key: string; label: string; value: number; unit: string }[];
    stanceDetails: Record<
      MechStanceId,
      { title: string; role: string; desc: string; stats: [number, number, number, number] }
    >;
  };
  factionsHeading: string;
  factions: { code: string; title: string; zone: string; body: string }[];
  editionsHeading: string;
  editions: {
    name: string;
    price: string;
    platform: string;
    perks: string[];
    cta: string;
    featured?: boolean;
  }[];
  enlist: {
    heading: string;
    body: string;
    callsignLabel: string;
    callsignPlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    submit: string;
    confirmed: string;
    validationError: string;
  };
}

export const VALKYRIE_CONTENT: Record<Locale, ValkyrieDictionary> = {
  fa: {
    brand: "والکری زیرو",
    tagline: "اکشن تاکتیکی مِکا · آشیانهٔ مداری",
    hero: {
      headline: "فرماندهیِ زره تیتانیومیِ ۱۸ متری در نبردهای مداری بدون گرانش",
      lead: "والکری زیرو یک بازی اکشن مِکای نسل جدید با فیزیک پس‌زدن ریل‌گان، سپر انرژی هگزاگونال و نبردهای ۶۰ فریم در کلونی‌های سقوط‌کردهٔ مدار پایین است.",
      primaryCta: "ثبت‌نام بتای بسته",
      fireCta: "آزمایش شلیک ریل‌گان",
      statusOnline: "رآکتور آرک آنلاین · 98.4%",
    },
    hud: {
      stanceLabel: "حالت نبرد",
      stances: {
        assault: "تهاجمی",
        aegis: "سپر ایجیس",
        overdrive: "اوردرایو",
      },
      coatLabel: "پوشش زره",
      coats: {
        valkyrie: "سفید والکری",
        gunmetal: "تیتانیوم تیره",
        crimson: "قرمز فرماندهی",
      },
      reactorLabel: "خروجی رآکتور",
      shieldLabel: "یکپارچگی سپر",
      reduceShake: "کاهش لرزش",
      sfxToggle: "صدای HUD",
      popLabel: {
        assault: "+4,850 RAIL HIT",
        aegis: "AEGIS DOME 100%",
        overdrive: "+9,420 MW SURGE",
      },
    },
    loadout: {
      heading: "آشیانهٔ شخصی‌سازی — حالت نبرد و بالانس زره را زنده بسنجید",
      body: "تغییر میان حالت تهاجمی، سپر ایجیس و اوردرایو نه‌تنها هندسهٔ ریل‌گان‌ها و سپر هگزاگونال سه‌بعدی را عوض می‌کند، بلکه نمودار عملکرد مِکا را در لحظه به‌روزرسانی می‌کند.",
      stats: [
        { key: "armor", label: "استحکام زره", value: 84, unit: "84 / 100" },
        { key: "firepower", label: "قدرت آتش ریل‌گان", value: 94, unit: "94 / 100" },
        { key: "mobility", label: "شتاب رانشگرها", value: 78, unit: "78 / 100" },
        { key: "reactor", label: "پایداری رآکتور", value: 88, unit: "88 / 100" },
      ],
      stanceDetails: {
        assault: {
          title: "پیکربندی تهاجمی MK-IV",
          role: "تخریب دوربرد و نفوذ به زره",
          desc: "ریل‌گان‌های دوقلوی شانه در زاویهٔ شلیک قفل می‌شوند تا با کمترین افت انرژی، زره‌های سنگین هدف را بشکافند.",
          stats: [78, 96, 82, 84],
        },
        aegis: {
          title: "پیکربندی دفاعی سپر ایجیس",
          role: "میدان حفاظتی فرسنل ۳۶۰ درجه",
          desc: "گنبد انرژی هگزاگونال با شیدر انکسار فرسنل فعال می‌شود و ضربات پلاسمایی دشمن را جذب و به رآکتور برمی‌گرداند.",
          stats: [98, 68, 66, 95],
        },
        overdrive: {
          title: "پیکربندی اوردرایو یونی",
          role: "حداکثر شتاب و نبرد نزدیک",
          desc: "محدودکننده‌های حرارتی آزاد می‌شوند؛ رانشگرهای پشتی به حداکثر فشار می‌رسند و قدرت تخریب تا مرز بحرانی اوج می‌گیرد.",
          stats: [64, 99, 98, 72],
        },
      },
    },
    factionsHeading: "سه جبههٔ عملیاتی در فصل نخست",
    factions: [
      {
        code: "SEC-01",
        title: "آسانسور مداری هیپریون",
        zone: "ارتفاع ۴۲۰ کیلومتر",
        body: "نبرد عمودی روی ستون‌های سقوط‌کردهٔ آسانسور فضایی در میان رعدوبرق‌های یونوسفر.",
      },
      {
        code: "SEC-04",
        title: "کورهٔ تیتانیوم سیارهٔ خاکستر",
        zone: "دمای سطح ۵۸۰°C",
        body: "آشیانهٔ صنعتیِ متروکه با رودهای فلز مذاب و مدیریت پیوستهٔ دمای رآکتور مِکا.",
      },
      {
        code: "SEC-09",
        title: "ارگِ یخی مدار اروپا",
        zone: "گرانش ۰.۱۳G",
        body: "پرش‌های طولانی با رانشگرهای سرد روی شکاف‌های یخی و ایستگاه‌های مخابراتی زیرسطحی.",
      },
    ],
    editionsHeading: "نسخه‌های انتشار جهانی",
    editions: [
      {
        name: "نسخهٔ استاندارد خلبان",
        price: "۵۹ دلار",
        platform: "PC · PS5 · Xbox Series X",
        perks: [
          "کمپین داستانی کامل ۱۲ مرحله‌ای",
          "بخش چندنفرهٔ تاکتیکی ۶ در برابر ۶",
          "پوشش زره سفید والکری و تیتانیوم",
        ],
        cta: "پیش‌خرید نسخهٔ استاندارد",
      },
      {
        name: "نسخهٔ کلکسیونی فرمانده",
        price: "۸۹ دلار",
        platform: "دسترسی زودهنگام ۷۲ ساعته",
        perks: [
          "تمامی محتوای استاندارد + ۳ مِکای ویژه",
          "پوشش قرمز فرماندهی و شیدر ریل‌گان طلایی",
          "آلبوم موسیقی متن و کتاب طراحی آشیانه",
        ],
        cta: "انتخاب نسخهٔ کلکسیونی",
        featured: true,
      },
    ],
    enlist: {
      heading: "اعزام به تست شبکهٔ بستهٔ والکری زیرو",
      body: "کد خلبانی و ایمیل خود را ثبت کنید تا کلید استیم یا کنسول در موج بعدی آزمایش مداری برایتان ارسال شود.",
      callsignLabel: "کد خلبان (Callsign)",
      callsignPlaceholder: "مثلاً: NOVA-07",
      emailLabel: "پست الکترونیک",
      emailPlaceholder: "pilot@valkyrie-zero.gg",
      submit: "تأیید اعزام به بتا",
      confirmed: "کد خلبانی شما در فهرست اعزام بتای والکری زیرو ثبت شد.",
      validationError: "لطفاً کد خلبان و ایمیل معتبر وارد کنید.",
    },
  },
  en: {
    brand: "Valkyrie Zero",
    tagline: "Tactical Mecha Action · Orbital Hangar",
    hero: {
      headline: "Pilot an 18-meter titanium warframe across zero-G orbital battlegrounds",
      lead: "Valkyrie Zero delivers tactile railgun recoil, live Fresnel hex-shield deflection, and 60 fps aerial mecha combat through shattered low-orbit megastructures.",
      primaryCta: "Enlist for closed beta",
      fireCta: "Test railgun salvo",
      statusOnline: "ARC REACTOR ONLINE · 98.4%",
    },
    hud: {
      stanceLabel: "Combat stance",
      stances: {
        assault: "Assault",
        aegis: "Aegis Shield",
        overdrive: "Overdrive",
      },
      coatLabel: "Armor coat",
      coats: {
        valkyrie: "Valkyrie White",
        gunmetal: "Stealth Titanium",
        crimson: "Crimson Ace",
      },
      reactorLabel: "Reactor output",
      shieldLabel: "Shield integrity",
      reduceShake: "Reduce shake",
      sfxToggle: "HUD SFX",
      popLabel: {
        assault: "+4,850 RAIL HIT",
        aegis: "AEGIS DOME 100%",
        overdrive: "+9,420 MW SURGE",
      },
    },
    loadout: {
      heading: "Live hangar loadout — test stances, shields, and armor balance",
      body: "Switch between Assault, Aegis Shield, and Overdrive to reconfigure the shoulder railguns, ignite the GLSL Fresnel barrier dome, and inspect real-time telemetry.",
      stats: [
        { key: "armor", label: "Armor rating", value: 84, unit: "84 / 100" },
        { key: "firepower", label: "Railgun firepower", value: 94, unit: "94 / 100" },
        { key: "mobility", label: "Thruster agility", value: 78, unit: "78 / 100" },
        { key: "reactor", label: "Reactor stability", value: 88, unit: "88 / 100" },
      ],
      stanceDetails: {
        assault: {
          title: "MK-IV Assault Configuration",
          role: "Long-range armor piercing",
          desc: "Twin shoulder electromagnetic railguns lock forward for sustained hyper-velocity kinetic salvos with crisp recoil dampening.",
          stats: [78, 96, 82, 84],
        },
        aegis: {
          title: "Aegis Fresnel Barrier Mode",
          role: "360° directional plasma deflection",
          desc: "Projects a hexagonal Fresnel energy dome that absorbs incoming orbital fire and feeds capacitor charge back into the core.",
          stats: [98, 68, 66, 95],
        },
        overdrive: {
          title: "Ion Overdrive Protocol",
          role: "Maximum thruster velocity & burst",
          desc: "Drops thermal limiters across dorsal Vernier pods, unlocking peak speed and lethal plasma surge output at reduced armor efficiency.",
          stats: [64, 99, 98, 72],
        },
      },
    },
    factionsHeading: "Three orbital warzones in Season One",
    factions: [
      {
        code: "SEC-01",
        title: "Hyperion Orbital Tether",
        zone: "Altitude 420 km",
        body: "Vertical combat along a severed carbon space-elevator tower amid ionospheric lightning storms.",
      },
      {
        code: "SEC-04",
        title: "Cinder Foundry Crucible",
        zone: "Surface 580°C",
        body: "Abandoned smelting canyon where thermal radiator management determines every duel.",
      },
      {
        code: "SEC-09",
        title: "Europa Cryo-Citadel",
        zone: "0.13G Low Gravity",
        body: "Extended boost-glide trajectories across fractured blue ice shelves and sunken relay vaults.",
      },
    ],
    editionsHeading: "Global Launch Editions",
    editions: [
      {
        name: "Standard Pilot Edition",
        price: "$59",
        platform: "PC · PS5 · Xbox Series X",
        perks: [
          "Full 12-mission single-player campaign",
          "6v6 tactical hangar multiplayer",
          "Valkyrie White & Stealth Titanium liveries",
        ],
        cta: "Pre-order Standard",
      },
      {
        name: "Commander Collector Edition",
        price: "$89",
        platform: "72-Hour Early Deployment",
        perks: [
          "Everything in Standard + 3 prototype frames",
          "Crimson Ace armor coat & gilded railgun finish",
          "Digital orchestral OST & hangar blueprint artbook",
        ],
        cta: "Choose Collector Edition",
        featured: true,
      },
    ],
    enlist: {
      heading: "Enlist for the Valkyrie Zero Closed Network Test",
      body: "Register your pilot callsign and email to receive Steam or console keys in the upcoming orbital stress test.",
      callsignLabel: "Pilot callsign",
      callsignPlaceholder: "e.g. NOVA-07",
      emailLabel: "Email address",
      emailPlaceholder: "pilot@valkyrie-zero.gg",
      submit: "Confirm beta enlistment",
      confirmed: "Pilot callsign registered for the Valkyrie Zero closed beta.",
      validationError: "Please enter a valid callsign and email address.",
    },
  },
  ar: {
    brand: "فالكيري زيرو",
    tagline: "أكشن ميكا تكتيكي · حظيرة مدارية",
    hero: {
      headline: "قُد درعاً قتالياً من التيتانيوم بطول ١٨ متراً في معارك المدار",
      lead: "تجمع فالكيري زيرو بين ارتداد مدافع الريل-غان الفيزيائي، ودرع الطاقة السداسي، ومعارك الميكا السريعة بمعدل ٦٠ إطاراً عبر المحطات المدارية المحطّمة.",
      primaryCta: "سجّل في البيتا المغلقة",
      fireCta: "اختبار إطلاق الريل-غان",
      statusOnline: "المفاعل القوسي نشط · 98.4%",
    },
    hud: {
      stanceLabel: "وضعية القتال",
      stances: {
        assault: "هجوم",
        aegis: "درع إيجيس",
        overdrive: "أوفردرايف",
      },
      coatLabel: "طلاء الدرع",
      coats: {
        valkyrie: "أبيض فالكيري",
        gunmetal: "تيتانيوم داكن",
        crimson: "قرمزي قيادي",
      },
      reactorLabel: "طاقة المفاعل",
      shieldLabel: "سلامة الدرع",
      reduceShake: "تقليل الاهتزاز",
      sfxToggle: "أصوات الواجهة",
      popLabel: {
        assault: "+4,850 RAIL HIT",
        aegis: "AEGIS DOME 100%",
        overdrive: "+9,420 MW SURGE",
      },
    },
    loadout: {
      heading: "حظيرة التجهيز الحية — اختبر الوضعيات وتوازن الدرع فوراً",
      body: "بدّل بين الهجوم ودرع إيجيس وأوفردرايف لتعديل مدافع الكتف وتفعيل قبة الطاقة السداسية ومتابعة مؤشرات الأداء في الوقت الحقيقي.",
      stats: [
        { key: "armor", label: "صلابة الدرع", value: 84, unit: "84 / 100" },
        { key: "firepower", label: "قوة النيران", value: 94, unit: "94 / 100" },
        { key: "mobility", label: "مناورة الدوافع", value: 78, unit: "78 / 100" },
        { key: "reactor", label: "استقرار المفاعل", value: 88, unit: "88 / 100" },
      ],
      stanceDetails: {
        assault: {
          title: "وضعية الهجوم MK-IV",
          role: "اختراق الدروع بعيد المدى",
          desc: "تتقدم مدافع الريل-غان الكهرومغناطيسية على الكتفين لإطلاق رشقات حركية فائقة السرعة بدقة عالية.",
          stats: [78, 96, 82, 84],
        },
        aegis: {
          title: "وضعية درع إيجيس السداسي",
          role: "صد بلازمي بزاوية 360 درجة",
          desc: "تُفعّل قبة طاقة بتقنية انعكاس فرسنل لامتصاص الهجمات وإعادة شحن قلب المفاعل القوسي.",
          stats: [98, 68, 66, 95],
        },
        overdrive: {
          title: "بروتوكول الأوفردرايف الأيوني",
          role: "أقصى سرعة وانفجار قتالي",
          desc: "تُحرَّر محددات الحرارة في الدوافع الخلفية للوصول إلى أقصى تسارع وقوة ضرب حاسمة.",
          stats: [64, 99, 98, 72],
        },
      },
    },
    factionsHeading: "ثلاث مناطق قتال في الموسم الأول",
    factions: [
      {
        code: "SEC-01",
        title: "المصعد المداري هايبريون",
        zone: "ارتفاع 420 كم",
        body: "قتال عمودي فوق أعمدة المصعد الفضائي المنهار وسط عواصف الغلاف الأيوني.",
      },
      {
        code: "SEC-04",
        title: "مصهر التيتانيوم الملتهب",
        zone: "حرارة السطح 580°C",
        body: "حظيرة صناعية مهجورة فوق أنهار المعدن المصهور تتطلب إدارة دقيقة لحرارة المفاعل.",
      },
      {
        code: "SEC-09",
        title: "قلعة الجليد في يوروبا",
        zone: "جاذبية 0.13G",
        body: "قفزات دفع طويلة فوق الصدوع الجليدية الزرقاء ومحطات الإرسال المدفونة.",
      },
    ],
    editionsHeading: "إصدارات الإطلاق العالمي",
    editions: [
      {
        name: "إصدار الطيار القياسي",
        price: "59$",
        platform: "PC · PS5 · Xbox Series X",
        perks: [
          "طور قصة كامل من ١٢ مهمة مدارية",
          "طور لعب جماعي تكتيكي ٦ ضد ٦",
          "طلاء أبيض فالكيري والتيتانيوم الداكن",
        ],
        cta: "اطلب الإصدار القياسي",
      },
      {
        name: "إصدار القائد للمقتنين",
        price: "89$",
        platform: "وصول مبكر قبل 72 ساعة",
        perks: [
          "كل مزايا القياسي + ٣ هياكل تجريبية",
          "طلاء القرمزي القيادي وتشطيب ذهبي للريل-غان",
          "الموسيقى التصويرية الرقمية وكتاب المخططات",
        ],
        cta: "اختر إصدار المقتنين",
        featured: true,
      },
    ],
    enlist: {
      heading: "انضم لاختبار الشبكة المغلق لفالكيري زيرو",
      body: "سجّل نداء الطيار وبريدك الإلكتروني لاستلام مفتاح التجربة في الموجة القادمة.",
      callsignLabel: "نداء الطيار (Callsign)",
      callsignPlaceholder: "مثال: NOVA-07",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "pilot@valkyrie-zero.gg",
      submit: "تأكيد التسجيل في البيتا",
      confirmed: "تم تسجيل نداء الطيار بنجاح في قائمة اختبار فالكيري زيرو.",
      validationError: "يرجى إدخال نداء الطيار وبريد إلكتروني صحيح.",
    },
  },
};
