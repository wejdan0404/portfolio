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
};
export const ARCHIVE: ArchiveFile[] = [
  { slug: "mishkat", tone: "sky", img: "/img/projects/mishkat/mood-match-color.webp", w: 393, h: 852, kind: "phone",
    cat: { ar: "بحث وتصميم تطبيق جوال", en: "Research · mobile app" },
    title: { ar: "مِشكاة", en: "Mishkat" },
    role: { ar: "قدت البحث، وصمّمت الرئيسية والألعاب واليقظة الذهنية، وبنيت الباكند.", en: "I led the research, designed the home, games and mindfulness sections, and built the backend." },
    proof: { ar: "اختبار مع 6 طالبات", en: "Tested with 6 students" },
    live: "https://pwa.mishkat.us/",
    alt: { ar: "مِشكاة: لعبة مطابقة الشعور باللون", en: "Mishkat: match a feeling to a colour" } },
  { slug: "wraf", tone: "violet", img: "/img/projects/wraf/recipes-grid.webp", w: 428, h: 958, kind: "phone",
    cat: { ar: "تصميم واختبار قابلية الاستخدام", en: "Design · usability testing" },
    title: { ar: "ورف", en: "WRAF" },
    role: { ar: "صمّمت متجر الشاي والوصفات بكل شاشاتها، وحلّلت نتائج الاختبار.", en: "I designed the tea store and recipes, every screen inside them, and analysed the test results." },
    proof: { ar: "اختبار مع 7 مشاركين", en: "Tested with 7 participants" },
    alt: { ar: "ورف: شاشة الوصفات", en: "WRAF: the recipes screen" } },
  { slug: "arcadea", tone: "white", img: "/img/projects/arcadea/library-all.webp", w: 402, h: 874, kind: "phone",
    cat: { ar: "نظام تصميم وتطبيق Flutter", en: "Design system · Flutter app" },
    title: { ar: "Arcadea", en: "Arcadea" },
    role: { ar: "صمّمت نظام التصميم والتطبيق، وبنيته بـ Flutter.", en: "I designed the design system and the app, and built it in Flutter." },
    proof: { ar: "متوسط SUS ‏79.5 مع 5 مشاركين", en: "Mean SUS 79.5 with 5 participants" },
    alt: { ar: "Arcadea: مكتبة الألعاب", en: "Arcadea: the game library" } },
  { slug: "wejdan-studio", tone: "ink", img: "/img/projects/wejdan-studio/home.webp", w: 1440, h: 900, kind: "browser",
    cat: { ar: "أداة ويب منشورة", en: "Live web tool" },
    title: { ar: "Wejdan Studio", en: "Wejdan Studio" },
    role: { ar: "صمّمت وبنيت استوديو فيه 220 تصميمًا لمنشورات LinkedIn وX بالعربي والإنجليزي.", en: "I designed and built a studio of 220 LinkedIn and X post designs in Arabic and English." },
    proof: { ar: "منشور ويشتغل", en: "Live" },
    live: "https://wejdan0404.github.io/wejdan-studio/",
    alt: { ar: "Wejdan Studio: الصفحة الرئيسية", en: "Wejdan Studio: home" } },
  { slug: "masar", tone: "sky", img: "/img/projects/masar/weeks.webp", w: 1440, h: 900, kind: "browser",
    cat: { ar: "موقع تعليمي منشور", en: "Live learning site" },
    title: { ar: "مِسار", en: "Masar" },
    role: { ar: "صمّمت وبنيت خطة مذاكرة للقيادة النظرية: 48 درسًا خلال 16 أسبوعًا.", en: "I designed and built a driving-theory study plan: 48 lessons over 16 weeks." },
    proof: { ar: "منشور ويشتغل", en: "Live" },
    live: "https://wejdan0404.github.io/masar-bmw/",
    alt: { ar: "مِسار: خريطة الأسابيع", en: "Masar: the weeks map" } },
];
