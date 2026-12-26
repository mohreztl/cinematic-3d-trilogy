export type FlagshipSlug =
  | "velour-atelier"
  | "lune-skincare"
  | "portal-foundry"
  | "dossier-house"
  | "solis-vital"
  | "monolith-folio";

export interface FlagshipMetaEntry {
  slug: FlagshipSlug;
  romanIndex: string;
  sourceTag: { fa: string; en: string; ar: string };
  brand: { fa: string; en: string; ar: string };
  discipline: { fa: string; en: string; ar: string };
  title: { fa: string; en: string; ar: string };
  summary: { fa: string; en: string; ar: string };
  craftNote: { fa: string; en: string; ar: string };
  paletteAccent: string;
  paletteBg: string;
  isLight: boolean;
  typography: "editorial" | "tech";
  navSurface: string;
  navActive: string;
  navAccentBtn: string;
}

export const FLAGSHIP_EDITIONS: Record<FlagshipSlug, FlagshipMetaEntry> = {
  "velour-atelier": {
    slug: "velour-atelier",
    romanIndex: "XLIX",
    sourceTag: {
      fa: "الهام از Dribbble · Culture of Society®",
      en: "Dribbble · Culture of Society®",
      ar: "إلهام Dribbble · Culture of Society®",
    },
    brand: { fa: "مِزون وِلور®", en: "Maison Velour®", ar: "دار فيلور®" },
    discipline: {
      fa: "ادیتوریال مدِ آوانگارد · شبکهٔ سوئیسی",
      en: "Avant-Garde Fashion · Print-Zine Grid",
      ar: "أزياء طليعية · شبكة مطبوعة سويسرية",
    },
    title: {
      fa: "پوستر مدِ سوئیسی با پرتره‌های استودیویی، کارت دعوت شناور و تیکر زیتونی",
      en: "Swiss print-zine couture with overlapping studio portraits & pass card",
      ar: "مجلة أزياء سويسرية ببورتريهات استوديوية وبطاقة دعوة عائمة",
    },
    summary: {
      fa: "طراحی گرافیکی با شبکهٔ ۱ پیکسلی معماری، پرتره‌های مد اختصاصی، تیترهای دو-تُنهٔ پوستری، کارت رزرو دعوت‌نامه شناور، برش کنتراست نمایشگاه تاریک و آکاردئون آیین عضویت.",
      en: "Print-zine couture art direction built on 1px architectural rules, custom medium-format portraits, dual-tone oversized headlines, floating pass card, dark exhibition contrast flip, and interactive onboarding rites.",
      ar: "إخراج فني للأزياء بشبكة معمارية ١ بكسل وبورتريهات استوديوية مخصصة وعناوين ثنائية الدرجة وبطاقة حجز عائمة وانقلاب تباين داكن للمعرض.",
    },
    craftNote: {
      fa: "۴ اثر عکاسی مد · GSAP ScrollTrigger · شبکه ۱px",
      en: "4 Bespoke fashion plates · GSAP ScrollTrigger · 1px grid",
      ar: "٤ لوحات أزياء مخصصة · GSAP ScrollTrigger · شبكة ١px",
    },
    paletteAccent: "#858057",
    paletteBg: "#faf8ee",
    isLight: true,
    typography: "tech",
    navSurface: "bg-[#faf8ee]/92 border-[#1a1a18]/22 text-[#1a1a18]",
    navActive: "bg-[#1a1a18] text-[#faf8ee]",
    navAccentBtn: "border-[#858057] bg-[#858057] text-[#faf8ee] hover:bg-[#1a1a18] hover:border-[#1a1a18]",
  },
  "lune-skincare": {
    slug: "lune-skincare",
    romanIndex: "L",
    sourceTag: {
      fa: "الهام از Dribbble · Hey·Zé Skincare",
      en: "Dribbble · Hey·Zé Skincare",
      ar: "إلهام Dribbble · Hey·Zé Skincare",
    },
    brand: { fa: "لون·زِی", en: "Lune·Zé", ar: "لون·زي" },
    discipline: {
      fa: "مراقبت پوست لوکس · اتمسفر آسمانی",
      en: "Luxury Botanical Beauty · Sky Aura",
      ar: "عناية فاخرة بالبشرة · هالة سماوية",
    },
    title: {
      fa: "تایپوگرافی غول‌پیکر پشت شیشهٔ کرم، گرادیان اتمسفریک و انتخابگر زندهٔ هاله",
      en: "Monumental wordmark layered behind studio vessel & live aura selector",
      ar: "شعار عملاق خلف العبوة الاستوديوية ومختبر هالة لونية حيّ",
    },
    summary: {
      fa: "هیرو با تایپوگرافی تمام‌عرض زیر محصول استودیویی، کارت خرید سریع شیشه‌ای، گالری سه‌ستونهٔ عکاسی دود و سایه‌آفتاب، انتخابگر ۸ حالتهٔ هالهٔ روز با تغییر زندهٔ رنگ آسمان و نمای محصول PDP.",
      en: "Edge-to-edge display typography veiled behind a frosted botanical jar over an ethereal sky gradient, frosted quick-shop card, 3 studio campaign cards, live 8-mood Aura morpher, and staggered PDP showcase.",
      ar: "تايبوغرافي ممتد خلف عبوة العناية وسط تدرج سماوي ناعم، بطاقة تسوق زجاجية، ٣ لوحات تصوير استوديوي، ومحدد هالة حي بـ٨ أمزجة لونية.",
    },
    craftNote: {
      fa: "۴ تصویر کمپین استودیویی · تغییر زندهٔ هاله · PDP تعاملی",
      en: "4 Studio campaign plates · Live Aura mesh · Staggered PDP",
      ar: "٤ صور حملة استوديوية · تبديل هالة حي · عرض PDP تفاعلي",
    },
    paletteAccent: "#b7867c",
    paletteBg: "#eceae0",
    isLight: true,
    typography: "editorial",
    navSurface: "bg-[#faf8f2]/76 border-[#1c1b17]/15 text-[#1c1b17]",
    navActive: "bg-[#1c1b17] text-[#faf8f2]",
    navAccentBtn: "border-[#1c1b17]/30 bg-[#1c1b17] text-[#faf8f2] hover:bg-[#3f3c33]",
  },
  "portal-foundry": {
    slug: "portal-foundry",
    romanIndex: "LI",
    sourceTag: {
      fa: "الهام از Awwwards SOTD · Oui Will + Area",
      en: "Awwwards SOTD · Oui Will + Area",
      ar: "إلهام Awwwards SOTD · Oui Will وArea",
    },
    brand: { fa: "کُوا استودیو", en: "Kova Studio", ar: "كوفا ستوديو" },
    discipline: {
      fa: "استودیو فناوری بصری · CGI فضایی",
      en: "Visual Tech & Spatial CGI Studio",
      ar: "استوديو تكنولوجيا بصرية · CGI فضائي",
    },
    title: {
      fa: "تونل معماری CGI با حلقهٔ مسی معلق، پوشه‌های کرومی و لایت‌باکس سیاه مطلق",
      en: "Stepped CGI portal tunnel, glossy chromatic studio folders & black lightbox",
      ar: "نفق معماري CGI بحلقة نحاسية ومجلدات كرومية ولايت بوكس أسود",
    },
    summary: {
      fa: "ترکیب دو اثر برنده Awwwards و Godly: تونل بتنی سه‌بعدی با پارالاکس اسکرول، کارت شوریل شناور، گرید آثار نامتقارن (خودرو، کویر، نشان کروم)، ۶ پوشهٔ رنگی براق با نمایشگر لایت‌باکس تمام‌صفحه و اسلایدر نقل‌قول.",
      en: "Fusing Awwwards SOTD spatial portal CGI with Area-style glossy chromatic folders: scroll-zooming architectural tunnel, asymmetric CGI work showcase, 6 interactive studio folders launching a pitch-black lightbox, and 01/04 quote switcher.",
      ar: "دمج نفق CGI المعماري الحائز على Awwwards مع مجلدات كرومية لامعة: بارالاكس تمرير، شبكة أعمال غير متماثلة، ٦ مجلدات تفاعلية تفتح عارض لايت بوكس أسود.",
    },
    craftNote: {
      fa: "۴ رندر CGI استودیویی · ۶ پوشهٔ کرومی · لایت‌باکس تمام‌صفحه",
      en: "4 Octane-grade CGI renders · 6 Glossy folders · Black lightbox",
      ar: "٤ رندرات CGI استوديوية · ٦ مجلدات لامعة · عارض أسود",
    },
    paletteAccent: "#d87a4a",
    paletteBg: "#08090c",
    isLight: false,
    typography: "tech",
    navSurface: "bg-[#0b0e14]/78 border-white/15 text-[#f4f6fa]",
    navActive: "bg-[#d87a4a] text-[#08090c]",
    navAccentBtn: "border-[#d87a4a]/50 text-[#fde4d6] hover:bg-[#d87a4a] hover:text-[#08090c]",
  },
  "dossier-house": {
    slug: "dossier-house",
    romanIndex: "LII",
    sourceTag: {
      fa: "الهام از Dribbble · odd Consulting",
      en: "Dribbble · odd Editorial Consulting",
      ar: "إلهام Dribbble · odd Consulting",
    },
    brand: { fa: "نارد مشاوره", en: "Nard Works", ar: "نارد للاستشارات" },
    discipline: {
      fa: "ادیتوریال پرونده‌ای · مشاوره استراتژی",
      en: "Analog Editorial Dossier · Strategy",
      ar: "ملفات تحريرية تماثلية · استراتيجية",
    },
    title: {
      fa: "پرونده‌های آنالوگ با پولاروید چسب‌خورده، تابلوی نخ قرمز و آمارهای غول‌پیکر",
      en: "Taped Polaroid chapters, crimson-string case board & monumental metrics",
      ar: "فصول بولارويد ملصقة ولوحة ملفات بالخيط الأحمر وأرقام عملاقة",
    },
    summary: {
      fa: "زیبایی‌شناسی مستند و کاغذی با ترکیب پالت استخوانی، سرمه‌ای پترولی و سبز کاج؛ ۴ فصل پرونده با عکس پولاروید زاویه‌دار و نوارچسب کاغذی، آمارهای غول‌پیکر و تابلوی پرونده‌ها متصل با نخ قرمز SVG.",
      en: "Tactile investigative editorial site alternating warm bone parchment, slate-petrol, and deep pine-forest canvases—featuring masking-taped tilted Polaroids, 4 structured chapter dossiers, giant KPI grid, and a red-string case files board.",
      ar: "تصميم تحريري ملموس يجمع الورق العاجي والأزرق البترولي والأخضر الصنوبري مع صور بولارويد بشريط لاصق ولوحة قضايا متصلة بخيط أحمر SVG.",
    },
    craftNote: {
      fa: "۴ عکس مستند ۳۵میلی‌متری · پولاروید و نخ قرمز · آمار غول‌پیکر",
      en: "4 Analog 35mm plates · Red-string board · Giant KPI grid",
      ar: "٤ صور وثائقية ٣٥مم · لوحة خيط أحمر · أرقام ضخمة",
    },
    paletteAccent: "#c1392b",
    paletteBg: "#eae7dd",
    isLight: true,
    typography: "editorial",
    navSurface: "bg-[#21392e]/92 border-[#eae7dd]/22 text-[#eae7dd]",
    navActive: "bg-[#eae7dd] text-[#21392e]",
    navAccentBtn: "border-[#eae7dd]/40 text-[#eae7dd] hover:bg-[#c1392b] hover:border-[#c1392b] hover:text-white",
  },
  "solis-vital": {
    slug: "solis-vital",
    romanIndex: "LIII",
    sourceTag: {
      fa: "الهام از Dribbble · Everwell Health",
      en: "Dribbble · Everwell Longevity",
      ar: "إلهام Dribbble · Everwell Health",
    },
    brand: { fa: "سولیس بایو", en: "Solis Bio", ar: "سوليس بايو" },
    discipline: {
      fa: "سلامت و طول عمر · نقشهٔ مداری و هالهٔ نقطه‌ای",
      en: "Precision Longevity · Orbital HUD",
      ar: "الصحة وطول العمر · خريطة مدارية",
    },
    title: {
      fa: "عکاسی ساعت طلایی، نقشهٔ مداری ۶ نقطه‌ای بیومارکرها و فوتر هالهٔ هافتون",
      en: "Golden-hour photography, 0°–180° orbital biomarker HUD & halftone halo",
      ar: "تصوير الساعة الذهبية وخريطة مدارية للمؤشرات الحيوية وهالة نقطية",
    },
    summary: {
      fa: "ترکیب گرم عکاسی دشت طلایی و کنتراست کلینیکی سپید با نقشهٔ مداری تمام‌بدن روی بوم برنزی (۶ گرهٔ تعاملی بیومارکر)، کارت‌های آزمایشگاه با اسلایدر زنده و فوتر اختصاصی با انفجار نقطه‌ای هافتون دور پرتره.",
      en: "Sunlit golden-hour editorial photography fused with razor-sharp clinical UI: floating hero stats, symptom accordion, interactive 6-node 0°–180° orbital biomarker silhouette map, dark-bronze lab cards, and radiating halftone-dot halo footer.",
      ar: "تصوير ذهبي دافئ مدمج بواجهة سريرية دقيقة: خريطة مدارية تفاعلية بـ٦ نقاط حيوية وبطاقات مختبر برونزية وفوتر بهالة نقطية مشعّة.",
    },
    craftNote: {
      fa: "۴ عکس ادیتوریال طلایی · نقشهٔ مداری ۰ تا ۱۸۰° · هاله هافتون",
      en: "4 Golden-hour plates · Interactive orbital HUD · Halftone burst",
      ar: "٤ صور ذهبية · خريطة مدارية تفاعلية · هالة نقطية",
    },
    paletteAccent: "#9c6947",
    paletteBg: "#291e17",
    isLight: false,
    typography: "editorial",
    navSurface: "bg-[#291e17]/82 border-[#e0bc9e]/22 text-[#fbf7f2]",
    navActive: "bg-[#e0bc9e] text-[#291e17]",
    navAccentBtn: "border-[#e0bc9e]/40 text-[#fbf7f2] hover:bg-[#e0bc9e] hover:text-[#291e17]",
  },
  "monolith-folio": {
    slug: "monolith-folio",
    romanIndex: "LIV",
    sourceTag: {
      fa: "الهام از Awwwards · Obys + Belen Jones",
      en: "Awwwards · Obys + Belen Jones",
      ar: "إلهام Awwwards · Obys وBelen Jones",
    },
    brand: { fa: "کیارش استودیو", en: "Kiarash Studio", ar: "استوديو كيارش" },
    discipline: {
      fa: "پورتفولیوی کارگردان هنری · مونولیت فضایی و شیدر",
      en: "Creative Director Poster · Spatial Monolith",
      ar: "معرض إخراج فني · مونوليث فضائي ومظلّل حي",
    },
    title: {
      fa: "پوستر سیاه‌وسپید، تایپوگرافی خط‌دور روی مونولیت سه‌بعدی و باند شیدر سبز اسیدی",
      en: "Monochrome poster masthead, outlined titles over 3D monolith & acid shader",
      ar: "ملصق أحادي اللون وعناوين مفرّغة فوق مونوليث وموجة خضراء حيّة",
    },
    summary: {
      fa: "ترکیب قدرتمند دو اثر برگزیده Awwwards و Godly: سرتیتر تمام‌عرض روی سیاه مطلق با سیلوئت نورپس‌زمینه، صحنهٔ مونولیت چرخان با تایپوگرافی توخالی و ساعت زنده، فهرست بروتالیستی سپید P.01 تا P.06 و نوار شیدر سیال سبز اسیدی.",
      en: "Combining Obys poster precision with Belen Jones spatial kinetic index: edge-to-edge black masthead over a backlit film-grain silhouette, periwinkle spatial monolith overlapped by stroke-outlined titles, stark white P.01–P.06 index, and interactive acid-lime fluid canvas band.",
      ar: "دمج ملصق Obys مع مؤشر Belen Jones الفضائي: سيلويت مضاء على أسود مطلق، مونوليث ثلاثي الأبعاد تتقاطع معه العناوين المفرّغة، فهرس أبيض، وموجة لونية خضراء تفاعلية.",
    },
    craftNote: {
      fa: "۴ اثر پوستری و CGI · مونولیت ۳D تعاملی · شیدر سیال اسیدی",
      en: "4 Poster & CGI plates · 3D tilting monolith · Live acid shader",
      ar: "٤ لوحات ملصق وCGI · مونوليث ٣D حي · موجة لونية تفاعلية",
    },
    paletteAccent: "#b9ff3b",
    paletteBg: "#000000",
    isLight: false,
    typography: "tech",
    navSurface: "bg-black/82 border-white/18 text-white",
    navActive: "bg-[#b9ff3b] text-black",
    navAccentBtn: "border-[#b9ff3b]/55 text-[#b9ff3b] hover:bg-[#b9ff3b] hover:text-black",
  },
};

export const FLAGSHIP_SLUGS: FlagshipSlug[] = [
  "velour-atelier",
  "lune-skincare",
  "portal-foundry",
  "dossier-house",
  "solis-vital",
  "monolith-folio",
];
