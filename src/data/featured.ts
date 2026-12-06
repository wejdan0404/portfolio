// Single source for the 4 featured projects and their order (D009, FIX-07, FIX-16).
// Arabic strings may wrap Latin tokens in <bdi> (ART_DIRECTION §7.3); render `sub` with set:html.
// Facts come from docs/projects/*-SOURCE.md. `slug` matches the case-study route once it exists.
type L = { ar: string; en: string };
export interface Shot { src: string; w: number; h: number; alt: L; kind: "phone" | "watch" | "browser"; }
export interface Featured {
  tools: string[];
  slug: string; title: L; status: L; type: L; sub: L; signature: L; shots: Shot[]; hasPage: boolean;
}
const R = "/img/projects/rafiq/v6/";
const FEATURED_DRAFTS: Featured[] = [
  {
    slug: "wejdan-studio", hasPage: true, tools: ["HTML", "CSS", "JavaScript", "design-system"],
    title: { ar: "Wejdan Studio", en: "Wejdan Studio" },
    status: { ar: "منفّذ · موقع منشور", en: "Built · live site" },
    type: { ar: "أداة ويب", en: "Web tool" },
    sub: {
      ar: "استوديو محتوى: 220 تصميمًا (11 فئة × 20) لمنشورات <bdi>LinkedIn</bdi> و<bdi>X</bdi> بالعربي والإنجليزي؛ النص يُعدَّل على التصميم نفسه ثم يُحمَّل.",
      en: "A content studio: 220 LinkedIn and X designs (11 categories × 20) in Arabic and English. Edit the text on the design itself and download it.",
    },
    signature: { ar: "قالب صغير يتكيّف نصّه مع المساحة أثناء الكتابة.", en: "A small template: edit its text and watch it fit the space." },
    shots: [{ src: "/img/projects/wejdan-studio/home.webp", w: 1440, h: 900, kind: "browser",
      alt: { ar: "الصفحة الرئيسية لاستوديو وجدان: فلاتر المنصة والفئة وبطاقات التصاميم", en: "Wejdan Studio home: platform and category filters with design cards" } }],
  },
  {
    slug: "rafiq", hasPage: true, tools: ["Figma", "feature-research", "watch-ui", "design-system"],
    title: { ar: "سِراج", en: "Siraj" },
    status: { ar: "دراسة تصميم · بيانات تجريبية", en: "Design study · demo data" },
    type: { ar: "تطبيق جوال وساعة", en: "Phone + watch app" },
    sub: {
      ar: "سِراج للحج والعمرة: الاطمئنان وطلب المساعدة بين الحاج وقائد المجموعة، على الجوال والساعة.",
      en: "Siraj for Hajj and Umrah: reassurance and asking for help between pilgrim and group leader, on phone and watch.",
    },
    signature: { ar: "لحظة «الموقع غير متاح» من شاشة الحاج وشاشة القائد، مع حالة الساعة.", en: "The “location unavailable” moment from the pilgrim and the leader, with the watch’s state." },
    shots: [
      { src: R + "home-light.webp", w: 402, h: 874, kind: "phone", alt: { ar: "سِراج — الرئيسية للحاج", en: "Siraj — pilgrim home" } },
      { src: R + "leader-home-light.webp", w: 402, h: 874, kind: "phone", alt: { ar: "سِراج — لوحة القائد", en: "Siraj — leader dashboard" } },
      { src: R + "watch-safe-light.webp", w: 310, h: 390, kind: "watch", alt: { ar: "سِراج — الساعة: أنت بخير", en: "Siraj — watch: you’re okay" } },
    ],
  },
  {
    slug: "ittisaq", hasPage: true, tools: ["React", "TypeScript", "PWA", "IndexedDB"],
    title: { ar: "اتّساق", en: "Ittisaq" },
    status: { ar: "منفّذ · استخدام شخصي", en: "Built · personal use" },
    type: { ar: "تطبيق ويب PWA", en: "PWA web app" },
    sub: {
      ar: "يوم يُرتَّب بقواعد واضحة، ومع كل اقتراح سببه «ليش اليوم؟». البيانات تبقى على الجهاز.",
      en: "A day arranged by clear rules, each suggestion with its reason, “why today?”. Data stays on the device.",
    },
    signature: { ar: "سؤالان، ثم ترتّب القواعد يومًا مع سبب لكل بند (عرض توضيحي).", en: "Answer two questions and watch the rules arrange a day, with a reason per item (demo)." },
    shots: [],
  },
  {
    slug: "masar", hasPage: true, tools: ["HTML", "CSS", "JavaScript", "PWA", "IndexedDB", "Python"],
    title: { ar: "مِسار", en: "Masar" },
    status: { ar: "منفّذ · المحتوى مسودة", en: "Built · content in draft" },
    type: { ar: "موقع تعليمي", en: "Learning site" },
    sub: {
      ar: "مذاكرة القيادة النظرية في السعودية خلال 16 أسبوعًا: 48 درسًا وأسئلة تقييم ومراجعة، والتقدّم محفوظ على الجهاز.",
      en: "Saudi driving theory in 16 weeks: 48 lessons with assessment and review questions, progress saved on the device.",
    },
    signature: { ar: "اختبار قصير من ثلاثة أسئلة بحلقة تقدّم.", en: "A three-question quiz with a progress ring." },
    shots: [{ src: "/img/projects/masar/weeks.webp", w: 1440, h: 900, kind: "browser",
      alt: { ar: "مِسار — خريطة 16 أسبوعًا", en: "Masar — the 16-week roadmap" } }],
  },
];

// Siraj stays in source while the portfolio feature is paused.
export const FEATURED = FEATURED_DRAFTS.filter(({ slug }) => slug !== "rafiq");

// Every tool here is evidenced in at least one SOURCE file (cycle 0010 check). No "user research":
// Siraj (slug rafiq) has a feature-research page but no study with users.
export const TOOLS: { id: string; label: { ar: string; en: string } }[] = [
  { id: "Figma", label: { ar: "Figma", en: "Figma" } },
  { id: "HTML", label: { ar: "HTML", en: "HTML" } },
  { id: "CSS", label: { ar: "CSS", en: "CSS" } },
  { id: "JavaScript", label: { ar: "JavaScript", en: "JavaScript" } },
  { id: "React", label: { ar: "React", en: "React" } },
  { id: "TypeScript", label: { ar: "TypeScript", en: "TypeScript" } },
  { id: "PWA", label: { ar: "PWA", en: "PWA" } },
  { id: "IndexedDB", label: { ar: "IndexedDB", en: "IndexedDB" } },
  { id: "Python", label: { ar: "Python", en: "Python" } },
  { id: "design-system", label: { ar: "نظام التصميم", en: "Design system" } },
  { id: "watch-ui", label: { ar: "تصميم الساعة", en: "Watch UI" } },
  { id: "feature-research", label: { ar: "بحث الميزات", en: "Feature research" } },
];
