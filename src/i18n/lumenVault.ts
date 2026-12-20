import type { Locale } from "./types";

export type VaultCardFinishId = "obsidian" | "emerald" | "platinum";

export interface LumenVaultDictionary {
  brand: string;
  tagline: string;
  hero: {
    headline: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    metrics: { label: string; value: string }[];
  };
  cardFinishLabel: string;
  cardFinishes: Record<VaultCardFinishId, string>;
  cardMeta: {
    tier: string;
    holder: string;
    valid: string;
  };
  allocator: {
    heading: string;
    body: string;
    capitalLabel: string;
    yieldLabel: string;
    projectedLabel: string;
    buckets: { label: string; pct: string; apy: string }[];
  };
  pillarsHeading: string;
  pillars: { title: string; metric: string; body: string }[];
  onboarding: {
    heading: string;
    body: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    submit: string;
    confirmed: string;
    validationError: string;
  };
}

export const LUMEN_VAULT_CONTENT: Record<Locale, LumenVaultDictionary> = {
  fa: {
    brand: "لومن والت",
    tagline: "خزانهٔ دیجیتال خصوصی · شیشهٔ دودی زمردی",
    hero: {
      headline: "مدیریت ثروتِ نهادی در لایه‌های شیشهٔ دودی و امنیت چندامضایی",
      lead: "لومن والت حساب‌های خزانه‌داری چندارزی، اوراق خزانه و شمش طلای تضمین‌شده را در یک پنل شیشه‌مورفیسم شفاف و زنده با تسویهٔ آنی گرد هم می‌آورد.",
      primaryCta: "افتتاح حساب خصوصی",
      secondaryCta: "شبیه‌ساز بازدهی خزانه",
      metrics: [
        { label: "دارایی تحت حفاظت", value: "$4.8B" },
        { label: "تسویهٔ چندارزی", value: "< 1.4s" },
        { label: "امنیت چندامضایی", value: "MPC-3/5" },
      ],
    },
    cardFinishLabel: "جنس کارت شیشه‌ای",
    cardFinishes: {
      obsidian: "شیشه ابسیدین",
      emerald: "کریستال زمردی",
      platinum: "پلاتین مات",
    },
    cardMeta: {
      tier: "PRIVATE TREASURY · INFINITE",
      holder: "DARIUSH FARHADI",
      valid: "09 / 30",
    },
    allocator: {
      heading: "محاسبه‌گر زندهٔ بازدهی سبد خزانه‌داری",
      body: "میزان سرمایهٔ خزانه را روی اسلایدر تنظیم کنید تا توزیع هوشمند میان اوراق دولتی، طلای فیزیکی و نقدینگی لحظه‌ای محاسبه شود.",
      capitalLabel: "موجودی خزانه",
      yieldLabel: "میانگین بازده سالانه",
      projectedLabel: "درآمد تخمینی ۱۲ ماه",
      buckets: [
        { label: "اوراق خزانه کوتاه‌مدت", pct: "۵۵٪", apy: "5.1% APY" },
        { label: "ذخیرهٔ طلای سوئیسی", pct: "۳۰٪", apy: "6.4% Avg" },
        { label: "نقدینگی آنی چندارزی", pct: "۱۵٪", apy: "4.2% APY" },
      ],
    },
    pillarsHeading: "شفافیت لحظه‌ای با لایه‌های محافظت سرد",
    pillars: [
      {
        title: "تأیید ذخایر زنده (Proof of Reserve)",
        metric: "هر ۱۰ دقیقه",
        body: "گزارش رمزنگاری‌شدهٔ موجودی شمش و اوراق خزانه به صورت پیوسته قابل ممیزی است.",
      },
      {
        title: "کارت فلزی-شیشه‌ای با سقف دلخواه",
        metric: "۰٪ کارمزد ارزی",
        body: "پرداخت در ۱۴۸ کشور با نرخ واقعی بین‌بانکی و کنترل لحظه‌ای سقف از داشبورد.",
      },
      {
        title: "تفکیک دسترسی هیئت‌مدیره",
        metric: "Policy Engine",
        body: "تعریف امضای چندنفره برای انتقال‌های بالای سقف مشخص بدون کندی عملیات روزانه.",
      },
    ],
    onboarding: {
      heading: "درخواست عضویت در خزانهٔ خصوصی لومن",
      body: "مشاور اختصاصی خزانه‌داری ظرف یک روز کاری ساختار چندارزی و دسترسی ایمن تیم شما را فعال می‌کند.",
      nameLabel: "نام و نام خانوادگی",
      namePlaceholder: "مثلاً: داریوش فرهادی",
      emailLabel: "پست الکترونیک سازمانی",
      emailPlaceholder: "treasury@holding.com",
      submit: "ارسال درخواست عضویت",
      confirmed: "درخواست افتتاح حساب خصوصی لومن والت با موفقیت ثبت شد.",
      validationError: "لطفاً نام و ایمیل معتبر خود را وارد کنید.",
    },
  },
  en: {
    brand: "Lumen Vault",
    tagline: "Private Digital Treasury · Smoked Emerald Glass",
    hero: {
      headline: "Institutional wealth unified in smoked glass and multi-sig clarity",
      lead: "Lumen Vault brings multi-currency treasury accounts, short-duration sovereign bills, and vaulted Swiss gold into a live optical glass workspace with sub-second settlement.",
      primaryCta: "Apply for private vault",
      secondaryCta: "Simulate treasury yield",
      metrics: [
        { label: "Assets safeguarded", value: "$4.8B" },
        { label: "Cross-border settle", value: "< 1.4s" },
        { label: "Custody quorum", value: "MPC-3/5" },
      ],
    },
    cardFinishLabel: "Glass card finish",
    cardFinishes: {
      obsidian: "Obsidian Glass",
      emerald: "Emerald Crystal",
      platinum: "Platinum Frost",
    },
    cardMeta: {
      tier: "PRIVATE TREASURY · INFINITE",
      holder: "ALEXANDER KOVACS",
      valid: "09 / 30",
    },
    allocator: {
      heading: "Interactive treasury yield & allocation simulator",
      body: "Adjust treasury liquidity below to inspect balanced institutional yield across sovereign bills, vaulted gold, and instant operating reserves.",
      capitalLabel: "Treasury balance",
      yieldLabel: "Blended annual yield",
      projectedLabel: "Estimated 12-mo return",
      buckets: [
        { label: "Short-Term T-Bills", pct: "55%", apy: "5.1% APY" },
        { label: "Vaulted Swiss Bullion", pct: "30%", apy: "6.4% Avg" },
        { label: "Instant Multi-FX Cash", pct: "15%", apy: "4.2% APY" },
      ],
    },
    pillarsHeading: "Real-time solvency over cold-storage architecture",
    pillars: [
      {
        title: "Continuous cryptographic reserve proof",
        metric: "Every 10 min",
        body: "Live verifiable attestations confirm 1:1 backing across custody accounts and bullion bars.",
      },
      {
        title: "Sapphire-glass private treasury card",
        metric: "0% FX spread",
        body: "Spend seamlessly in 148 currencies at interbank rates with instant per-card limits.",
      },
      {
        title: "Programmable board quorum rules",
        metric: "Policy Engine",
        body: "Enforce hardware-backed multi-signature thresholds without slowing daily operations.",
      },
    ],
    onboarding: {
      heading: "Request private Lumen Vault onboarding",
      body: "A dedicated treasury director will prepare your multi-currency IBAN structure and hardware custody keys within one business day.",
      nameLabel: "Full name",
      namePlaceholder: "e.g. Claire Beaumont",
      emailLabel: "Corporate email",
      emailPlaceholder: "treasury@holding.com",
      submit: "Submit private application",
      confirmed: "Your Lumen Vault private onboarding request has been recorded.",
      validationError: "Please enter your name and a valid email address.",
    },
  },
  ar: {
    brand: "لومن فولت",
    tagline: "خزينة رقمية خاصة · زجاج أوبسيديان زمردي",
    hero: {
      headline: "إدارة الثروات المؤسسية بوضوح الزجاج المدخّن وأمان التوقيع المتعدد",
      lead: "توحّد لومن فولت حسابات الخزينة متعددة العملات وسندات الخزانة وسبائك الذهب السويسري في واجهة زجاجية حيّة بتسوية فورية.",
      primaryCta: "افتح خزينة خاصة",
      secondaryCta: "محاكي عائد الخزينة",
      metrics: [
        { label: "أصول محمية", value: "$4.8B" },
        { label: "تسوية دولية", value: "< 1.4s" },
        { label: "حوكمة التوقيع", value: "MPC-3/5" },
      ],
    },
    cardFinishLabel: "تشطيب البطاقة الزجاجية",
    cardFinishes: {
      obsidian: "زجاج أوبسيديان",
      emerald: "كريستال زمردي",
      platinum: "بلاتين مصقول",
    },
    cardMeta: {
      tier: "PRIVATE TREASURY · INFINITE",
      holder: "FAISAL AL-MANSOOR",
      valid: "09 / 30",
    },
    allocator: {
      heading: "محاكي العائد وتوزيع سيولة الخزينة الحي",
      body: "حرّك شريط السيولة لمعاينة العائد السنوي المتوازن بين السندات السيادية والذهب المحفوظ والنقد الفوري.",
      capitalLabel: "رصيد الخزينة",
      yieldLabel: "العائد السنوي المركّب",
      projectedLabel: "العائد التقديري لـ 12 شهراً",
      buckets: [
        { label: "أذون خزانة قصيرة الأجل", pct: "55%", apy: "5.1% APY" },
        { label: "سبائك ذهب سويسرية", pct: "30%", apy: "6.4% Avg" },
        { label: "سيولة فورية متعددة العملات", pct: "15%", apy: "4.2% APY" },
      ],
    },
    pillarsHeading: "شفافية لحظية فوق بنية حفظ بارد متقدمة",
    pillars: [
      {
        title: "إثبات احتياطيات مشفّر ومستمر",
        metric: "كل 10 دقائق",
        body: "شهادات قابلة للتحقق الفوري تؤكد تغطية كاملة 1:1 للأرصدة والسبائك.",
      },
      {
        title: "بطاقة زجاج ياقوتي للخزينة الخاصة",
        metric: "0% هامش صرف",
        body: "إنفاق عالمي بـ 148 عملة بسعر الصرف الحقيقي مع تحكم فوري بالحدود.",
      },
      {
        title: "قواعد نصاب وموافقات قابلة للبرمجة",
        metric: "Policy Engine",
        body: "تطبيق التوقيع المتعدد للتحويلات الكبرى دون تعطيل العمليات اليومية.",
      },
    ],
    onboarding: {
      heading: "اطلب تفعيل حسابك الخاص في لومن فولت",
      body: "سيتواصل معك مدير الخزينة الخاص خلال يوم عمل واحد لإعداد الحسابات ومفاتيح الأمان.",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "مثال: فيصل المنصور",
      emailLabel: "البريد المؤسسي",
      emailPlaceholder: "treasury@holding.com",
      submit: "إرسال طلب العضوية",
      confirmed: "تم استلام طلب فتح الخزينة الخاصة بنجاح.",
      validationError: "يرجى إدخال الاسم وبريد إلكتروني صحيح.",
    },
  },
};
