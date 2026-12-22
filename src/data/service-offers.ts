// The services page: each service with its three levels, what goes on the quote, and the way a project runs.
// Every claim comes from the site’s own project pages and FAQ.
import type { Locale } from "../lib/i18n";
export type L = Record<Locale, string>;
const l = (ar: string, en: string): L => ({ ar, en });

/**
 * How prices show on /services/:
 *   "quote" no figure; the price comes in the written quote (current)
 *   "from"  one starting figure per service, taken from its first level
 *   "full"  a figure on every level
 * The repository is public, so figures go into PRICES only when they are meant to be public.
 * scripts/qa-guards.py also has to allow the currency on this page at that point.
 */
export type PriceMode = "quote" | "from" | "full";
export const PRICE_MODE: PriceMode = "quote";
export const PRICES: Partial<Record<string, [number, number, number]>> = {};
export const formatPrice = (n: number, locale: Locale) =>
  new Intl.NumberFormat(locale === "ar" ? "ar-SA-u-nu-latn" : "en-SA", { style: "currency", currency: "SAR", maximumFractionDigits: 0 }).format(n);

export type TileKind = "screen" | "page" | "flow" | "person" | "sheet" | "map";
export interface Level { size: L; tiles: [TileKind, number][] }
export interface Included { t: L; from: 1 | 2 | 3 }
export interface Offer {
  id: string; img: string; situation: L; title: L; about: L;
  levels: [Level, Level, Level] | null; scope?: L; included: Included[];
  outside: L; proof: { slug: string; t: L };
}

export const LEVEL_NAMES: [L, L, L] = [l("أساسي", "Basic"), l("قياسي", "Standard"), l("متكامل", "Complete")];

export const OFFERS: Offer[] = [
  {
    id: "product-design", img: "design",
    situation: l("عندي فكرة، وأحتاج واجهاتها", "I have an idea and need its screens"),
    title: l("تصميم واجهات موقع أو تطبيق", "UI/UX design for a website or app"),
    about: l("شاشات جاهزة للمطوّر في ملف واحد.", "Screens ready for your developer, in one file."),
    levels: [
      { size: l("3 شاشات", "3 screens"), tiles: [["screen", 3]] },
      { size: l("8 شاشات", "8 screens"), tiles: [["screen", 8]] },
      { size: l("15 شاشة", "15 screens"), tiles: [["screen", 15]] },
    ],
    included: [
      { t: l("مسار المستخدم، والشاشات في ملف Figma مرتّب", "The user flow, and the screens in an organised Figma file"), from: 1 },
      { t: l("نموذج تفاعلي يربط الشاشات", "An interactive prototype linking the screens"), from: 2 },
      { t: l("نظام مكوّنات وملاحظات تسليم للمطوّر", "A component system and developer handoff notes"), from: 3 },
    ],
    outside: l("البرمجة نطاق منفصل، ويُتفق عليه في عرضه.", "Development is a separate scope, agreed in its own quote."),
    proof: { slug: "khuzama", t: l("مثال: تصميم خُزامى", "Case study: Khuzama") },
  },
  {
    id: "figma-prototype", img: "proto",
    situation: l("أبغى أعرض فكرتي قبل البرمجة", "I want to show my idea before building it"),
    title: l("نموذج تفاعلي قابل للتجربة", "Interactive prototype"),
    about: l("نسخة تتجرّب على الجوال كأنها تطبيق.", "A version to try on a phone like a real app."),
    levels: null, scope: l("سيناريو واحد من أوله لآخره", "One scenario, start to finish"),
    included: [
      { t: l("شاشات قابلة للنقر ضمن السيناريو المتفق عليه", "Clickable screens in the agreed scenario"), from: 1 },
      { t: l("رابط يفتح على الجوال والكمبيوتر", "A link that opens on phone and computer"), from: 1 },
      { t: l("ملاحظات توضّح الجزء التفاعلي", "Notes on which parts are interactive"), from: 1 },
    ],
    outside: l("النموذج للعرض والتجربة، وليس منتجًا مرتبطًا ببيانات حقيقية.", "A prototype is for showing and testing; it is not a product connected to real data."),
    proof: { slug: "arcadea", t: l("مثال: نماذج Arcadea", "Case study: Arcadea prototypes") },
  },
  {
    id: "ux-audit", img: "audit",
    situation: l("موقعي شغّال، والناس تتعثر فيه", "My site is live, and people get stuck"),
    title: l("تقييم تجربة المستخدم واختبارها", "UX evaluation and testing"),
    about: l("أحدد وين يتوقف الناس في الموقع.", "I mark where people stop on your site."),
    levels: [
      { size: l("مسار واحد", "1 flow"), tiles: [["flow", 1]] },
      { size: l("3 مسارات", "3 flows"), tiles: [["flow", 3]] },
      { size: l("5 مستخدمين", "5 users"), tiles: [["person", 5]] },
    ],
    included: [
      { t: l("مراجعة خبير تحدد مواضع التعثّر", "An expert review that locates the friction"), from: 1 },
      { t: l("تقرير بالتوصيات على لقطات الشاشات", "A report with recommendations on the screenshots"), from: 2 },
      { t: l("اختبار مع مستخدمين، وقياس السهولة بمقياس SUS", "Testing with users, and an ease-of-use score (SUS)"), from: 3 },
    ],
    outside: l("مراجعة الخبير لا تشمل مستخدمين حقيقيين. الاختبار معهم في المتكامل.", "An expert review involves no real users. Testing with them is in Complete."),
    proof: { slug: "mental-health-platforms", t: l("مثال: تقييم 3 منصات للصحة النفسية", "Case study: 3 mental-health platforms") },
  },
  {
    id: "accessibility", img: "access",
    situation: l("أبغى موقعي يخدم الجميع", "I want my site to work for everyone"),
    title: l("فحص إمكانية الوصول", "Accessibility audit"),
    about: l("أفحص هل يقدر الجميع يستخدم الموقع.", "I check whether everyone can use your site."),
    levels: [
      { size: l("3 صفحات", "3 pages"), tiles: [["page", 3]] },
      { size: l("8 صفحات", "8 pages"), tiles: [["page", 8]] },
      { size: l("حتى 20 صفحة", "Up to 20 pages"), tiles: [["page", 20]] },
    ],
    included: [
      { t: l("فحص بالأدوات وفحص يدوي، وقائمة بالمشاكل", "Tool checks and manual checks, with a list of issues"), from: 1 },
      { t: l("تجربة بقارئ الشاشة، وتقرير بالأولويات وطريقة الإصلاح", "A screen-reader pass, and a prioritised report with fixes"), from: 2 },
      { t: l("جلسة شرح، وإعادة فحص بعد الإصلاح", "A walkthrough session, and a re-check after the fixes"), from: 3 },
    ],
    outside: l("الفحص على معايير WCAG 2.2 مستوى AA، وليس شهادة رسمية بالامتثال.", "Checked against WCAG 2.2 level AA; it is not an official compliance certificate."),
    proof: { slug: "nusuk-accessibility", t: l("مثال: تدقيق موقع نُسك", "Case study: Nusuk accessibility audit") },
  },
  {
    id: "usability-testing", img: "research",
    situation: l("ما أعرف وش يحتاج عميلي فعلًا", "I’m not sure what my customers need"),
    title: l("بحث المستخدمين", "User research"),
    about: l("أسئلة ومقابلات تكشف احتياج العملاء.", "Questions and interviews that show what customers need."),
    levels: [
      { size: l("خطة وأسئلة", "Plan and questions"), tiles: [["sheet", 1]] },
      { size: l("5 مقابلات", "5 interviews"), tiles: [["person", 5]] },
      { size: l("مقابلات واستبانة", "Interviews and survey"), tiles: [["person", 1], ["sheet", 1], ["map", 1]] },
    ],
    included: [
      { t: l("خطة البحث، وأسئلة المقابلة أو الاستبانة", "The research plan, and interview or survey questions"), from: 1 },
      { t: l("تحليل النتائج وشخصيات المستخدمين", "Analysis and user personas"), from: 2 },
      { t: l("استبانة وخريطة رحلة المستخدم", "A survey and a user journey map"), from: 3 },
    ],
    outside: l("العدد والنتائج تُذكر بحدودها، ولا نتيجة موعودة قبل البحث.", "Numbers and results come with their limits; no result is promised in advance."),
    proof: { slug: "mishkat", t: l("مثال: بحث مِشكاة", "Case study: Mishkat research") },
  },
];

export interface Stage { t: L; you: L; me: L }
export const STAGES: Stage[] = [
  { t: l("الطلب", "Request"), you: l("الفكرة أو الرابط", "Your idea or link"), me: l("أسئلة عن الناقص", "Questions on what is missing") },
  { t: l("العرض", "Quote"), you: l("موافقتك", "Your approval"), me: l("عرض مكتوب خلال 3 أيام عمل", "A written quote within 3 business days") },
  { t: l("العمل", "Work"), you: l("ملاحظاتك", "Your notes"), me: l("شغل تشوفه قبل ما يكتمل", "Work you see before it is finished") },
  { t: l("التسليم", "Handoff"), you: l("مراجعة الملفات", "A check of the files"), me: l("ملفات مرتّبة مع شرح", "Organised files, explained") },
  { t: l("المتابعة", "Follow-up"), you: l("أسئلة المطوّر", "Your developer’s questions"), me: l("ردود حسب الاتفاق", "Answers, as agreed") },
];

/** What Wejdan writes on every quote besides the service, its size and its deliverables. */
export const QUOTE_LINES: { icon: string; t: L; d: L }[] = [
  { icon: "seal", t: l("المدة", "Timeline"), d: l("موعد البداية والتسليم", "Start and delivery dates") },
  { icon: "copy", t: l("التعديل", "Revisions"), d: l("عدد الجولات", "The number of rounds") },
  { icon: "check", t: l("التكلفة", "Cost"), d: l("مكتوبة قبل أي التزام", "Written before any commitment") },
];
