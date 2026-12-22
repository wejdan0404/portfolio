// Project files shown in the archive (home + work page). One source for both.
// Every line here is first person and matches the project's own page; the
// `proof` line is the evidence level and must never claim more than the case says.
import type { Locale } from "../lib/i18n";
type L = Record<Locale, string>;
/** Identity colours only (CLAUDE.md §2): sky, violet, white, ink. */
export type FileTone = "sky" | "violet" | "white" | "ink" | "iris" | "indigo";
/** The papers inside the file: three real screens of the project, the first is the lead. */
export type Shot = { img: string; w: number; h: number; alt: L };
export type ArchiveFile = {
  slug: string; tone: FileTone; img: string; w: number; h: number; kind: "phone" | "browser"; more: Shot[];
  cat: L; title: L; role: L; proof: L; live?: string; alt: L;
  /** false when the project has no case page yet: the file then leads to the live app. */
  page?: boolean;
  /** Client or not-yet-approved material: kept in the data, never shown in the public showcase (owner's call, Dec 2026). */
  hold?: boolean;
};
export const ARCHIVE: ArchiveFile[] = [
  { slug: "mishkat", tone: "sky", img: "/img/projects/mishkat/mood-match-color.webp", w: 393, h: 852, kind: "phone", more: [{ img: "/img/projects/mishkat/mood-find-smile.webp", w: 393, h: 852, alt: { ar: "مِشكاة: لعبة «اعثر على الوجه المبتسم»", en: "Mishkat: the find-the-smiling-face game" } }, { img: "/img/projects/mishkat/breathe-inspire.webp", w: 393, h: 852, alt: { ar: "مِشكاة: تمرين «فعّل حواسك» لليقظة الذهنية", en: "Mishkat: the senses mindfulness exercise" } }],
    cat: { ar: "بحث وتصميم تطبيق جوال", en: "Research · mobile app" },
    title: { ar: "مِشكاة", en: "Mishkat" },
    role: { ar: "قدت البحث، وصمّمت الشاشة الرئيسية والشخصيات والألعاب وتجربة اليقظة الذهنية، وربطت كل شعور بلونه من بحثي، وبنيت الواجهة الخلفية لشاشاتي.", en: "I led the research, designed the home screen, the characters, the games and the mindfulness experience, matched each feeling to its colour from my research, and built the backend for my screens." },
    proof: { ar: "اختبار مع 6 طالبات", en: "Tested with 6 students" },
    live: "https://www.mishkat.us/",
    alt: { ar: "مِشكاة: لعبة مطابقة الشعور باللون", en: "Mishkat: match a feeling to a colour" } },
  { slug: "arcadea", tone: "iris", img: "/img/projects/arcadea/library-all.webp", w: 402, h: 874, kind: "phone", more: [{ img: "/img/projects/arcadea/detail-ff7.webp", w: 402, h: 874, alt: { ar: "Arcadea: صفحة لعبة في المكتبة", en: "Arcadea: a game page in the library" } }, { img: "/img/projects/arcadea/stats.webp", w: 402, h: 874, alt: { ar: "Arcadea: إحصائيات المكتبة", en: "Arcadea: library statistics" } }],
    cat: { ar: "نظام تصميم وتطبيق Flutter", en: "Design system · Flutter app" },
    title: { ar: "Arcadea", en: "Arcadea" },
    role: { ar: "صمّمت نظام التصميم والتطبيق، وبنيته بـ Flutter.", en: "I designed the design system and the app, and built it in Flutter." },
    proof: { ar: "متوسط SUS ‏79.5 مع 5 مشاركين", en: "Mean SUS 79.5 with 5 participants" },
    live: "/demos/arcadea/",
    alt: { ar: "Arcadea: مكتبة الألعاب", en: "Arcadea: the game library" } },
  { slug: "wraf", tone: "violet", img: "/img/projects/wraf/recipes-grid.webp", w: 428, h: 958, kind: "phone", more: [{ img: "/img/projects/wraf/tea-store.webp", w: 428, h: 958, alt: { ar: "ورف: متجر الشاي", en: "WRAF: the tea store" } }, { img: "/img/projects/wraf/product-blackcurrant.webp", w: 428, h: 926, alt: { ar: "ورف: صفحة منتج شاي", en: "WRAF: a tea product page" } }],
    cat: { ar: "تصميم واختبار قابلية الاستخدام", en: "Design · usability testing" },
    title: { ar: "ورف", en: "WRAF" },
    role: { ar: "صمّمت واجهات المتجر والوصفات ونماذجها بثلاث درجات من الدقة، وحلّلت ملاحظات الاختبار مع 7 مشاركين.", en: "I designed the store and recipe interfaces and prototyped them at three fidelity levels, and analysed the test observations with 7 participants." },
    proof: { ar: "اختبار مع 7 مشاركين", en: "Tested with 7 participants" },
    alt: { ar: "ورف: شاشة الوصفات", en: "WRAF: the recipes screen" } },
  { slug: "wejdan-studio", tone: "sky", img: "/img/projects/wejdan-studio/home.webp", w: 1440, h: 900, kind: "browser", more: [{ img: "/img/projects/wejdan-studio/templates.webp", w: 1440, h: 900, alt: { ar: "Wejdan Studio: معرض القوالب", en: "Wejdan Studio: the template gallery" } }, { img: "/img/projects/wejdan-studio/guide.webp", w: 1440, h: 900, alt: { ar: "Wejdan Studio: غلاف دليل الهوية", en: "Wejdan Studio: the brand guide cover" } }],
    cat: { ar: "أداة ويب منشورة", en: "Live web tool" },
    title: { ar: "Wejdan Studio", en: "Wejdan Studio" },
    role: { ar: "صمّمت وبنيت استوديو فيه 220 تصميمًا لمنشورات LinkedIn وX بالعربي والإنجليزي.", en: "I designed and built a studio of 220 LinkedIn and X post designs in Arabic and English." },
    proof: { ar: "منشور ويعمل", en: "Live" },
    live: "https://wejdan0404.github.io/wejdan-studio/",
    alt: { ar: "Wejdan Studio: الصفحة الرئيسية", en: "Wejdan Studio: home" } },
  { slug: "khuzama", tone: "violet", img: "/img/projects/khuzama/onboarding.webp", w: 786, h: 1704, kind: "phone", more: [{ img: "/img/projects/khuzama/welcome.webp", w: 393, h: 852, alt: { ar: "خُزامى: شاشة البداية وروتين يهتم بك", en: "Khuzama: the welcome screen" } }, { img: "/img/projects/khuzama/choose-area.webp", w: 393, h: 852, alt: { ar: "خُزامى: اختيار القسم المراد ترتيبه", en: "Khuzama: choosing which area to plan" } }],
    cat: { ar: "تطبيق عناية شخصية منشور", en: "Live self-care app" },
    title: { ar: "خُزامى", en: "Khuzama" },
    role: { ar: "بحثت وصمّمت وبنيت التطبيق: روتين مبني على أسئلة قصيرة، مع سبب لكل خطوة، وتنبيه قبل إضافة منتجين قد يتعارضان.", en: "I researched, designed and built the app: a routine built from short questions, a reason for every step, and an alert before adding two products that may conflict." },
    proof: { ar: "منشور ويعمل · ضمن هاكاثون نمكّن", en: "Live · built for the Nmakkin hackathon" },
    live: "https://wejdan0404.github.io/Khuzama/",
    alt: { ar: "خُزامى: اختيار الوجه والشعر والجسم في البداية", en: "Khuzama: choosing face, hair and body at the start" } },
  { slug: "rafiq", tone: "indigo", img: "/img/projects/rafiq/v6/home-light.webp", w: 402, h: 874, kind: "phone", more: [{ img: "/img/projects/rafiq/v6/map-light.webp", w: 402, h: 874, alt: { ar: "سِراج: الخريطة حول الحاج", en: "Siraj: the map around the pilgrim" } }, { img: "/img/projects/rafiq/v6/sos-light.webp", w: 402, h: 874, alt: { ar: "سِراج: طلب المساعدة", en: "Siraj: asking for help" } }],
    cat: { ar: "تطبيق جوال وساعة · iOS", en: "Phone + watch · iOS" },
    title: { ar: "سِراج", en: "Siraj" },
    role: { ar: "صمّمت سِراج للحج والعمرة على الجوال والساعة: تجربة الحاج وقائد المجموعة، في 393 شاشة موثّقة لتطبيقَي الجوال والساعة.", en: "I designed Siraj for Hajj and Umrah on phone and watch: the pilgrim and group-leader journeys, in 393 documented screens across the phone and watch apps." },
    proof: { ar: "393 شاشة موثّقة", en: "393 documented screens" },
    alt: { ar: "سِراج: الرئيسية للحاج", en: "Siraj: pilgrim home" } },
];
/** What the public showcase (home glimpse + work page) may show: no held material. */
export const SHOWCASE: ArchiveFile[] = ARCHIVE.filter((f) => !f.hold);
