// Project files shown in the archive (home + work page). One source for both.
// Every line here is first person and matches the project's own page; the
// `proof` line is the evidence level and must never claim more than the case says.
import type { Locale } from "../lib/i18n";
type L = Record<Locale, string>;
/** Identity colours only (CLAUDE.md §2): sky, violet, white, ink. */
export type FileTone = "sky" | "violet" | "white" | "ink";
export type ArchiveFile = {
  slug: string; tone: FileTone; img: string; w: number; h: number; kind: "phone" | "browser";
  cat: L; title: L; role: L; proof: L; live?: string; alt: L;
  /** false when the project has no case page yet: the file then leads to the live app. */
  page?: boolean;
};
export const ARCHIVE: ArchiveFile[] = [
  { slug: "mishkat", tone: "sky", img: "/img/projects/mishkat/mood-match-color.webp", w: 393, h: 852, kind: "phone",
    cat: { ar: "بحث وتصميم تطبيق جوال", en: "Research · mobile app" },
    title: { ar: "مِشكاة", en: "Mishkat" },
    role: { ar: "قدت البحث، وصمّمت الرئيسية والألعاب واليقظة الذهنية، وبنيت الباكند.", en: "I led the research, designed the home, games and mindfulness sections, and built the backend." },
    proof: { ar: "اختبار مع 6 طالبات", en: "Tested with 6 students" },
    live: "https://pwa.mishkat.us/",
    alt: { ar: "مِشكاة: لعبة مطابقة الشعور باللون", en: "Mishkat: match a feeling to a colour" } },
  { slug: "khuzama", tone: "violet", img: "/img/projects/khuzama/onboarding.webp", w: 786, h: 1704, kind: "phone", page: false,
    cat: { ar: "تطبيق عناية شخصية منشور", en: "Live self-care app" },
    title: { ar: "خُزامى", en: "Khuzama" },
    role: { ar: "بحثت وصمّمت وبنيت التطبيق: روتين للوجه والشعر والجسم، وتنبيه لو تعارض منتجان في الروتين.", en: "I researched, designed and built the app: routines for face, hair and body, and a warning when two products in a routine clash." },
    proof: { ar: "منشور ويشتغل · هاكاثون نمكّن", en: "Live · Nmakkin hackathon" },
    live: "https://wejdan0404.github.io/Khuzama/",
    alt: { ar: "خُزامى: اختيار الوجه والشعر والجسم في البداية", en: "Khuzama: choosing face, hair and body at the start" } },
  { slug: "rafiq", tone: "white", img: "/img/projects/rafiq/v6/home-light.webp", w: 402, h: 874, kind: "phone",
    cat: { ar: "تطبيق جوال وساعة · iOS", en: "Phone + watch · iOS" },
    title: { ar: "سِراج", en: "Siraj" },
    role: { ar: "صمّمت سِراج للحج والعمرة على الجوال والساعة: تجربة الحاج وقائد المجموعة، ونحو 250 إطارًا فاتحًا وداكنًا.", en: "I designed Siraj for Hajj and Umrah on phone and watch: the pilgrim and group-leader journeys, about 250 frames in light and dark." },
    proof: { ar: "دراسة تصميم في Figma", en: "Figma design study" },
    alt: { ar: "سِراج: الرئيسية للحاج", en: "Siraj: pilgrim home" } },
  { slug: "arcadea", tone: "ink", img: "/img/projects/arcadea/library-all.webp", w: 402, h: 874, kind: "phone",
    cat: { ar: "نظام تصميم وتطبيق Flutter", en: "Design system · Flutter app" },
    title: { ar: "Arcadea", en: "Arcadea" },
    role: { ar: "صمّمت نظام التصميم والتطبيق، وبنيته بـ Flutter.", en: "I designed the design system and the app, and built it in Flutter." },
    proof: { ar: "متوسط SUS ‏79.5 مع 5 مشاركين", en: "Mean SUS 79.5 with 5 participants" },
    alt: { ar: "Arcadea: مكتبة الألعاب", en: "Arcadea: the game library" } },
  { slug: "wejdan-studio", tone: "sky", img: "/img/projects/wejdan-studio/home.webp", w: 1440, h: 900, kind: "browser",
    cat: { ar: "أداة ويب منشورة", en: "Live web tool" },
    title: { ar: "Wejdan Studio", en: "Wejdan Studio" },
    role: { ar: "صمّمت وبنيت استوديو فيه 220 تصميمًا لمنشورات LinkedIn وX بالعربي والإنجليزي.", en: "I designed and built a studio of 220 LinkedIn and X post designs in Arabic and English." },
    proof: { ar: "منشور ويشتغل", en: "Live" },
    live: "https://wejdan0404.github.io/wejdan-studio/",
    alt: { ar: "Wejdan Studio: الصفحة الرئيسية", en: "Wejdan Studio: home" } },
  { slug: "wraf", tone: "violet", img: "/img/projects/wraf/recipes-grid.webp", w: 428, h: 958, kind: "phone",
    cat: { ar: "تصميم واختبار قابلية الاستخدام", en: "Design · usability testing" },
    title: { ar: "ورف", en: "WRAF" },
    role: { ar: "صمّمت متجر الشاي والوصفات بكل شاشاتها، وحلّلت نتائج الاختبار.", en: "I designed the tea store and recipes, every screen inside them, and analysed the test results." },
    proof: { ar: "اختبار مع 7 مشاركين", en: "Tested with 7 participants" },
    alt: { ar: "ورف: شاشة الوصفات", en: "WRAF: the recipes screen" } },
];
