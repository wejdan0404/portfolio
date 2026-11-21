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
  // Legacy (early-work) case studies: what the source document holds, shown in the demo slot.
  artifactsTitle?: L; artifacts?: { t: L; d: L }[]; artifactsNote?: L; decisionsTitle?: L;
}
const OWNER: L = { ar: "[بكلمات وجدان: ماذا صمّمت وبنت بنفسها، ومتى، وكم استغرق]", en: "[In Wejdan’s words: what she designed and built herself, when, and how long it took]" };
export const CONTRIBUTION_SLOT = OWNER;

export const CASES: Record<string, CaseData> = {
  petcare: {
    slug: "petcare", index: "06", next: "",
    title: { ar: "Pet Care", en: "Pet Care" },
    lede: {
      ar: "مفهوم تطبيق لأصحاب الحيوانات الأليفة: حجز موعد عند الطبيب البيطري وشراء المستلزمات. المرحلة الأولى من مشروع فريق من أربعة في مقرر التصميم الشامل 2024.",
      en: "An app concept for pet owners: booking a vet appointment and buying supplies. Phase 1 of a team-of-four project in the 2024 Inclusive Design course.",
    },
    chips: [{ ar: "مفهوم تطبيق", en: "App concept" }, { ar: "2024", en: "2024" }, { ar: "فريق من 4", en: "Team of 4" }],
    status: { ar: "استكشاف مبكر · المرحلة الأولى فقط · لا اختبار مسجّل", en: "Early exploration · Phase 1 only · no testing recorded" },
    facts: [
      { k: { ar: "المقرر", en: "Course" }, v: { ar: "التصميم الشامل 2024 · قسم التفاعل بين الإنسان والحاسب", en: "Inclusive Design 2024 · Department of Human-Computer Interaction" } },
      { k: { ar: "المحتوى", en: "Content" }, v: { ar: "W5H واحد، خريطة تعاطف، 4 رسومات يدوية، 4 شاشات", en: "One W5H, one empathy map, 4 hand-drawn sketches, 4 screens" } },
      { k: { ar: "الحالة", en: "Status" }, v: { ar: "وثيقة من 5 صفحات، بلا مرحلة لاحقة", en: "A 5-page document, with no later phase" } },
    ],
    artifactsTitle: { ar: "ما تحويه الوثيقة", en: "What the document holds" },
    artifacts: [
      { t: { ar: "W5H: احتياجات لا مشكلة", en: "W5H: needs, not a problem" }, d: { ar: "المستخدمون أصحاب كلاب وقطط، يحجزون الطبيب ويشترون المستلزمات على الهاتف أو الجهاز اللوحي، في البيت أو خارجه. الوثيقة تصف احتياجات ولا تذكر صعوبة قائمة.", en: "The users are dog and cat owners who book the vet and buy supplies on a phone or tablet, at home or away. The document describes needs and names no existing difficulty." } },
      { t: { ar: "خريطة التعاطف: التسوق فقط", en: "Empathy map: shopping only" }, d: { ar: "تتمحور حول «سارة» صاحبة قطة: طعام صحي ومتوازن، مقارنة بالمكونات والتقييمات والأسعار، وتوصيل سريع في الوقت. حجز الطبيب لا يظهر فيها.", en: "It centres on “Sara”, a cat owner: healthy, balanced food, comparing ingredients, ratings and prices, and fast on-time delivery. Vet booking does not appear on it." } },
      { t: { ar: "أربعة رسومات: العروض والمتجر والحجز والسلة", en: "Four sketches: offers, store, booking, cart" }, d: { ar: "إطار مشترك: ترويسة بجرس وشريط سفلي بثلاث أيقونات. الحجز بأربع قوائم: اسم الدكتور والوقت واليوم والخدمة، والسلة تنتهي بنموذج بيانات الدفع.", en: "A shared frame: a header with a bell and a bottom bar with three icons. Booking has four dropdowns: doctor, time, day and service, and the cart ends with a payment-details form." } },
      { t: { ar: "أربع شاشات تحتفظ بالأقسام", en: "Four screens keep the areas" }, d: { ar: "انتقل التنقل من الشريط السفلي إلى أعلى الشاشة. السلة تنتهي عند «Checkout» بلا نموذج الدفع المرسوم، والمتجر يشطب المنتجات المنتهية.", en: "Navigation moved from the bottom bar to the top of the screen. The cart ends at “Checkout” without the sketched payment form, and the store strikes through sold-out products." } },
    ],
    artifactsNote: { ar: "الصور الأصلية للرسومات والشاشات غير معروضة هنا.", en: "The original images of the sketches and screens are not shown here." },
    decisionsTitle: { ar: "ما تُظهره الشاشات", en: "What the screens show" },
    decisions: [
      { t: { ar: "تطبيق واحد لمهمتين", en: "One app, two jobs" }, d: { ar: "الطبيب البيطري والمستلزمات في تطبيق واحد، بتبويبَي «Store» و«Medical care».", en: "The vet and the supplies in one app, with “Store” and “Medical care” tabs." } },
      { t: { ar: "هيكل مشترك من الرسم إلى الشاشة", en: "A shared structure from sketch to screen" }, d: { ar: "الأقسام الأربعة نفسها في الرسومات والشاشات.", en: "The same four areas in the sketches and the screens." } },
      { t: { ar: "حجز بأربع قوائم", en: "Booking with four dropdowns" }, d: { ar: "اسم الدكتور والوقت واليوم والخدمة، ثم زر «Book Appointment».", en: "Doctor, time, day and service, then a “Book Appointment” button." } },
      { t: { ar: "المنتج المنتهي مشطوب", en: "Sold-out products are struck through" }, d: { ar: "المتجر يشطب المنتجات المنتهية ويكتب أنها نفدت.", en: "The store strikes through sold-out products and labels them as sold out." } },
      { t: { ar: "التنقل إلى الأعلى", en: "Navigation moves to the top" }, d: { ar: "في الشاشات انتقل التنقل من الشريط السفلي المرسوم إلى أعلى كل شاشة.", en: "In the screens, navigation moved from the sketched bottom bar to the top of each screen." } },
    ],
    grid: {
      builtLabel: { ar: "ما أنتجه الفريق", en: "What the team produced" },
      built: [
        { ar: "W5H وخريطة تعاطف", en: "A W5H and an empathy map" },
        { ar: "4 رسومات يدوية", en: "4 hand-drawn sketches" },
        { ar: "4 شاشات أولى", en: "4 first screens" },
      ],
      draftLabel: { ar: "الفجوات في الوثيقة", en: "Gaps in the document" },
      draft: [
        { ar: "لا بيان للمشكلة ولا دليل عليها", en: "No problem statement and no evidence for one" },
        { ar: "لا طريقة بحث ولا مشاركين خلف W5H وخريطة التعاطف", en: "No research method or participants behind the W5H and the empathy map" },
        { ar: "لا هدف للتصميم الشامل ولا فئة مستخدمين غير أصحاب الحيوانات الأليفة", en: "No inclusive-design goal and no user group beyond pet owners" },
        { ar: "لا أداة مذكورة للرسومات والشاشات، ولا اختبار استخدام", en: "No tool named for the sketches and screens, and no usability test" },
      ],
      planned: [
        { ar: "[تُؤكّد من وجدان: هل استمر المشروع بعد المرحلة الأولى؟]", en: "[To confirm with Wejdan: did the project continue after Phase 1?]" },
      ],
    },
  },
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
      ar: "رفيق للحج والعمرة: نظام يربط الحاج بقائد المجموعة على الجوال والساعة، والجهازان أساسيان ومستقلان. دراسة تصميم في Figma ببيانات تجريبية، ما زالت قيد التطوير.",
      en: "Rafiq for Hajj and Umrah: a system that connects the pilgrim and the group leader on phone and watch, both devices primary and independent. A Figma design study with demo data, still in development.",
    },
    chips: [{ ar: "تطبيق جوال وساعة · iOS", en: "Phone + watch · iOS" }, { ar: "[السنة]", en: "[year]" }, { ar: "[فردي أو فريق]", en: "[solo or team]" }],
    status: { ar: "دراسة تصميم قيد التطوير · بيانات تجريبية · لم يُختبر مع مستخدمين", en: "Design study in development · demo data · not tested with users" },
    facts: [
      { k: { ar: "السياق", en: "Context" }, v: { ar: "الحج والعمرة، مجموعات بقائد", en: "Hajj and Umrah, groups with a leader" } },
      { k: { ar: "النطاق", en: "Scope" }, v: { ar: "58 ميزة في الخطة، ونحو 250 إطارًا مصمَّمًا (حاج وقائد وساعة، فاتح وداكن)", en: "58 features in the plan, and about 250 designed frames (pilgrim, leader, watch; light and dark)" } },
      { k: { ar: "الهوية", en: "Identity" }, v: { ar: "«نور الحرم» — خمسة ألوان، والذهبي للتأكيد فقط", en: "“Noor Al-Haram” — five colours, gold for accent only" } },
      { k: { ar: "اللغة والخط", en: "Language and type" }, v: { ar: "واجهة عربية من اليمين لليسار · IBM Plex Sans Arabic", en: "Arabic right-to-left interface · IBM Plex Sans Arabic" } },
      { k: { ar: "المصدر", en: "Source" }, v: { ar: "ملف Figma لوجدان · مرحلة الصقل جارية", en: "Wejdan’s Figma file · polish stage in progress" } },
    ],
    decisions: [
      { t: { ar: "الأمان أولًا في الرئيسية", en: "Safety first on home" }, d: { ar: "«أحتاج مساعدة» و«أنا بخير» هما الإجراءان الأساسيان في الشاشة الأولى.", en: "“I need help” and “I’m fine” are the two primary actions on the first screen." } },
      { t: { ar: "صدق في عدم اليقين", en: "Honest uncertainty" }, d: { ar: "الموقع «غير متاح الآن» عند الحاج، و«غير مؤكد» عند القائد، بدل حالة «آمن» كاذبة.", en: "Location shows “unavailable now” to the pilgrim and “unconfirmed” to the leader, instead of a false “safe”." } },
      { t: { ar: "المحاكاة معلنة", en: "Simulation stated" }, d: { ar: "نموذج المساعدة يقول إنه محاكاة قبل الإرسال.", en: "The help form says it is a simulation before sending." } },
      { t: { ar: "لا إغلاق صامت", en: "No silent close" }, d: { ar: "صندوق القائد يفصل الجديد عن المحسوم، وشاشة المراجعة تفرض نتيجة واضحة قبل إغلاق حالة غير مؤكدة.", en: "The leader inbox separates new from resolved, and the review screen forces a clear outcome before closing an unconfirmed case." } },
      { t: { ar: "اتجاه مختار بمقارنة", en: "Direction chosen by comparison" }, d: { ar: "«Contextual Journey» اختير من مصفوفة مقارنة بين اتجاهات V6.", en: "“Contextual Journey” was chosen from a comparison matrix of V6 directions." } },
      { t: { ar: "جهازان متساويان", en: "Two equal devices" }, d: { ar: "الجوال والساعة كلاهما أساسي ومستقل؛ إذا غاب أحدهما بقيت المهام ممكنة من الآخر.", en: "Phone and watch are both primary and independent; if one is missing, the tasks stay possible on the other." } },
      { t: { ar: "تطبيق واحد بدورين", en: "One app, two roles" }, d: { ar: "شريط تبويب للحاج وآخر للقائد داخل التطبيق نفسه.", en: "One tab bar for the pilgrim and another for the leader, inside the same app." } },
      { t: { ar: "لا وهم بوصول المساعدة", en: "No illusion that help arrived" }, d: { ar: "عند انقطاع الشبكة تبقى المعلومات الضرورية، ولا تُعرض حالة وصول لم تتأكد.", en: "When the network drops, the essential information stays, and no delivery state is shown that wasn’t confirmed." } },
      { t: { ar: "التغيير الحساس يُراجع قبل النشر", en: "Sensitive changes are reviewed before publishing" }, d: { ar: "تغيير نقطة التجمع يمرّ بشاشة اعتماد تمنع النشر الخاطئ.", en: "Changing a meeting point goes through an approval screen that blocks a wrong publish." } },
      { t: { ar: "ألوان بلا استثناءات", en: "Colours without exceptions" }, d: { ar: "خمسة ألوان «نور الحرم»؛ الذهبي للتأكيد فقط وليس للإجراء الأساسي.", en: "Five “Noor Al-Haram” colours; gold is for accent only, never the primary action." } },
    ],
    grid: {
      builtLabel: { ar: "مصمّم في Figma", en: "Designed in Figma" },
      built: [
        { ar: "شاشات الحاج والقائد والتهيئة الأولى، بالوضعين الفاتح والداكن", en: "Pilgrim, leader and onboarding screens, in light and dark" },
        { ar: "تطبيق ساعة مستقل لدورَي الحاج والقائد", en: "A standalone watch app for both the pilgrim and leader roles" },
        { ar: "مصفوفة اتجاهات V6، وقبل وبعد، ومواصفات الميزات", en: "V6 direction matrix, before/after, feature specs" },
        { ar: "نظام تصميم بمتغيرات للوضعين الفاتح والداكن", en: "A design system with variables for light and dark" },
        { ar: "أيقونات SVG وروابط نموذج أولي بين الشاشات", en: "SVG icons and prototype links between screens" },
      ],
      draftLabel: { ar: "قيد الصقل", en: "In polish" },
      draft: [
        { ar: "تنظيم الشاشات في أقسام", en: "Organising the screens into sections" },
        { ar: "ربط النموذج التفاعلي كاملًا", en: "Wiring the full interactive prototype" },
        { ar: "صفحة الغلاف وتدقيق النص العربي", en: "Cover page and a final Arabic copy audit" },
      ],
      planned: [
        { ar: "مقابلات مع حجاج وقادة حملات واختبار ميداني (مخرجات البحث العشرة لم تبدأ)", en: "Interviews with pilgrims and campaign leaders and field testing (none of the ten research deliverables has started)" },
        { ar: "فيديو سينمائي للتجربة", en: "A cinematic walkthrough video" },
        { ar: "نموذج العمل B2B2C مرشّح، ولا يُعتمد قبل مقابلات مع حملات فعلية", en: "The B2B2C business model is a candidate and is not adopted before interviews with real campaigns" },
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
