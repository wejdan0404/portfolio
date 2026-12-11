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
  /** A working public demo; shown as «تجربة المشروع ↗» on the case page. */
  live?: string;
  // Legacy (early-work) case studies: what the source document holds, shown in the demo slot.
  artifactsTitle?: L; artifacts?: { t: L; d: L }[]; artifactsNote?: L; decisionsTitle?: L; checkedTitle?: L;
}
const OWNER: L = { ar: "[بكلمات وجدان: ماذا صمّمت وبنت بنفسها، ومتى، وكم استغرق]", en: "[In Wejdan’s words: what she designed and built herself, when, and how long it took]" };
export const CONTRIBUTION_SLOT = OWNER;

export const CASES: Record<string, CaseData> = {
  wraf: {
    slug: "wraf", index: "03", next: "",
    title: { ar: "ورف", en: "WRAF" },
    lede: {
      ar: "وَرْف تجربة لاكتشاف وصفات الشاي ومشاركتها مع مجتمع المهتمين. الفكرة واحدة، لكن كل تسليم ركّز على جانب مختلف من التصميم.",
      en: "WRAF is a concept for discovering and sharing tea recipes. Different course deliverables explored different parts of the same experience.",
    },
    chips: [{ ar: "تطبيق وموقع", en: "App and website" }, { ar: "2024", en: "2024" }],
    status: { ar: "تصوّر أكاديمي · اختبار مكتمل مع 7 مشاركين · لا إعادة تصميم موثّقة", en: "Academic concept · test completed with 7 participants · no redesign documented" },
    facts: [
      { k: { ar: "السياق", en: "Context" }, v: { ar: "قسم التفاعل بين الإنسان والحاسب، جامعة أم القرى · مشروع دراسي", en: "Department of Human-Computer Interaction, Umm Al-Qura University · coursework" } },
      { k: { ar: "المقررات", en: "Courses" }, v: { ar: "إدارة المشاريع · تقنيات الإقناع · أنظمة التصميم · أساليب النمذجة الأولية", en: "Persuasive Techniques · Design System · Prototyping Methods" } },
      { k: { ar: "حصة وجدان المسجّلة", en: "Wejdan’s recorded share" }, v: { ar: "25% من كل مستوى نماذج، و50% من عرض نتائج الاختبار وتحليلها، ومقدمة تقرير الاختبار كاملة", en: "25% of each prototype level, 50% of presenting and analysing the test results, and the whole introduction of the test report" } },
    ],
    artifactsTitle: { ar: "ما أنتجه الفريق", en: "What the team produced" },
    artifacts: [
      { t: { ar: "ملخص يبدأ ببحث مكتبي", en: "A brief that starts from desk research" }, d: { ar: "دراسة مرجعية عن الشاي الكيني وجدت المعلومات مبعثرة، فاقترح الفريق مجتمعًا يشارك فيه المحبون منشورات وتعليقات. لا مقابلات ولا استبانات قبل التصميم.", en: "A cited study of Kenyan tea found the information scattered, so the team proposed a community where enthusiasts share posts and comments. There were no interviews or surveys before design." } },
      { t: { ar: "مواصفات إقناعية لـ12 شاشة", en: "A persuasive specification for 12 screens" }, d: { ar: "خمسة أهداف، وأساليب مسمّاة: دليل اجتماعي، وندرة («وصفة اليوم»)، وتخصيص، وحافز (رمز ترويجي)، وتحكم (حساب خاص أو عام).", en: "Five objectives and named techniques: social proof, scarcity (a “recipe of the day”), personalisation, incentive (a promo code) and control (a private or public account)." } },
      { t: { ar: "مسارات: أربع وجهات وثلاثة مداخل", en: "Flows: four destinations, three entries" }, d: { ar: "صفحة رئيسية تتفرع إلى الوصفات والمجتمع والمتجر والحساب. الترحيب يتيح إنشاء حساب أو الدخول أو الدخول كضيف.", en: "A home hub branching to Recipes, Community, Store and Personal account. The welcome screen offers creating an account, logging in or joining as a guest." } },
      { t: { ar: "أسس بصرية", en: "A visual kit" }, d: { ar: "تسعة ألوان بين الأخضر والمحايد، ومجموعة أيقونات، وورقة خطوط تربط كل مقاس برمز CSS عبر أربع عائلات.", en: "Nine colours between green and neutral, an icon set, and a type sheet that maps each size to a CSS token across four typefaces." } },
      { t: { ar: "ثلاث درجات من الدقة", en: "Three fidelity levels" }, d: { ar: "منخفضة للفكرة والوظائف، ومتوسطة للتخطيط والبنية، وعالية بعناصر بصرية وتفاعل. بحصص متساوية بين الأعضاء الأربعة.", en: "Low for the concept and functions, mid for layout and structure, high with visuals and interaction. Shared equally among the four members." } },
      { t: { ar: "اختبار حضوري مُدار", en: "An in-person moderated test" }, d: { ar: "7 مشاركين في بيئاتهم وباحث يلاحظ؛ زمن كل مهمة مسجّل، وعدد النقرات في المهمتين الأوليين.", en: "Seven participants in their own environments with a researcher observing; time was logged for every task and clicks for the first two." } },
    ],
    artifactsNote: { ar: "لقطات الوثيقة (المسارات واللوحة اللونية) غير معروضة هنا.", en: "Screenshots from the documents (flows, palette) are not shown here." },
    checkedTitle: { ar: "ما سجّله الاختبار", en: "What the test recorded" },
    checked: [
      { t: { ar: "مشاركون في جلسات مُدارة", en: "Participants in moderated sessions" }, d: { ar: "7", en: "7" } },
      { t: { ar: "سجلات تذكر مشكلة تنقل", en: "Records noting a navigation problem" }, d: { ar: "4 من 7", en: "4 of 7" } },
      { t: { ar: "سجلات البحث بلا مشكلة", en: "Search records with no issue" }, d: { ar: "5 من 7", en: "5 of 7" } },
      { t: { ar: "رأوا أيقونة «+» غير واضحة", en: "Found the “+” icon unclear" }, d: { ar: "2 من 7", en: "2 of 7" } },
    ],
    decisionsTitle: { ar: "ما كشفه الاختبار", en: "What the test showed" },
    decisions: [
      { t: { ar: "التنقل نقطة الضعف", en: "Navigation was the weak spot" }, d: { ar: "شريط التنقل السفلي غير مثبّت عند اثنين، و14 نقرة عند مشارك، و3:23 عند آخر لم يفهم معنى «Community».", en: "The bottom navigation bar was not fixed for two participants, one needed 14 clicks, and another took 3:23 without understanding what “Community” meant." } },
      { t: { ar: "البحث أيسر", en: "Search went better" }, d: { ar: "خمسة من سبعة سجلات لا تذكر مشكلة في البحث عن منتج.", en: "Five of seven records note no problem searching for a product." } },
      { t: { ar: "أيقونة الإضافة غير واضحة", en: "The add-post icon was unclear" }, d: { ar: "«+» لإضافة منشور في المجتمع، عند اثنين من سبعة.", en: "The community “+” icon for adding a post, for two of seven." } },
      { t: { ar: "ملاحظات القراءة والتخطيط", en: "Reading and layout comments" }, d: { ar: "توحيد الخطوط وتقليل الخط العريض، ونص المتجر صغير، والسعر بجانب الكمية في السلة.", en: "Standardise fonts and use less bold text, the store text is small, and the cart price should sit beside the quantity." } },
      { t: { ar: "ملاحظة إيجابية", en: "A positive remark" }, d: { ar: "«الألوان جذابة والخطوط سهلة القراءة» في سجل مشارك.", en: "One record says the colours are attractive and the fonts easy to read." } },
      { t: { ar: "لا نسبة نجاح موثّقة", en: "No verified success rate" }, d: { ar: "لا يوضح التقرير طريقة حساب نسبة النجاح. لذلك نعرض ما سُجّل مباشرة: الأزمنة والنقرات وملاحظات المشاركين.", en: "The report does not establish how the success rate was calculated. This case study shows the directly recorded times, clicks and participant comments instead." } },
    ],
    grid: {
      builtLabel: { ar: "ما أنتجه الفريق", en: "What the team produced" },
      built: [
        { ar: "ملخص ومواصفات إقناعية لـ12 شاشة", en: "A brief and a persuasive specification for 12 screens" },
        { ar: "مسارات مستخدم وأسس بصرية", en: "User flows and a visual kit" },
        { ar: "نماذج أولية بثلاث درجات من الدقة", en: "Prototypes at three fidelity levels" },
        { ar: "اختبار قابلية استخدام مُدار مع 7 مشاركين", en: "A moderated usability test with 7 participants" },
      ],
      draftLabel: { ar: "الفجوات في الوثيقة", en: "Gaps in the documents" },
      draft: [
        { ar: "لا مقابلات أو استبانات قبل التصميم", en: "No interviews or surveys before design" },
        { ar: "لا لقطات للشاشات المواصفة ولا للنماذج الثلاثة", en: "No screenshots of the specified screens or of the three prototypes" },
        { ar: "لا نتائج للاستبانات والمقابلات بعد الجلسات، ولا ترميز لنجاح المهام والأخطاء", en: "No survey or interview results after the sessions, and no coding of task success and errors" },
        { ar: "لا توثيق لإعادة تصميم بعد الاختبار", en: "No documented redesign after the test" },
      ],
      planned: [
        { ar: "[تُؤكّد من وجدان: المدة، وهل نُفّذت إصلاحات بعد الاختبار؟]", en: "[To confirm with Wejdan: the duration, and whether fixes were made after the test]" },
      ],
    },
  },
  vui: {
    slug: "vui", index: "11", next: "",
    title: { ar: "مساعد صوتي لخدمة السيارات", en: "Drive-thru voice assistant" },
    lede: {
      ar: "تصوّر أكاديمي لمساعد صوتي في خدمة السيارات: متى يؤكد الطلب، وكيف يصلح سوء الفهم، ومتى يترك للسائق مقاطعته. مواصفة تصميم في 22 صفحة وخطة اختبار لم تُنفَّذ.",
      en: "An academic concept for a drive-thru voice assistant: when it confirms an order, how it repairs a misunderstanding, and when it lets the driver cut in. A 22-page design specification and a test plan that was not run.",
    },
    chips: [{ ar: "مساعد صوتي", en: "Voice assistant" }],
    status: { ar: "تصوّر أكاديمي · خطة اختبار فقط · لا نتائج", en: "Academic concept · test plan only · no results" },
    facts: [
      { k: { ar: "السياق", en: "Context" }, v: { ar: "مقرر واجهات المستخدم الصوتية، قسم التفاعل بين الإنسان والحاسب، جامعة أم القرى · مشروع دراسي", en: "Voice User Interfaces course, Department of Human-Computer Interaction, Umm Al-Qura University · coursework" } },
      { k: { ar: "الفريق", en: "Team" }, v: { ar: "3 أعضاء؛ لا يذكر التقرير مسميات للأدوار", en: "3 members; the report gives no role titles" } },
      { k: { ar: "حصة وجدان المسجّلة", en: "Wejdan’s recorded share" }, v: { ar: "100% من المقدمة والمنتجات وموقع التركيب واختيار محرك التعرّف على الكلام وتنسيق الملف، و50% من التحديات التشغيلية وسيناريوهات التفاعل", en: "100% of the introduction, products, deployment location, speech-engine selection and file formatting, and 50% of operational challenges and interaction scenarios" } },
    ],
    artifactsTitle: { ar: "ما تحتويه المواصفة", en: "What the specification contains" },
    artifacts: [
      { t: { ar: "قاعدة التأكيد", en: "A confirmation rule" }, d: { ar: "ثلاثة عوامل تحدد التأكيد الصريح أو الضمني: تعقيد المهمة، وسياق المستخدم، واحتمال الخطأ. الصريح يعيد الاختيار وينتظر نعم؛ الضمني يُقرّ بالإضافة ويمضي.", en: "Three factors decide explicit or implicit confirmation: task complexity, user context and likelihood of error. Explicit reads the choice back and waits for a yes; implicit acknowledges the addition and moves on." } },
      { t: { ar: "أنماط الإصلاح", en: "Repair patterns" }, d: { ar: "الأمر المبهم يقابله سؤال بخيارين. تغيير الطلب في منتصفه يُؤكَّد مع سعره. وفي قسم وجدان: الإدخال غير الواضح يسأل عن التفصيل الناقص، وغير الصالح يعترف ويقترح المقصود المرجّح.", en: "A vague command gets a question with two choices. A mid-order change is confirmed with its price. In Wejdan’s section, unclear input asks for the missing detail and invalid input admits the miss and proposes the likely intent." } },
      { t: { ar: "إعدادات الكلام", en: "Speech settings" }, d: { ar: "محرك Google Cloud Speech-to-Text بحسب ما يذكره التقرير، ومفردات من «بدون بصل» إلى «تكرار الطلب»، ومقاطعة مفعّلة، وثلاث مهلات: 1.5 و10 و7 ثوانٍ.", en: "Google Cloud Speech-to-Text as the report states, a vocabulary from “no onions” to “repeat order”, barge-in enabled, and three timeouts: 1.5, 10 and 7 seconds." } },
      { t: { ar: "سيناريوهان لإمكانية الوصول", en: "Two accessibility scenarios" }, d: { ar: "سائق ضعيف البصر يطلب التوجيه فيُقرأ الطلب بالصوت، وسائق محدود الحركة يُعرض عليه الصوت أو لمس ميسّر.", en: "A driver with low vision asks for guidance and hears the order read back; a driver with limited mobility is offered voice or an accessible touch interface." } },
      { t: { ar: "مخطط تدفق الحوار", en: "A dialogue flow" }, d: { ar: "من الترحيب حتى إعادة ضبط الجهاز: اختيار الصوت أو اللمس، وسؤال «هل هذا صحيح؟» وفرع التصحيح، ثم الدفع والإيصال. أعدّته عضوة أخرى في الفريق.", en: "From greeting to kiosk reset: voice or touch, an “Is this correct?” check with a correction branch, then payment and receipt. Prepared by another team member." } },
      { t: { ar: "خطة اختبار «ساحر أوز»", en: "A Wizard-of-Oz test plan" }, d: { ar: "ثلاثة أدوار (المستخدم والساحر والمراقب) ومثال واحد وأهداف مثل 90% من السيناريوهات دون التباس. هذه أهداف في الخطة لا نتائج.", en: "Three roles (user, wizard, observer), one example and targets such as 90% of scenarios without confusion. These are targets in the plan, not results." } },
    ],
    artifactsNote: { ar: "لقطات الوثيقة (المخطط والنصوص الحوارية) غير معروضة هنا. مفهوم أكاديمي بلا شعارات أو هوية بصرية لأي علامة تجارية.", en: "Screenshots from the document (the flow and the scripts) are not shown here. An academic concept with no logos or brand artwork." },
    decisionsTitle: { ar: "ما تُظهره المواصفة", en: "What the specification shows" },
    decisions: [
      { t: { ar: "التأكيد يشتد مع الخطأ", en: "Confirmation tightens as error risk grows" }, d: { ar: "الطلبات المخصصة والدفع تُؤكَّد صراحة، والمشروب المعتاد ضمنيًا.", en: "Customised orders and payment are confirmed explicitly; a routine drink implicitly." } },
      { t: { ar: "لكل تعثر إصلاحه", en: "Each breakdown has its own repair" }, d: { ar: "سؤال بخيارين للمبهم، وتأكيد بالسعر للتغيير، وسؤال عن الناقص لغير الواضح.", en: "A two-choice question for the vague, a priced confirmation for a change, a question for the missing detail when input is unclear." } },
      { t: { ar: "المقاطعة مفعّلة", en: "Barge-in is on" }, d: { ar: "يستطيع السائق تغيير المشروب والمساعد ما زال يسأل.", en: "The driver can change the drink while the assistant is still asking." } },
      { t: { ar: "المهلات تحدد صاحب الدور", en: "Timeouts decide who holds the turn" }, d: { ar: "1.5 ثانية لرصد نهاية الكلام دون قطع السائق، و10 ثوانٍ قبل رسالة متابعة، و7 ثوانٍ لإبقاء المدخلات قصيرة.", en: "1.5 seconds to detect end of speech without cutting the driver off, 10 seconds before a follow-up prompt, and 7 seconds to keep inputs short." } },
      { t: { ar: "تعارضات يعلنها هذا العرض", en: "Tensions this page states openly" }, d: { ar: "التقرير يستبعد اللمس ثم يعتمد عليه، ويذكر دعم العربية بينما النصوص كلها بالإنجليزية، وتختلف فيه جهة الدفع بين النصوص والمخطط.", en: "The report rules out touch and then relies on it, cites Arabic support while every script is in English, and places payment differently in the scripts and the flow." } },
    ],
    grid: {
      builtLabel: { ar: "ما تضمّنته المواصفة", en: "What the specification contains" },
      built: [{ ar: "سيناريوهات وقاعدة تأكيد", en: "Scenarios and a confirmation rule" }, { ar: "أنماط إصلاح التعثر", en: "Repair patterns" }, { ar: "نصان لإمكانية الوصول", en: "Two accessibility scripts" }, { ar: "إعدادات التعرّف على الكلام", en: "Speech-recognition settings" }],
      draftLabel: { ar: "الفجوات في الوثيقة", en: "Gaps in the document" },
      draft: [{ ar: "لا جلسات ولا مشاركين ولا نتائج: الاختبار مخطط له فقط", en: "No sessions, participants or results: the test is planned only" }, { ar: "المشكلة فرضية: لا بيانات طوابير ولا مقابلات ولا ملاحظة ميدانية", en: "The problem is a premise: no queue data, interviews or observation" }, { ar: "لا نموذج أولي موصوف", en: "No prototype is described" }, { ar: "الفصل الدراسي والمدة غير مذكورين", en: "Term and duration are not stated" }],
      planned: [{ ar: "[تُؤكّد من وجدان: المدة، وكيف تعالج تعارضات اللمس والسمع واللغة والدفع اليوم، وتأملها في التجربة]", en: "[To confirm with Wejdan: duration, how she would resolve the touch, hearing, language and payment tensions today, and her reflection]" }],
    },
  },
  mishkat: {
    slug: "mishkat", index: "01", next: "",
    title: { ar: "مِشكاة", en: "Mishkat" },
    lede: {
      ar: "تطبيق جوال عربي أولًا يساعد الطلبة الموهوبين على ملاحظة شعورهم وأخذ خطوة صغيرة تالية دون طابع علاجي. مشروع تخرج، من البحث حتى تطبيق منفَّذ مُختبَر مع ست طالبات.",
      en: "An Arabic-first mobile app that helps gifted students notice how they feel and take one small next step, without clinical framing. A graduation project, from research to an implemented app tested with six students.",
    },
    chips: [{ ar: "مشروع تخرج", en: "Graduation project" }, { ar: "2025 و2026", en: "2025 and 2026" }],
    status: { ar: "منفَّذ ومُختبَر أكاديميًا · غير منشور في المتاجر · إمكانية الوصول جزئية", en: "Implemented and tested academically · not on app stores · accessibility partly verified" },
    facts: [
      { k: { ar: "السياق", en: "Context" }, v: { ar: "مشروع تخرج في التفاعل بين الإنسان والحاسب بمرحلتيه GP1 وGP2 · جامعة أم القرى", en: "HCI graduation project in two phases, GP1 and GP2 · Umm Al-Qura University" } },
      { k: { ar: "الفريق", en: "Team" }, v: { ar: "6 أعضاء، وجدان ضمنهم", en: "6 members, Wejdan among them" } },
      { k: { ar: "مهام وجدان الموثقة", en: "Wejdan’s documented tasks" }, v: { ar: "القصص المصوّرة (الأولى والنهائية) ومخطط التنقل مع عضو آخر، والمقارنة المرجعية وبيان المشكلة والأهداف مع الفريق كله. لا يذكر GP2 مساهمات فردية.", en: "The storyboards (first and final) and the navigation flow with another member, plus the benchmark and the problem statement and objectives with the whole team. GP2 lists no individual contributions." } },
    ],
    artifactsTitle: { ar: "ما أنتجه الفريق", en: "What the team produced" },
    artifacts: [
      { t: { ar: "بحث المرحلة الأولى", en: "GP1 research" }, d: { ar: "مقابلات مع 15 طالبًا موهوبًا، واستبانة بـ293 ردًا، اعتُمد منها 287 بعد استبعاد 6 ناقصة، ومقارنة مرجعية. العينة في معظمها طالبات بين 15 و18 عامًا في منطقة مكة المكرمة.", en: "Interviews with 15 gifted students, a survey with 293 responses, 287 validated after excluding 6 incomplete and a benchmark. The sample was mostly female students aged 15 to 18 in the Makkah region." } },
      { t: { ar: "تصوّر أولي ضيّقه البحث", en: "A first concept the research narrowed" }, d: { ar: "قصص مصوّرة تتابع شخصية افتراضية بين جلسات التنفّس وسلسلة أيام ومختص، ثم أزالت المرحلة الثانية ما يضيف ضغطًا.", en: "Storyboards followed a persona through breathing sessions, a streak and a specialist; the second phase then removed what could add pressure." } },
      { t: { ar: "شعور واحد ← خطوة واحدة", en: "One mood → one step" }, d: { ar: "تسعة مشاعر لكل منها رمز واسم مكتوب، ولكل شعور نشاط واحد بدل قائمة، وخمسة تبويبات: الرئيسية والأنشطة والتركيز ورحلتي وحسابي.", en: "Nine moods, each with an emoji and a text label and each leading to one activity instead of a menu, and five tabs: Home, Activities, Focus, My Journey and Profile." } },
      { t: { ar: "مساعد ذكي محصور في أنشطة التطبيق", en: "An AI companion limited to the app’s activities" }, d: { ar: "يعيد ردًا قصيرًا ونشاطًا واحدًا على الأكثر من كتالوج التطبيق، وتمنع قواعده التشخيص والنصائح الطبية، ويوجّه إلى شخص بالغ موثوق عند الإشارة إلى خطر.", en: "Returns a short reply and at most one activity from the app’s catalog; its rules forbid diagnosis and medical advice and point to a trusted adult if a message signals danger." } },
      { t: { ar: "نموذج Figma واختباران", en: "A Figma prototype and two tests" }, d: { ar: "جولتا اختبار موجَّه بالتفكير بصوت عالٍ على نموذج تفاعلي، وقارنت الأولى الواجهة الأصلية بواجهة معاد تصميمها قائمة على البطاقات.", en: "Two rounds of think-aloud testing on an interactive prototype; the first compared the original interface with a redesigned card-based one." } },
      { t: { ar: "تطبيق Flutter منفَّذ", en: "An implemented Flutter app" }, d: { ar: "نفّذه الفريق مع نسخة تجريبية على الويب (PWA)، وهو غير منشور في المتاجر. لا يحدد التقرير من كتب الشيفرة.", en: "Implemented by the team with a web demo (PWA); not on the app stores. The report does not say who wrote the code." } },
    ],
    artifactsNote: { ar: "لقطات التطبيق غير معروضة هنا لأن المصادر لا تتضمنها.", en: "App screenshots are not shown here because the sources do not include them." },
    checkedTitle: { ar: "ما سجّله اختبار التطبيق المنفَّذ", en: "What the test of the built app recorded" },
    checked: [
      { t: { ar: "طالبات في جلسات مُدارة", en: "Students in moderated sessions" }, d: { ar: "6", en: "6" } },
      { t: { ar: "أنهين السيناريوهات الثلاثة دون مساعدة", en: "Finished all three scenarios unaided" }, d: { ar: "6 من 6", en: "6 of 6" } },
      { t: { ar: "لم يذكرن شيئًا صعبًا أو مربكًا", en: "Reported nothing difficult or confusing" }, d: { ar: "5 من 6", en: "5 of 6" } },
      { t: { ar: "اختبارات وظيفية أجراها الفريق", en: "Functional tests run by the team" }, d: { ar: "15 من 15", en: "15 of 15" } },
    ],
    decisionsTitle: { ar: "ما كشفه البحث والاختبار", en: "What the research and testing showed" },
    decisions: [
      { t: { ar: "الخصوصية أهم عائق", en: "Privacy was the biggest barrier" }, d: { ar: "رأى 225 من 287 مشاركًا أن حماية معلوماتهم الشخصية مهمة، ولم يستخدم تطبيقًا للصحة النفسية أو التأمل من قبل سوى 74 منهم.", en: "225 of 287 respondents said protecting their personal information was important, and only 74 had used a mental-health or meditation app before." } },
      { t: { ar: "إزالة ما يضيف ضغطًا", en: "Removing what adds pressure" }, d: { ar: "لا ترتيب بين المستخدمين ولا مقارنة حالات عاطفية ولا عقوبات انقطاع. وبما أن 242 من 287 أرادوا مكافآت، قدّم التطبيق شاشات إتمام هادئة.", en: "No rankings, comparative emotional scores or streak penalties. Since 242 of 287 wanted rewards, the app offers calm completion screens." } },
      { t: { ar: "ست مشكلات صارت تعديلات", en: "Six problems became changes" }, d: { ar: "دائرة تنفّس متحركة، وتسجيل شعور بخطوة واحدة، وسياق لاقتراحات المساعد، ونقل الرسوم إلى «رحلتي»، ومهام بمدد داخل «التركيز»، وشاشة إتمام.", en: "An animated breathing circle, single-step mood logging, context on AI suggestions, charts moved to My Journey, tasks with durations in Focus, and a completion screen." } },
      { t: { ar: "النموذج المعاد تصميمه (6 مشاركين)", en: "The redesigned prototype (6 participants)" }, d: { ar: "اختبر الفريق النموذج مع ستة مشاركين. التقرير يختلف في إسناد بعض النتائج للجولات، لذلك لا نعرض نسبة تحسّن.", en: "The team tested the prototype with six participants. The report assigns some results inconsistently across rounds, so no improvement percentage is reported." } },
      { t: { ar: "نية الاستخدام قول لا سلوك", en: "Intent to use is what they said, not behaviour" }, d: { ar: "قالت الطالبات الست إنهن ينوين استخدام التطبيق يوميًا. يحذّر التقرير من اعتبار ست جلسات دليلًا على الفاعلية.", en: "All six said they intended to use the app day to day. The report warns against treating six sessions as evidence of effectiveness." } },
      { t: { ar: "تناقضان في التقرير يُعلنان هنا", en: "Two inconsistencies stated here" }, d: { ar: "يقول التقرير إنه لا سلاسل أيام ثم يعرض عدّاد أيام نشطة، وينسب نتيجة الإنجاز إلى جولتين مختلفتين في موضعين. لذا لا تُدمج نتائج الجولات.", en: "The report says there are no streaks yet shows an active-day count, and attributes the completion result to two different rounds, so the rounds are not merged." } },
    ],
    grid: {
      builtLabel: { ar: "ما أُنجز", en: "What was done" },
      built: [{ ar: "بحث بمقابلات واستبانة ومقارنة مرجعية", en: "Research with interviews, a survey and a benchmark" }, { ar: "نموذج Figma باختبارين", en: "A Figma prototype with two tests" }, { ar: "تطبيق Flutter منفَّذ بعمل الفريق", en: "A Flutter app implemented by the team" }, { ar: "اختبار مع 6 طالبات و15 اختبارًا وظيفيًا", en: "A test with 6 students and 15 functional tests" }],
      draftLabel: { ar: "غير مكتمل في الوثيقة", en: "Not finished in the document" },
      draft: [{ ar: "تباين لونين دون AA: 3.19:1 و3.51:1", en: "Two contrast failures below AA: 3.19:1 and 3.51:1" }, { ar: "اختبار قارئ الشاشة والتحكم بالمفاتيح معلّق", en: "Screen-reader and switch-control tests are pending" }, { ar: "قواعد سلامة المساعد مكتوبة ولا يُذكر اختبارها", en: "The assistant’s safety rules are written but not reported as tested" }, { ar: "قاس التقييم قابلية الاستخدام لا أثر التطبيق على العافية", en: "The evaluation measured usability, not the app’s effect on well-being" }],
      planned: [{ ar: "[تُؤكّد من وجدان: مساهمتها في بحث GP1 والنموذج الأولي وGP2، وتأملها في التجربة، ولقطات الشاشات]", en: "[To confirm with Wejdan: her contribution to GP1 research, the prototype and GP2, her reflection, and screenshots]" }],
    },
  },
  arcadea: {
    "slug": "arcadea",
    "index": "09",
    "next": "",
    "title": {
      "ar": "Arcadea",
      "en": "Arcadea"
    },
    "lede": {
      "ar": "تطبيق لتتبع الألعاب. نفّذت تطبيق Arcadea كاملًا بنفسي بـFlutter.",
      "en": "A game tracker that I built end to end in Flutter."
    },
    "chips": [
      {
        "ar": "تطبيق جوال",
        "en": "Mobile app"
      },
      {
        "ar": "Flutter",
        "en": "Flutter"
      }
    ],
    "status": {
      "ar": "مشروع أكاديمي",
      "en": "Course project"
    },
    "facts": [
      {
        "k": {
          "ar": "دوري",
          "en": "My role"
        },
        "v": {
          "ar": "نفّذت التطبيق كاملًا بـFlutter.",
          "en": "I built the entire app in Flutter."
        }
      }
    ],
    "decisions": [],
    "grid": {
      "built": [],
      "draft": [],
      "planned": [],
      "draftLabel": {
        "ar": "قيد التصميم",
        "en": "In design"
      }
    }
  },
  "nusuk-accessibility": {
    slug: "nusuk-accessibility", index: "08", next: "",
    title: { ar: "تدقيق إمكانية الوصول لموقع Nusuk", en: "Nusuk accessibility audit" },
    lede: {
      ar: "مراجعة إمكانية وصول لموقع خدمي يستخدمه جمهور واسع. قارنت المراجعة مخرجات ثلاث أدوات، ثم حوّلتها إلى تحسينات واضحة للتباين والتسميات والعناوين والتنقل بلوحة المفاتيح.",
      en: "An accessibility review of a public-facing service website. The review compared the output of three tools, then turned it into clear fixes for contrast, labels, headings and keyboard navigation.",
    },
    chips: [{ ar: "تدقيق إمكانية الوصول", en: "Accessibility audit" }, { ar: "موقع ويب", en: "Website" }, { ar: "2024", en: "2024" }],
    status: { ar: "مراجعة بأدوات آلية · الأعداد من تقارير الأدوات · وثيقة المصدر غير مرفقة هنا", en: "Tool-based review · counts as reported by the tools · source report not attached here" },
    facts: [
      { k: { ar: "النطاق", en: "Scope" }, v: { ar: "مراجعة لتجربة خدمية عامة", en: "A review of a public-facing service journey" } },
      { k: { ar: "المعيار", en: "Standard" }, v: { ar: "توصيات وفق WCAG 2.2 AA", en: "Recommendations against WCAG 2.2 AA" } },
      { k: { ar: "الأدوات", en: "Tools" }, v: { ar: "WAVE وSilktide وAccessibility Cloud Lite", en: "WAVE, Silktide and Accessibility Cloud Lite" } },
    ],
    artifactsTitle: { ar: "ما أنتجته المراجعة", en: "What the review produced" },
    artifacts: [
      { t: { ar: "مقارنة بين ثلاث أدوات", en: "Three tools compared" }, d: { ar: "قارنت المراجعة نتائج WAVE وSilktide وAccessibility Cloud Lite بدل الاعتماد على أداة واحدة.", en: "The review compared results from WAVE, Silktide and Accessibility Cloud Lite instead of relying on a single tool." } },
      { t: { ar: "من مخرجات الأدوات إلى إصلاحات", en: "From tool output to fixes" }, d: { ar: "تُرجمت النتائج إلى تحسينات عملية: رفع تباين النص، وتسمية الأزرار والحقول، ونصوص بديلة مفيدة، وترتيب العناوين والقوائم، وتنقل مناسب للوحة المفاتيح.", en: "Findings became practical fixes: stronger text contrast, labelled buttons and fields, useful alternative text, better heading and list structure, and keyboard-friendly navigation." } },
      { t: { ar: "تركيز على الوصول وإتمام المهمة", en: "Focus on access and task completion" }, d: { ar: "ركّز التدقيق على المشكلات التي تؤثر مباشرة في الوصول وإتمام المهمة لمن يعتمد على لوحة المفاتيح أو قارئ الشاشة.", en: "The audit focused on issues that directly affect access and task completion for people who rely on a keyboard or a screen reader." } },
    ],
    artifactsNote: { ar: "لا توجد لقطات شاشة مرفقة بهذه الدراسة.", en: "No screenshots are attached to this case study." },
    checkedTitle: { ar: "ما سجّلته الأدوات", en: "What the tools reported" },
    checked: [
      { t: { ar: "حالة تباين منخفض في WAVE", en: "Low-contrast instances in WAVE" }, d: { ar: "85", en: "85" } },
      { t: { ar: "زر فارغ في تقرير WAVE", en: "Empty buttons in the WAVE report" }, d: { ar: "30", en: "30" } },
      { t: { ar: "حقل بلا تسمية حسب Silktide", en: "Fields without a label per Silktide" }, d: { ar: "32", en: "32" } },
    ],
    decisionsTitle: { ar: "كيف قُرئت النتائج", en: "How the findings were read" },
    decisions: [
      { t: { ar: "الأعداد ليست الهدف", en: "The counts are not the point" }, d: { ar: "قيمة الدراسة في تحويل نتائج التدقيق إلى قرارات تصميم وتطوير تجعل التجربة أوضح وأسهل استخدامًا لعدد أكبر من الناس، لا في عدد الأخطاء وحده.", en: "The value of this case is in turning audit findings into design and front-end decisions that make the experience usable for more people, not in the number of issues alone." } },
      { t: { ar: "أدوات آلية فقط", en: "Automated tools only" }, d: { ar: "الأدوات الآلية تكشف جزءًا من مشكلات الوصول. هذه المراجعة لا تدّعي اختبارًا مع مستخدمي قارئ الشاشة.", en: "Automated tools catch only part of accessibility problems. This review does not claim testing with screen-reader users." } },
    ],
    grid: {
      builtLabel: { ar: "ما تغطيه الدراسة", en: "What this case covers" },
      built: [{ ar: "مقارنة ثلاث أدوات", en: "Three-tool comparison" }, { ar: "توصيات إصلاح", en: "Fix recommendations" }],
      draftLabel: { ar: "ما لم يُوثَّق بعد", en: "Not yet documented" },
      draft: [{ ar: "وثيقة التقرير الأصلية وتاريخ التدقيق", en: "The original report and the audit date" }, { ar: "دور وجدان بكلماتها", en: "Wejdan’s own role, in her words" }, { ar: "لقطات الشاشة", en: "Screenshots" }],
      planned: [],
    },
  },
  "mental-health-platforms": {
    slug: "mental-health-platforms", index: "09", next: "",
    title: { ar: "تقييم منصات الصحة النفسية", en: "Mental health platforms evaluation" },
    lede: {
      ar: "تقييم مقارن لمسارات الحجز في ثلاث منصات: Labayh وTetamman وEstenarh. في خدمات الصحة النفسية لا يكون الحجز مهمة محايدة، فقد يصل المستخدم متوترًا أو قلقًا على خصوصيته.",
      en: "A comparative evaluation of the booking flows on three platforms: Labayh, Tetamman and Estenarh. In mental health services booking is not a neutral task: users may arrive stressed or worried about privacy.",
    },
    chips: [{ ar: "تقييم قابلية الاستخدام", en: "Usability evaluation" }, { ar: "موقع وتطبيقان", en: "A website and two apps" }, { ar: "2024", en: "2024" }],
    status: { ar: "تقييم متعدد الطرق: خبراء ومستخدمون · مشروع جماعي · تقرير من 68 صفحة", en: "Multi-method evaluation: experts and users · shared project · 68-page report" },
    facts: [
      { k: { ar: "النطاق", en: "Scope" }, v: { ar: "حجز موعد والحجز الفوري", en: "Appointment booking and immediate booking" } },
      { k: { ar: "المنصات", en: "Platforms" }, v: { ar: "Labayh وTetamman وEstenarh", en: "Labayh, Tetamman and Estenarh" } },
      { k: { ar: "الطرق", en: "Methods" }, v: { ar: "تقييم استدلالي، وجولة معرفية، وتقدير زمني KLM، واختبار مستخدمين بالتفكير بصوت عالٍ، وتتبّع نظر", en: "Heuristic evaluation, cognitive walkthrough, KLM time estimate, think-aloud user testing and eye tracking" } },
    ],
    artifactsTitle: { ar: "ما قدّمه التقييم", en: "What the evaluation produced" },
    artifacts: [
      { t: { ar: "مهام حجز أساسية", en: "Key booking tasks" }, d: { ar: "قورنت المنصات الثلاث من خلال مهام حجز أساسية بدل مراجعة الشاشات منفصلة.", en: "The three platforms were compared through key booking tasks instead of reviewing screens in isolation." } },
      { t: { ar: "كل مشكلة مربوطة بإطار", en: "Each issue tied to a framework" }, d: { ar: "رُبطت كل مشكلة باستدلال من Nielsen ودرجة شدة وتوصية عملية.", en: "Each issue was mapped to a Nielsen heuristic, a severity rating and a practical recommendation." } },
      { t: { ar: "توصيات قابلة للتنفيذ", en: "Actionable recommendations" }, d: { ar: "توضيح شريط التقدم، وزر رجوع، وتحقق أفضل من الحقول، وإظهار تفاصيل الدفع، وإرشاد للمستخدم الجديد.", en: "Clearer progress labels, a previous-step control, better field validation, visible payment details and help for first-time users." } },
    ],
    artifactsNote: { ar: "لا توجد لقطات شاشة مرفقة بهذه الدراسة.", en: "No screenshots are attached to this case study." },
    checkedTitle: { ar: "ما سجّله التقييم", en: "What the evaluation recorded" },
    checked: [
      { t: { ar: "منصات قورنت", en: "Platforms compared" }, d: { ar: "3", en: "3" } },
      { t: { ar: "نطاق شدة أبرز مشكلات الحجز (كما في التقرير)", en: "Severity range of the major booking issues (as reported)" }, d: { ar: "3–4", en: "3–4" } },
      { t: { ar: "مشاركون لكل منصة في اختبار المستخدمين", en: "Participants per platform in user testing" }, d: { ar: "5", en: "5" } },
      { t: { ar: "درجة SUS: Labayh وEstenarh وTetamman", en: "SUS: Labayh, Estenarh and Tetamman" }, d: { ar: "83 · 72 · 87", en: "83 · 72 · 87" } },
    ],
    decisionsTitle: { ar: "ما كشفه التقييم", en: "What the evaluation found" },
    decisions: [
      { t: { ar: "أبرز مشكلات الحجز", en: "The major booking issues" }, d: { ar: "شملت وضوح تفاصيل الدفع، والتعافي من الخطأ، وغياب الرجوع الآمن.", en: "They included unclear payment details, weak error recovery and a missing safe back control." } },
      { t: { ar: "ارتباطها بالاستدلالات", en: "Link to the heuristics" }, d: { ar: "ارتبطت الملاحظات بوضوح حالة النظام، ومنع الأخطاء، وتحكم المستخدم، والمساعدة والتوثيق.", en: "Findings tied to visibility of system status, error prevention, user control and help and documentation." } },
      { t: { ar: "حدود التقييم", en: "Limits of the evaluation" }, d: { ar: "خمسة مشاركين لكل منصة، وبروتوكول غير متطابق (حضوري لمنصتين وعن بُعد لثالثة)، وتتبّع النظر على ثلاثة مشاركين بكاميرا ويب فقط. أبرز التوصيات لم تُطبَّق على المنصات.", en: "Five participants per platform, a protocol that was not identical (in person on two, remote on the third), and eye tracking with three participants on a webcam only. The main recommendations were not applied to the platforms." } },
    ],
    grid: {
      builtLabel: { ar: "ما تغطيه الدراسة", en: "What this case covers" },
      built: [{ ar: "تقييم مقارن لثلاث منصات", en: "A comparison of three platforms" }, { ar: "توصيات قابلة للتنفيذ", en: "Actionable recommendations" }],
      draftLabel: { ar: "ما لم يُوثَّق بعد", en: "Not yet documented" },
      draft: [{ ar: "دوري الفردي في الاختبارات بكلماتي", en: "My own role in the tests, in my words" }, { ar: "لقطات الشاشة", en: "Screenshots" }, { ar: "نتائج الاختبار المنفصلة في Optimal Workshop", en: "Separate Optimal Workshop results" }],
      planned: [],
    },
  },
  "fairmont-training": {
    slug: "fairmont-training", index: "10", next: "",
    title: { ar: "التدريب التعاوني في Fairmont", en: "Fairmont cooperative training" },
    lede: {
      ar: "عمل تطبيقي في تجربة العميل داخل سياق ضيافة. تتشكل تجربة الضيافة من نقاط كثيرة، وربط العمل بينها في خريطة رحلة واحدة وتقييم لموقع الفندق.",
      en: "Applied customer-experience work in a hospitality setting. Hospitality experience is shaped by many touchpoints, and this work joins them in one journey map and an evaluation of the hotel website.",
    },
    chips: [{ ar: "تجربة العميل", en: "Customer experience" }, { ar: "ضيافة", en: "Hospitality" }, { ar: "2025", en: "2025" }],
    status: { ar: "تقييم موقع وخريطة رحلة · لا اختبار مع مستخدمين · وثيقة المصدر غير مرفقة هنا", en: "Website evaluation and journey map · no user testing · source report not attached here" },
    facts: [
      { k: { ar: "السياق", en: "Context" }, v: { ar: "تدريب تعاوني في بيئة ضيافة", en: "Cooperative training in a hospitality setting" } },
      { k: { ar: "نطاق الموقع", en: "Website scope" }, v: { ar: "Home وRooms وOffers وDine وLocation & Contact", en: "Home, Rooms, Offers, Dine and Location & Contact" } },
      { k: { ar: "الطرق", en: "Methods" }, v: { ar: "خريطة رحلة، وتحليل مراجعات TrustYou، وLQA، وتقييم Nielsen، ومراجعة WCAG", en: "Journey mapping, TrustYou review analysis, LQA, Nielsen evaluation and a WCAG review" } },
    ],
    artifactsTitle: { ar: "ما جمعه العمل", en: "What the work combined" },
    artifacts: [
      { t: { ar: "خريطة رحلة الضيف", en: "Guest journey map" }, d: { ar: "ربطت الخريطة نقاط التماس: وضوح الحجز، ومعلومات الغرف، والعروض، والمطاعم، والتواصل، ومعايير جودة الخدمة.", en: "The map linked the touchpoints: booking clarity, room information, offers, dining, contact and service-quality standards." } },
      { t: { ar: "تحليل المراجعات والمعايير", en: "Review analysis and standards" }, d: { ar: "جمع العمل تحليل مراجعات TrustYou ومقارنة بمعايير LQA.", en: "The work combined an analysis of TrustYou reviews with a comparison against LQA standards." } },
      { t: { ar: "تقييم الموقع", en: "Website evaluation" }, d: { ar: "تقييم بالاستدلالات (Nielsen) ومراجعة WCAG، مع توصيات للموقع مرتبة حسب الأولوية.", en: "A Nielsen heuristic evaluation and a WCAG review, with website recommendations ranked by priority." } },
    ],
    artifactsNote: { ar: "لا توجد لقطات شاشة مرفقة بهذه الدراسة.", en: "No screenshots are attached to this case study." },
    checkedTitle: { ar: "نطاق التقييم", en: "Evaluation scope" },
    checked: [
      { t: { ar: "مجموعات صفحات في نطاق التقييم (كما في التقرير)", en: "Page groups in the evaluation scope (as reported)" }, d: { ar: "5", en: "5" } },
    ],
    decisionsTitle: { ar: "ما تُظهره الدراسة", en: "What this case shows" },
    decisions: [
      { t: { ar: "الربط بين الخدمة والموقع", en: "Linking service and website" }, d: { ar: "يربط العمل جودة الخدمة وخريطة رحلة الضيف وتقييمًا عمليًا للموقع.", en: "The work connects service quality, the guest journey map and a practical website evaluation." } },
      { t: { ar: "حدود الدراسة", en: "Limits of the case" }, d: { ar: "هذه دراسة تقييم وتحليل لا اختبار مع مستخدمين، ولا تعرض نتائج قياس بعد تطبيق التوصيات.", en: "This is an evaluation and analysis case, not user testing, and it shows no measurements after the recommendations." } },
    ],
    grid: {
      builtLabel: { ar: "ما تغطيه الدراسة", en: "What this case covers" },
      built: [{ ar: "خريطة رحلة الضيف", en: "Guest journey map" }, { ar: "تقييم موقع من خمس مجموعات صفحات", en: "A website evaluation across five page groups" }],
      draftLabel: { ar: "ما لم يُوثَّق بعد", en: "Not yet documented" },
      draft: [{ ar: "وثيقة التقرير الأصلية والتوصيات التفصيلية", en: "The original report and detailed recommendations" }, { ar: "دور وجدان ومدة التدريب بكلماتها", en: "Wejdan’s role and the training period, in her words" }, { ar: "لقطات الشاشة", en: "Screenshots" }],
      planned: [],
    },
  },
  petcare: {
    slug: "petcare", index: "06", next: "",
    title: { ar: "Pet Care", en: "Pet Care" },
    lede: {
      ar: "مفهوم تطبيق لأصحاب الحيوانات الأليفة: حجز موعد عند الطبيب البيطري وشراء المستلزمات. المرحلة الأولى من مشروع في مقرر التصميم الشامل 2024.",
      en: "An app concept for pet owners: booking a vet appointment and buying supplies. Phase 1 of a team-of-four project in the 2024 Inclusive Design course.",
    },
    chips: [{ ar: "مفهوم تطبيق", en: "App concept" }, { ar: "2024", en: "2024" }],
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
    slug: "ittisaq", index: "07", next: "masar",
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
    live: "https://wejdan0404.github.io/wejdan-studio/",
    slug: "wejdan-studio", index: "04", next: "ittisaq",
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
        { ar: "بنود في دليل الهوية ما زالت ناقصة", en: "Some items in the identity guide are still incomplete" },
      ],
      planned: [
        { ar: "[تُؤكّد من وجدان]", en: "[To confirm with Wejdan]" },
      ],
    },
  },
  rafiq: {
    slug: "rafiq", index: "06", next: "ittisaq",
    title: { ar: "سِراج", en: "Siraj" },
    lede: {
      ar: "سِراج للحج والعمرة: نظام يربط الحاج بقائد المجموعة على الجوال والساعة، والجهازان أساسيان ومستقلان. دراسة تصميم في Figma ببيانات تجريبية، ما زالت قيد التطوير.",
      en: "Siraj for Hajj and Umrah: a system that connects the pilgrim and the group leader on phone and watch, both devices primary and independent. A Figma design study with demo data, still in development.",
    },
    chips: [{ ar: "تطبيق جوال وساعة · iOS", en: "Phone + watch · iOS" }, { ar: "2026", en: "2026" }],
    status: { ar: "دراسة تصميم قيد التطوير · بيانات تجريبية · لم يُختبر مع مستخدمين", en: "Design study in development · demo data · not tested with users" },
    facts: [
      { k: { ar: "الاسم", en: "Name" }, v: { ar: "كان اسمه «رفيق». اللقطات من نسخة التصميم السابقة قبل تغيير الاسم.", en: "Formerly “Rafiq”. The screenshots are from the earlier design, before the rename." } },
      { k: { ar: "السياق", en: "Context" }, v: { ar: "الحج والعمرة، مجموعات بقائد", en: "Hajj and Umrah, groups with a leader" } },
      { k: { ar: "النطاق", en: "Scope" }, v: { ar: "393 شاشة موثّقة في تقرير الميزات (5 ديسمبر 2026): تطبيق الحاج 116، تطبيق القائد 58، ساعة الحاج 144، ساعة القائد 62، وضع الضيف 13", en: "393 screens documented in the features report (5 December 2026): pilgrim app 116, leader app 58, pilgrim watch 144, leader watch 62, guest mode 13" } },
      { k: { ar: "من يستخدمه", en: "Who uses it" }, v: { ar: "الحاج، وقائد المجموعة، والمشرف الميداني، ومكتب الخدمات، والضيف الذي لا يملك حسابًا", en: "The pilgrim, the group leader, the field supervisor, the services office, and a guest without an account" } },
      { k: { ar: "دوري", en: "My role" }, v: { ar: "نفّذت المشروع كله بنفسي: المرحلة البحثية، ثم إعادة التصميم وتوثيق الشاشات", en: "I did the whole project myself: the research phase, then the redesign and the screen documentation" } },
      { k: { ar: "المدة", en: "Duration" }, v: { ar: "ثلاثة أشهر للمرحلة البحثية حين كان اسمه «رفيق»، وثلاثة أشهر أخرى لإعادة التصميم", en: "Three months for the research phase, when it was called “Rafiq”, and another three months for the redesign" } },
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
      { t: { ar: "الاستغاثة لا تُغلق إلا بتأكيد الحاج", en: "A distress call closes only when the pilgrim confirms" }, d: { ar: "عند وصول القائد تسأل الشاشة «هل أنت بخير الآن؟»، وإن قال إنه ما زال يحتاج مساعدة تبقى مفتوحة وتعرض المسؤول الحالي. عند انقطاع الاتصال تُحفظ على الجهاز وتُرسل فور عودته، ويبقى زر الاتصال بالطوارئ.", en: "When the leader arrives, the screen asks “Are you OK now?”; if the pilgrim still needs help it stays open and shows who is responsible. Offline, it is saved on the device and sent once the connection returns, with the emergency-call button kept." } },
      { t: { ar: "الجهازان يرسلان بطريقتين مختلفتين", en: "The two devices send in different ways" }, d: { ar: "على الجوال ضغطة واحدة، وعلى الساعة ضغط مطوّل ثلاث ثوانٍ مع إمكان الإلغاء بالإفلات، لأن لمسة عرضية على المعصم أسهل. ولا صوت في الاستغاثة.", en: "One press on the phone; on the watch a three-second hold that is cancelled by letting go, because an accidental touch on the wrist is easier. There is no voice input in distress." } },
      { t: { ar: "تغيير الموعد يمرّ بالاعتماد ثم بالتأكيد", en: "A schedule change goes through approval, then confirmation" }, d: { ar: "القائد يقترح التغيير، والمشرف الميداني يعتمده، ثم يصل إلى الحجاج ويؤكدون الاطلاع، ويستطيع القائد تذكير من لم يطّلع.", en: "The leader proposes, the field supervisor approves, then pilgrims receive it and confirm they have seen it; the leader can remind those who haven’t." } },
      { t: { ar: "الجاهزية لا تُحتسب قبل التأكيد", en: "Readiness is not counted until confirmed" }, d: { ar: "الشاشة تقول «لن تُحتسب جاهزًا حتى تؤكد»، والقائد يرى من لم يؤكد ويذكّره، ونداء الحضور له ردّان فقط: «أنا مع المجموعة» أو «أحتاج مساعدة».", en: "The screen says you won’t be counted as ready until you confirm; the leader sees who hasn’t and can remind them, and the roll call has two replies only: “I’m with the group” or “I need help”." } },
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
        { ar: "نصوص الشاشات مسودة، وكل الأسماء والأرقام والأوقات فيها أمثلة توضيحية لا بيانات حملة حقيقية", en: "Screen text is a draft, and every name, number and time in it is an illustrative example, not real campaign data" },
        { ar: "تنظيم الشاشات في أقسام", en: "Organising the screens into sections" },
        { ar: "ربط النموذج التفاعلي كاملًا", en: "Wiring the full interactive prototype" },
        { ar: "صفحة الغلاف وتدقيق النص العربي", en: "Cover page and a final Arabic copy audit" },
      ],
      planned: [
        { ar: "مقابلات مع حجاج وقادة حملات واختبار ميداني (مخرجات البحث العشرة لم تبدأ)", en: "Interviews with pilgrims and campaign leaders and field testing (none of the ten research deliverables has started)" },
        { ar: "فيديو سينمائي للتجربة", en: "A cinematic walkthrough video" },
        { ar: "مراجعة لغوية من متحدث عربي أصيل، ومراجعة أرقام الطوارئ مع الجهات الرسمية، قبل أي إطلاق", en: "A native-Arabic language review, and a check of the emergency numbers with the official bodies, before any launch" },
        { ar: "قرارات تشغيلية بانتظار الاعتماد: مدة صلاحية رمز تفعيل الساعة وهل يرتبط بجهاز واحد، وقياس دقة الإملاء الصوتي والبطارية على أجهزة حقيقية", en: "Operational decisions awaiting approval: how long the watch activation code is valid and whether it binds to one device, and measuring dictation accuracy and battery on real devices" },
        { ar: "نموذج العمل B2B2C مرشّح، ولا يُعتمد قبل مقابلات مع حملات فعلية", en: "The B2B2C business model is a candidate and is not adopted before interviews with real campaigns" },
      ],
    },
  },
  khuzama: {
    live: "https://wejdan0404.github.io/Khuzama/",
    slug: "khuzama", index: "05", next: "masar",
    title: { ar: "خُزامى", en: "Khuzama" },
    lede: {
      ar: "خُزامى تطبيق عناية شخصية بالعربية. تجيب المستخدمة عن أسئلة قصيرة عن الوجه أو الشعر أو الجسم، فتحصل على خطوات روتين مع سبب كل خطوة ومستوى التأكد منها. وإذا لم تعرف إجابة تختار «ما أدري» ولا تُجبَر على تخمين.",
      en: "Khuzama is an Arabic self-care app. The user answers short questions about her face, hair or body and gets routine steps with the reason for each and how sure the app is. If she does not know an answer she picks “I don’t know” instead of guessing.",
    },
    chips: [{ ar: "تطبيق ويب", en: "Web app" }, { ar: "2026", en: "2026" }, { ar: "مشروع ضمن هاكاثون نمكّن", en: "Built for the Nmakkin hackathon" }],
    status: { ar: "منفّذ ومنشور بوضع الضيفة · منتجات الكتالوج تجريبية", en: "Built and live in guest mode · catalogue products are demo data" },
    facts: [
      { k: { ar: "التقنية", en: "Stack" }, v: { ar: "Vite وReact، ويُحفظ تقدّم المستخدمة على جهازها", en: "Vite and React; the user’s progress is kept on her device" } },
      { k: { ar: "الاستخدام", en: "Use" }, v: { ar: "كضيفة. الحسابات مبنية لكنها مخفية لأنها ليست ضرورية الآن", en: "As a guest. Accounts are built but hidden because they are not needed yet" } },
      { k: { ar: "الكتالوج", en: "Catalogue" }, v: { ar: "15 غسولًا موثّقًا بمصادره، وما عداها منتجات تجريبية", en: "15 documented cleansers with their sources; everything else is demo data" } },
      { k: { ar: "الحدّ", en: "Limit" }, v: { ar: "لا اختبار استخدام مع مستخدمين موثّق بعد", en: "No documented usability test with users yet" } },
    ],
    decisions: [
      { t: { ar: "سؤال واحد في الشاشة", en: "One question per screen" }, d: { ar: "الأسئلة تُعرض سؤالًا سؤالًا مع مؤشر «السؤال n من N»، وتُحفظ إجابة «ما أدري» عند الرجوع، وشاشة «راجع إجاباتك» قبل النتيجة.", en: "Questions come one at a time with an “n of N” indicator, an “I don’t know” answer is kept when going back, and a review-answers screen comes before the result." } },
      { t: { ar: "لكل خطوة سبب ومستوى تأكد", en: "A reason and a confidence level for every step" }, d: { ar: "تفاصيل كل خطوة تشرح «لماذا ظهرت هذه الخطوة؟» وتعرض الإجابات التي أدّت إليها، وحين تكون بعض الإجابات «غير متأكدة» تقول النتيجة إن الخطوات أعمّ.", en: "Each step explains “why did this step appear?” and shows the answers behind it; when some answers are “not sure”, the result says the steps are more general." } },
      { t: { ar: "تقييم المنتج بلا رقم", en: "Product ratings without a number" }, d: { ar: "أُزيلت درجة «92 · ممتاز» والحلقة من 100 من كل الشاشات. صار التقييم ملخص مكوّنات مثل «مكوّن واحد يحتاج انتباه» مع لون الشدة والسبب، وتشرح صفحة «كيف نقيّم؟» أنه لا مرجع علميًا متفقًا عليه لأوزان الدرجة.", en: "The “92 · excellent” score and the ring out of 100 were removed everywhere. A rating is now an ingredient summary such as “one ingredient needs attention”, with a severity colour and the reason, and the “How do we rate?” page says there is no agreed scientific reference for score weights." } },
      { t: { ar: "المصدر ونقص البيانات يظهران", en: "Source and missing data are visible" }, d: { ar: "الكتالوج يبدأ بالبحث ويعرض مصدر كل معلومة ونقصها، ولا يُربط منتج غير موثّق أو من نوع مختلف بالروتين.", en: "The catalogue starts with search and shows each item’s source and what is missing; a product that is undocumented or of a different type is not linked into the routine." } },
      { t: { ar: "لغة غير تشخيصية", en: "Non-diagnostic language" }, d: { ar: "صياغة التنبيه «قد يزيد التهيّج» مع المصدر ومستوى اليقين. ولا كلمة «آمن» أبدًا، ومنتج بلا مكوّنات مسجّلة يقول إننا لا نملك مكوّناته لفحص التعارض.", en: "Alerts say “may increase irritation” with a source and a confidence level. The word “safe” is never used, and a product with no recorded ingredients says we do not have them to check for conflicts." } },
      { t: { ar: "الإعدادات تبقى بعد تحديث الصفحة", en: "Settings survive a reload" }, d: { ar: "كان حجم الخط والتباين العالي وتقليل الحركة يرجعان للافتراضي عند التحديث، فصارت تُحفظ.", en: "Text size, high contrast and reduced motion used to reset on reload; they are now saved." } },
    ],
    checked: [
      { t: { ar: "مقاسات فُحصت للتمرير الأفقي", en: "Widths checked for horizontal scroll" }, d: { ar: "320 · 390 · 768", en: "320 · 390 · 768" } },
      { t: { ar: "حدّ الاستهداف باللمس", en: "Touch target size" }, d: { ar: "44px أو أكثر", en: "44px or more" } },
      { t: { ar: "سياسات الوصول للبيانات", en: "Data access policies" }, d: { ar: "اختُبرت بحسابين باسم test، فلا وصول متبادل ولا قراءة للمجهول", en: "Tested with two accounts named test: no cross-access and no anonymous reads" } },
    ],
    checkedTitle: { ar: "ما فُحص فعلًا", en: "What was checked" },
    decisionsTitle: { ar: "قرارات التصميم", en: "Design decisions" },
    grid: {
      builtLabel: { ar: "منفّذ", en: "Built" },
      built: [
        { ar: "مسار الوجه كاملًا حتى النتيجة وزر إضافة الخطوات للروتين", en: "The face path through to the result and an add-to-routine button" },
        { ar: "«اليوم» للتنفيذ و«روتيني» للإدارة", en: "“Today” to do the routine and “My routine” to manage it" },
        { ar: "كتالوج بحث يعرض المصدر ونقص البيانات", en: "A search catalogue that shows source and missing data" },
        { ar: "طباعة نسخة من النتيجة على صفحة A4", en: "A printable A4 copy of the result" },
      ],
      draftLabel: { ar: "مرسوم ولم يكتمل", en: "Designed, not complete" },
      draft: [
        { ar: "مساري الشعر والجسم مرسومان في لوحة التصميم", en: "The hair and body paths are drawn in the design board" },
        { ar: "تنبيهات التعارض: 17 قاعدة بانتظار مراجعة مختص، ولا تُعرض للمستخدمة قبلها", en: "Conflict alerts: 17 rules awaiting a specialist’s review, not shown to users before that" },
      ],
      planned: [
        { ar: "كتالوج حقيقي وصور المنتجات", en: "A real catalogue and product images" },
        { ar: "مراجعة قانونية لسياسة الخصوصية (PDPL) قبل الإطلاق العام", en: "A legal review of the privacy policy (PDPL) before a public launch" },
        { ar: "اختبار استخدام مع مستخدمات", en: "A usability test with users" },
      ],
    },
  },
  masar: {
    live: "https://wejdan0404.github.io/masar-bmw/",
    slug: "masar", index: "12", next: "wejdan-studio",
    title: { ar: "مِسار", en: "Masar" },
    lede: {
      ar: "موقع عربي شخصي لمذاكرة القيادة النظرية في السعودية: مسار من 16 أسبوعًا، 48 درسًا، وأسئلة تقييم ومراجعة، والتقدّم محفوظ على الجهاز.",
      en: "A personal Arabic site for studying Saudi driving theory: a 16-week path, 48 lessons, assessment and review questions, with progress saved on the device.",
    },
    chips: [{ ar: "موقع تعليمي PWA", en: "Learning site (PWA)" }, { ar: "[السنة]", en: "[year]" }, { ar: "[فردي أو فريق]", en: "[solo or team]" }],
    status: { ar: "منفّذ · موقع منشور", en: "Built · live site" },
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
