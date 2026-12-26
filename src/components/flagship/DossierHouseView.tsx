"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { FLAGSHIP_EDITIONS } from "@/i18n/flagshipMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import {
  FilmGrainOverlay,
  useFlagshipScroll,
} from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface ChapterDossier {
  num: string;
  title: string;
  caption: string;
  soundsLike: string;
  whatWeDo: string[];
  leaveWith: string;
  duration: string;
  image: string;
  tiltClass: string;
}

interface CasePin {
  fileNo: string;
  sector: string;
  before: string;
  after: string;
  image: string;
  tiltClass: string;
}

interface DossierCopy {
  brand: string;
  badgeMark: string;
  ctaNav: string;
  heroA: string;
  heroItalicA: string;
  heroB: string;
  heroItalicB: string;
  heroC: string;
  manifestoLead: string;
  manifestoItalic: string;
  manifestoTail: string;
  btnTalk: string;
  btnWork: string;
  chaptersHeading: string;
  chaptersSub: string;
  labelSoundsLike: string;
  labelWhatWeDo: string;
  labelLeaveWith: string;
  btnStartChapter: string;
  metricsLead: string;
  metricsItalic: string;
  bigMetrics: Array<{ value: string; label: string }>;
  subMetrics: Array<{ value: string; label: string }>;
  boardLead: string;
  boardItalic: string;
  labelBefore: string;
  labelAfter: string;
  askCaseBtn: string;
  marqueeItems: string[];
  modalTitle: string;
  modalHint: string;
  modalSubmit: string;
  modalDone: string;
  footerLeft: string;
  footerRight: string;
  chapters: ChapterDossier[];
  caseFiles: CasePin[];
}

const COPY: Record<Locale, DossierCopy> = {
  fa: {
    brand: "نارد مشاوره",
    badgeMark: "• nard •",
    ctaNav: "شروع گفت‌وگو",
    heroA: "مشاورهٔ اجرایی",
    heroItalicA: "برای",
    heroB: "استراتژی، عملیات، رشد",
    heroItalicB: "و",
    heroC: "رهبریِ واقعی",
    manifestoLead: "وقتی نقشهٔ رشد دیگر با واقعیت شرکت نمی‌خواند،",
    manifestoItalic: "ما وارد اتاق تصمیم می‌شویم",
    manifestoTail: "و گره‌های ساختاری را در میدان حل می‌کنیم، نه روی اسلاید.",
    btnTalk: "گفت‌وگو دربارهٔ پروژه",
    btnWork: "مشاهدهٔ پرونده‌ها",
    chaptersHeading: "چهار فصلِ مداخلهٔ عملیاتی",
    chaptersSub: "هر فصل با یک پروندهٔ شفاف، زمان‌بندی مشخص و خروجی قابل اندازه‌گیری",
    labelSoundsLike: "نشانهٔ بحران",
    labelWhatWeDo: "اقدام ما در اتاق جنگ",
    labelLeaveWith: "دستاورد تحویلی",
    btnStartChapter: "شروع با همین فصل",
    metricsLead: "نارد",
    metricsItalic: "در عدد و رقم",
    bigMetrics: [
      { value: "40%", label: "میانگین کاهش چرخهٔ تصمیم‌گیری هیئت‌مدیره پس از ۹۰ روز" },
      { value: "35%", label: "بهبود حاشیهٔ عملیاتی در شرکت‌های لجستیک و تولیدی" },
    ],
    subMetrics: [
      { value: "WEEK 1", label: "تشخیص میدانی و نقشهٔ گلوگاه" },
      { value: "85%", label: "بقای سیستم اجرایی پس از ۱۲ ماه" },
      { value: "60%", label: "پروژه‌ها از طریق معرفی مدیران قبلی" },
      { value: "9 YRS", label: "تجربهٔ مستقیم در تحول سازمانی" },
    ],
    boardLead: "پرونده‌های واقعی",
    boardItalic: "از اتاق جنگ",
    labelBefore: "پیش از ورود",
    labelAfter: "هنگام خروج ما",
    askCaseBtn: "استعلام این پرونده",
    marqueeItems: [
      "بازآرایی استراتژی",
      "لجستیک خانوادگی",
      "تحول عملیاتی",
      "مقیاس‌پذیری B2B",
      "حکمرانی هیئت‌مدیره",
    ],
    modalTitle: "ثبت درخواست پروندهٔ مشاوره",
    modalHint: "فصل انتخابی شما در پروندهٔ اولیه ثبت شد. ایمیل سازمانی خود را برای هماهنگی جلسهٔ ۳۰ دقیقه‌ای وارد کنید.",
    modalSubmit: "ارسال پرونده به شرکا",
    modalDone: "پرونده شما ثبت شد — شرکای نارد ظرف ۲۴ ساعت تماس می‌گیرند.",
    footerLeft: "نارد مشاوره · استراتژی، عملیات و پرونده‌های تحول",
    footerRight: "طراحی گرافیکی با الهام از odd Editorial Consulting در Dribbble",
    chapters: [
      {
        num: "CHAPTER 01",
        title: "بازآرایی استراتژی",
        caption: "اتاق نقشه · هفته ۱ تا ۶",
        soundsLike: "«برنامهٔ سالانه‌مان دیگر با سرعت بازار هم‌خوان نیست و تیم‌ها در سه جهت مختلف می‌دوند.»",
        whatWeDo: [
          "ممیزی بی‌تعارف خطوط درآمدی و توقف پروژه‌های هزینه‌بر",
          "بازنویسی نقشهٔ ۱۲ ماهه در یک صفحهٔ واحد برای کل هیئت‌مدیره",
          "طراحی شاخص‌های هفتگی که مدیران میانی واقعاً مالک آن باشند",
        ],
        leaveWith: "سند یکپارچهٔ استراتژی، بودجهٔ اصلاح‌شده و داشبورد ریتم هفتگی.",
        duration: "6–10 WEEKS",
        image: "/art/dossier-house/polaroid-strategy.webp",
        tiltClass: "-rotate-2",
      },
      {
        num: "CHAPTER 02",
        title: "جراحی عملیات و زنجیره",
        caption: "کارگاه میدانی · هفته ۳ تا ۱۲",
        soundsLike: "«فروش رشد کرده اما تحویل، انبار و هماهنگی تیم‌ها زیر فشار در حال ترک‌خوردن است.»",
        whatWeDo: [
          "حذف گلوگاه‌های پنهان میان فروش، تأمین و تحویل نهایی",
          "بازطراحی گردش‌کارها بدون افزودن بوروکراسی نرم‌افزاری",
          "استقرار مدیران خط مقدم با اختیارات روشن و قابل ممیزی",
        ],
        leaveWith: "سیستم تحویل قابل تکرار با کاهش ۳۵ درصدی تأخیر سفارش.",
        duration: "8–12 WEEKS",
        image: "/art/dossier-house/polaroid-operations.webp",
        tiltClass: "rotate-2",
      },
      {
        num: "CHAPTER 03",
        title: "موتور رشد و قیمت‌گذاری",
        caption: "پرونده مالی · هفته ۲ تا ۸",
        soundsLike: "«مشتریان بزرگ داریم اما حاشیهٔ سود واقعی از قراردادها نشت می‌کند.»",
        whatWeDo: [
          "کالبدشکافی سود واقعی هر مشتری و اصلاح ساختار قیمت‌گذاری",
          "طراحی قیف فروش سازمانی و بستهٔ پیشنهادی پرحاشیه",
          "هم‌ترازی پورسانت فروش با نقدینگی واقعی شرکت",
        ],
        leaveWith: "معماری جدید قیمت‌گذاری و افزایش محسوس جریان نقدی.",
        duration: "6–8 WEEKS",
        image: "/art/dossier-house/polaroid-growth.webp",
        tiltClass: "-rotate-1",
      },
    ],
    caseFiles: [
      {
        fileNo: "CASE FILE 01",
        sector: "لجستیک و ناوگان منطقه‌ای",
        before: "۲۲٪ تأخیر در تحویل و تصمیم‌گیری متمرکز روی یک نفر.",
        after: "تحویل به‌موقع ۹۶٪ و مدیریت مستقل ۴ هاب عملیاتی.",
        image: "/art/dossier-house/polaroid-operations.webp",
        tiltClass: "-rotate-2",
      },
      {
        fileNo: "CASE FILE 02",
        sector: "گروه صنعتی و تولیدی",
        before: "۶ خط محصول زیان‌ده که سود کل کارخانه را می‌بلعید.",
        after: "تمرکز روی ۳ خط پرحاشیه و جهش ۳۸٪ سود خالص.",
        image: "/art/dossier-house/polaroid-strategy.webp",
        tiltClass: "rotate-2",
      },
      {
        fileNo: "CASE FILE 03",
        sector: "هلدینگ فناوری B2B",
        before: "رشد تیم مهندسی بدون افزایش درآمد تکرارشونده.",
        after: "بازبینی قراردادهای سازمانی و رشد ۲.۱ برابری ARR.",
        image: "/art/dossier-house/polaroid-growth.webp",
        tiltClass: "-rotate-1",
      },
      {
        fileNo: "CASE FILE 04",
        sector: "کسب‌وکار خانوادگی نسل دوم",
        before: "تداخل نقش سهام‌داران با مدیریت روزمره.",
        after: "منشور حکمرانی روشن و انتقال بی‌تنش به مدیرعامل حرفه‌ای.",
        image: "/art/dossier-house/hero-warroom.webp",
        tiltClass: "rotate-1",
      },
    ],
  },
  en: {
    brand: "Nard Works",
    badgeMark: "• nard •",
    ctaNav: "Let's Talk",
    heroA: "CONSULTANCY",
    heroItalicA: "for",
    heroB: "STRATEGY, OPERATIONS, GROWTH",
    heroItalicB: "and",
    heroC: "LEADERSHIP",
    manifestoLead: "When your operating plan stops matching the business you actually run,",
    manifestoItalic: "we step inside the room",
    manifestoTail: "and rebuild the engine on the floor—never from a hundred-slide deck.",
    btnTalk: "Talk about your project",
    btnWork: "See the case files",
    chaptersHeading: "Three Chapters of Direct Intervention",
    chaptersSub: "Structured analog dossiers with fixed timelines, embedded work, and measurable handovers",
    labelSoundsLike: "SOUNDS LIKE",
    labelWhatWeDo: "WHAT WE DO",
    labelLeaveWith: "YOU LEAVE WITH",
    btnStartChapter: "Start with this one",
    metricsLead: "NARDWORKS",
    metricsItalic: "in numbers",
    bigMetrics: [
      { value: "40%", label: "Faster executive decision cycle within ninety days of engagement" },
      { value: "35%", label: "Average operating margin lift across industrial & logistics clients" },
    ],
    subMetrics: [
      { value: "WEEK 1", label: "Floor-level bottleneck audit" },
      { value: "85%", label: "Systems still running 12 months later" },
      { value: "60%", label: "Engagements via repeat founder referrals" },
      { value: "9 YRS", label: "Hands-on turnaround fieldwork" },
    ],
    boardLead: "CASE FILES",
    boardItalic: "from the room",
    labelBefore: "BEFORE",
    labelAfter: "WHEN WE LEFT",
    askCaseBtn: "Ask about this one",
    marqueeItems: [
      "STRATEGY RESET",
      "FAMILY LOGISTICS",
      "OPERATIONS TURNAROUND",
      "B2B PRICING",
      "BOARD GOVERNANCE",
    ],
    modalTitle: "Open a Working Dossier",
    modalHint: "Your selected chapter is attached. Leave your work email for a direct 30-minute partner call.",
    modalSubmit: "Send to Partners",
    modalDone: "Dossier logged — a Nard partner will reply within 24 hours.",
    footerLeft: "Nard Works · Editorial Strategy & Operations Consultancy",
    footerRight: "Art-directed after Dribbble's odd Editorial Consulting",
    chapters: [
      {
        num: "CHAPTER 01",
        title: "STRATEGY RESET",
        caption: "War Room · Weeks 1–6",
        soundsLike: "“Our plan stopped matching reality six months ago, and every department is pulling in a different direction.”",
        whatWeDo: [
          "Ruthless audit of revenue lines and stalled internal initiatives",
          "One-page 12-month operating thesis signed off by the full leadership table",
          "Weekly cadence metrics owned by managers who do the actual work",
        ],
        leaveWith: "A sharp single-page operating plan, reallocated budget, and live weekly rhythm.",
        duration: "6–10 WEEKS",
        image: "/art/dossier-house/polaroid-strategy.webp",
        tiltClass: "-rotate-2",
      },
      {
        num: "CHAPTER 02",
        title: "OPERATIONS ENGINE",
        caption: "Field Floor · Weeks 3–12",
        soundsLike: "“Revenue grew, yet fulfillment, warehousing, and team handoffs are cracking under the weight.”",
        whatWeDo: [
          "Unclogging hidden friction between sales, procurement, and delivery",
          "Rewriting core workflows without adding bloated software bureaucracy",
          "Empowering frontline leads with clear authority and escalation rules",
        ],
        leaveWith: "Repeatable delivery operations cutting order slippage by a third.",
        duration: "8–12 WEEKS",
        image: "/art/dossier-house/polaroid-operations.webp",
        tiltClass: "rotate-2",
      },
      {
        num: "CHAPTER 03",
        title: "GROWTH & MARGIN",
        caption: "Ledger Study · Weeks 2–8",
        soundsLike: "“We win flagship accounts, yet real cash margin keeps leaking out of our contracts.”",
        whatWeDo: [
          "Account-level margin forensics and structural pricing overhaul",
          "Packaging enterprise offers around high-retention deliverables",
          "Aligning commercial incentives directly with collected cash flow",
        ],
        leaveWith: "Refactored pricing architecture and measurable quarterly cash lift.",
        duration: "6–8 WEEKS",
        image: "/art/dossier-house/polaroid-growth.webp",
        tiltClass: "-rotate-1",
      },
    ],
    caseFiles: [
      {
        fileNo: "CASE FILE 01",
        sector: "Regional Fleet & Logistics",
        before: "22% late fulfillment and every bottleneck routed through one founder.",
        after: "96% on-time delivery across four self-running regional hubs.",
        image: "/art/dossier-house/polaroid-operations.webp",
        tiltClass: "-rotate-2",
      },
      {
        fileNo: "CASE FILE 02",
        sector: "Industrial Manufacturing Group",
        before: "Six legacy product lines silently draining factory EBITDA.",
        after: "Refocused on three high-margin lines; net profit jumped 38%.",
        image: "/art/dossier-house/polaroid-strategy.webp",
        tiltClass: "rotate-2",
      },
      {
        fileNo: "CASE FILE 03",
        sector: "Enterprise B2B Software",
        before: "Expanding headcount with flat recurring revenue per seat.",
        after: "Rebuilt enterprise tiering and grew net ARR by 2.1×.",
        image: "/art/dossier-house/polaroid-growth.webp",
        tiltClass: "-rotate-1",
      },
      {
        fileNo: "CASE FILE 04",
        sector: "Second-Gen Family Holding",
        before: "Shareholder friction blurring day-to-day executive decisions.",
        after: "Clear board charter and calm handover to an independent CEO.",
        image: "/art/dossier-house/hero-warroom.webp",
        tiltClass: "rotate-1",
      },
    ],
  },
  ar: {
    brand: "نارد للاستشارات",
    badgeMark: "• nard •",
    ctaNav: "لنتحدث الآن",
    heroA: "استشارات تنفيذية",
    heroItalicA: "في",
    heroB: "الاستراتيجية، العمليات، النمو",
    heroItalicB: "و",
    heroC: "القيادة الفعلية",
    manifestoLead: "عندما تتوقف خطتك عن مطابقة واقع شركتك،",
    manifestoItalic: "ندخل غرفة القرار معك",
    manifestoTail: "ونعيد بناء المحرك التشغيلي على الأرض لا في عروض شرائح جامدة.",
    btnTalk: "ناقش مشروعك معنا",
    btnWork: "تصفّح ملفات القضايا",
    chaptersHeading: "ثلاثة فصول للتدخل الميداني",
    chaptersSub: "ملفات واضحة بجداول زمنية محددة ومخرجات قابلة للقياس الفعلي",
    labelSoundsLike: "كيف يبدو الوضع",
    labelWhatWeDo: "ما ننفّذه فعلياً",
    labelLeaveWith: "ما تغادر به",
    btnStartChapter: "ابدأ بهذا الفصل",
    metricsLead: "نارد",
    metricsItalic: "بالأرقام",
    bigMetrics: [
      { value: "40%", label: "تسريع دورة القرار التنفيذي خلال أول ٩٠ يوماً" },
      { value: "35%", label: "تحسّن متوسط الهامش التشغيلي لعملاء الصناعة واللوجستيات" },
    ],
    subMetrics: [
      { value: "WEEK 1", label: "تشخيص ميداني لنقاط الاختناق" },
      { value: "85%", label: "أنظمة تعمل بكفاءة بعد ١٢ شهراً" },
      { value: "60%", label: "عملاء عبر توصية مؤسسين سابقين" },
      { value: "9 YRS", label: "خبرة مباشرة في التحول المؤسسي" },
    ],
    boardLead: "ملفات القضايا",
    boardItalic: "من غرفة العمليات",
    labelBefore: "قبل وصولنا",
    labelAfter: "عند مغادرتنا",
    askCaseBtn: "استفسر عن هذه القضية",
    marqueeItems: [
      "إعادة ضبط الاستراتيجية",
      "لوجستيات عائلية",
      "إصلاح العمليات",
      "تسعير B2B",
      "حوكمة مجالس الإدارة",
    ],
    modalTitle: "فتح ملف استشاري جديد",
    modalHint: "تم إرفاق الفصل المختار. أضف بريدك العملي لتحديد مكالمة مباشرة مع الشركاء.",
    modalSubmit: "إرسال الملف للشركاء",
    modalDone: "تم تسجيل ملفك — سنتواصل معك خلال ٢٤ ساعة.",
    footerLeft: "نارد للاستشارات · ملفات استراتيجية وتحول تشغيلي",
    footerRight: "مستوحى من عمل odd Editorial Consulting على Dribbble",
    chapters: [
      {
        num: "CHAPTER 01",
        title: "إعادة ضبط الاستراتيجية",
        caption: "غرفة الخرائط · الأسابيع ١–٦",
        soundsLike: "«خطتنا لم تعد تطابق السوق وكل إدارة تسير في اتجاه مختلف.»",
        whatWeDo: [
          "مراجعة صريحة لخطوط الإيراد وإيقاف المشاريع المستنزفة",
          "صياغة وثيقة تشغيل سنوية من صفحة واحدة يتفق عليها الجميع",
          "مؤشرات أسبوعية واضحة يمتلكها قادة الفرق فعلياً",
        ],
        leaveWith: "خطة تشغيل موحّدة وميزانية منضبطة وإيقاع متابعة أسبوعي.",
        duration: "6–10 WEEKS",
        image: "/art/dossier-house/polaroid-strategy.webp",
        tiltClass: "-rotate-2",
      },
      {
        num: "CHAPTER 02",
        title: "إصلاح محرك العمليات",
        caption: "الميدان التشغيلي · الأسابيع ٣–١٢",
        soundsLike: "«المبيعات تنمو لكن التسليم والتخزين والتنسيق الداخلي يتصدّع تحت الضغط.»",
        whatWeDo: [
          "فك الاختناقات بين المبيعات والتوريد والتسليم النهائي",
          "تبسيط الإجراءات دون إضافة بيروقراطية تقنية معقدة",
          "تمكين قادة الخط الأول بصلاحيات ومسؤوليات شفافة",
        ],
        leaveWith: "منظومة تسليم مستقرة تقلّص التأخير بأكثر من الثلث.",
        duration: "8–12 WEEKS",
        image: "/art/dossier-house/polaroid-operations.webp",
        tiltClass: "rotate-2",
      },
      {
        num: "CHAPTER 03",
        title: "النمو وهوامش الربح",
        caption: "مراجعة الدفاتر · الأسابيع ٢–٨",
        soundsLike: "«نوقّع عقوداً كبيرة لكن السيولة والربحية الحقيقية تتسرّب منها.»",
        whatWeDo: [
          "تحليل ربحية كل حساب وإعادة هيكلة باقات التسعير",
          "تصميم عروض مؤسسية عالية الاستبقاء والهامش",
          "ربط حوافز المبيعات بالتدفق النقدي الفعلي",
        ],
        leaveWith: "هيكل تسعير جديد وارتفاع ملموس في السيولة الفصلية.",
        duration: "6–8 WEEKS",
        image: "/art/dossier-house/polaroid-growth.webp",
        tiltClass: "-rotate-1",
      },
    ],
    caseFiles: [
      {
        fileNo: "CASE FILE 01",
        sector: "الأسطول واللوجستيات الإقليمية",
        before: "٢٢٪ تأخير في التسليم وتركّز كل القرارات بيد المؤسس.",
        after: "٩٦٪ التزام بالمواعيد عبر ٤ مراكز تشغيلية مستقلة.",
        image: "/art/dossier-house/polaroid-operations.webp",
        tiltClass: "-rotate-2",
      },
      {
        fileNo: "CASE FILE 02",
        sector: "مجموعة تصنيع صناعية",
        before: "٦ خطوط منتجات قديمة تلتهم أرباح المصنع بصمت.",
        after: "التركيز على ٣ خطوط رابحة وقفز صافي الربح ٣٨٪.",
        image: "/art/dossier-house/polaroid-strategy.webp",
        tiltClass: "rotate-2",
      },
      {
        fileNo: "CASE FILE 03",
        sector: "شركة برمجيات B2B",
        before: "توسّع الفريق الهندسي دون نمو الإيراد المتكرر.",
        after: "إعادة هيكلة العقود ومضاعفة ARR بنسبة ٢.١×.",
        image: "/art/dossier-house/polaroid-growth.webp",
        tiltClass: "-rotate-1",
      },
      {
        fileNo: "CASE FILE 04",
        sector: "مجموعة عائلية من الجيل الثاني",
        before: "تداخل أدوار المُلّاك مع الإدارة التنفيذية اليومية.",
        after: "ميثاق حوكمة واضح وانتقال هادئ لمدير تنفيذي مستقل.",
        image: "/art/dossier-house/hero-warroom.webp",
        tiltClass: "rotate-1",
      },
    ],
  },
};

export function DossierHouseView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = FLAGSHIP_EDITIONS["dossier-house"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const DirArrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <div
      ref={rootRef}
      className="theme-dossier-house min-h-screen bg-[#eae7dd] font-sans-body text-[#1e2e26]"
    >
      <FilmGrainOverlay opacity={0.04} />

      <TopNav
        brand={copy.brand}
        world="dossier-house"
        ctaLabel={copy.ctaNav}
        ctaHref="#case-board"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. FULL-BLEED ANALOG WAR-ROOM HERO — Dual-Voice Condensed + Italic Editorial Typography */}
      <section className="relative min-h-[96svh] w-full overflow-hidden bg-[#192620] text-[#eae7dd]">
        <img
          src={resolveAssetUrl("/art/dossier-house/hero-warroom.webp")}
          alt={copy.brand}
          data-parallax="7"
          className="absolute inset-0 h-[112%] w-full object-cover object-center brightness-[0.52] contrast-[1.06]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#17251e]/60 via-transparent to-[#17251e]/90"
        />

        <div className="relative z-20 mx-auto flex min-h-[96svh] max-w-6xl flex-col items-center justify-center px-5 pb-16 pt-28 text-center sm:px-8">
          <div
            data-hero-stagger
            dir="ltr"
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#eae7dd]/35 bg-[#21392e]/80 px-5 py-1.5 font-mono-telemetry text-xs tracking-widest text-[#eae7dd] backdrop-blur-md"
          >
            {copy.badgeMark}
          </div>

          <h1
            data-hero-stagger
            className="font-poster-condensed max-w-5xl text-[clamp(2.5rem,6.6vw,6.2rem)] font-bold leading-[1.04] tracking-[-0.02em] text-[#f4f1e8]"
          >
            <span>{copy.heroA} </span>
            <em className="font-serif-editorial font-normal italic text-[#e4c69c]">
              {copy.heroItalicA}
            </em>{" "}
            <span>{copy.heroB} </span>
            <em className="font-serif-editorial font-normal italic text-[#e4c69c]">
              {copy.heroItalicB}
            </em>{" "}
            <span>{copy.heroC}</span>
          </h1>

          <div data-hero-stagger className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setSelectedSubject(copy.chapters[0].title);
              }}
              className="inline-flex cursor-pointer items-center gap-2.5 bg-[#eae7dd] px-6 py-3.5 text-xs font-bold tracking-wide text-[#21392e] transition hover:bg-[#c1392b] hover:text-white active:scale-[0.98]"
            >
              <DirArrow className="h-4 w-4" />
              <span>{copy.btnTalk}</span>
            </button>
            <a
              href="#case-board"
              className="inline-flex items-center gap-2.5 border border-[#eae7dd]/45 bg-[#21392e]/65 px-6 py-3.5 text-xs font-semibold text-[#eae7dd] backdrop-blur-md transition hover:border-[#eae7dd] hover:bg-[#21392e]"
            >
              <DirArrow className="h-4 w-4" />
              <span>{copy.btnWork}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. WIDE BONE-PARCHMENT MANIFESTO BAND */}
      <section className="border-b border-[#21392e]/15 bg-[#eae7dd] px-5 py-20 text-center sm:px-8 sm:py-28">
        <div className="mx-auto max-w-4xl space-y-8">
          <p className="font-poster-condensed text-2xl font-bold leading-[1.28] text-[#1e2e26] sm:text-5xl">
            {copy.manifestoLead}{" "}
            <em className="font-serif-editorial font-medium italic text-[#c1392b]">
              {copy.manifestoItalic}
            </em>{" "}
            {copy.manifestoTail}
          </p>

          <div className="flex items-center justify-center gap-4">
            <span className="h-[1px] flex-1 border-b border-dashed border-[#21392e]/30" />
            <span
              dir="ltr"
              className="font-mono-telemetry text-xs font-semibold tracking-widest text-[#21392e]"
            >
              {copy.badgeMark}
            </span>
            <span className="h-[1px] flex-1 border-b border-dashed border-[#21392e]/30" />
          </div>
        </div>
      </section>

      {/* 3. DEEP SLATE-PETROL ALTERNATING CHAPTER DOSSIERS + MASKING-TAPED POLAROIDS */}
      <section className="bg-[#28475b] px-5 py-20 text-[#eae7dd] sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 max-w-2xl space-y-2.5">
            <h2 className="font-poster-condensed text-3xl font-bold tracking-tight text-[#f4f1e8] sm:text-5xl">
              {copy.chaptersHeading}
            </h2>
            <p className="text-sm text-[#d3dfe7]">{copy.chaptersSub}</p>
          </div>

          <div className="space-y-16 sm:space-y-24">
            {copy.chapters.map((chap, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <div
                  key={chap.num}
                  className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
                >
                  {/* Tilted Polaroid Print with Kraft Masking Tape */}
                  <div
                    className={cn(
                      "flex justify-center lg:col-span-5",
                      reversed && "lg:order-2",
                    )}
                  >
                    <div
                      className={cn(
                        "relative w-full max-w-sm bg-[#f5f2e9] p-3.5 pb-12 text-[#1e2e26] shadow-[0_28px_60px_rgba(0,0,0,0.42)] transition-transform duration-300 hover:rotate-0",
                        chap.tiltClass,
                      )}
                    >
                      {/* Translucent Kraft Masking Tape Strip */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-3.5 left-1/2 h-7 w-24 -translate-x-1/2 -rotate-2 bg-[#d8c39e]/85 shadow-sm"
                      />
                      <div className="overflow-hidden bg-[#1d2a24]">
                        <img
                          src={resolveAssetUrl(chap.image)}
                          alt={chap.title}
                          data-reveal-img
                          className="aspect-[4/3] w-full object-cover"
                        />
                      </div>
                      <div className="mt-3.5 flex items-center justify-between font-mono-telemetry text-[11px] text-[#4e5852]">
                        <span>{chap.caption}</span>
                        <span dir="ltr" className="font-bold text-[#c1392b]">
                          {chap.num}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Dark Pine-Forest Structured Dossier Card */}
                  <div
                    className={cn(
                      "relative border border-[#eae7dd]/18 bg-[#21392e] p-6 shadow-[0_24px_64px_rgba(0,0,0,0.34)] sm:p-9 lg:col-span-7",
                      reversed && "lg:order-1",
                    )}
                  >
                    {/* Analog registration corner dots */}
                    <span className="absolute start-3 top-3 h-1.5 w-1.5 rounded-full bg-[#eae7dd]/35" />
                    <span className="absolute end-3 top-3 h-1.5 w-1.5 rounded-full bg-[#eae7dd]/35" />

                    <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-dashed border-[#eae7dd]/22 pb-4">
                      <div>
                        <span
                          dir="ltr"
                          className="font-mono-telemetry text-xs text-[#e0b892]"
                        >
                          {chap.num}
                        </span>
                        <h3 className="mt-1 font-poster-condensed text-2xl font-bold text-[#f4f1e8] sm:text-4xl">
                          {chap.title}
                        </h3>
                      </div>
                      <span
                        dir="ltr"
                        className="border border-[#eae7dd]/28 px-3 py-1 font-mono-telemetry text-xs text-[#eae7dd]"
                      >
                        {chap.duration}
                      </span>
                    </div>

                    <div className="mt-6 space-y-5">
                      <div>
                        <p className="font-mono-telemetry text-[11px] tracking-wider text-[#b7cbc0]">
                          {copy.labelSoundsLike}
                        </p>
                        <p className="mt-1.5 font-serif-editorial text-base italic leading-relaxed text-[#f4f1e8] sm:text-lg">
                          {chap.soundsLike}
                        </p>
                      </div>

                      <div>
                        <p className="font-mono-telemetry text-[11px] tracking-wider text-[#b7cbc0]">
                          {copy.labelWhatWeDo}
                        </p>
                        <ul className="mt-2 space-y-2 text-sm text-[#e1ebe5]">
                          {chap.whatWeDo.map((line) => (
                            <li key={line} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-0.5 font-mono-telemetry text-base font-bold leading-none text-[#e05243]"
                              >
                                *
                              </span>
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="border-t border-dashed border-[#eae7dd]/20 pt-4">
                        <p className="font-mono-telemetry text-[11px] tracking-wider text-[#b7cbc0]">
                          {copy.labelLeaveWith}
                        </p>
                        <p className="mt-1 text-sm font-medium text-[#f4f1e8]">
                          {chap.leaveWith}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setSelectedSubject(chap.title);
                      }}
                      className="mt-6 inline-flex cursor-pointer items-center gap-2.5 border border-[#eae7dd]/40 bg-[#eae7dd] px-5 py-2.5 text-xs font-bold text-[#21392e] transition hover:border-[#c1392b] hover:bg-[#c1392b] hover:text-white active:scale-[0.98]"
                    >
                      <DirArrow className="h-4 w-4" />
                      <span>{copy.btnStartChapter}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. MONUMENTAL KPI METRICS GRID ON BONE PARCHMENT */}
      <section className="bg-[#eae7dd] px-5 py-20 text-[#1e2e26] sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-poster-condensed text-3xl font-bold sm:text-5xl">
            {copy.metricsLead}{" "}
            <em className="font-serif-editorial font-normal italic text-[#c1392b]">
              {copy.metricsItalic}
            </em>
          </h2>

          <div className="mt-10 grid grid-cols-1 divide-y divide-[#21392e]/20 border-y border-[#21392e]/25 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            {copy.bigMetrics.map((m) => (
              <div key={m.value} className="p-6 sm:p-10">
                <p
                  dir="ltr"
                  className="font-poster-condensed text-[clamp(4.5rem,11vw,8.5rem)] font-bold leading-none text-[#21392e]"
                >
                  {m.value}
                </p>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#3d4d45]">
                  {m.label}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 divide-x divide-[#21392e]/18 border-b border-[#21392e]/25 lg:grid-cols-4">
            {copy.subMetrics.map((s) => (
              <div key={s.value} className="p-5 sm:p-7">
                <p
                  dir="ltr"
                  className="font-poster-condensed text-2xl font-bold text-[#c1392b] sm:text-4xl"
                >
                  {s.value}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#42524a]">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DARK PINE-FOREST RED-STRING CASE FILES BOARD */}
      <section
        id="case-board"
        className="relative overflow-hidden bg-[#21392e] px-5 py-20 text-[#eae7dd] sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <h2 className="font-poster-condensed text-4xl font-bold text-[#f4f1e8] sm:text-6xl">
              {copy.boardLead}{" "}
              <em className="font-serif-editorial font-normal italic text-[#e5be96]">
                {copy.boardItalic}
              </em>
            </h2>
          </div>

          {/* Taut SVG Crimson Investigation String Connecting All 4 Polaroid Pins (desktop) */}
          <div className="relative">
            <svg
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-5 z-20 hidden h-24 w-full lg:block"
            >
              <path
                d="M 150 20 Q 300 72 450 24 T 750 18 T 1050 26"
                fill="none"
                stroke="#c1392b"
                strokeWidth="2.4"
              />
            </svg>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {copy.caseFiles.map((cf) => (
                <article
                  key={cf.fileNo}
                  className={cn(
                    "relative flex flex-col justify-between bg-[#f4f1e7] p-4 text-[#1e2e26] shadow-[0_24px_56px_rgba(0,0,0,0.4)] transition-transform duration-300 hover:rotate-0",
                    cf.tiltClass,
                  )}
                >
                  {/* Crimson Pushpin Marker */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-2.5 left-1/2 z-30 h-5 w-5 -translate-x-1/2 rounded-full border-2 border-[#f4f1e7] bg-[#c1392b] shadow-md"
                  />

                  <div>
                    <div className="overflow-hidden bg-[#1e2c25]">
                      <img
                        src={resolveAssetUrl(cf.image)}
                        alt={cf.sector}
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>

                    <div className="mt-3 flex items-center justify-between border-b border-dashed border-[#21392e]/25 pb-2">
                      <span
                        dir="ltr"
                        className="font-mono-telemetry text-[11px] font-bold text-[#c1392b]"
                      >
                        {cf.fileNo}
                      </span>
                      <span className="text-[11px] font-semibold text-[#21392e]">
                        {cf.sector}
                      </span>
                    </div>

                    <div className="mt-3 space-y-2.5 text-xs leading-relaxed">
                      <div>
                        <p className="font-mono-telemetry text-[10px] font-semibold text-[#6e7771]">
                          {copy.labelBefore}
                        </p>
                        <p className="text-[#3b4741]">{cf.before}</p>
                      </div>
                      <div>
                        <p className="font-mono-telemetry text-[10px] font-semibold text-[#21392e]">
                          {copy.labelAfter}
                        </p>
                        <p className="font-medium text-[#18261f]">{cf.after}</p>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setSelectedSubject(`${cf.fileNo} — ${cf.sector}`);
                    }}
                    className="mt-5 inline-flex w-full cursor-pointer items-center justify-between border-t border-[#21392e]/20 pt-3 font-mono-telemetry text-[11px] font-bold text-[#c1392b] hover:text-[#21392e]"
                  >
                    <span>{copy.askCaseBtn}</span>
                    <DirArrow className="h-3.5 w-3.5" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. GIANT BONE-PARCHMENT KINETIC MARQUEE */}
      <div className="overflow-hidden border-y border-[#21392e]/20 bg-[#eae7dd] py-6 text-[#21392e]">
        <div className="animate-marquee items-center gap-12">
          {[...copy.marqueeItems, ...copy.marqueeItems, ...copy.marqueeItems].map(
            (m, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-12 whitespace-nowrap font-poster-condensed text-3xl font-bold tracking-tight sm:text-5xl"
              >
                <span>{m}</span>
                <span aria-hidden="true" className="text-[#c1392b]">
                  •••
                </span>
              </span>
            ),
          )}
        </div>
      </div>

      <footer className="bg-[#21392e] px-5 py-8 text-xs text-[#c5d4cb] sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>

      {/* Working Dossier Inquiry Modal */}
      {selectedSubject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md border-2 border-[#21392e] bg-[#eae7dd] p-6 text-[#1e2e26] shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono-telemetry text-[11px] font-bold text-[#c1392b]">
                  {selectedSubject}
                </p>
                <h3 className="mt-1 font-poster-condensed text-2xl font-bold">
                  {copy.modalTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSubject(null)}
                aria-label="Close"
                className="flex h-8 w-8 cursor-pointer items-center justify-center border border-[#21392e]/25 hover:bg-[#21392e] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#42524a]">
              {copy.modalHint}
            </p>

            {submitted ? (
              <div className="mt-6 flex items-center gap-3 border border-[#21392e] bg-[#21392e] p-4 text-sm text-[#eae7dd]">
                <Check className="h-5 w-5 shrink-0 text-[#e0b892]" />
                <span>{copy.modalDone}</span>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="mt-6 space-y-3"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="partner@company.com"
                  dir="ltr"
                  className="w-full border border-[#21392e]/35 bg-white px-4 py-3 text-sm text-[#1e2e26]"
                />
                <button
                  type="submit"
                  className="w-full cursor-pointer bg-[#c1392b] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#21392e]"
                >
                  {copy.modalSubmit}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
