import type { Locale } from "./types";

export type TurntableSpeedId = "standby" | "rpm33" | "rpm45";
export type PressingId = "tehran" | "vienna" | "andalus";

export interface PressingProfile {
  id: PressingId;
  title: string;
  artist: string;
  format: string;
  labelHex: string;
  waveHex: string;
  baseFreq: number;
  note: string;
}

export interface AurumDictionary {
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
    speedLabel: string;
    speeds: Record<TurntableSpeedId, string>;
    soundOn: string;
    soundOff: string;
  };
  platter: {
    heading: string;
    body: string;
    metrics: { label: string; value: string; detail: string }[];
  };
  tonearm: {
    heading: string;
    body: string;
    pressingTitle: string;
    pressings: Record<PressingId, PressingProfile>;
  };
  valves: {
    heading: string;
    body: string;
    specs: { label: string; value: string }[];
  };
  audition: {
    heading: string;
    body: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    roomLabel: string;
    rooms: string[];
    submit: string;
    confirmedTitle: string;
    confirmedBody: string;
    resetAction: string;
    validationError: string;
  };
}

export const AURUM_CONTENT: Record<Locale, AurumDictionary> = {
  fa: {
    brand: "اوروم آکوستیکا",
    modelCode: "AURUM REFERENCE-01",
    chapters: [
      { id: "aurum-hero", label: "صفحه‌گردان مرجع" },
      { id: "aurum-platter", label: "شناوری مغناطیسی" },
      { id: "aurum-tonearm", label: "بازوی کربنی و صفحه‌ها" },
      { id: "aurum-valves", label: "لامپ‌های کلاس A" },
      { id: "aurum-audition", label: "شنود خصوصی" },
    ],
    hero: {
      headline: "سکوت مطلق میانِ دو نت، جوهرِ موسیقی است",
      lead: "اوروم مرجع ۰۱ یک صفحه‌گردان آنالوگ دست‌ساز از برنج تراش‌خورده، چوب گردوی کهنه و طبقهٔ پیش‌تقویت‌کنندهٔ لامپی ۳۰۰B است؛ طراحی‌شده برای بازتولید زندهٔ بافت ارکستر بدون ذره‌ای لرزش مکانیکی.",
      primaryCta: "رزرو جلسهٔ شنود خصوصی",
      secondaryCta: "بررسی مکانیک پلاتر",
      specs: [
        { label: "جرم پلاتر برنجی", value: "۱۸٫۴ کیلوگرم" },
        { label: "پایداری دور", value: "±۰٫۰۰۴٪" },
        { label: "نسبت سیگنال به نویز", value: "۹۲ dB" },
        { label: "طبقهٔ خروجی", value: "Dual 300B" },
      ],
    },
    hud: {
      speedLabel: "حالت چرخش",
      speeds: {
        standby: "توقف",
        rpm33: "۳۳⅓ دور",
        rpm45: "۴۵ دور",
      },
      soundOn: "پخش هارمونیک",
      soundOff: "بی‌صدا",
    },
    platter: {
      heading: "پلاتر هجده‌کیلوییِ معلق بر میدان مغناطیسی",
      body: "دو آهنربای نئودیمیوم هم‌قطب وزن کامل صفحهٔ برنجی را از یاتاقان یاقوتی جدا می‌کنند تا اصطکاک عمودی به صفر نزدیک شود و زمینهٔ موسیقی در تاریکی مطلق بنشیند.",
      metrics: [
        {
          label: "بلوک برنج یکپارچه CNC",
          value: "۶۲ میلی‌متر",
          detail: "تراش‌خورده از شمش توپر با بالانس لیزری دینامیک.",
        },
        {
          label: "پایه‌های ایزولاسیون سه‌نقطه‌ای",
          value: "۱٫۴ هرتز",
          detail: "حذف کامل ارتعاشات کف اتاق و طنین بم بلندگوها.",
        },
        {
          label: "محور سرامیکی با نشیمن یاقوت",
          value: "۰٫۰۰۲ میلی‌متر",
          detail: "روان‌کاری دائمی با فیلم روغن مصنوعی بدون نیاز به سرویس.",
        },
      ],
    },
    tonearm: {
      heading: "بازوی ۱۲ اینچی کربن و تعقیب میکرونی شیارها",
      body: "بازوی یک‌تکه از الیاف کربن با یاتاقان دوگانهٔ ژیروسکوپی؛ هر صفحهٔ وینیل را در زیر انتخاب کنید تا لیبل مرکز، رنگ موج‌های هارمونیک و بافت صوتی صحنه زنده تغییر کند.",
      pressingTitle: "انتخاب صفحهٔ وینیل برای آزمایش زنده",
      pressings: {
        tehran: {
          id: "tehran",
          title: "شبانهٔ تهران — سنتور و ویولنسل",
          artist: "آنسامبل زاگرس · ضبط مستقیم نوار آنالوگ",
          format: "180g Audiophile · 33⅓ RPM",
          labelHex: "#d99b43",
          waveHex: "#e6b468",
          baseFreq: 196,
          note: "طنین شفاف سیم‌های فلزی در کنار گرمای بم ویولنسل در سالن چوبی.",
        },
        vienna: {
          id: "vienna",
          title: "کوارتت زهی وین — موومان آداجیو",
          artist: "تالار موزیک‌فراین · مسترینگ نیم‌سرعت",
          format: "200g Direct Metal · 45 RPM",
          labelHex: "#a8443a",
          waveHex: "#ff7e57",
          baseFreq: 220,
          note: "تفکیک دقیق جایگاه سازها و تنفس آرشه در سکوت عمیق سالن.",
        },
        andalus: {
          id: "andalus",
          title: "تک‌نوازی عودِ گرانادا",
          artist: "مرسم آکوستیک اشبیلیه · میکروفون لامپی",
          format: "180g Virgin Vinyl · 33⅓ RPM",
          labelHex: "#3e8b7c",
          waveHex: "#62d4be",
          baseFreq: 164.8,
          note: "گرمای چوب کاسهٔ عود و زوال طبیعی هر مضراب در فضای باز.",
        },
      },
    },
    valves: {
      heading: "طبقهٔ فونو کلاس A با دو لامپ دست‌چین ۳۰۰B",
      body: "پیش‌تقویت‌کنندهٔ کاملاً متقارن بدون بازخورد منفی که سیگنال میکروولتی کارتریج را در گرمای خالص فیلامان تنگستن جان می‌بخشد.",
      specs: [
        { label: "معماری مدار", value: "Pure Class-A" },
        { label: "پاسخ فرکانسی", value: "8 Hz – 72 kHz" },
        { label: "تغذیهٔ خطی جداگانه", value: "Dual Toroidal" },
        { label: "سیم‌کشی داخلی", value: "نقرهٔ خالص ۶N" },
      ],
    },
    audition: {
      heading: "رزرو جلسهٔ شنود در اتاق آکوستیک",
      body: "اوروم مرجع ۰۱ تنها پس از تجربهٔ حضوری و تطبیق با آکوستیک اتاق شما سفارش‌گیری می‌شود. زمان حضور در یکی از اتاق‌های شنود ما را انتخاب کنید.",
      nameLabel: "نام و نام خانوادگی",
      namePlaceholder: "مثلاً: فرهاد رادمنش",
      emailLabel: "پست الکترونیک",
      emailPlaceholder: "listener@domain.com",
      roomLabel: "اتاق شنود منتخب",
      rooms: ["تهران — استودیو الهیه", "دبی — منطقهٔ طراحی d3", "زوریخ — سالن باهنهوف", "وین — آتلیه آکوستیک"],
      submit: "تأیید درخواست شنود خصوصی",
      confirmedTitle: "درخواست شنود خصوصی ثبت شد",
      confirmedBody:
        "مهندس آکوستیک اوروم ظرف ۲۴ ساعت برای هماهنگی ساعت جلسه و فهرست صفحات دلخواه شما تماس می‌گیرد.",
      resetAction: "انتخاب اتاق دیگر",
      validationError: "لطفاً نام و ایمیل معتبر خود را وارد کنید.",
    },
  },
  en: {
    brand: "Aurum Acoustica",
    modelCode: "AURUM REFERENCE-01",
    chapters: [
      { id: "aurum-hero", label: "Reference Deck" },
      { id: "aurum-platter", label: "Magnetic Float" },
      { id: "aurum-tonearm", label: "Tonearm & Vinyl" },
      { id: "aurum-valves", label: "Class-A Valves" },
      { id: "aurum-audition", label: "Private Audition" },
    ],
    hero: {
      headline: "Absolute silence between two notes is where music lives",
      lead: "The Aurum Reference-01 unites an 18.4 kg CNC-milled solid brass platter, aged walnut plinth, and dual 300B Class-A triode phono stage for tactile analog reproduction freed from mechanical noise.",
      primaryCta: "Book private audition",
      secondaryCta: "Inspect platter isolation",
      specs: [
        { label: "Brass platter", value: "18.4 kg" },
        { label: "Speed stability", value: "±0.004%" },
        { label: "Signal-to-noise", value: "92 dB" },
        { label: "Tube phono", value: "Dual 300B" },
      ],
    },
    hud: {
      speedLabel: "Drive state",
      speeds: {
        standby: "Standby",
        rpm33: "33⅓ RPM",
        rpm45: "45 RPM",
      },
      soundOn: "Harmonic drone",
      soundOff: "Muted",
    },
    platter: {
      heading: "An eighteen-kilogram brass platter suspended on air",
      body: "Opposing neodymium rings lift the full platter mass off its ruby thrust pad, reducing vertical friction near zero so delicate decays vanish into an ink-black noise floor.",
      metrics: [
        {
          label: "Solid billet CNC brass",
          value: "62 mm",
          detail: "Machined from a single bar and laser-balanced to 0.01 g.",
        },
        {
          label: "Tri-point isolation cones",
          value: "1.4 Hz",
          detail: "Sub-sonic decoupling eliminates floor and loudspeaker feedback.",
        },
        {
          label: "Ceramic spindle & ruby bearing",
          value: "0.002 mm",
          detail: "Hydrodynamic synthetic film requiring zero lifetime servicing.",
        },
      ],
    },
    tonearm: {
      heading: "Twelve-inch woven carbon arm tracking micron grooves",
      body: "A single-piece carbon wand guided by sapphire gimbal bearings. Switch the vinyl pressing below to update the live spinning center label, harmonic field, and tonal signature.",
      pressingTitle: "Select vinyl pressing on platter",
      pressings: {
        tehran: {
          id: "tehran",
          title: "Tehran Nocturne — Santoor & Cello",
          artist: "Zagros Ensemble · Direct-to-Tape Master",
          format: "180g Audiophile · 33⅓ RPM",
          labelHex: "#d99b43",
          waveHex: "#e6b468",
          baseFreq: 196,
          note: "Crystalline hammered strings suspended above rich cedarwood cello resonance.",
        },
        vienna: {
          id: "vienna",
          title: "Vienna String Quartet — Adagio",
          artist: "Musikverein Hall · Half-Speed Cut",
          format: "200g Direct Metal · 45 RPM",
          labelHex: "#a8443a",
          waveHex: "#ff7e57",
          baseFreq: 220,
          note: "Pinpoint spatial imaging and effortless bow breath across deep hall air.",
        },
        andalus: {
          id: "andalus",
          title: "Granada Solo Oud Recital",
          artist: "Seville Acoustic Room · Tube Ribbon Mic",
          format: "180g Virgin Vinyl · 33⅓ RPM",
          labelHex: "#3e8b7c",
          waveHex: "#62d4be",
          baseFreq: 164.8,
          note: "Intimate rosewood body warmth and unhurried transient decay.",
        },
      },
    },
    valves: {
      heading: "Zero-feedback Class-A phono with matched 300B triodes",
      body: "Point-to-point hand-wired pure silver signal paths amplify micro-volt moving-coil impulses through directly heated tungsten filaments.",
      specs: [
        { label: "Circuit topology", value: "Pure Class-A" },
        { label: "Bandwidth", value: "8 Hz – 72 kHz" },
        { label: "Power supply", value: "Dual Toroidal" },
        { label: "Internal loom", value: "6N Pure Silver" },
      ],
    },
    audition: {
      heading: "Reserve a private listening room session",
      body: "Each Aurum Reference-01 is voiced to the acoustic geometry of its future room. Schedule an unhurried vinyl session with our chief acoustic engineer.",
      nameLabel: "Full name",
      namePlaceholder: "e.g. Clara Lindstrom",
      emailLabel: "Email address",
      emailPlaceholder: "listener@domain.com",
      roomLabel: "Listening room",
      rooms: ["Dubai Design District (d3)", "Zurich Bahnhofstrasse", "Vienna Acoustic Salon", "Tehran Elahieh Studio"],
      submit: "Request private audition",
      confirmedTitle: "Private audition requested",
      confirmedBody:
        "Our acoustic curator will reach out within 24 hours to confirm your session window and preferred master pressings.",
      resetAction: "Choose another room",
      validationError: "Please enter your name and a valid email address.",
    },
  },
  ar: {
    brand: "أوروم أكوستيكا",
    modelCode: "AURUM REFERENCE-01",
    chapters: [
      { id: "aurum-hero", label: "الجهاز المرجعي" },
      { id: "aurum-platter", label: "التعليق المغناطيسي" },
      { id: "aurum-tonearm", label: "ذراع الكربون والأسطوانات" },
      { id: "aurum-valves", label: "صمامات الفئة A" },
      { id: "aurum-audition", label: "جلسة استماع" },
    ],
    hero: {
      headline: "السكون المطلق بين نغمتين هو جوهر الموسيقى",
      lead: "يجمع أوروم المرجعي بين قرص نحاسي صلب بوزن 18.4 كغ وقاعدة من خشب الجوز المعتّق ومرحلة صمامات 300B من الفئة A لإعادة إحياء الصوت التماثلي دون أدنى اهتزاز ميكانيكي.",
      primaryCta: "احجز جلسة استماع خاصة",
      secondaryCta: "استكشف عزل القرص",
      specs: [
        { label: "وزن القرص النحاسي", value: "18.4 كغ" },
        { label: "ثبات الدوران", value: "±0.004%" },
        { label: "نسبة الإشارة للضجيج", value: "92 dB" },
        { label: "مرحلة الصمامات", value: "Dual 300B" },
      ],
    },
    hud: {
      speedLabel: "وضع التشغيل",
      speeds: {
        standby: "استعداد",
        rpm33: "33⅓ دورة",
        rpm45: "45 دورة",
      },
      soundOn: "نغمة هارمونية",
      soundOff: "صامت",
    },
    platter: {
      heading: "قرص نحاسي بوزن ثمانية عشر كيلوغراماً معلق بالمغناطيس",
      body: "يرفع مجالا النيوديميوم المتنافران كتلة القرص بالكامل عن محور الياقوت لتلاشي الاحتكاك العمودي وترك التفاصيل الموسيقية تسبح في خلفية صامتة تماماً.",
      metrics: [
        {
          label: "كتلة نحاس CNC صلبة",
          value: "62 مم",
          detail: "مخروطة من سبيكة واحدة ومتوازنة بالليزر بدقة متناهية.",
        },
        {
          label: "مخاريط عزل ثلاثية النقاط",
          value: "1.4 هرتز",
          detail: "تفصل الجهاز تماماً عن اهتزازات الأرضية وصدى السماعات.",
        },
        {
          label: "محور خزفي بمحمل ياقوت",
          value: "0.002 مم",
          detail: "طبقة تزييت هيدروديناميكية دائمة لا تحتاج إلى صيانة.",
        },
      ],
    },
    tonearm: {
      heading: "ذراع كربونية بطول 12 بوصة تتبع أدق الأخاديد",
      body: "ذراع أحادية القطعة من ألياف الكربون بمحامل ياقوتية. بدّل الأسطوانة أدناه لمشاهدة تغيّر ملصق الأسطوانة وحلقات الموجات الهارمونية الحية.",
      pressingTitle: "اختر أسطوانة الفينيل على القرص",
      pressings: {
        tehran: {
          id: "tehran",
          title: "ليلة طهران — سنطور وتشيلو",
          artist: "فرقة زاغروس · تسجيل تماثلي مباشر",
          format: "180g Audiophile · 33⅓ RPM",
          labelHex: "#d99b43",
          waveHex: "#e6b468",
          baseFreq: 196,
          note: "رنين أوتار بلوري فوق دفء التشيلو في قاعة خشبية طبيعية.",
        },
        vienna: {
          id: "vienna",
          title: "رباعي فيينا الوتري — أداجيو",
          artist: "قاعة موزيكفيراين · قطع نصف السرعة",
          format: "200g Direct Metal · 45 RPM",
          labelHex: "#a8443a",
          waveHex: "#ff7e57",
          baseFreq: 220,
          note: "تصوير مكاني دقيق للآلات وتنفّس الأقواس في عمق القاعة.",
        },
        andalus: {
          id: "andalus",
          title: "عزف منفرد على عود غرناطة",
          artist: "استوديو إشبيلية الصوتي · ميكروفون صمامي",
          format: "180g Virgin Vinyl · 33⅓ RPM",
          labelHex: "#3e8b7c",
          waveHex: "#62d4be",
          baseFreq: 164.8,
          note: "دفء خشب العود الأصيل وتلاشي النغمات بنعومة طبيعية.",
        },
      },
    },
    valves: {
      heading: "مرحلة فونو نقية من الفئة A بصمامي 300B منتقيين",
      body: "مسار إشارة ملحوم يدوياً بالفضة النقية يضخّم نبضات الإبرة الدقيقة عبر توهّج خيوط التنجستن الدافئة دون أي تغذية عكسية سلبية.",
      specs: [
        { label: "بنية الدائرة", value: "Pure Class-A" },
        { label: "نطاق التردد", value: "8 Hz – 72 kHz" },
        { label: "مزود الطاقة", value: "Dual Toroidal" },
        { label: "التوصيل الداخلي", value: "فضة نقية 6N" },
      ],
    },
    audition: {
      heading: "احجز جلسة استماع في الغرفة الصوتية",
      body: "يُضبط كل جهاز أوروم خصيصاً وفق الخصائص الصوتية لمساحتك. اختر قاعة الاستماع لتجربة الأسطوانات المرجعية بنفسك.",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "مثال: سامي العتيبي",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "listener@domain.com",
      roomLabel: "قاعة الاستماع المفضّلة",
      rooms: ["دبي — حي التصميم d3", "الرياض — صالون الصوت", "زيورخ — باهنهوفشتراسه", "فيينا — مرسم الصوت"],
      submit: "تأكيد حجز جلسة الاستماع",
      confirmedTitle: "تم تسجيل طلب جلسة الاستماع",
      confirmedBody:
        "سيتواصل معك مهندس الصوتيات خلال 24 ساعة لتنسيق الموعد واختيار الأسطوانات المفضّلة لديك.",
      resetAction: "اختيار قاعة أخرى",
      validationError: "يرجى إدخال الاسم وعنوان بريد إلكتروني صحيح.",
    },
  },
};
