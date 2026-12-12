// «كل الخطوات»: the documented journey of each project, step by step.
// Rule: a step is listed only if a project document, a repo or a recorded check shows it.
// Each step carries an evidence level, its source and its limit. Gaps stay in `gaps` and show only in review mode.
// Strings may hold <bdi> for Latin names and numbers; they are rendered with set:html.
type L = { ar: string; en: string };
export type Level = "tested" | "early" | "planned";
export interface JourneyStep { h: L; lvl: Level; did: L; src: L; limit: L }
export interface Journey { lead: L; steps: JourneyStep[]; gaps: string[] }

const b = (s: string) => `<bdi>${s}</bdi>`;

export const JOURNEYS: Record<string, Journey> = {
  rafiq: {
    lead: {
      ar: "سِراج دراسة تصميم، لا منتج مبني ولا مختبر مع حجاج.",
      en: "Siraj is a design study: not a built product and not tested with pilgrims.",
    },
    steps: [
      {
        h: { ar: "مقارنة اتجاهات التصميم", en: "Comparing design directions" },
        lvl: "early",
        did: { ar: "اختيار اتجاه «Contextual Journey» من مصفوفة مقارنة بين اتجاهات الإصدار السادس.", en: "The “Contextual Journey” direction was chosen from a comparison matrix of version-6 directions." },
        src: { ar: "ملف Figma ومواصفات الميزات", en: "The Figma file and the feature specs" },
        limit: { ar: "مقارنة مكتبية بلا مشاركة مستخدمين.", en: "A desk comparison, without users taking part." },
      },
      {
        h: { ar: "توثيق كل الشاشات", en: "Documenting every screen" },
        lvl: "early",
        did: { ar: "تقرير من 393 شاشة: لكل شاشة صورتها واسمها ورمزها وشرح ما تعرضه وأزرارها وإلى أين يذهب كل زر ومن أين تُفتح، موزعة على تطبيقَي الجوال والساعة للحاج وللقائد، ووضع الضيف.", en: "A report of 393 screens: for each, its image, name and code, what it shows, its buttons and where each leads, and where it is opened from, across the phone and watch apps for the pilgrim and the leader, and guest mode." },
        src: { ar: "تقرير الميزات والشاشات، 5 ديسمبر 2026", en: "The features and screens report, 5 December 2026" },
        limit: { ar: "الأسماء والأرقام والأوقات في الشاشات أمثلة توضيحية، وكل شاشة لقطة مستقلة فقد يختلف الرقم نفسه بين شاشتين.", en: "Names, numbers and times on the screens are illustrative, and each screen is a separate snapshot, so the same figure may differ between two screens." },
      },
      {
        h: { ar: "رحلات تعبر أكثر من جهاز", en: "Journeys that cross devices" },
        lvl: "early",
        did: { ar: "خمسة مسارات مشتركة بين الجوال والساعة: الاستغاثة، وتغيير موعد الانطلاق، ونداء الحضور، والجاهزية للانطلاق، وابتعاد الحاج عن مجموعته أو تعذّر الوصول إليه. في كل خطوة شاشة الحاج وشاشة القائد وشاشة الساعة المقابلة.", en: "Five journeys across phone and watch: distress, a change of departure time, roll call, readiness to leave, and a pilgrim drifting from the group or unreachable. Each step lists the pilgrim, leader and watch screen that matches it." },
        src: { ar: "الرحلات المشتركة في التقرير", en: "The shared journeys in the report" },
        limit: { ar: "مسارات على الورق والنموذج، ولم تُجرَّب مع حجاج ولا قادة.", en: "Paper and prototype journeys, not tried with pilgrims or leaders." },
      },
      {
        h: { ar: "ما يحتاج قرارًا قبل التنفيذ", en: "What needs a decision before building" },
        lvl: "planned",
        did: { ar: "نصوص الشاشات مسودة تنتظر مراجعة متحدث عربي أصيل، وأرقام الطوارئ تُراجع مع الجهات الرسمية، ومدة صلاحية رمز تفعيل الساعة وارتباطه بجهاز بانتظار الاعتماد، وقياس دقة الإملاء الصوتي في الزحام والبطارية يحتاج أجهزة حقيقية واختبارًا ميدانيًا.", en: "Screen text is a draft awaiting a native Arabic review; emergency numbers are to be checked with the official bodies; the validity of the watch activation code and whether it binds to one device await approval; dictation accuracy in a crowd and battery need real devices and a field test." },
        src: { ar: "قسم الحدود والقرارات المفتوحة في التقرير", en: "The limits and open decisions section of the report" },
        limit: { ar: "لم يبدأ أيٌّ منها.", en: "None has started." },
      },
      {
        h: { ar: "البحث الميداني", en: "Field research" },
        lvl: "planned",
        did: { ar: "مقابلات مع حجاج وقادة حملات واختبار ميداني، ومخرجات البحث العشرة.", en: "Interviews with pilgrims and campaign leaders, field testing, and the ten research deliverables." },
        src: { ar: "حالة المشروع في ملف Figma", en: "Project status in the Figma file" },
        limit: { ar: "لم تبدأ، فلا نتائج بحث ولا اختبار لعرضها.", en: "Not started, so there are no research or test results to show." },
      },
    ],
    gaps: ["siraj_client_name_if_it_may_be_shown", "siraj_what_the_research_phase_covered"],
  },

  khuzama: {
    lead: {
      ar: "تطبيق ويب بنيته مع وكيل برمجة وفق قراراتي، ولم يُختبر بعد مع مستخدمات.",
      en: "A web app I built with a coding agent to my decisions; it has not yet been tested with users.",
    },
    steps: [
      {
        h: { ar: "جرد ميزات المنافسين وتحديد النطاق", en: "Reviewing competitor features and setting the scope" },
        lvl: "early",
        did: { ar: "مراجعة 65 ميزة عند منافسين، ثم تعريف نسخة أولى: أسئلة قصيرة، ونتيجة منفصلة للوجه والشعر والجسم، وسبب لكل توصية، ومستوى ثقة ومصدر، وحالة عدم يقين، وخطوات قابلة للطباعة.", en: "A review of 65 features at competitors, then a first version: short questions, separate results for face, hair and body, a reason for every recommendation, confidence and source, an uncertainty state and printable steps." },
        src: { ar: "وثيقة قرار الميزات المستلهمة من المنافسين", en: "The competitor-inspired features decision document" },
        limit: { ar: "مراجعة مكتبية للتطبيقات، لا تجربة عملية لمزاياها.", en: "A desk review of the apps, not a hands-on test of their features." },
      },
      {
        h: { ar: "التصميم قبل الكود", en: "Design before code" },
        lvl: "early",
        did: { ar: "لوحة تصميم بشاشات المسار والنتيجة والروتين والكتالوج وحالاتها، ثم نقل الشاشات إلى React مع مراجعة التعارض بين اللوحة والكود وتسجيله.", en: "A design board with the path, result, routine and catalogue screens and their states, then the screens were ported to React with any board-versus-code differences reviewed and recorded." },
        src: { ar: "تقارير التصميم والنقل إلى الكود", en: "The design and port-to-code reports" },
        limit: { ar: "اللوحة تحوي شاشات للشعر والجسم لم تُبنَ بعد.", en: "The board has hair and body screens that are not built yet." },
      },
      {
        h: { ar: "قرار التقييم بلا رقم", en: "Deciding on ratings without a number" },
        lvl: "tested",
        did: { ar: "حذف درجة المنتج ورقمها من كل الشاشات واستبدالها بملخص مكوّنات مع السبب، عُدّل في التصميم أولًا ثم في الكود.", en: "Removed the product score and number from every screen and replaced it with an ingredient summary and its reason, changed in the design first and then in the code." },
        src: { ar: "تقرير الإنهاء، 6 ديسمبر 2026", en: "The finish report, 6 December 2026" },
        limit: { ar: "قرار تصميمي مبني على غياب مرجع متفق عليه، ولم يُختبر مع مستخدمات.", en: "A design decision grounded in the lack of an agreed reference, not tested with users." },
      },
      {
        h: { ar: "قواعد تعارض المنتجات", en: "Product-conflict rules" },
        lvl: "planned",
        did: { ar: "17 قاعدة موثّقة المصادر (قاعدتان بين منتجين والباقي سلوكيات)، طُبّقت على قاعدة البيانات بحالة «بانتظار مراجعة مختص» ولا تُعرض للمستخدمة.", en: "17 sourced rules (two between products, the rest behaviours), applied to the database as “pending specialist review” and not shown to users." },
        src: { ar: "تقرير تطبيق قواعد التعارض، 5 ديسمبر 2026", en: "The conflict-rules report, 5 December 2026" },
        limit: { ar: "لا قاعدة معتمدة بعد، فلا تنبيه تعارض يصل للمستخدمة قبل مراجعة مختص.", en: "No rule is approved yet, so no conflict alert reaches a user before a specialist reviews them." },
      },
      {
        h: { ar: "فحص الإنهاء", en: "Finish checks" },
        lvl: "tested",
        did: { ar: "الصفحات الخمس عند 320 و390 و768 بأكبر خط وتباين عالٍ وتقليل حركة بلا تمرير أفقي ولا أخطاء، ومسار الوجه كاملًا والطباعة، وسياسات الوصول للبيانات بحسابين باسم test، وإصلاح خلل ضياع إعدادات الوصول عند التحديث.", en: "The five pages at 320, 390 and 768 with the largest text, high contrast and reduced motion, with no horizontal scroll or errors; the full face path and printing; data-access policies with two accounts named test; and a fix for accessibility settings being lost on reload." },
        src: { ar: "تقرير الإنهاء، 6 ديسمبر 2026", en: "The finish report, 6 December 2026" },
        limit: { ar: "لم يكتمل زحف آلي على كل الأزرار، ولم تُفحص بيئات Windows وقارئ شاشة حقيقي وSafari/iOS.", en: "An automated crawl of every button did not finish, and Windows, a real screen reader and Safari/iOS were not tested." },
      },
      {
        h: { ar: "ما قبل الإطلاق العام", en: "Before a public launch" },
        lvl: "planned",
        did: { ar: "كتالوج حقيقي وصور منتجات، ومراجعة قانونية لمسودة سياسة الخصوصية (PDPL)، ومراجعة مختص للقواعد، واختبار استخدام مع مستخدمات.", en: "A real catalogue and product images, a legal review of the draft privacy policy (PDPL), a specialist’s review of the rules, and a usability test with users." },
        src: { ar: "تقرير الإنهاء", en: "The finish report" },
        limit: { ar: "لم يبدأ أيٌّ منها.", en: "None has started." },
      },
    ],
    gaps: ["khuzama_year_and_solo_or_team", "khuzama_my_role_in_detail", "khuzama_hackathon_outcome", "khuzama_research_i_did_myself", "khuzama_any_user_feedback"],
  },

  wraf: {
    lead: {
      ar: "من الملخص الأول حتى اختبار الاستخدام عبر أربعة مقررات، ثم إعادة تصميم كاملة في 2026. أوضّح ما عملته في كل خطوة.",
      en: "From the first brief to the usability test across four courses, then a full redesign in 2026. Each step shows what I did.",
    },
    steps: [
      {
        h: { ar: "الملخص ونطاق المشروع", en: "Brief and scope" },
        lvl: "early",
        did: {
          ar: `انطلق الملخص من دراسة منشورة (${b("Ngige")} وزملائه 2014) تذكر أن معلومات الشاي مبعثرة، واقترح منصة يتبادل فيها محبو الشاي المنشورات والتعليقات. حددت أصحاب المصلحة مع عضوة أخرى بحصة 50% لكل منّا.`,
          en: `The brief builds on a published study (${b("Ngige")} et al., 2014) reporting that tea information is scattered, and proposes a platform where tea lovers share posts and comments. I did the stakeholder analysis with a teammate, 50% each.`,
        },
        src: { ar: "مقرر إدارة المشاريع، الواجب الأول", en: "Project Management course, Assignment 1" },
        limit: {
          ar: "بحث مكتبي فقط. الدراسة المذكورة عن الشاي الكيني وحده، ولا مقابلات ولا استبيانات قبل التصميم.",
          en: "Desk research only. The cited study covers Kenyan tea alone, and there were no interviews or surveys before design.",
        },
      },
      {
        h: { ar: "مواصفة الإقناع للشاشات", en: "Persuasion specification for the screens" },
        lvl: "early",
        did: {
          ar: "خمسة أهداف، ثم تبرير 12 شاشة بأساليب مسمّاة: الدليل الاجتماعي، والندرة («وصفة اليوم»)، والتخصيص، والحافز (رمز ترويجي في السلة)، والتحكم (حساب خاص أو عام).",
          en: "Five objectives, then 12 screens each justified with a named technique: social proof, scarcity (“recipe of the day”), personalisation, incentive (a promo code in the cart) and control (a private or public account).",
        },
        src: { ar: "مقرر تقنيات الإقناع، مواصفات المرحلة الأولى", en: "Persuasive Techniques course, Phase 1 specification" },
        limit: {
          ar: "المواصفة وصف مكتوب للشاشات، نُفّذ بأداة النمذجة Uizard.",
          en: "The specification is a written description of the screens, built with the prototyping tool Uizard.",
        },
      },
      {
        h: { ar: "مسارات المستخدم والأسس البصرية", en: "User flows and visual kit" },
        lvl: "early",
        did: {
          ar: "صفحة رئيسية بأربع وجهات (الوصفات والمجتمع والمتجر والحساب) وثلاثة مداخل من شاشة الترحيب، ثم لوحة من تسعة ألوان بين الأخضر والمحايد، ومجموعة أيقونات، وورقة خطوط برموز CSS.",
          en: "A home hub with four destinations (recipes, community, store, account) and three entries from the welcome screen, then a nine-colour green-and-neutral palette, an icon set and a type sheet with CSS tokens.",
        },
        src: { ar: "مقرر أنظمة التصميم، المرحلة الأولى", en: "Design Systems course, Phase 1" },
        limit: {
          ar: "الإطارات السلكية منخفضة الدقة ولا تصلح للنشر، وشبكة الجوال فارغة، وبعض أزواج px وrem في ورقة الخطوط غير متسقة.",
          en: "The wireframes are too low-resolution to publish, the mobile grid is empty, and some px-to-rem pairs on the type sheet are inconsistent.",
        },
      },
      {
        h: { ar: "ثلاثة مستويات من النماذج الأولية", en: "Prototypes at three fidelity levels" },
        lvl: "early",
        did: {
          ar: "منخفض الدقة للفكرة والوظائف، ثم متوسط للتخطيط والبنية، ثم عالٍ بعناصر بصرية وخطوط وتفاعل ومحتوى حقيقي. حصتي 25% من كل مستوى.",
          en: "Low fidelity for the idea and functions, mid for layout and structure, high for visuals, type, interaction and real content. My share was 25% of each level.",
        },
        src: { ar: "مقرر أساليب النمذجة الأولية، المرحلة الرابعة", en: "Prototyping Methods course, Phase 4" },
        limit: {
          ar: "النماذج تجريبية للمقرر، ولم تُطوَّر إلى منتج.",
          en: "The prototypes were course work and were not developed into a product.",
        },
      },
      {
        h: { ar: "اختبار استخدام مُدار مع 7 مشاركين", en: "Moderated usability test with 7 participants" },
        lvl: "tested",
        did: {
          ar: "جلسات حضورية في بيئة كل مشارك مع مراقب. سُجّل الزمن والنقرات وتعليقات كل مشارك. في 4 من 7 سجلات ظهرت مشكلة في التنقل (شريط التنقل السفلي غير مثبّت عند 2)، وأيقونة «+» لإضافة منشور لم تتضح لمشاركَين. حصتي 50% من عرض النتائج وتحليلها، وكامل مقدمة التقرير.",
          en: "In-person sessions in each participant’s own environment, with an observer. Time, clicks and comments were logged per participant. In 4 of 7 records a navigation problem appeared (the bottom navigation bar was not fixed for 2), and the “+” add-post icon was unclear to two participants. I took 50% of presenting and analysing the results, and all of the report’s introduction.",
        },
        src: { ar: "مقرر أساليب النمذجة الأولية، المرحلة الخامسة", en: "Prototyping Methods course, Phase 5" },
        limit: {
          ar: "سبعة مشاركين، فالنتائج نوعية. ولا أعرض نسبة نجاح إجمالية.",
          en: "Seven participants, so the findings are qualitative; I show no overall success rate.",
        },
      },
      {
        h: { ar: "إصلاحات طلبها المشاركون", en: "Fixes the participants asked for" },
        lvl: "planned",
        did: {
          ar: "تثبيت شريط التنقل السفلي في كل الصفحات، وتوضيح أيقونة إضافة المنشور، ووضع سعر السلة بجانب الكمية.",
          en: "Fix the bottom navigation bar on every page, clarify the add-post icon, and put the cart price next to the quantity.",
        },
        src: { ar: "تعليقات المشاركين في تقرير المرحلة الخامسة", en: "Participant comments in the Phase 5 report" },
        limit: {
          ar: "طبّقتها في إعادة تصميم 2026: شريط تنقّل ثابت في كل الصفحات، وزر «منشور جديد» مكتوب بدل أيقونة «+» وحدها، والسعر بجانب الكمية في السلة.",
          en: "I applied them in the 2026 redesign: a navigation bar fixed on every page, a labelled “New post” button instead of a bare “+” icon, and the price beside the quantity in the cart.",
        },
      },
      {
        h: { ar: "إعادة التصميم في 2026", en: "The 2026 redesign" },
        lvl: "early",
        did: {
          ar: "أعدت تصميم التطبيق كاملًا على نظام تصميم واحد بهوية ورف الأصلية، وبنيته تطبيقًا تفاعليًا بـ React. أضفت إعداد التحضير حسب عدد الأشخاص والأداة (كوب أو إبريق) مع كميات تتغيّر تلقائيًا، ووضع تحضير خطوة بخطوة بمؤقّت، وسجلّ للتحضير، واختبار ذوق واقتراحات، وصانع خلطات، وتقييمات المتجر وتتبّع الطلب، وبحثًا شاملًا، وتحدّي الأسبوع. وطبّقت أساليب الإقناع الثلاثين من مقرر تقنيات الإقناع على الشاشات.",
          en: "I redesigned the whole app on one design system in WRAF’s original identity and built it as an interactive React app. I added brew setup by number of people and vessel (cup or teapot) with amounts that update automatically, a step-by-step brew mode with a timer, a brew journal, a taste quiz with suggestions, a blend maker, store reviews and order tracking, one search for everything, and a weekly challenge. I applied the thirty techniques from the Persuasive Techniques course across the screens.",
        },
        src: { ar: "التطبيق التفاعلي ومستودعه على GitHub", en: "The interactive app and its GitHub repository" },
        limit: {
          ar: "المحتوى والأسعار والأماكن تجريبية، والنسخة الجديدة لم تُختبر مع مستخدمين بعد.",
          en: "Content, prices and places are sample data, and the new version has not been tested with users yet.",
        },
      },
    ],
    gaps: ["wraf_duration_and_semester", "wraf_uizard_screens", "wraf_fidelity_screens", "wraf_redesign_user_test", "wraf_survey_and_interview_results"],
  },

  vui: {
    lead: {
      ar: "مواصفة تصميم من 22 صفحة، ولم يُنفَّذ منها اختبار. المشروع جماعي، وأوضّح حصتي في كل خطوة.",
      en: "A 22-page design specification; none of it was tested. It was a team project, and each step shows my share.",
    },
    steps: [
      {
        h: { ar: "المشكلة والمنتجات وموقع التركيب", en: "Problem, products and deployment" },
        lvl: "early",
        did: {
          ar: "إطار المشكلة: خدمة السيارات في مكة المكرمة في موسمَي الحج والعمرة، والانتظار والأخطاء عند أخذ الطلب. حلّها المقترح مساعد صوتي على أجهزة الطلب بقائمة من 5 أصناف. هذه الأقسام لي كاملة، عدا التحديات التشغيلية (50%).",
          en: "The problem framing: the drive-thru in Makkah during Hajj and Umrah seasons, with waits and errors at order-taking. The proposed answer is a voice assistant on ordering kiosks with a five-item menu. These sections are fully mine, except operational challenges (50%).",
        },
        src: { ar: "المقدمة والمنتجات والتحديات التشغيلية وموقع التركيب في التقرير", en: "The report’s introduction, products, operational challenges and deployment sections" },
        limit: {
          ar: "المشكلة مفترضة: لا بيانات طوابير ولا مقابلات ولا ملاحظة ميدانية.",
          en: "The problem is a premise: no queue data, interviews or field observation.",
        },
      },
      {
        h: { ar: "قاعدة التأكيد", en: "The confirmation rule" },
        lvl: "early",
        did: {
          ar: "ثلاثة عوامل تحدد التأكيد الصريح أو الضمني: تعقيد المهمة، وسياق المستخدم، واحتمال الخطأ. الصريح يعيد الاختيار وينتظر «نعم»، والضمني يُقرّ بالإضافة ويمضي. القسم مشترك بيني وبين عضوة أخرى بالنصف.",
          en: "Three factors decide explicit or implicit confirmation: task complexity, user context and likelihood of error. Explicit reads the choice back and waits for a yes; implicit acknowledges the addition and moves on. A shared section, half mine.",
        },
        src: { ar: "قسم سيناريوهات التفاعل، التقرير ص 4–7", en: "Interaction scenarios section, report pp. 4–7" },
        limit: {
          ar: "قاعدة مكتوبة لم تُختبر مع سائقين.",
          en: "A written rule that was not tried with drivers.",
        },
      },
      {
        h: { ar: "إصلاح التعثر", en: "Repairing breakdowns" },
        lvl: "early",
        did: {
          ar: "الأمر المبهم يقابله سؤال بخيارين، وتغيير الطلب في منتصفه يُؤكَّد مع سعره. وفي قسمي عن التعرّف على الكلام: الإدخال غير الواضح يسأل عن التفصيل الناقص، وغير الصالح يعترف ويقترح المقصود المرجّح.",
          en: "A vague command gets a two-choice question, and a mid-order change is confirmed with its price. In my speech-recognition section, unclear input asks for the missing detail and invalid input admits the miss and proposes the likely intent.",
        },
        src: { ar: "التقرير ص 8–9 و18–19", en: "Report pp. 8–9 and 18–19" },
        limit: {
          ar: "التعريفات مكتوبة ولم تُختبر مع سائقين.",
          en: "The definitions are written and were not tested with drivers.",
        },
      },
      {
        h: { ar: "طبقة الكلام", en: "The speech layer" },
        lvl: "early",
        did: {
          ar: `اختيار محرك ${b("Google Cloud Speech-to-Text")}، وتحديد المفردات من «بدون بصل» إلى «تكرار الطلب»، وتفعيل المقاطعة، وثلاث مهلات: 1.5 ثانية لنهاية الكلام، و10 ثوانٍ قبل رسالة متابعة، و7 ثوانٍ لإبقاء المدخلات قصيرة. هذا القسم لي كاملًا.`,
          en: `Choosing ${b("Google Cloud Speech-to-Text")}, defining the vocabulary from “no onions” to “repeat order”, enabling barge-in, and three timeouts: 1.5 seconds for end of speech, 10 seconds before a follow-up prompt, and 7 seconds to keep inputs short. This section is entirely mine.`,
        },
        src: { ar: "قسم اختيار محرك التعرّف على الكلام، التقرير ص 16–19", en: "Speech-engine selection section, report pp. 16–19" },
        limit: {
          ar: "دقة المحرك ودعمه للعربية منقولان عن مزوّد الخدمة، ولم يقسهما المشروع. ويذكر التقرير تعديل المهلات «بحسب بيانات حقيقية» دون عرض بيانات.",
          en: "The engine’s accuracy and Arabic support are the vendor’s claims; the project did not measure them. The report says the timeouts are tuned on “real-time data” and shows no data.",
        },
      },
      {
        h: { ar: "سيناريوهان لإمكانية الوصول", en: "Two accessibility scenarios" },
        lvl: "early",
        did: {
          ar: "سائق ضعيف البصر يطلب التوجيه فيُقرأ الطلب بالصوت، وسائق محدود الحركة يُعرض عليه الصوت أو لمس ميسّر. قسم مشترك بالنصف.",
          en: "A driver with low vision asks for guidance and hears the order read back; a driver with limited mobility is offered voice or accessible touch. A shared section, half mine.",
        },
        src: { ar: "التقرير ص 10–11", en: "Report pp. 10–11" },
        limit: {
          ar: "يستبعد التقرير اللمس في قسم ثم يعتمد عليه في آخر، ويذكر دعم العربية بينما كل النصوص بالإنجليزية. التعارضات الأربعة معلنة في الصفحة.",
          en: "The report rules out touch in one section and relies on it in another, and cites Arabic support while every script is in English. The four tensions are stated openly on this page.",
        },
      },
      {
        h: { ar: "خطة اختبار «ساحر أوز»", en: "A Wizard-of-Oz test plan" },
        lvl: "planned",
        did: {
          ar: "ثلاثة أدوار (المستخدم والساحر والمراقب) ومثال واحد وأهداف مثل أن يمضي 90% من السيناريوهات دون التباس. الخطة من إعداد عضوة أخرى.",
          en: "Three roles (user, wizard, observer), one example and targets such as 90% of scenarios proceeding without confusion. The plan was prepared by another member.",
        },
        src: { ar: "قسم تخطيط اختبار الواجهة الصوتية، التقرير ص 20–21", en: "Voice-interface test planning section, report pp. 20–21" },
        limit: {
          ar: "لم تُنفَّذ: لا جلسات ولا مشاركين ولا نتائج، و90% هدف في الخطة لا نتيجة.",
          en: "Not run: no sessions, participants or results, and 90% is a target in the plan, not a result.",
        },
      },
    ],
    gaps: ["vui_term_and_duration", "vui_reflection", "vui_how_to_resolve_tensions_today", "vui_grade_or_instructor_feedback", "vui_user_research_outside_report"],
  },

  arcadea: {
    lead: {
      ar: "المشروع من شخصين. وفي كل خطوة ما عملته أنا وما عملته زميلتي.",
      en: "A two-person project. Each step shows what I did and what my teammate did.",
    },
    steps: [
      {
        h: { ar: "الفكرة والجمهور والحالات الثلاث", en: "The idea, the audience and the three statuses" },
        lvl: "early",
        did: {
          ar: "تطبيق لطلاب الجامعات وهواة الألعاب بأربع مهام: ترتيب الألعاب بحسب الحالة، والبحث، وتفاصيل اللعبة، وإحصاءات بسيطة. لكل لعبة حالة من ثلاث، ولكل حالة لون ثابت في التطبيق كله.",
          en: "An app for university students and casual gamers with four jobs: organise games by status, search, game details and simple statistics. Each game has one of three statuses, and each status keeps one colour across the app.",
        },
        src: { ar: "تقرير المرحلتين الثالثة والرابعة، ص 4 و7", en: "Stage 3 and 4 report, pp. 4 and 7" },
        limit: {
          ar: "لا أعرض هنا بحث المشكلة والمتطلبات والشخصية المستهدفة من المراحل السابقة.",
          en: "The problem research, requirements and persona from the earlier stages are not shown here.",
        },
      },
      {
        h: { ar: "نظام التصميم قبل أول شاشة", en: "The design system before the first screen" },
        lvl: "early",
        did: {
          ar: "قدت أساس نظام التصميم في Figma: أنماط الألوان والنصوص، والمكوّنات الأساسية من أزرار وحقول ورقائق وأشرطة تنقل وشارات حالة ووسوم. السمة داكنة فقط، ولون نيلي للإجراءات الأساسية، وخط Inter بثلاثة أوزان.",
          en: "I led the design-system foundation in Figma: colour and text styles, and the core components (buttons, inputs, chips, navigation bars, status pills and tags). The theme is dark only, with indigo for primary actions and Inter in three weights.",
        },
        src: { ar: "التقرير ص 6–7 و32", en: "Report pp. 6–7 and 32" },
        limit: {
          ar: "التطبيق بسمة داكنة فقط، ولم تُختبر سمة فاتحة.",
          en: "The app is dark-only; a light theme was not tested.",
        },
      },
      {
        h: { ar: "23 شاشة بثلاثة مسارات", en: "23 screens in three flows" },
        lvl: "early",
        did: {
          ar: "صمّمت وبنيت نموذجًا تفاعليًا لـ11 شاشة من 23: الترحيب وإنشاء الحساب وتسجيل الدخول والبحث ولوحة التصفية والإحصاءات والملف الشخصي وأربع شاشات تفاصيل، وربطت تفاعلات الدخول والبحث والتصفية والإحصاءات. صمّمت العضوة الأخرى الاثنتي عشرة الباقية.",
          en: "I designed and prototyped 11 of the 23 screens: Welcome, Sign Up, Log in, Search, the filter sheet, Statistics, Profile and four game-detail screens, and wired the authentication, search, filter and statistics interactions. My teammate designed the other 12.",
        },
        src: { ar: "التقرير ص 9 و31–33", en: "Report pp. 9 and 31–33" },
        limit: {
          ar: "الشاشات المعروضة إطارات Figma لا لقطات من التطبيق وهو يعمل.",
          en: "The screens shown are Figma frames, not captures of the running app.",
        },
      },
      {
        h: { ar: "البناء بـ Flutter", en: "The Flutter build" },
        lvl: "early",
        did: {
          ar: `إعادة بناء النموذج بـ${b("Flutter")} مع حزمة ${b("provider")} وبيانات في الذاكرة بلا خادم: 11 شاشة و11 عنصر واجهة ونحو 30 ملف ${b("Dart")}. نفّذت ست شاشات، وخمسة عناصر مشتركة، وAuthProvider، وملفات السمة الثلاثة. ونفّذت العضوة الأخرى المكتبة وإضافة اللعبة وتعديلها والتفاصيل وهيكل التنقل.`,
          en: `The prototype was rebuilt in ${b("Flutter")} with the ${b("provider")} package and in-memory data, no server: 11 screens, 11 widgets and about 30 ${b("Dart")} files. I built six screens, five shared widgets, the AuthProvider and the three theme files. My teammate built the library, add and edit game, details and the navigation shell.`,
        },
        src: { ar: "التقرير ص 35–39", en: "Report pp. 35–39" },
        limit: {
          ar: "التطبيق ببيانات محلية فقط، ولم يُنشر.",
          en: "The app holds local data only and was not released.",
        },
      },
      {
        h: { ar: "اختبار استخدام مع 5 مشاركين", en: "Usability test with 5 participants" },
        lvl: "tested",
        did: {
          ar: "عشر مهام بترتيب ثابت ثم مقياس SUS وثلاثة أسئلة مفتوحة، مع خمسة طلاب يلعبون ألعاب الفيديو. أتمّ الجميع المهام كلها، ومتوسط SUS 79.5، وخمسة أخطاء في المجموع، وست مشكلات بدرجة خطورة 1 أو 2 على مقياس نيلسن، ثلاث منها في شاشات صمّمتها.",
          en: "Ten tasks in a fixed order, then the SUS and three open questions, with five students who play video games. Everyone completed every task, mean SUS was 79.5, there were five errors in total, and six issues rated 1 or 2 on Nielsen’s scale, three of them on screens I designed.",
        },
        src: { ar: "التقرير ص 72–80", en: "Report pp. 72–80" },
        limit: {
          ar: "خمسة مشاركين، وبيئة منزلية غير رسمية عن بُعد رُصدت فيها الأخطاء «متى أمكن»، ونسخة تطوير على محاكٍ، وأهداف زمنية وضعها الفريق من تجربة معايرة. مجال الثقة 95% لـ SUS يمتد من نحو 73.5 إلى 85.5، محسوبًا من الدرجات الخمس.",
          en: "Five participants, an informal remote home setting where errors were observed “when possible”, a debug build on an emulator, and time targets set from a calibration run. The 95% confidence interval for SUS runs from about 73.5 to 85.5, computed from the five scores.",
        },
      },
      {
        h: { ar: "الإصلاحات المقترحة", en: "The proposed fixes" },
        lvl: "planned",
        did: {
          ar: "ستة إصلاحات مرتبة، أولها رسالة تأكيد بعد حفظ التعديل وتلميح الفواصل في حقل الوسوم، وطلبات المشاركين صارت قائمة ميزات مستقبلية.",
          en: "Six ranked fixes, led by a confirmation message after saving an edit and a comma hint in the tags field. Participants’ requests became a future feature list.",
        },
        src: { ar: "التقرير ص 79–80", en: "Report pp. 79–80" },
        limit: {
          ar: "لم يُنفَّذ أيٌّ منها بعد.",
          en: "None of them has been built yet.",
        },
      },
    ],
    gaps: ["arcadea_supervisor_name", "arcadea_semester_and_duration", "arcadea_problem_evidence_requirements_persona", "arcadea_running_app_captures", "arcadea_figma_exports", "arcadea_were_fixes_built"],
  },

  petcare: {
    lead: {
      ar: "المرحلة الأولى من مشروع جماعي.",
      en: "Phase 1 of a team project.",
    },
    steps: [
      {
        h: { ar: "W5H للمستخدمين", en: "A W5H for the users" },
        lvl: "early",
        did: {
          ar: "المستخدمون أصحاب كلاب وقطط يحجزون الطبيب البيطري ويشترون المستلزمات على الهاتف أو الجهاز اللوحي، في البيت أو خارجه.",
          en: "The users are dog and cat owners who book the vet and buy supplies on a phone or tablet, at home or away.",
        },
        src: { ar: "وثيقة المرحلة الأولى، مقرر التصميم الشامل 2024", en: "Phase 1 document, Inclusive Design course 2024" },
        limit: {
          ar: "تصف الوثيقة احتياجات ولا تذكر صعوبة قائمة، ولا طريقة بحث ولا مشاركين خلفها.",
          en: "It describes needs and names no existing difficulty, and shows no research method or participants behind it.",
        },
      },
      {
        h: { ar: "خريطة التعاطف", en: "An empathy map" },
        lvl: "early",
        did: {
          ar: "تتمحور حول «سارة» صاحبة قطة: طعام صحي ومتوازن، ومقارنة بالمكونات والتقييمات والأسعار، وتوصيل سريع في الوقت.",
          en: "It centres on “Sara”, a cat owner: healthy balanced food, comparing ingredients, ratings and prices, and fast on-time delivery.",
        },
        src: { ar: "الوثيقة نفسها", en: "The same document" },
        limit: {
          ar: "تغطي التسوق فقط، ولا يظهر فيها حجز الطبيب.",
          en: "It covers shopping only; vet booking does not appear on it.",
        },
      },
      {
        h: { ar: "أربعة رسومات يدوية", en: "Four hand-drawn sketches" },
        lvl: "early",
        did: {
          ar: "العروض والمتجر والحجز والسلة في إطار مشترك: ترويسة بجرس وشريط سفلي بثلاث أيقونات. الحجز بأربع قوائم (الطبيب والوقت واليوم والخدمة)، والسلة تنتهي بنموذج بيانات الدفع.",
          en: "Offers, store, booking and cart in a shared frame: a header with a bell and a bottom bar with three icons. Booking has four dropdowns (doctor, time, day, service) and the cart ends in a payment-details form.",
        },
        src: { ar: "الوثيقة نفسها", en: "The same document" },
        limit: {
          ar: "الصور الأصلية للرسومات غير معروضة هنا، ولا أداة مذكورة.",
          en: "The original images of the sketches are not shown here, and no tool is named.",
        },
      },
      {
        h: { ar: "أربع شاشات أولى", en: "Four first screens" },
        lvl: "early",
        did: {
          ar: "الأقسام نفسها في الرسومات، لكن التنقل انتقل من الشريط السفلي إلى أعلى الشاشة. السلة تنتهي عند «Checkout» دون نموذج الدفع المرسوم، والمتجر يشطب المنتجات المنتهية.",
          en: "The same four areas as in the sketches, but navigation moved from the bottom bar to the top of the screen. The cart ends at “Checkout” without the sketched payment form, and the store strikes through sold-out products.",
        },
        src: { ar: "الوثيقة نفسها", en: "The same document" },
        limit: {
          ar: "لا اختبار استخدام، ولا مرحلة لاحقة موثّقة.",
          en: "No usability test and no later phase is documented.",
        },
      },
    ],
    gaps: ["petcare_did_project_continue", "petcare_problem_statement", "petcare_research_method", "petcare_inclusive_design_goal", "petcare_tool_used", "petcare_my_contribution", "petcare_reflection"],
  },

  "nusuk-accessibility": {
    lead: {
      ar: "مراجعة آلية بثلاث أدوات، والأعداد كما تعرضها الأدوات.",
      en: "An automated review with three tools; the counts are as the tools report them.",
    },
    steps: [
      {
        h: { ar: "فحص بـ WAVE", en: "A scan with WAVE" },
        lvl: "tested",
        did: {
          ar: "44 خطأ بينها 30 زرًا فارغًا و5 روابط ARIA مفقودة، و85 حالة تباين منخفض بنسب تصل إلى 1:1، و58 ملاحظة في العناوين والقوائم، و104 ملاحظات متعلقة بـ ARIA.",
          en: "44 errors, including 30 empty buttons and 5 missing ARIA links, 85 low-contrast instances with ratios as low as 1:1, 58 heading and list issues, and 104 ARIA-related issues.",
        },
        src: { ar: "ملخص تدقيق إمكانية الوصول لموقع Nusuk، الأداة الأولى", en: "Nusuk accessibility audit summary, tool 1" },
        limit: {
          ar: "عدّ آلي لا اختبار مع أشخاص.",
          en: "An automated count, not a test with people.",
        },
      },
      {
        h: { ar: "فحص بـ Silktide", en: "A scan with Silktide" },
        lvl: "tested",
        did: {
          ar: "64 حالة تباين منخفض بنسب بين 2.15:1 و2.93:1، و32 حقلًا بلا تسمية، و5 مشكلات في العناصر التفاعلية، و5 روابط غير واضحة الغرض، وصورتان بلا نص بديل، ومعرّف ARIA واحد مفقود.",
          en: "64 low-contrast instances with ratios between 2.15:1 and 2.93:1, 32 fields without a label, 5 interactive-component issues, 5 links with unclear purpose, 2 images without alt text and 1 missing ARIA label ID.",
        },
        src: { ar: "الملخص نفسه، الأداة الثانية", en: "The same summary, tool 2" },
        limit: {
          ar: "عدّ آلي لا اختبار مع أشخاص.",
          en: "An automated count, not a test with people.",
        },
      },
      {
        h: { ar: "فحص بـ Accessibility Cloud Lite", en: "A check with Accessibility Cloud Lite" },
        lvl: "early",
        did: {
          ar: "خلص الفحص إلى عدم استيفاء WCAG 2.2 AA، في التنقل بلوحة المفاتيح وتوافق قارئ الشاشة وإدارة التركيز.",
          en: "It concluded the site falls short of WCAG 2.2 AA, in keyboard navigation, screen-reader compatibility and focus management.",
        },
        src: { ar: "الملخص نفسه، الأداة الثالثة", en: "The same summary, tool 3" },
        limit: {
          ar: "نتائج هذه الأداة وصفية بلا أعداد.",
          en: "This tool’s results are descriptive, without counts.",
        },
      },
      {
        h: { ar: "توصيات الإصلاح", en: "Fix recommendations" },
        lvl: "planned",
        did: {
          ar: "تسع توصيات: رفع التباين إلى 4.5:1، ونص بديل مفيد للصور، وتسميات ARIA صحيحة بلا أزرار أو روابط فارغة، وعناوين وقوائم أوضح مع معالجة الروابط المكررة، ثم خمس من الأداة الثالثة: ألوان وتباين وخطوط قابلة للتغيير، وتكبير دون فيضان النص، وتنقل بلوحة المفاتيح، وبالأوامر الصوتية، وبقارئ الشاشة.",
          en: "Nine recommendations: contrast to 4.5:1, useful alt text, correct ARIA labels with no empty buttons or links, clearer headings and lists with redundant links fixed, then five from tool 3: adjustable colours, contrast and fonts, zoom without text overflow, and navigation by keyboard, by speech recognition and with a screen reader.",
        },
        src: { ar: "قسم الحلول في الملخص نفسه", en: "The solutions section of the same summary" },
        limit: {
          ar: "توصيات لم تُطبَّق ولم يُعَد الفحص بعدها، ولم يُجرَ اختبار مع مستخدمي قارئ الشاشة.",
          en: "Recommendations that were not applied and not re-scanned afterwards, and no test with screen-reader users was run.",
        },
      },
    ],
    gaps: ["nusuk_audit_date", "nusuk_my_role", "nusuk_tool_screenshots", "nusuk_which_fixes_applied"],
  },

  "mental-health-platforms": {
    lead: {
      ar: "مشروع في مقرر تقييم قابلية الاستخدام يجمع طرقًا متعددة على ثلاث منصات. المشروع جماعي من خمسة أعضاء، وكنت المقيّمة الخامسة في التقييم الاستدلالي.",
      en: "A usability-evaluation course project that combines several methods across three platforms. The project was shared among five members, and I was evaluator 5 in the heuristic evaluation.",
    },
    steps: [
      {
        h: { ar: "اختيار المنصات وأهداف الاستخدام", en: "Choosing the platforms and usability goals" },
        lvl: "early",
        did: {
          ar: `ثلاث منصات: موقع ${b("Labayh")} (الحجز الفوري على سطح المكتب) وتطبيقا ${b("Tetamman")} و${b("Estenarh")} (حجز موعد). وُضعت لكل منصة أهداف من الكفاءة والفاعلية وسهولة التعلّم والرضا.`,
          en: `Three platforms: the ${b("Labayh")} website (immediate booking on desktop) and the ${b("Tetamman")} and ${b("Estenarh")} apps (appointment booking). Each platform got goals drawn from efficiency, effectiveness, learnability and satisfaction.`,
        },
        src: { ar: "المعمل الأول في التقرير", en: "Lab 1 of the report" },
        limit: {
          ar: "التقييم يخص مسار الحجز وحده في كل منصة.",
          en: "The evaluation covers the booking path only on each platform.",
        },
      },
      {
        h: { ar: "تقييم استدلالي بخمسة مقيّمين", en: "Heuristic evaluation by five evaluators" },
        lvl: "tested",
        did: {
          ar: "رُبطت كل مشكلة بمبدأ من مبادئ Nielsen ودرجة خطورة بين 1 و4. أبرز ما وُجد: شريط تقدّم يبدو زخرفيًا وغياب زر رجوع في Tetamman، وضعف التعافي من الخطأ وغياب المساعدة في Labayh، وضعف منع الخطأ وحرية التنقل بين الخطوات في Estenarh.",
          en: "Each issue was mapped to a Nielsen heuristic and a severity from 1 to 4. The main findings: a progress bar that looks decorative and no back button on Tetamman, weak error recovery and missing help on Labayh, and weak error prevention and freedom to move between steps on Estenarh.",
        },
        src: { ar: "المعمل الثاني، الأقسام 6–8", en: "Lab 2, sections 6–8" },
        limit: {
          ar: "تقييم خبراء لا مستخدمين. وأسماء المقيّمين مستبدلة بأرقام في التقرير.",
          en: "Expert judgement, not users. The report replaces evaluators’ names with numbers.",
        },
      },
      {
        h: { ar: "جولة معرفية مع خمسة مختصين", en: "A cognitive walkthrough with five specialists" },
        lvl: "tested",
        did: {
          ar: "مهمة واحدة (حجز موعد) وشخصية واحدة موحّدة لكل المنصات، بأربعة أسئلة عند كل خطوة، وأدوار تتبدّل بين الأعضاء الخمسة. حُكم على كل الخطوات في المنصات الثلاث بالنجاح، مع توصيات: خطوة تأكيد ظاهرة وزر «السابق» في Labayh، وشريط تقدّم بخطوات مسمّاة وحجز سريع في Tetamman، وتمييز الحقول الإلزامية ومساعدة سياقية في Estenarh.",
          en: "One task (book an appointment) and one shared persona across all platforms, four questions at each step, and roles rotating among the five members. Every step on all three platforms was judged a success, with recommendations: a visible confirmation step and a “Previous” button on Labayh, a labelled progress bar and quick booking on Tetamman, marked mandatory fields and contextual help on Estenarh.",
        },
        src: { ar: "التقرير، القسم 9", en: "Report, section 9" },
        limit: {
          ar: "أحكام أعضاء المشروع أنفسهم بوصفهم مختصين في التفاعل بين الإنسان والحاسب، وتخالف جزئيًا ما وجده التقييم الاستدلالي من مشكلات على المنصات نفسها.",
          en: "Judgements by the project members themselves as HCI specialists, and they partly disagree with the problems the heuristic evaluation found on the same platforms.",
        },
      },
      {
        h: { ar: "تقدير زمني بنموذج KLM/TLM", en: "A KLM/TLM time estimate" },
        lvl: "early",
        did: {
          ar: "مقارنة مسارات الحجز بعمليات لمس ونقر (مثل التصفية مقابل التصفح والحجز السريع في Tetamman). تتراوح المجاميع بين نحو ثانيتين وثلاث ثوانٍ.",
          en: "A comparison of booking routes by tap and click operators (for example filtering against browsing and quick booking on Tetamman). The totals run from about two to three seconds.",
        },
        src: { ar: "المعمل الرابع في التقرير", en: "Lab 4 of the report" },
        limit: {
          ar: "المجاميع تعدّ عمليات اللمس والتمرير فقط، فهي تقارن المسارات ببعضها ولا تتنبأ بزمن مهمة حقيقي.",
          en: "The totals count taps and swipes only, so they compare routes with each other and do not predict a real task time.",
        },
      },
      {
        h: { ar: "جلسات مع مستخدمين على المنصات الثلاث", en: "User sessions on all three platforms" },
        lvl: "tested",
        did: {
          ar: `خمسة مشاركين لكل منصة بطريقة التفكير بصوت عالٍ. ${b("Labayh")}: SUS 83، ونجح 5 من 5 في الحجز الفوري و5 من 5 في المقاييس النفسية، وتعثّر مشاركان من 5 في الفلاتر عند قراءة مقال. ${b("Estenarh")}: SUS 72، وصعوبة في إيجاد حقل البريد وفي الفلتر. ${b("Tetamman")}: SUS بمتوسط 87 بين 67.5 و100، وغموض في تأكيد الموعد وفي معنى درجات التقييم الذاتي.`,
          en: `Five participants per platform, using concurrent think-aloud. ${b("Labayh")}: SUS 83, 5 of 5 succeeded at immediate booking and 5 of 5 at the psychological assessments, and 2 of 5 struggled with filters when reading an article. ${b("Estenarh")}: SUS 72, with difficulty finding the email field and the filter. ${b("Tetamman")}: mean SUS 87, ranging from 67.5 to 100, with confusion about appointment confirmation and what the self-assessment scores mean.`,
        },
        src: { ar: "المعمل الخامس والسادس، التقرير ص 36–60", en: "Labs 5 and 6, report pp. 36–60" },
        limit: {
          ar: "خمسة مشاركين لكل منصة، وجلسات حضورية لمنصتين وعن بُعد عبر Zoom لثالثة، فالبروتوكول غير متطابق. وبيانات المشاركين الديموغرافية غير معروضة.",
          en: "Five participants per platform, in person on two and remote over Zoom on the third, so the protocol is not identical. Participants’ demographics are not shown.",
        },
      },
      {
        h: { ar: "تتبّع النظر على Labayh", en: "Eye tracking on Labayh" },
        lvl: "tested",
        did: {
          ar: "ثلاثة مشاركين بأداة RealEye عبر كاميرا الويب في مهمة الحجز الفوري. استغرق الوصول إلى زر الحجز وقتًا أطول من المتوقع، وتركّز النظر على الترويسة والتنقل، فاقترح التقرير زرًّا أوضح وتقليل التشتيت.",
          en: "Three participants using the RealEye webcam tool on the immediate-booking task. Reaching the booking button took longer than expected and gaze concentrated on the header and navigation, so the report suggested a more prominent button and fewer distractions.",
        },
        src: { ar: "المعمل السابع، التقرير ص 64–68", en: "Lab 7, report pp. 64–68" },
        limit: {
          ar: "ثلاثة مشاركين بكاميرا ويب، فالنتائج مؤشرات أولية لا أرقام دقيقة.",
          en: "Three participants on a webcam, so the results are early signals, not precise figures.",
        },
      },
      {
        h: { ar: "توصيات مرتّبة حسب الأولوية", en: "Prioritised recommendations" },
        lvl: "planned",
        did: {
          ar: "توحيد الفلاتر وتوضيح المصطلحات في Labayh، وشريط تقدّم بتسميات وزر رجوع وإعادة جدولة وإلغاء في Tetamman، وتحسين التأكيد وتوضيح نتائج المقاييس في Estenarh.",
          en: "Unify the filters and clarify terminology on Labayh; a labelled progress bar, a back button, rescheduling and cancellation on Tetamman; clearer confirmation and clearer assessment results on Estenarh.",
        },
        src: { ar: "الأقسام 8 و9 والمعمل الخامس والسادس", en: "Sections 8 and 9 and Labs 5 and 6" },
        limit: {
          ar: "توصيات لم تُطبَّق على المنصات، فلا قياس بعدها.",
          en: "Recommendations that were not applied to the platforms, so nothing was measured afterwards.",
        },
      },
    ],
    gaps: ["mhp_my_individual_contribution", "mhp_optimal_workshop_results", "mhp_screenshots", "mhp_reflection"],
  },

  "fairmont-training": {
    lead: {
      ar: "خمسة أشهر، من مارس إلى يوليو 2025، في قسم تجربة الضيوف والجودة. العمل تقني: تحليل بيانات الملاحظات، ورسم رحلة المستخدم، وتقييم الواجهة الرقمية بمعايير قابلية الاستخدام وإمكانية الوصول. بيانات الأنظمة الداخلية ونتائجها سرّية، فأعرض المنهجية لا البيانات.",
      en: "Five months, March to July 2025, in the Guest Experience and Quality department. The work was technical: analysing feedback data, mapping the user journey, and evaluating the digital interface for usability and accessibility. Internal system data and results are confidential, so I show the method, not the data.",
    },
    steps: [
      {
        h: { ar: "فهم الأنظمة ومسار البيانات", en: "Understanding the systems and data flow" },
        lvl: "early",
        did: {
          ar: "جلسات على نظام الطلبات الداخلية (Message Box) وكيف تُستقبل البلاغات وتُتابع، وعلى نظام إدارة الحجوزات (PMS) وعلاقته بمراحل الرحلة، ومراجعة تقارير الجودة السابقة.",
          en: "Sessions on the internal request system (Message Box) and how reports are received and followed up, on the property management system (PMS) and how it maps to journey stages, and a review of past quality reports.",
        },
        src: { ar: "التقرير الشهري، مارس", en: "Monthly report, March" },
        limit: { ar: "نظام الحجوزات حيّ ومربوط بالخادم مباشرة، فاقتصر العمل عليه على الفهم النظري.", en: "The booking system is live and wired straight to the server, so work on it stayed theoretical." },
      },
      {
        h: { ar: "تحليل بيانات الملاحظات", en: "Analysing feedback data" },
        lvl: "early",
        did: {
          ar: "منصة TrustYou تجمع مراجعات الضيوف من مواقع الحجز المختلفة. حلّلت عيّنة منها، واستخرجت مؤشرات أداء مثل سرعة الاستجابة وجودة الخدمة، وربطت كل مؤشر بأثره على التجربة.",
          en: "TrustYou gathers guest reviews from the different booking sites. I analysed a sample and extracted performance indicators such as response speed and service quality, linking each to its effect on the experience.",
        },
        src: { ar: "التقرير الشهري، أبريل", en: "Monthly report, April" },
        limit: { ar: "البيانات وأرقامها داخلية، فلا أعرضها.", en: "The data and its figures are internal, so I do not show them." },
      },
      {
        h: { ar: "ربط معايير الجودة بمبادئ تجربة المستخدم", en: "Linking quality standards to UX principles" },
        lvl: "early",
        did: {
          ar: "راجعت معايير الجودة المعتمدة وربطتها بمراحل الرحلة، ووجدت كثيرًا منها يتقاطع مع مبادئ تجربة المستخدم، مثل الاتساق ومنع الأخطاء.",
          en: "I reviewed the quality standards in use and linked them to the journey stages; many overlap with UX principles such as consistency and error prevention.",
        },
        src: { ar: "التقرير الشهري، أبريل", en: "Monthly report, April" },
        limit: { ar: "المعايير وثيقة داخلية لا تُنشر.", en: "The standards are an internal document and are not published." },
      },
      {
        h: { ar: "خريطة رحلة المستخدم", en: "User journey map" },
        lvl: "early",
        did: {
          ar: "رسمت رحلة المستخدم مع الموقع الرسمي للفندق على منصة <bdi>Beamra</bdi> لخرائط الرحلات: خمس مراحل رئيسية، ولكل مرحلة نقاط التماس والملاحظات المتكررة ونقاط القوة ومواضع التعثّر. اعتمدها المشرف أساسًا لمرحلة التقييم.",
          en: "I mapped the user journey through the hotel’s official website in Beamra, a journey-mapping platform: five main stages, each with its touchpoints, recurring feedback, strengths and friction points. The supervisor approved it as the basis for the evaluation phase.",
        },
        src: { ar: "التقريران الشهريان، أبريل ومايو", en: "Monthly reports, April and May" },
        limit: { ar: "لم تُختبر الخريطة مع ضيوف.", en: "The map was not tested with guests." },
      },
      {
        h: { ar: "اختيار منهج التقييم", en: "Choosing the evaluation method" },
        lvl: "early",
        did: {
          ar: "قارنت أدوات التقييم الآلية (<bdi>WAVE</bdi> و<bdi>Lighthouse</bdi>) بالطرق اليدوية (مراجعة WCAG والتقييم الاستدلالي)، وعرضت مزايا كل منها وحدوده. اختير منهجان: تقييم Nielsen الاستدلالي ومراجعة WCAG، بأربعة أهداف: قابلية الاستخدام، وإمكانية الوصول، والاتساق والجودة، والرضا.",
          en: "I compared automated tools (WAVE and Lighthouse) with manual methods (WCAG review and heuristic evaluation) and presented the strengths and limits of each. Two methods were chosen, Nielsen’s heuristics and a WCAG review, with four goals: usability, accessibility, consistency and quality, and satisfaction.",
        },
        src: { ar: "التقرير الشهري، مايو", en: "Monthly report, May" },
        limit: { ar: "اختيار المنهج قرار مشترك مع المشرف.", en: "The choice of method was made together with the supervisor." },
      },
      {
        h: { ar: "تقييم الواجهة وتقرير التوصيات", en: "Interface evaluation and recommendations" },
        lvl: "tested",
        did: {
          ar: "طبّقت التقييم على الصفحات الرئيسية للموقع، وسجّلت لكل ملاحظة: الصفحة، والمشكلة، والهدف المرتبط بها، والإصلاح المقترح وأولويته، وقارنت النتائج بمعايير الجودة. أكّد المشرف أن التوصيات قابلة للتنفيذ من الفريق التقني.",
          en: "I applied the evaluation to the site’s main pages and recorded, for each finding, the page, the issue, its goal and the proposed fix with its priority, then compared the results with the quality standards. The supervisor confirmed the recommendations were actionable by the technical team.",
        },
        src: { ar: "التقرير الشهري، يونيو", en: "Monthly report, June" },
        limit: { ar: "لا أعرض الملاحظات نفسها، ولم يُقس الأثر بعد التطبيق.", en: "I do not show the findings themselves, and no effect was measured after implementation." },
      },
      {
        h: { ar: "التقرير النهائي والعرض", en: "Final report and presentation" },
        lvl: "early",
        did: {
          ar: "جمعت الخريطة والتقييم والمقارنة بالمعايير في تقرير واحد مع توصيات مستقبلية، وعرضته، وعدّلته بعد ملاحظات المشرف، ثم سلّمته رسميًا.",
          en: "I combined the map, the evaluation and the standards comparison into one report with future recommendations, presented it, revised it after the supervisor’s feedback, and submitted it.",
        },
        src: { ar: "التقرير الشهري، يوليو", en: "Monthly report, July" },
        limit: { ar: "التقرير وثيقة داخلية لا تُنشر.", en: "The report is an internal document and is not published." },
      },
    ],
    gaps: ["fairmont_reflection"],
  },


  ittisaq: {
    lead: {
      ar: "تطبيق بنيتُه مع وكيل برمجة كتب الكود وفق قراراتي، ولم يُختبر بعد مع مستخدمين.",
      en: "An app I built with a coding agent that wrote the code to my decisions; it has not yet been tested with users.",
    },
    steps: [
      {
        h: { ar: "نسخة Flutter الأولى", en: "The first Flutter version" },
        lvl: "early",
        did: {
          ar: "بدأ التطبيق بنسخة Flutter/Dart، وما زالت على الفرع الرئيسي من المستودع.",
          en: "The app began as a Flutter/Dart version, which still lives on the repository’s main branch.",
        },
        src: { ar: "المستودع، الفرع الرئيسي", en: "The repository, main branch" },
        limit: { ar: "نسخة أولى سبقت النسخة الحالية.", en: "An early version that came before the current one." },
      },
      {
        h: { ar: "محرك قواعد يشرح كل اقتراح", en: "A rules engine that explains each suggestion" },
        lvl: "tested",
        did: {
          ar: "قواعد منفصلة عن الواجهة تبني خطة اليوم من الطاقة والوقت ومجالات الحياة، ولكل بند سبب بالعربي، والمدخل نفسه يعطي الخطة نفسها. 36 اختبارًا تثبّت قواعد المحرك.",
          en: "Rules separate from the UI build the day’s plan from energy, time and life areas, each item has a plain-language reason, and the same input gives the same plan. 36 tests pin the engine’s rules.",
        },
        src: { ar: "اختبارات المحرك في المستودع", en: "The engine’s tests in the repository" },
        limit: { ar: "الاختبارات تثبّت سلوك الكود، ولا تقيس هل تفيد الخطة شخصًا فعليًا.", en: "The tests pin the code’s behaviour; they do not measure whether the plan helps a real person." },
      },
      {
        h: { ar: "إعادة البناء كتطبيق ويب PWA", en: "The rebuild as a PWA web app" },
        lvl: "tested",
        did: {
          ar: `إعادة بناء بـ${b("React")} و${b("TypeScript")} و${b("Vite")}، تعمل دون اتصال وتُثبَّت كتطبيق: اليوم والعادات والمسار والمتعة والمال، وفاتح وداكن وتقليل الحركة. تمّت في يومين (23–24 أكتوبر 2026) بـ75 إيداعًا كتبها الوكيل. نتائج الفحص: 849 اختبارًا ناجحًا في 77 ملفًا، وفحص الأنواع بلا أخطاء.`,
          en: `A rebuild in ${b("React")}, ${b("TypeScript")} and ${b("Vite")} that works offline and installs as an app: today, habits, path, joy and money, light and dark and reduced motion. It took two days (23–24 October 2026) in 75 commits written by the agent. Checks: 849 tests passing in 77 files and a clean type check.`,
        },
        src: { ar: "المستودع، فرع react-app، وسجل التطوير فيه", en: "The repository, react-app branch, and its development history" },
        limit: { ar: "لا بيانات استخدام ولا مستخدمين ولا نتائج. أرقام الأداء المذكورة في المستودع تخصّ الهندسة فقط.", en: "No usage data, users or outcomes. The performance figures in the repository concern engineering only." },
      },
      {
        h: { ar: "الخصوصية على الجهاز", en: "Privacy on the device" },
        lvl: "early",
        did: {
          ar: "البيانات في IndexedDB على الجهاز بلا خادم ولا حسابات، وقفل اختياري بملفات شخصية ورمز استرداد، ونسخة احتياطية مشفّرة.",
          en: "Data lives in IndexedDB on the device with no server or accounts, plus an optional lock with profiles and a recovery code, and an encrypted backup.",
        },
        src: { ar: "المستودع ووثائقه", en: "The repository and its docs" },
        limit: { ar: "الوصف من كود المشروع ووثائقه، ولم يُجرَ عليه تدقيق أمني مستقل.", en: "Described from the project’s code and docs, with no independent security audit." },
      },
      {
        h: { ar: "إصلاح النشر", en: "Fixing the published build" },
        lvl: "planned",
        did: {
          ar: "النسخة المنشورة صفحة فارغة بسبب مسار الأساس في البناء. الإصلاح إعادة البناء بالمسار الصحيح وإعادة النشر.",
          en: "The published build shows a blank page because of the build’s base path. The fix is to rebuild with the right base path and republish.",
        },
        src: { ar: `فحص النسخة المنشورة بتاريخ ${b("2026-11-21")}`, en: "A check of the published build on 2026-11-21" },
        limit: { ar: "لم يُنفَّذ بعد، فلا عرض حي حاليًا.", en: "Not done yet, so there is no live demo right now." },
      },
      {
        h: { ar: "اسم «اتّساق» وتصميم جديد", en: "The “Ittisaq” name and a new design" },
        lvl: "planned",
        did: {
          ar: "الاسم داخل التطبيق ونسخة للجميع بأربعة تبويبات بتصميم جديد.",
          en: "The name inside the app, and a version for everyone with four tabs in a new design.",
        },
        src: { ar: "خطة المشروع", en: "The project plan" },
        limit: { ar: "مخطط له ولم يُبنَ بعد.", en: "Planned and not built yet." },
      },
    ],
    gaps: ["ittisaq_my_role_in_detail", "ittisaq_real_use_or_testing", "ittisaq_research_behind_action_library", "ittisaq_year_and_solo_or_team"],
  },

  "wejdan-studio": {
    lead: {
      ar: "أداة ويب منشورة، لم تُختبر بعد مع مستخدمين.",
      en: "A published web tool, not yet tested with users.",
    },
    steps: [
      {
        h: { ar: "نظام محتوى من 220 تصميمًا", en: "A content system of 220 designs" },
        lvl: "early",
        did: { ar: "11 فئة × 20 تصميمًا، على 40 نمط تكوين، بالعربي والإنجليزي وبالوضعين الفاتح والداكن، لمنشورات LinkedIn وX.", en: "11 categories × 20 designs on 40 layout archetypes, in Arabic and English and in light and dark, for LinkedIn and X posts." },
        src: { ar: "الموقع المنشور ومستودعه", en: "The published site and its repository" },
        limit: { ar: "لا يوجد قياس لاستخدام التصاميم فعليًا.", en: "There is no measurement of how the designs are actually used." },
      },
      {
        h: { ar: "الهوية على كل تصميم", en: "The identity on every design" },
        lvl: "early",
        did: { ar: "سلّم خطوط منفصل للعربي بارتفاعات أسطر أعلى وخصائص CSS منطقية. خط ثمانية لا يُضمَّن في الموقع، ويظهر فقط إن كان مثبّتًا على جهاز الزائر.", en: "A separate Arabic type ladder with taller line heights and logical CSS properties. The Thmanyah font is not shipped with the site and appears only if installed on the visitor’s device." },
        src: { ar: "الموقع ودليل الهوية فيه", en: "The site and its identity guide" },
        limit: { ar: "بنود في الدليل ما زالت قيد الاستكمال.", en: "Some guide items are still being completed." },
      },
      {
        h: { ar: "التحرير على التصميم نفسه", en: "Editing on the design itself" },
        lvl: "early",
        did: { ar: "نص خام فقط حتى لا يخرج منشور عن الهوية. النص يلائم مساحته تلقائيًا بتصغير الخط ثم تضييق المسافات ثم إخفاء السطر الثانوي، مع تنبيه لطيف. مستويان: محتوى الفئة يُطبَّق على تصاميمها العشرين، وتعديل التصميم يخصّه وحده.", en: "Plain text only, so no post leaves the identity. Text fits its space automatically by stepping the type down, then tightening spacing, then hiding a secondary line, with a gentle warning. Two levels: category content applies to its 20 designs, and a design-level edit applies to that design only." },
        src: { ar: "الموقع المنشور", en: "The published site" },
        limit: { ar: "سلوك مبنيّ ومُشاهَد في الموقع، لكن بلا اختبار مع مستخدمين.", en: "Behaviour built and observable on the site, but with no test with users." },
      },
      {
        h: { ar: "التصدير والنشر", en: "Export and publishing" },
        lvl: "early",
        did: { ar: "تصدير PNG بالحجم الكامل وPDF للكاروسيل، والموقع على GitHub Pages بلا تسجيل، والتعديلات تبقى في المتصفح.", en: "Full-size PNG export and PDF for carousels, hosted on GitHub Pages with no sign-in, and edits stay in the browser." },
        src: { ar: "الموقع المنشور", en: "The published site" },
        limit: { ar: "القوالب مصمّمة لمنصتين: LinkedIn وX.", en: "The templates are designed for two platforms: LinkedIn and X." },
      },
    ],
    gaps: ["studio_my_role_in_detail", "studio_year_and_solo_or_team", "studio_any_real_use_or_feedback", "studio_checks_run"],
  },

  masar: {
    lead: {
      ar: "موقع مذاكرة ينشر محتواه بحالته الصريحة: غير جاهز للنشر وغير معتمد.",
      en: "A study site that publishes its content with its honest status: not ready to publish and not approved.",
    },
    steps: [
      {
        h: { ar: "مسار من 16 أسبوعًا و48 درسًا", en: "A 16-week path of 48 lessons" },
        lvl: "early",
        did: { ar: "مسار مذاكرة للقيادة النظرية في السعودية مع بحث داخل الدروس.", en: "A study path for Saudi driving theory with search across lessons." },
        src: { ar: "الموقع المنشور", en: "The published site" },
        limit: { ar: "المحتوى كله موسوم «غير جاهز للنشر».", en: "All content is marked “not ready to publish”." },
      },
      {
        h: { ar: "أسئلة وتبرير ومراجعة", en: "Questions, rationale and review" },
        lvl: "early",
        did: { ar: "48 سؤال درس و36 سؤال مراجعة، مع تبرير فوري ومراجعة متباعدة واختبار تجريبي مؤقت يستأنف بعد إعادة التحميل.", en: "48 lesson questions and 36 review questions, with instant rationale, spaced review and a timed mock exam that resumes after reload." },
        src: { ar: "الموقع المنشور", en: "The published site" },
        limit: { ar: "كل سؤال موسوم «ليس سؤال اختبار رسمي»، والمحتوى غير معتمد من المرور.", en: "Every question is marked “not an official exam question”, and the content is not approved by the traffic authority." },
      },
      {
        h: { ar: "تسميات لا تبالغ", en: "Labels that do not overclaim" },
        lvl: "early",
        did: { ar: "مؤشر «ثبات أولي» صار «إجابات صحيحة متكررة» حتى لا يدّعي إتقانًا. والفيديو غير المتوفر لا يُحسب ضمن التقدّم، والنجوم اختيارية بلا خسارة عند الراحة.", en: "The indicator “initial consolidation” was renamed “repeated correct answers” so it does not claim mastery. A missing video does not count against progress, and the stars are optional with nothing lost on a rest day." },
        src: { ar: "الموقع المنشور", en: "The published site" },
        limit: { ar: "قرارات تصميم موصوفة في الموقع، لم تُختبر مع متعلّمين.", en: "Design decisions described on the site, not tested with learners." },
      },
      {
        h: { ar: "العمل على الجهاز ودون اتصال", en: "On the device and offline" },
        lvl: "tested",
        did: { ar: "التقدّم والملاحظات وملفات PDF الشخصية تبقى في المتصفح (IndexedDB)، والموقع يعمل دون اتصال ويُثبَّت كتطبيق. اختبار المتصفح الكامل ناجح ويشمل عيّنات تباين في الوضع الفاتح والتحميل دون اتصال.", en: "Progress, notes and personal PDFs stay in the browser (IndexedDB), and the site works offline and installs as an app. The full browser test passes, including light-mode contrast samples and offline loading." },
        src: { ar: "فحوص المشروع المسجّلة", en: "The project’s recorded checks" },
        limit: { ar: "اختبار آلي لا اختبار مع متعلّمين.", en: "An automated test, not a test with learners." },
      },
      {
        h: { ar: "فحص البيانات والمسارات", en: "Dataset and route checks" },
        lvl: "tested",
        did: { ar: "فحص البيانات 6 من 6، وفحص المسارات 28 من 28.", en: "Dataset check 6 of 6, smoke test 28 of 28." },
        src: { ar: "فحوص المشروع المسجّلة", en: "The project’s recorded checks" },
        limit: { ar: "تتحقق من سلامة البيانات والصفحات، لا من صحة المحتوى القانونية.", en: "They check the data and the pages are sound, not that the content is legally correct." },
      },
      {
        h: { ar: "ما بعد المسودة", en: "After the draft" },
        lvl: "planned",
        did: { ar: "تحقق قانوني من كل الدروس والأسئلة، واختبار استخدام مع 5 متعلمين مبتدئين على الأقل، ومزامنة سحابية (المخطط مكتوب ولم يُطبَّق).", en: "Legal verification of every lesson and question, a usability test with at least 5 beginner learners, and cloud sync (the schema is written, not applied)." },
        src: { ar: "خطة المشروع", en: "The project plan" },
        limit: { ar: "لم يبدأ أيٌّ منها.", en: "None has started." },
      },
    ],
    gaps: ["masar_my_role_in_detail", "masar_year_and_solo_or_team", "masar_any_real_use_or_feedback"],
  },
};
