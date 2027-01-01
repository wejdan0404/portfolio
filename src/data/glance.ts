// The first thing a visitor reads on a project page: the problem, my part, and what came out of it.
// One shape for every project, so a recruiter compares them without hunting. Every line repeats a
// fact already published on that project's own page; nothing here may claim more than the page does.
// `level` is the evidence level of the result: tested with people, checked by me, designed, or
// planned only. It is left out when the result line already says it (a live product, or two versions).
import type { Locale } from "../lib/i18n";
type L = Record<Locale, string>;
export type Level = "tested" | "checked" | "designed" | "planned";
export type Glance = { problem: L; role: L; result: L; level?: Level; /** when the page does not document a role */ roleLabel?: L };

export const LEVELS: Record<Level, L> = {
  tested: { ar: "مُختبَر مع مستخدمين", en: "Tested with users" },
  checked: { ar: "فحص، لا اختبار مع مستخدمين", en: "Audit, not user testing" },
  designed: { ar: "تصميم، ولم يُختبر مع مستخدمين", en: "Design, not tested with users" },
  planned: { ar: "خطة اختبار لم تُنفَّذ", en: "Test planned, not run" },
};

export const GLANCE: Record<string, Glance> = {
  mishkat: {
    problem: { ar: "طالب موهوب يمرّ بشعور لا يعرف كيف يسمّيه، ولا ما الخطوة بعده.", en: "A gifted student has a feeling they cannot name, and no clear next step." },
    role: { ar: "قدت البحث، وصمّمت الشاشة الرئيسية والشخصيات والألعاب واليقظة الذهنية.", en: "I led the research and designed the home screen, characters, games and mindfulness." },
    result: { ar: "ارتفع إتمام المهام في النموذج من 68% إلى 92%.", en: "Task completion in the prototype rose from 68% to 92%." },
    level: "tested",
  },
  arcadea: {
    problem: { ar: "ألعاب موزّعة بين المتاجر، وصاحبها ينسى أين وقف.", en: "Games are spread across stores, and it is easy to forget where you stopped." },
    role: { ar: "صمّمت نظام التصميم والتطبيق، وبنيته بـ Flutter.", en: "I designed the design system and the app, and built it in Flutter." },
    result: { ar: "5 مستخدمين أتمّوا كل المهام، ومتوسط SUS هو 79.5.", en: "5 users completed every task, with a mean SUS of 79.5." },
    level: "tested",
  },
  wraf: {
    problem: { ar: "في نسخة 2024 تعثّر المشاركون في التنقّل وفي زر إضافة المنشور.", en: "In the 2024 version, participants struggled with navigation and the add-post button." },
    role: { ar: "بحث المستخدم وتحليل الاختبار في 2024، ثم إعادة التصميم والبناء وحدي في 2026.", en: "User research and test analysis in 2024, then the full redesign and build on my own in 2026." },
    result: { ar: "اختبار 2024 مع 7 مشاركين. نسخة 2026 منفّذة ولم تُختبر بعد.", en: "The 2024 version was tested with 7 people. The 2026 version is built, not yet tested." },
  },
  "wejdan-studio": {
    problem: { ar: "هوية جاهزة داخل ملف تصميم، وكل منشور يبدأ من الصفر.", en: "A finished identity locked in a design file, so every post started from scratch." },
    role: { ar: "التصميم والبناء", en: "Design and build" },
    result: { ar: "موقعان منشوران: دليل للهوية، واستوديو للمنشورات.", en: "Two live sites: an identity guide and a post studio." },
  },
  khuzama: {
    problem: { ar: "رفٌّ مليء بمنتجات لا تُفهم مكوّناتها، وروتين بلا سبب لكل خطوة.", en: "A shelf of products nobody can read, and a routine with no reason behind its steps." },
    role: { ar: "البحث، والتصميم، والبناء، والتوثيق", en: "Research, design, build and documentation" },
    result: { ar: "تطبيق منشور بُني في 15 يومًا، ويُستخدم دون حساب.", en: "A live app built in 15 days that works without an account." },
  },
  rafiq: {
    problem: { ar: "حاجّ قد يضيع عن مجموعته وسط الزحام.", en: "A pilgrim can lose the group in the crowd." },
    role: { ar: "نفّذت المشروع كله: البحث، وإعادة التصميم، وتوثيق الشاشات.", en: "I did the whole project: research, redesign and screen documentation." },
    result: { ar: "393 شاشة موثّقة على خمس واجهات.", en: "393 documented screens across five interfaces." },
    level: "designed",
  },
  "nusuk-accessibility": {
    problem: { ar: "موقع يخدم جمهورًا واسعًا، ومنهم من يعتمد على قارئ الشاشة أو لوحة المفاتيح.", en: "A site for a very wide public, including people who rely on a screen reader or a keyboard." },
    role: { ar: "التدقيق كاملًا وحدي: ثلاث أدوات، ثم قارئ الشاشة ولوحة المفاتيح.", en: "The whole audit, on my own: three tools, then a screen reader and the keyboard." },
    result: { ar: "30 زرًا بلا اسم، ونصوص ضعيفة التباين، وست توصيات لإصلاحها.", en: "30 unnamed buttons, low-contrast text, and six recommendations to fix them." },
    level: "checked",
  },
  "mental-health-platforms": {
    problem: { ar: "مستخدم يصل متوترًا، وأي غموض في الحجز يكلّفه أكثر من غيره.", en: "People arrive already stressed, so anything unclear in booking costs them more." },
    role: { ar: "رصدت 7 من 8 مشكلات في لبيه، و4 من 8 في تطمّن، و7 من 7 في استنارة، وأدرت جلسات المحاكاة.", en: "I found 7 of 8 issues on Labayh, 4 of 8 on Tetamman and 7 of 7 on Estenarh, and ran the walkthrough sessions." },
    result: { ar: "مشكلات الحجز في ثلاث منصات، مع خمسة مشاركين لكل منصة.", en: "Booking issues on three platforms, with five participants on each." },
    level: "tested",
  },
  vui: {
    problem: { ar: "سائق يداه على المقود وحوله ضجيج وطابور، وصوته وسيلته الوحيدة للطلب.", en: "A driver with both hands on the wheel, noise and a queue around them, and only their voice to order with." },
    role: { ar: "صمّمت منطق المحادثة ضمن فريق: متى يتأكد، وكيف يصلح سوء الفهم، ومتى يسكت.", en: "I designed the conversation logic as part of a team: when it confirms, how it repairs a misunderstanding, and when it stays quiet." },
    result: { ar: "مواصفة تصميم من 22 صفحة، فيها خطة الاختبار.", en: "A 22-page design specification with a test plan." },
    level: "planned",
  },
  masar: {
    problem: { ar: "مذاكرة القيادة النظرية في السعودية بمسار واضح من 16 أسبوعًا.", en: "Studying Saudi driving theory on a clear 16-week path." },
    role: { ar: "مشروع شخصي", en: "Personal project" },
    roleLabel: { ar: "النوع", en: "Type" },
    result: { ar: "موقع منشور فيه 48 درسًا، ويعمل دون اتصال.", en: "A live site with 48 lessons that works offline." },
  },
};
