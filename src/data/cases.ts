// Case-study content for the 4 featured projects (DSN-02). Every fact traces to docs/projects/*-SOURCE.md.
// Strings in [ ] are owner slots: Wejdan writes them; they stay visible until she does.
type L = { ar: string; en: string };
export interface CaseData {
  slug: string; index: string; title: L; lede: L; chips: L[]; status: L;
  facts: { k: L; v: L }[];
  decisions: { t: L; d: L }[];
  checked?: { t: L; d: L }[];
  grid: { built: L[]; draft: L[]; planned: L[]; draftLabel: L; builtLabel?: L };
  next: string;
}
const OWNER: L = { ar: "[بكلمات وجدان: ماذا صمّمت وبنت بنفسها، ومتى، وكم استغرق]", en: "[In Wejdan’s words: what she designed and built herself, when, and how long it took]" };
export const CONTRIBUTION_SLOT = OWNER;

export const CASES: Record<string, CaseData> = {
  ittisaq: {
    slug: "ittisaq", index: "03", next: "masar",
    title: { ar: "اتّساق", en: "Ittisaq" },
    lede: {
      ar: "تطبيق ويب شخصي يرتّب اليوم والعادات والمشاريع بلا ضغط ولا لوم: الخطة تقترح وصاحبته تقرّر، والبيانات تبقى على الجهاز.",
      en: "A personal web app that arranges the day, habits and projects without pressure or blame: the plan suggests, its owner decides, and the data stays on the device.",
    },
    chips: [{ ar: "تطبيق ويب PWA", en: "PWA web app" }, { ar: "[السنة]", en: "[year]" }, { ar: "[فردي أو فريق]", en: "[solo or team]" }],
    status: { ar: "منفّذ · استخدام شخصي · لا عرض حي حاليًا", en: "Built · personal use · no live demo right now" },
    facts: [
      { k: { ar: "التقنية", en: "Stack" }, v: { ar: "React 18 · TypeScript · Vite · PWA", en: "React 18 · TypeScript · Vite · PWA" } },
      { k: { ar: "البيانات", en: "Data" }, v: { ar: "على الجهاز فقط (IndexedDB)، بلا خادم ولا حسابات", en: "On the device only (IndexedDB); no server, no accounts" } },
      { k: { ar: "المحرك", en: "Engine" }, v: { ar: "قواعد منفصلة عن الواجهة، والمدخل نفسه يعطي الخطة نفسها", en: "Rules separate from the UI; the same input gives the same plan" } },
      { k: { ar: "الاسم", en: "Name" }, v: { ar: "«اتّساق» اسم المستودع؛ التطبيق ما زال باسم «وجدان»", en: "“Ittisaq” is the repo name; the app is still called “Wejdan”" } },
    ],
    decisions: [
      { t: { ar: "اقتراح لا فرض", en: "Suggest, don’t impose" }, d: { ar: "افتراضيًا لا يدخل شيء اليوم إلا باختيار صاحبته؛ كل بند يُقبل أو يُرفض أو يؤجَّل إلى «بعدين».", en: "By default nothing enters the day unless chosen; every item is accepted, declined or moved to “later”." } },
      { t: { ar: "لكل اقتراح سبب", en: "Every suggestion has a reason" }, d: { ar: "«ليش اليوم؟» تشرح القاعدة التي أظهرت البند.", en: "“Why today?” explains the rule that surfaced the item." } },
      { t: { ar: "الطاقة تحدد الحجم", en: "Energy sets the size" }, d: { ar: "ثلاث حالات طاقة تغيّر عدد البنود وحجمها، و«النسخة الصغيرة تكفي» هي حدّ الإنجاز.", en: "Three energy states change how many items appear and how big they are; “the small version is enough” is the done bar." } },
      { t: { ar: "لا فشل أحمر", en: "No red failure" }, d: { ar: "العادة «ترتاح» بدل أن تفشل، والسلسلة مرنة واختيارية.", en: "A habit “rests” instead of failing; the streak is flexible and optional." } },
      { t: { ar: "الخصوصية ميزة", en: "Privacy as a feature" }, d: { ar: "لا شبكة ولا تتبع؛ قفل اختياري بملفات شخصية ورمز استرداد ونسخة احتياطية مشفّرة.", en: "No network, no tracking; an optional lock with profiles, a recovery code and encrypted backup." } },
    ],
    checked: [
      { t: { ar: "اختبارات آلية", en: "Automated tests" }, d: { ar: "849 ناجحًا في 77 ملفًا", en: "849 passing in 77 files" } },
      { t: { ar: "فحص الأنواع", en: "Type check" }, d: { ar: "بلا أخطاء", en: "No errors" } },
      { t: { ar: "محرك اليوم", en: "Day engine" }, d: { ar: "36 اختبارًا تثبّت القواعد", en: "36 tests pin the rules" } },
    ],
    grid: {
      built: [
        { ar: "اليوم: فحص الطاقة، الاقتراحات، «ليش اليوم؟»، «بعدين»", en: "Today: energy check, suggestions, “why today?”, “later”" },
        { ar: "العادات وحديقة الزهور، المسار، المتعة، المال", en: "Habits and the flower garden, path, joy, money" },
        { ar: "قفل اختياري ونسخ احتياطي مشفّر", en: "Optional lock and encrypted backup" },
        { ar: "الوضعان الفاتح والداكن وتقليل الحركة", en: "Light and dark modes, reduced motion" },
      ],
      draftLabel: { ar: "يحتاج إصلاحًا", en: "Needs a fix" },
      draft: [
        { ar: "النسخة المنشورة صفحة فارغة بسبب مسار البناء", en: "The published build is a blank page because of its base path" },
        { ar: "منطق موجود بلا واجهة (قوة العادة، العودة، التجارب)", en: "Logic with no UI yet (habit strength, recovery, experiments)" },
      ],
      planned: [
        { ar: "اسم «اتّساق» داخل التطبيق ونسخة للجميع", en: "The “Ittisaq” name in the app, and a version for everyone" },
        { ar: "أربعة تبويبات بتصميم جديد", en: "Four tabs in a new design" },
      ],
    },
  },
  "wejdan-studio": {
    slug: "wejdan-studio", index: "01", next: "rafiq",
    title: { ar: "Wejdan Studio", en: "Wejdan Studio" },
    lede: {
      ar: "استوديو محتوى لمنشورات <bdi>LinkedIn</bdi> و<bdi>X</bdi> بهوية وجدان: 220 تصميمًا بالعربي والإنجليزي، فاتح وداكن. يُفتح التصميم، ويُعدَّل النص بالضغط عليه مباشرة، ثم يُحمَّل.",
      en: "A content studio for LinkedIn and X posts in Wejdan’s identity: 220 designs in Arabic and English, light and dark. Open a design, click the text itself to edit it, then download it.",
    },
    chips: [{ ar: "أداة ويب", en: "Web tool" }, { ar: "[السنة]", en: "[year]" }, { ar: "[فردي أو فريق]", en: "[solo or team]" }],
    status: { ar: "منفّذ · موقع منشور", en: "Built · live site" },
    facts: [
      { k: { ar: "المحتوى", en: "Content" }, v: { ar: "220 تصميمًا · 11 فئة × 20 · 40 نمط تكوين", en: "220 designs · 11 categories × 20 · 40 layout archetypes" } },
      { k: { ar: "التصدير", en: "Export" }, v: { ar: "PNG بالحجم الكامل، وPDF للكاروسيل", en: "Full-size PNG; PDF for carousels" } },
      { k: { ar: "التقنية", en: "Stack" }, v: { ar: "HTML · CSS · JavaScript بلا إطار ولا خادم", en: "HTML · CSS · JavaScript, no framework, no server" } },
      { k: { ar: "الاستضافة", en: "Hosting" }, v: { ar: "GitHub Pages، بلا تسجيل، والتعديلات تبقى في المتصفح", en: "GitHub Pages, no sign-in; edits stay in the browser" } },
    ],
    decisions: [
      { t: { ar: "التنسيق ثابت، الكلام فقط يتغيّر", en: "Fixed layout, only the words change" }, d: { ar: "التحرير نص خام فقط: لا تنسيق ولا لصق منسّق، فلا يخرج منشور عن الهوية.", en: "Editing is plain text only — no formatting, no rich paste — so no post leaves the identity." } },
      { t: { ar: "النص يلائم مساحته تلقائيًا", en: "Text fits its space automatically" }, d: { ar: "يصغّر الخط درجة درجة، ثم يضيّق المسافات، ثم يخفي السطر الثانوي، وينبّه بلطف عند تصغير كبير أو إخفاء سطر.", en: "It steps the type down, then tightens spacing, then hides a secondary line, with a polite warning when the type shrinks a lot or a line is hidden." } },
      { t: { ar: "مستويان للتحرير", en: "Two levels of editing" }, d: { ar: "محتوى الفئة يُطبَّق على تصاميمها العشرين، والتعديل على التصميم نفسه يخصّه وحده.", en: "Category content applies to its 20 designs; an edit on the design itself applies to that design only." } },
      { t: { ar: "عربي أولًا", en: "Arabic first" }, d: { ar: "سلّم خطوط منفصل للعربي بارتفاعات أسطر أعلى، وخصائص CSS منطقية في كل مكان.", en: "A separate Arabic type ladder with taller line heights, and logical CSS properties throughout." } },
      { t: { ar: "خط ثمانية لا يُضمَّن", en: "Thmanyah is never shipped" }, d: { ar: "يُستخدم فقط إن كان مثبّتًا على الجهاز.", en: "Used only if installed on the device." } },
    ],
    grid: {
      built: [
        { ar: "معرض 220 تصميمًا مع فلاتر المنصة والفئة واللغة والوضع", en: "Gallery of 220 designs with platform, category, language and mode filters" },
        { ar: "التحرير على التصميم نفسه مع تنبيهات الملاءمة", en: "On-design editing with fit warnings" },
        { ar: "تصدير PNG وPDF، وQR وإطارات جوال ومتصفح في السلاسل", en: "PNG and PDF export; QR and phone/browser frames in threads" },
        { ar: "دليل الهوية في /guide", en: "The identity guide at /guide" },
      ],
      draftLabel: { ar: "يحتاج إصلاحًا", en: "Needs a fix" },
      draft: [
        { ar: "وصف الموقع يقول 200 تصميم والفعلي 220", en: "The site description says 200 designs; there are 220" },
        { ar: "بنود في الدليل ما زالت [CONTENT REQUIRED]", en: "Guide items still marked [CONTENT REQUIRED]" },
      ],
      planned: [
        { ar: "[تُؤكّد من وجدان]", en: "[To confirm with Wejdan]" },
      ],
    },
  },
  rafiq: {
    slug: "rafiq", index: "02", next: "ittisaq",
    title: { ar: "رفيق", en: "Rafiq" },
    lede: {
      ar: "رفيق للحج والعمرة: الاطمئنان وطلب المساعدة بين الحاج وقائد المجموعة، على الجوال والساعة. دراسة تصميم في Figma ببيانات تجريبية.",
      en: "Rafiq for Hajj and Umrah: reassurance and asking for help between pilgrim and group leader, on phone and watch. A Figma design study with demo data.",
    },
    chips: [{ ar: "تطبيق جوال وساعة · iOS", en: "Phone + watch · iOS" }, { ar: "[السنة]", en: "[year]" }, { ar: "[فردي أو فريق]", en: "[solo or team]" }],
    status: { ar: "دراسة تصميم · بيانات تجريبية · لم يُختبر مع مستخدمين", en: "Design study · demo data · not tested with users" },
    facts: [
      { k: { ar: "السياق", en: "Context" }, v: { ar: "الحج والعمرة، مجموعات بقائد", en: "Hajj and Umrah, groups with a leader" } },
      { k: { ar: "النطاق", en: "Scope" }, v: { ar: "جوال + ساعة · 10 شاشات (12 إطارًا مع الفاتح والداكن) في V6", en: "Phone + watch · 10 screens (12 frames with light/dark) in V6" } },
      { k: { ar: "المصدر", en: "Source" }, v: { ar: "ملف Figma لوجدان — الإصدار V6", en: "Wejdan’s Figma file — version V6" } },
      { k: { ar: "الاتجاه", en: "Direction" }, v: { ar: "«Contextual Journey» اختير من مصفوفة مقارنة", en: "“Contextual Journey”, chosen from a comparison matrix" } },
    ],
    decisions: [
      { t: { ar: "الأمان أولًا في الرئيسية", en: "Safety first on home" }, d: { ar: "«أحتاج مساعدة» و«أنا بخير» هما الإجراءان الأساسيان في الشاشة الأولى.", en: "“I need help” and “I’m fine” are the two primary actions on the first screen." } },
      { t: { ar: "صدق في عدم اليقين", en: "Honest uncertainty" }, d: { ar: "الموقع «غير متاح الآن» عند الحاج، و«غير مؤكد» عند القائد، بدل حالة «آمن» كاذبة.", en: "Location shows “unavailable now” to the pilgrim and “unconfirmed” to the leader, instead of a false “safe”." } },
      { t: { ar: "المحاكاة معلنة", en: "Simulation stated" }, d: { ar: "نموذج المساعدة يقول إنه محاكاة قبل الإرسال.", en: "The help form says it is a simulation before sending." } },
      { t: { ar: "لا إغلاق صامت", en: "No silent close" }, d: { ar: "صندوق القائد يفصل الجديد عن المحسوم، وشاشة المراجعة تفرض نتيجة واضحة قبل إغلاق حالة غير مؤكدة.", en: "The leader inbox separates new from resolved, and the review screen forces a clear outcome before closing an unconfirmed case." } },
      { t: { ar: "رحلة واحدة على كل الأجهزة", en: "One journey on every device" }, d: { ar: "نفس الرحلة على الجوال (فاتح وداكن) والساعة.", en: "The same journey on phone (light and dark) and watch." } },
    ],
    grid: {
      builtLabel: { ar: "مصمّم في Figma", en: "Designed in Figma" },
      built: [
        { ar: "10 شاشات للحاج والقائد والساعة (V6)", en: "10 screens for pilgrim, leader and watch (V6)" },
        { ar: "الوضعان الفاتح والداكن للرئيسية والساعة", en: "Light and dark modes for home and watch" },
        { ar: "مقارنة الاتجاهات، قبل وبعد، ومواصفات الميزات", en: "Direction comparison, before/after, feature specs" },
        { ar: "نظام تصميم وصفحة تسليم", en: "Design system and a handoff page" },
      ],
      draftLabel: { ar: "ناقص", en: "Missing" },
      draft: [
        { ar: "حالة «الموقع غير متاح» على الساعة لم تُصمَّم بعد", en: "The watch “location unavailable” state is not designed yet" },
        { ar: "روابط النموذج الأولي تحتاج إعادة ربط داخل V6", en: "Prototype links need re-linking inside V6" },
      ],
      planned: [
        { ar: "فيديو سينمائي للتجربة", en: "A cinematic walkthrough video" },
        { ar: "[اختبار مع مستخدمين — لم يُجرَ]", en: "[Testing with users — not done]" },
      ],
    },
  },
  masar: {
    slug: "masar", index: "04", next: "wejdan-studio",
    title: { ar: "مِسار", en: "Masar" },
    lede: {
      ar: "موقع عربي شخصي لمذاكرة القيادة النظرية في السعودية: مسار من 16 أسبوعًا، 48 درسًا، وأسئلة تقييم ومراجعة، والتقدّم محفوظ على الجهاز.",
      en: "A personal Arabic site for studying Saudi driving theory: a 16-week path, 48 lessons, assessment and review questions, with progress saved on the device.",
    },
    chips: [{ ar: "موقع تعليمي PWA", en: "Learning site (PWA)" }, { ar: "[السنة]", en: "[year]" }, { ar: "[فردي أو فريق]", en: "[solo or team]" }],
    status: { ar: "منفّذ · المحتوى مسودة غير جاهزة للنشر", en: "Built · content is an unpublished draft" },
    facts: [
      { k: { ar: "المحتوى", en: "Content" }, v: { ar: "16 أسبوعًا · 48 درسًا · 48 سؤال درس · 36 سؤال مراجعة", en: "16 weeks · 48 lessons · 48 lesson questions · 36 review questions" } },
      { k: { ar: "التقنية", en: "Stack" }, v: { ar: "HTML · CSS · JavaScript بلا إطار، وبناء بـ Python", en: "HTML · CSS · JavaScript, no framework; built with Python" } },
      { k: { ar: "البيانات", en: "Data" }, v: { ar: "IndexedDB على الجهاز، ويعمل دون اتصال", en: "IndexedDB on the device; works offline" } },
      { k: { ar: "الصدق", en: "Honesty" }, v: { ar: "المشروع يصرّح بأن المحتوى ليس معتمدًا من المرور", en: "The project states the content is not approved by the traffic authority" } },
    ],
    decisions: [
      { t: { ar: "الصدق في حالة المحتوى", en: "Honest content status" }, d: { ar: "كل درس موسوم «غير جاهز للنشر» وكل سؤال «ليس سؤال اختبار رسمي».", en: "Every lesson is marked “not ready to publish” and every question “not an official exam question”." } },
      { t: { ar: "تقدّم لا يعاقب", en: "Progress that doesn’t punish" }, d: { ar: "الفيديو غير المتوفر لا يُحسب ضمن التقدّم، والنجوم اختيارية بلا خسارة عند الراحة.", en: "A missing video doesn’t count against progress, and the stars are optional with nothing lost on a rest day." } },
      { t: { ar: "تسمية لا تبالغ", en: "Labels that don’t overclaim" }, d: { ar: "مؤشر «ثبات أولي» صار «إجابات صحيحة متكررة» حتى لا يدّعي إتقانًا.", en: "The indicator “initial consolidation” was renamed “repeated correct answers” so it doesn’t claim mastery." } },
      { t: { ar: "على الجهاز فقط", en: "On the device only" }, d: { ar: "التقدّم والملاحظات وملفات PDF الشخصية لا تغادر المتصفح، والفيديو لا يُحمَّل إلا بنقرة.", en: "Progress, notes and personal PDFs never leave the browser; video loads only on click." } },
    ],
    checked: [
      { t: { ar: "فحص البيانات", en: "Dataset check" }, d: { ar: "6 من 6", en: "6 of 6" } },
      { t: { ar: "فحص المسارات", en: "Smoke test" }, d: { ar: "28 من 28", en: "28 of 28" } },
      { t: { ar: "اختبار المتصفح الكامل", en: "Browser end-to-end" }, d: { ar: "ناجح، يشمل عيّنات تباين في الوضع الفاتح والعمل دون اتصال", en: "Pass, including light-mode contrast samples and offline load" } },
    ],
    grid: {
      built: [
        { ar: "مسار 16 أسبوعًا و48 درسًا مع بحث", en: "16-week, 48-lesson path with search" },
        { ar: "أسئلة مع تبرير فوري ومراجعة متباعدة", en: "Questions with instant rationale and spaced review" },
        { ar: "اختبار تجريبي مؤقت يستأنف بعد إعادة التحميل", en: "Timed mock exam that resumes after reload" },
        { ar: "يعمل دون اتصال ويُثبَّت كتطبيق", en: "Works offline and installs as an app" },
      ],
      draftLabel: { ar: "مسودة", en: "Draft" },
      draft: [
        { ar: "محتوى الدروس كله «غير جاهز للنشر»", en: "All lesson content is “not ready to publish”" },
        { ar: "رسوم الإشارات مبسّطة ولم تُطابق الدليل الرسمي", en: "Sign pictograms simplified, not matched to the official guide" },
      ],
      planned: [
        { ar: "تحقق قانوني من كل الدروس والأسئلة", en: "Legal verification of every lesson and question" },
        { ar: "اختبار استخدام مع 5 متعلمين مبتدئين على الأقل", en: "Usability test with at least 5 beginner learners" },
        { ar: "مزامنة سحابية (مخطط مكتوب، غير مطبّق)", en: "Cloud sync (schema written, not applied)" },
      ],
    },
  },
};
