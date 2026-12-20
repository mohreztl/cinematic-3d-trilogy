import type { Locale } from "./types";

export type LidModeId = "concert" | "chamber" | "closed";
export type PianoFinishId = "ebony" | "ivory" | "walnut";

export interface SonataDictionary {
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
    lidLabel: string;
    finishLabel: string;
    lids: Record<LidModeId, string>;
    finishes: Record<PianoFinishId, string>;
    playOn: string;
    playOff: string;
  };
  harp: {
    heading: string;
    body: string;
    metrics: { label: string; value: string; note: string }[];
  };
  action: {
    heading: string;
    body: string;
    lidCards: Record<LidModeId, { title: string; angle: string; note: string }>;
  };
  lacquer: {
    heading: string;
    body: string;
    finishes: Record<PianoFinishId, { name: string; coat: string; wood: string }>;
  };
  salon: {
    heading: string;
    body: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    cityLabel: string;
    cities: string[];
    submit: string;
    confirmedTitle: string;
    confirmedBody: string;
    resetAction: string;
    validationError: string;
  };
}

export const SONATA_CONTENT: Record<Locale, SonataDictionary> = {
  fa: {
    brand: "سونات ایمپریال",
    modelCode: "SONATA CONCERT-280",
    chapters: [
      { id: "sonata-hero", label: "گرند پیانو" },
      { id: "sonata-harp", label: "چنگ برنزی و سیم‌ها" },
      { id: "sonata-action", label: "درپوش و کلیدها" },
      { id: "sonata-finish", label: "لاک آینه‌ای و چوب" },
      { id: "sonata-salon", label: "رزرو تست سالن" },
    ],
    hero: {
      headline: "بیست تُن کششِ سیم در آغوشِ لاکِ آینه‌ای و چوبِ صنوبر",
      lead: "سونات ایمپریال ۲۸۰ یک پیانوی گرند کنسرتی دست‌ساز با صفحهٔ صدای صنوبرِ آلپ، قاب چدنی-برنزی ریخته‌گری‌شده و ۸۸ کلید با اکشن میکرونی برای تالارهای سمفونیک و کلکسیونرهای موسیقی است.",
      primaryCta: "رزرو تست در تالار سونات",
      secondaryCta: "بررسی چنگ برنزی و سیم‌ها",
      specs: [
        { label: "طول بدنهٔ کنسرتی", value: "۲۸۰ سانتی‌متر" },
        { label: "کشش کل سیم‌ها", value: "۲۰٫۴ تن" },
        { label: "کلیدهای بالانس‌شده", value: "۸۸ کلید" },
        { label: "لایهٔ لاک آینه‌ای", value: "۱۲ دست صیقل" },
      ],
    },
    hud: {
      lidLabel: "زاویهٔ درپوش",
      finishLabel: "رنگ بدنه",
      lids: {
        concert: "کنسرت ۴۲°",
        chamber: "مجلسی ۲۲°",
        closed: "بسته",
      },
      finishes: {
        ebony: "آبنوس آینه‌ای",
        ivory: "عاج آلپاین",
        walnut: "گردوی رگه‌دار",
      },
      playOn: "آرپژ زنده",
      playOff: "توقف کلیدها",
    },
    harp: {
      heading: "قاب برنزیِ ریخته‌گری در ماسه و سیم‌های مس‌پیچ‌شدهٔ دست‌ساز",
      body: "درپوش بالایی را در حالت کنسرت باز بگذارید تا صفحهٔ طلایی چنگ، پل‌های چوب افرا و آرایش بادبزنی سیم‌های بم و زیر را در نور استودیو ببینید.",
      metrics: [
        {
          label: "صفحهٔ صدای صنوبر وال‌دی‌فیمه",
          value: "۸ سال خشک‌کردن",
          note: "تراش قوسی نامتقارن برای زنگ طولانی و حجم صدای گرم در تمام گام‌ها.",
        },
        {
          label: "تعداد کل سیم‌های فولادی و مسی",
          value: "۲۴۳ رشته",
          note: "سیم‌های بم با روکش مس خالص دست‌پیچ برای عمق ارکسترال.",
        },
        {
          label: "سه پدال برنجی توپر (Lyre)",
          value: "Sustain / Una Corda",
          note: "انتقال بدون لقی با اهرم‌های چوب ممرز برای کنترل دقیق نیم‌پدال.",
        },
      ],
    },
    action: {
      heading: "پخش آکوستیک زنده — زاویهٔ درپوش و حرکت کلیدها را تغییر دهید",
      body: "باز شدن درپوش کنسرتی الگوی تابش صدا را تغییر می‌دهد؛ همچنین با فعال‌کردن «آرپژ زنده»، موج حرکت کلیدهای ۸۸گانه را مستقیماً روی کیبورد سه‌بعدی مشاهده کنید.",
      lidCards: {
        concert: {
          title: "گشودگی کامل کنسرتی (Full Stick)",
          angle: "42°",
          note: "حداکثر پرتاب صدا و هارمونیک‌های بالایی برای تالارهای بزرگ.",
        },
        chamber: {
          title: "گشودگی نیمهٔ مجلسی (Half Stick)",
          angle: "22°",
          note: "تعادل گرم و صمیمی برای هم‌نوازی ویولنسل، ویولن و آواز.",
        },
        closed: {
          title: "درپوش بسته — مجسمهٔ لاک آینه‌ای",
          angle: "0°",
          note: "خطوط پیوستهٔ انحنای S-شکل بدنه با بازتاب کامل نور محیط.",
        },
      },
    },
    lacquer: {
      heading: "دوازده مرحله پرداخت دستی تا شفافیت آینهٔ سیاه",
      body: "هر بدنه از هجده لایه چوب افرای خم‌شده زیر پرس سرد ساخته شده و با دست صیقل داده می‌شود. پوشش بدنه را زنده روی مدل سه‌بعدی عوض کنید.",
      finishes: {
        ebony: {
          name: "آبنوس سیاه کنسرتی با براقیت آینه‌ای",
          coat: "دوازده لایه پلی‌استر دست‌صیقل‌خورده",
          wood: "چنگ برنزی طلایی و کلیدهای عاجی مات",
        },
        ivory: {
          name: "سفید عاجی آلپاین با جزئیات برنج صیقلی",
          coat: "لاک مرواریدی ضدزردشدگی با درخشش ملایم",
          wood: "لولاها و پدال‌های برنج دست‌تراش",
        },
        walnut: {
          name: "چوب گردوی رگه‌دار ساتن با لاک طبیعی",
          coat: "پوشش روغن نیمه‌مات با نمایش رگه‌های طبیعی",
          wood: "ساختار داخلی افرا و چنگ طلای کهنه",
        },
      },
    },
    salon: {
      heading: "رزرو جلسهٔ نوازندگی اختصاصی در تالار سونات",
      body: "پیش از سفارش، پیانو را زیر انگشتان خود در اتاق آکوستیک ما بیازمایید و تیونینگ نمد چکش‌ها را مطابق سلیقهٔ خود تعیین کنید.",
      nameLabel: "نام و نام خانوادگی",
      namePlaceholder: "مثلاً: بهنام صبا",
      emailLabel: "پست الکترونیک",
      emailPlaceholder: "pianist@conservatory.org",
      cityLabel: "تالار نمایش منتخب",
      cities: ["وین — تالار سونات", "تهران — خانهٔ پیانو", "دبی — اپرا گالری", "هامبورگ — کارگاه مرکزی"],
      submit: "ثبت درخواست تست نوازندگی",
      confirmedTitle: "درخواست جلسهٔ نوازندگی ثبت شد",
      confirmedBody:
        "تکنسین ارشد کوک و ویسینگ سونات ظرف ۲۴ ساعت زمان جلسهٔ خصوصی را برایتان ارسال می‌کند.",
      resetAction: "انتخاب تالار دیگر",
      validationError: "لطفاً نام و ایمیل معتبر خود را وارد کنید.",
    },
  },
  en: {
    brand: "Sonata Imperial",
    modelCode: "SONATA CONCERT-280",
    chapters: [
      { id: "sonata-hero", label: "Concert Grand" },
      { id: "sonata-harp", label: "Bronze Harp" },
      { id: "sonata-action", label: "Lid & Keys" },
      { id: "sonata-finish", label: "Lacquer" },
      { id: "sonata-salon", label: "Recital Trial" },
    ],
    hero: {
      headline: "Twenty tonnes of string tension held in mirror lacquer and spruce",
      lead: "The Sonata Concert-280 pairs an alpine spruce soundboard, sand-cast bronze acoustic harp, and hand-regulated 88-key action crafted for symphony halls and private recitals.",
      primaryCta: "Book private recital trial",
      secondaryCta: "Inspect bronze harp",
      specs: [
        { label: "Concert length", value: "280 cm" },
        { label: "String tension", value: "20.4 t" },
        { label: "Regulated keys", value: "88 keys" },
        { label: "Lacquer polish", value: "12 coats" },
      ],
    },
    hud: {
      lidLabel: "Lid angle",
      finishLabel: "Case finish",
      lids: {
        concert: "Concert 42°",
        chamber: "Chamber 22°",
        closed: "Closed",
      },
      finishes: {
        ebony: "Mirror Ebony",
        ivory: "Alpine Ivory",
        walnut: "Satin Walnut",
      },
      playOn: "Live arpeggio",
      playOff: "Keys paused",
    },
    harp: {
      heading: "Sand-cast bronze harp & hand-wound copper bass strings",
      body: "Keep the hinged concert lid raised to inspect the gilded acoustic frame, maple bridges, and fan-strung steel and copper choir illuminated inside the rim.",
      metrics: [
        {
          label: "Val di Fiemme spruce board",
          value: "8-yr seasoned",
          note: "Asymmetrically crowned for radiant sustain across all seven octaves.",
        },
        {
          label: "High-tensile string choir",
          value: "243 strings",
          note: "Pure copper-wound bass registers deliver warm orchestral foundation.",
        },
        {
          label: "Solid brass triple pedal lyre",
          value: "Una Corda / Sustain",
          note: "Zero-play hornbeam dowels built for nuanced half-pedaling.",
        },
      ],
    },
    action: {
      heading: "Live acoustic projection — actuate the lid and 88-key keyboard",
      body: "Adjust the brass prop stick angle below to shift projection geometry, and toggle the live arpeggio wave sweeping across the individual 3D keys.",
      lidCards: {
        concert: {
          title: "Full Concert Prop (42°)",
          angle: "42°",
          note: "Unrestricted projection and crystalline upper overtones for concert halls.",
        },
        chamber: {
          title: "Chamber Half-Stick (22°)",
          angle: "22°",
          note: "Intimate balanced resonance ideal for string trios and vocal accompaniment.",
        },
        closed: {
          title: "Closed Mirror Silhouette (0°)",
          angle: "0°",
          note: "Unbroken S-rim sculpture reflecting architectural studio light.",
        },
      },
    },
    lacquer: {
      heading: "Twelve hand-buffed coats over eighteen-ply bent maple",
      body: "Every continuous rim is cold-pressed from eighteen laminations of hard rock maple. Compare bespoke cabinet finishes live on the 3D grand piano.",
      finishes: {
        ebony: {
          name: "Concert Mirror Ebony Lacquer",
          coat: "Twelve hand-buffed high-gloss polyester coats",
          wood: "Gilded bronze harp & satin ivory keytops",
        },
        ivory: {
          name: "Alpine Pearl Ivory & Burnished Brass",
          coat: "UV-stabilized luminous pearl cabinet lacquer",
          wood: "Hand-milled solid brass hinges & casters",
        },
        walnut: {
          name: "Open-Pore Satin Burled Walnut",
          coat: "Hand-rubbed oil finish revealing deep figure grain",
          wood: "Warm rock maple interior & antique gold plate",
        },
      },
    },
    salon: {
      heading: "Reserve an unhurried recital salon session",
      body: "Experience the Sonata Concert-280 under your own hands and specify bespoke hammer voicing with our master concert technician.",
      nameLabel: "Full name",
      namePlaceholder: "e.g. Helena Lind",
      emailLabel: "Email address",
      emailPlaceholder: "pianist@conservatory.org",
      cityLabel: "Selection hall",
      cities: ["Vienna Sonata Hall", "Hamburg Atelier", "Dubai Opera Gallery", "Tehran Piano House"],
      submit: "Request private selection trial",
      confirmedTitle: "Recital salon session logged",
      confirmedBody:
        "Our chief concert voicer will reply within 24 hours to arrange your private two-hour playing window.",
      resetAction: "Choose another hall",
      validationError: "Please enter your name and a valid email address.",
    },
  },
  ar: {
    brand: "سوناتا إمبريال",
    modelCode: "SONATA CONCERT-280",
    chapters: [
      { id: "sonata-hero", label: "البيانو الكبير" },
      { id: "sonata-harp", label: "القيثارة البرونزية" },
      { id: "sonata-action", label: "الغطاء والمفاتيح" },
      { id: "sonata-finish", label: "الطلاء والخشب" },
      { id: "sonata-salon", label: "جلسة عزف" },
    ],
    hero: {
      headline: "عشرون طناً من شدّ الأوتار في حضن الطلاء المرآتي وخشب التنوب",
      lead: "يجمع بيانو سوناتا كونسرت-280 بين لوح صوتي من تنوب الألب وهيكل برونزي مصبوب بالرمل و88 مفتاحاً مضبوطاً يدوياً لقاعات الحفلات والمقتنين.",
      primaryCta: "احجز جلسة عزف خاصة",
      secondaryCta: "استكشف القيثارة البرونزية",
      specs: [
        { label: "طول البيانو", value: "280 سم" },
        { label: "شدّ الأوتار", value: "20.4 طن" },
        { label: "المفاتيح", value: "88 مفتاحاً" },
        { label: "طبقات الطلاء", value: "12 طبقة" },
      ],
    },
    hud: {
      lidLabel: "زاوية الغطاء",
      finishLabel: "تشطيب الهيكل",
      lids: {
        concert: "حفل 42°",
        chamber: "حجرة 22°",
        closed: "مغلق",
      },
      finishes: {
        ebony: "أبنوس مرآتي",
        ivory: "عاج الألب",
        walnut: "جوز ساتاني",
      },
      playOn: "عزف حي",
      playOff: "إيقاف المفاتيح",
    },
    harp: {
      heading: "إطار برونزي مصبوب وأوتار نحاسية ملفوفة يدوياً",
      body: "افتح الغطاء العلوي على زاوية الحفل لمعاينة الإطار الذهبي المسبوك وجسور خشب القيقب وتوزيع الأوتار الفولاذية والنحاسية بدقة.",
      metrics: [
        {
          label: "لوح صوتي من تنوب جبال الألب",
          value: "تجفيف 8 سنوات",
          note: "مقوّس بغير تماثل لمنح رنين طويل ودفء متوازن عبر كل الأوكتافات.",
        },
        {
          label: "مجموعة الأوتار الفولاذية والنحاسية",
          value: "243 وتراً",
          note: "أوتار قرار ملفوفة بالنحاس النقي لعمق أوركسترالي غني.",
        },
        {
          label: "ثلاث دواسات نحاسية صلبة",
          value: "Una Corda / Sustain",
          note: "آلية نقل خالية من الفقد لتحكم فائق في نصف الدواسة.",
        },
      ],
    },
    action: {
      heading: "إسقاط صوتي حيّ — حرّك الغطاء وشاهد المفاتيح تعزف",
      body: "بدّل زاوية دعامة الغطاء النحاسية لتعديل انتشار الصوت، وفعّل العزف الحي لترى موجة حركة المفاتيح الثمانية والثمانين مباشرة.",
      lidCards: {
        concert: {
          title: "الفتح الكامل للحفلات (42°)",
          angle: "42°",
          note: "أقصى امتداد صوتي وتوافقيات عليا مشرقة للقاعات الكبرى.",
        },
        chamber: {
          title: "الفتح المتوسط للحجرة (22°)",
          angle: "22°",
          note: "توازن دافئ لموسيقى الحجرة ومرافقة الغناء والوتريات.",
        },
        closed: {
          title: "غطاء مغلق — منحوتة مرآتية (0°)",
          angle: "0°",
          note: "انسيابية كاملة لمنحنى الهيكل مع انعكاس صافٍ لإضاءة القاعة.",
        },
      },
    },
    lacquer: {
      heading: "اثنتا عشرة طبقة مصقولة يدوياً فوق 18 شريحة قيقب",
      body: "يُشكّل الإطار المنحني بالكبس البارد ويُصقل يدوياً حتى صفاء المرآة. بدّل التشطيبات مباشرة على البيانو ثلاثي الأبعاد.",
      finishes: {
        ebony: {
          name: "أبنوس أسود بلمعان مرآتي للحفلات",
          coat: "اثنتا عشرة طبقة بوليستر مصقولة يدوياً",
          wood: "إطار برونزي مذهب ومفاتيح عاجية ناعمة",
        },
        ivory: {
          name: "عاج الألب اللؤلؤي مع نحاس مصقول",
          coat: "طلاء لؤلؤي مقاوم للاصفرار بلمعة هادئة",
          wood: "مفصلات وعجلات نحاسية مخروطة يدوياً",
        },
        walnut: {
          name: "خشب جوز معرّق بلمسة ساتان طبيعية",
          coat: "زيت طبيعي يُظهر تعرّقات الخشب العميقة",
          wood: "داخل من خشب القيقب وإطار ذهبي معتّق",
        },
      },
    },
    salon: {
      heading: "احجز جلسة عزف خاصة في صالون سوناتا",
      body: "اختبر استجابة المفاتيح بنفسك في قاعتنا الصوتية واضبط نبرة المطارق مع كبير مهندسي الصوتيات.",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "مثال: ليلى العلي",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "pianist@conservatory.org",
      cityLabel: "قاعة الاختبار",
      cities: ["دبي — غاليري الأوبرا", "فيينا — قاعة سوناتا", "هامبورغ — الورشة المركزية", "الرياض — صالون الموسيقى"],
      submit: "تأكيد طلب جلسة العزف",
      confirmedTitle: "تم تسجيل طلب جلسة العزف",
      confirmedBody:
        "سيتواصل معك مهندس الضبط الصوتي خلال 24 ساعة لتنسيق موعد جلستك الخاصة.",
      resetAction: "اختيار قاعة أخرى",
      validationError: "يرجى إدخال الاسم وعنوان بريد إلكتروني صحيح.",
    },
  },
};
