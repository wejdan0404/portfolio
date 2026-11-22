// Generated from /gen/services_content.py (owner prompt 2026-11-22). Services and capabilities; no prices (D003).
// Strings may contain <bdi> and are rendered with set:html. Example slugs: a project slug, or "none".
type L = { ar: string; en: string };
export interface Service { id: string; t: L; s: L; who: L; problem: L; how: L[]; deliver: L[]; no: L; ex: { slug: string; t: L } | null }
export interface Capability { id: string; t: L; s: L; rows: { k: L; v: L }[]; link: { slug: string; t: L } | null }
export const SERVICES: Service[] = [
 {
  "id": "app-design",
  "t": {
   "ar": "تصميم موقع أو تطبيق",
   "en": "Website or app design"
  },
  "s": {
   "ar": "من فهم الهدف والجمهور إلى شاشات ونموذج تفاعلي وملاحظات تسليم للمطوّر.",
   "en": "From the goal and audience to screens, an interactive prototype and developer hand-off notes."
  },
  "who": {
   "ar": "أصحاب مشاريع وفرق تبدأ منتجًا رقميًا ولا تملك بعد تصورًا واضحًا لتجربته.",
   "en": "Owners and teams starting a digital product who don’t yet have a clear picture of its experience."
  },
  "problem": {
   "ar": "فكرة جاهزة لكن بلا ترتيب: وش يشوفه المستخدم أول، وكيف يكمل مهمته بدون ما يضيع.",
   "en": "The idea is there but not the order: what the user sees first and how they finish a task without getting lost."
  },
  "how": [
   {
    "ar": "نفهم الهدف والجمهور وما يحاول المستخدم إنجازه.",
    "en": "We pin down the goal, the audience and what the user is trying to do."
   },
   {
    "ar": "أنظّم المحتوى وتدفقات الاستخدام.",
    "en": "I structure the content and the user flows."
   },
   {
    "ar": "أصمم الشاشات بحالاتها: تحميل وخطأ ونجاح وعدم وجود بيانات.",
    "en": "I design the screens with their states: loading, error, success and no data."
   },
   {
    "ar": "نموذج تفاعلي نراجعه معًا.",
    "en": "An interactive prototype we review together."
   },
   {
    "ar": "ملاحظات تسليم تساعد المطوّر يكمل.",
    "en": "Hand-off notes so a developer can carry on."
   }
  ],
  "deliver": [
   {
    "ar": "تدفقات الاستخدام",
    "en": "User flows"
   },
   {
    "ar": "شاشات الويب أو الجوال بالعربي والإنجليزي",
    "en": "Web or mobile screens in Arabic and English"
   },
   {
    "ar": "حالات الواجهة",
    "en": "Interface states"
   },
   {
    "ar": "نموذج تفاعلي",
    "en": "An interactive prototype"
   },
   {
    "ar": "ملاحظات تسليم للمطوّر",
    "en": "Developer hand-off notes"
   }
  ],
  "no": {
   "ar": "النطاق الأساسي تصميم تجربة وواجهة (UX/UI). بناء الواجهة فعليًا وتشغيلها نطاق منفصل يُتفق عليه بعد تأكيد ما يلزم.",
   "en": "The core scope is UX/UI design. Building and running the interface is a separate scope, agreed once what it needs is confirmed."
  },
  "ex": {
   "slug": "rafiq",
   "t": {
    "ar": "سِراج: دراسة تصميم للجوال والساعة ببيانات تجريبية، لم تُختبر ميدانيًا.",
    "en": "Siraj: a phone and watch design study with demo data, not tested in the field."
   }
  }
 },
 {
  "id": "redesign",
  "t": {
   "ar": "تحسين أو إعادة تصميم تجربة قائمة",
   "en": "Improving or redesigning an existing experience"
  },
  "s": {
   "ar": "أبدأ بمراجعة الوضع الحالي، ثم أولويات واضحة، ثم تصميم ما نتفق عليه.",
   "en": "I start by reviewing what exists, then clear priorities, then I design what we agree on."
  },
  "who": {
   "ar": "منتج شغّال والمستخدمون يتعثرون فيه أو يتركون الخطوات في منتصفها.",
   "en": "A live product where users stumble or drop out halfway through."
  },
  "problem": {
   "ar": "الواجهة تعمل لكنها غير واضحة، والفريق ما يعرف من وين يبدأ التعديل.",
   "en": "The interface works but isn’t clear, and the team doesn’t know where to start fixing."
  },
  "how": [
   {
    "ar": "أراجع الوضع الحالي ومهام المستخدم.",
    "en": "I review the current state and the user’s tasks."
   },
   {
    "ar": "أحدد مشكلات الوضوح والتدفق.",
    "en": "I identify clarity and flow problems."
   },
   {
    "ar": "أقترح أولويات قابلة للتنفيذ.",
    "en": "I propose priorities that can be acted on."
   },
   {
    "ar": "أصمم التعديلات المتفق عليها.",
    "en": "I design the changes we agree on."
   }
  ],
  "deliver": [
   {
    "ar": "قائمة مشكلات مرتبة بالأولوية",
    "en": "A prioritised list of problems"
   },
   {
    "ar": "تصاميم التعديلات المتفق عليها",
    "en": "Designs for the agreed changes"
   },
   {
    "ar": "شرح سبب كل قرار",
    "en": "The reason behind each decision"
   }
  ],
  "no": {
   "ar": "لا وعود بنتائج تجارية مثل زيادة المبيعات. القياس بعد الإطلاق خارج النطاق ما لم نتفق عليه.",
   "en": "I don’t promise business results such as higher sales. Measuring after launch is out of scope unless agreed."
  },
  "ex": null
 },
 {
  "id": "ux-review",
  "t": {
   "ar": "مراجعة UX",
   "en": "UX review"
  },
  "s": {
   "ar": "رأي منظّم في مسار أو صفحات محددة، بملاحظات مرتبة حسب الأثر.",
   "en": "A structured opinion on a defined flow or set of pages, with findings ranked by impact."
  },
  "who": {
   "ar": "فريق يريد مراجعة قبل الإطلاق أو بعده، ويحتاج ملاحظات يقدر يعمل عليها.",
   "en": "A team that wants a review before or after launch and needs findings it can act on."
  },
  "problem": {
   "ar": "مشكلات استخدام خفية لا يلاحظها الفريق لأنه اعتاد المنتج.",
   "en": "Hidden usability problems the team no longer sees because it knows the product too well."
  },
  "how": [
   {
    "ar": "نتفق على مسار أو عدد صفحات محدد.",
    "en": "We agree on a specific flow or number of pages."
   },
   {
    "ar": "أراجع بالتقييم الإرشادي (نيلسن) ومعايير الوصول <bdi>WCAG</bdi>.",
    "en": "I review using heuristic evaluation (Nielsen) and <bdi>WCAG</bdi>."
   },
   {
    "ar": "أسجّل كل ملاحظة بموضعها وشدتها وأثرها.",
    "en": "I log each finding with where it is, how severe and what it affects."
   }
  ],
  "deliver": [
   {
    "ar": "ملاحظات بموضع المشكلة وشدتها وأثرها",
    "en": "Findings with location, severity and impact"
   },
   {
    "ar": "قائمة أولويات",
    "en": "A priority list"
   },
   {
    "ar": "توصيات",
    "en": "Recommendations"
   }
  ],
  "no": {
   "ar": "لا مراجعة لـ«كل شيء» دون نطاق محدد. المراجعة لا تشمل مستخدمين حقيقيين؛ هذا اختبار قابلية الاستخدام.",
   "en": "No promise to review “everything” without a scope. A review involves no real users; that is usability testing."
  },
  "ex": {
   "slug": "fairmont-training",
   "t": {
    "ar": "مراجعة تجربة ضيف (نيلسن و<bdi>WCAG</bdi>) ضمن تدريبي التعاوني في <bdi>Fairmont</bdi>. تقييم وتحليل بلا اختبار مع مستخدمين.",
    "en": "A guest-experience review (Nielsen and <bdi>WCAG</bdi>) in my co-op training at <bdi>Fairmont</bdi>. Evaluation and analysis, no user testing."
   }
  }
 },
 {
  "id": "usability-test",
  "t": {
   "ar": "اختبار قابلية الاستخدام",
   "en": "Usability testing"
  },
  "s": {
   "ar": "أسئلة ومهام محددة، ونتائج تُعرض بحجم العينة وحدودها.",
   "en": "Defined questions and tasks, with results shown alongside sample size and limits."
  },
  "who": {
   "ar": "فريق عنده نموذج أو منتج ويريد يشوف وين يتعثر المستخدم فعليًا.",
   "en": "A team with a prototype or product that wants to see where users actually struggle."
  },
  "problem": {
   "ar": "آراء الفريق تختلف ولا يوجد دليل من استخدام فعلي.",
   "en": "Opinions inside the team differ and there is no evidence from real use."
  },
  "how": [
   {
    "ar": "نحدد أسئلة الاختبار والمهام وطريقة التوثيق.",
    "en": "We set the test questions, the tasks and how they’re recorded."
   },
   {
    "ar": "ننفذ الجلسات.",
    "en": "We run the sessions."
   },
   {
    "ar": "أفصل الملاحظة عن التفسير، وأرتب النتائج حسب الأثر.",
    "en": "I separate observation from interpretation and rank findings by impact."
   }
  ],
  "deliver": [
   {
    "ar": "الأسئلة والمهام وطريقة التنفيذ",
    "en": "Questions, tasks and method"
   },
   {
    "ar": "النتائج مع حجم العينة وحدودها",
    "en": "Findings with sample size and limits"
   },
   {
    "ar": "أولويات للعمل",
    "en": "Priorities for action"
   }
  ],
  "no": {
   "ar": "لا أرقام مشاركين ولا نتائج قبل الاتفاق والتنفيذ، ولا نتيجة موعودة مسبقًا.",
   "en": "I don’t state participant numbers or results before they are agreed and done, and I promise no result in advance."
  },
  "ex": {
   "slug": "none",
   "t": {
    "ar": "لا يوجد بين الأعمال المعروضة اختبار منشور مع مستخدمين بعد، لذلك لا يوجد مثال هنا.",
    "en": "None of the work shown has a published test with users yet, so there is no example here."
   }
  }
 },
 {
  "id": "prototype",
  "t": {
   "ar": "نموذج تفاعلي",
   "en": "Interactive prototype"
  },
  "s": {
   "ar": "تعرض فكرتك أو تختبر تدفقًا قبل البناء.",
   "en": "Show your idea or try a flow before building."
  },
  "who": {
   "ar": "من يريد عرض فكرة لشريك أو مستثمر أو مطوّر، أو تجربة تدفق قبل ما يصرف على البناء.",
   "en": "Anyone who wants to show an idea to a partner, investor or developer, or try a flow before paying to build."
  },
  "problem": {
   "ar": "صعب شرح الفكرة بالكلام أو بصور ثابتة.",
   "en": "The idea is hard to explain in words or static images."
  },
  "how": [
   {
    "ar": "نحدد المسار الأهم في الفكرة.",
    "en": "We pick the most important path in the idea."
   },
   {
    "ar": "أبني الشاشات وأربط الخطوات.",
    "en": "I build the screens and link the steps."
   },
   {
    "ar": "نراجعه معًا ونعدّل.",
    "en": "We review it together and adjust."
   }
  ],
  "deliver": [
   {
    "ar": "نموذج في <bdi>Figma</bdi> يربط الخطوات المتفق عليها",
    "en": "A <bdi>Figma</bdi> prototype linking the agreed steps"
   },
   {
    "ar": "توضيح ما يعمل داخله وما هو تمثيل بصري فقط",
    "en": "A note on what works inside it and what is only a visual stand-in"
   }
  ],
  "no": {
   "ar": "النموذج ليس منتجًا مكتملًا، وليس مرتبطًا بخدمة أو بيانات حقيقية.",
   "en": "A prototype is not a finished product and isn’t connected to a real service or real data."
  },
  "ex": {
   "slug": "rafiq",
   "t": {
    "ar": "سِراج: نموذج في <bdi>Figma</bdi> ببيانات تجريبية.",
    "en": "Siraj: a <bdi>Figma</bdi> prototype with demo data."
   }
  }
 },
 {
  "id": "design-system",
  "t": {
   "ar": "نظام تصميم",
   "en": "Design system"
  },
  "s": {
   "ar": "ألوان ومكونات وقواعد تجعل الواجهات متناسقة وأسهل على المطوّر.",
   "en": "Colour, components and rules that keep interfaces consistent and easier for developers."
  },
  "who": {
   "ar": "منتج فيه واجهات ومكونات متكررة تختلف في الشكل من شاشة لأخرى.",
   "en": "A product with repeated interfaces and components that look different from screen to screen."
  },
  "problem": {
   "ar": "كل شاشة تُصمَّم من جديد، والتسليم للمطوّر يتعب.",
   "en": "Every screen is designed from scratch and hand-off is painful."
  },
  "how": [
   {
    "ar": "أراجع الواجهات الحالية.",
    "en": "I review the existing interfaces."
   },
   {
    "ar": "أنظّم المتغيرات والمكونات وحالاتها.",
    "en": "I organise the variables, the components and their states."
   },
   {
    "ar": "أوثّق الاستخدام لمن سيكمل.",
    "en": "I document use for whoever carries on."
   }
  ],
  "deliver": [
   {
    "ar": "ألوان وخطوط ومسافات وحواف كمتغيرات",
    "en": "Colour, type, spacing and radius as variables"
   },
   {
    "ar": "مكونات بحالاتها ونسخها",
    "en": "Components with their states and variants"
   },
   {
    "ar": "دعم العربية والإنجليزية",
    "en": "Arabic and English support"
   },
   {
    "ar": "توثيق الاستخدام والتسليم",
    "en": "Usage and hand-off documentation"
   }
  ],
  "no": {
   "ar": "النطاق يختلف بحسب حجم المنتج وحالته. لا يشمل كتابة الشيفرة.",
   "en": "The scope depends on the size and state of the product. It doesn’t include writing code."
  },
  "ex": {
   "slug": "wejdan-studio",
   "t": {
    "ar": "<bdi>Wejdan Studio</bdi>: واجهة ويب بقواعد تصميم موحدة بالعربي والإنجليزي.",
    "en": "<bdi>Wejdan Studio</bdi>: a web interface with shared design rules in Arabic and English."
   }
  }
 },
 {
  "id": "portfolio-site",
  "t": {
   "ar": "موقع شخصي أو ملف أعمال",
   "en": "Personal site or portfolio"
  },
  "s": {
   "ar": "عرض خبرتك بترتيب يفهمه الزائر، بالعربي والإنجليزي وعلى الجوال.",
   "en": "Present your experience in an order a visitor can follow, in Arabic and English, on mobile."
  },
  "who": {
   "ar": "مستقلون وطلاب وأصحاب مشاريع يريدون عرض أعمالهم بشكل مفهوم.",
   "en": "Freelancers, students and founders who want their work shown clearly."
  },
  "problem": {
   "ar": "أعمال جيدة لكن عرضها مبعثر ولا يوضح من أنت وماذا تقدّم.",
   "en": "Good work, scattered presentation that doesn’t say who you are or what you offer."
  },
  "how": [
   {
    "ar": "أرتّب المحتوى وقصة الأعمال.",
    "en": "I order the content and the story of the work."
   },
   {
    "ar": "أحدد بنية الصفحات.",
    "en": "I define the page structure."
   },
   {
    "ar": "أصمم الصفحات بالعربية والإنجليزية ونسخة الجوال.",
    "en": "I design the pages in Arabic and English with a mobile version."
   },
   {
    "ar": "أربط روابط الأعمال.",
    "en": "I link the work."
   }
  ],
  "deliver": [
   {
    "ar": "ترتيب المحتوى وبنية الصفحات",
    "en": "Content order and page structure"
   },
   {
    "ar": "تصميم الصفحات عربي وإنجليزي",
    "en": "Page designs in Arabic and English"
   },
   {
    "ar": "نسخة الجوال",
    "en": "A mobile version"
   },
   {
    "ar": "روابط الأعمال",
    "en": "Links to the work"
   }
  ],
  "no": {
   "ar": "التنفيذ الفعلي (برمجة ونشر) غير مشمول افتراضيًا، ويُتفق عليه كنطاق مستقل بعد تأكيد ما يلزم.",
   "en": "Actual implementation (coding and publishing) isn’t included by default; it is agreed as a separate scope once what it needs is confirmed."
  },
  "ex": null
 }
];
export const SERVICES_START: L = {"ar": "التواصل بالبريد: وصف للمنتج والجمهور وأي مواعيد، وأرد بما أحتاجه لتحديد النطاق.", "en": "Start by email: a description of the product, the audience and any dates, and I’ll reply with what I need to define the scope."};
export const CAPABILITIES: Capability[] = [
 {
  "id": "problem",
  "t": {
   "ar": "فهم المشكلة والمستخدم",
   "en": "Understanding the problem and the user"
  },
  "s": {
   "ar": "أبدأ من سؤال المنتج والمستخدم قبل الشاشات.",
   "en": "I start from the product and user question before the screens."
  },
  "rows": [
   {
    "k": {
     "ar": "ما أحدده",
     "en": "What I pin down"
    },
    "v": {
     "ar": "من المستخدم وما يحاول إنجازه، وأين يتعثر أو يتردد، وما المعلومات التي يحتاجها ليقرر، وما القيود على الحل.",
     "en": "Who the user is and what they’re trying to do, where they struggle or hesitate, what they need to decide, and what limits the solution."
    }
   },
   {
    "k": {
     "ar": "كيف",
     "en": "How"
    },
    "v": {
     "ar": "مراجعة تجربة قائمة، تحليل مهام، مقابلات، اختبار قابلية استخدام أو مراجعة إرشادية، بحسب المشروع.",
     "en": "Reviewing an existing experience, task analysis, interviews, usability testing or heuristic review, depending on the project."
    }
   },
   {
    "k": {
     "ar": "ما نُفِّذ فعلًا",
     "en": "What I have actually done"
    },
    "v": {
     "ar": "مراجعة إرشادية وتحليل لتقييمات ضيوف في تدريبي التعاوني في <bdi>Fairmont</bdi>. لا يوجد في أعمالي بحث ميداني أو اختبار منشور مع مستخدمين.",
     "en": "A heuristic review and an analysis of guest reviews in my co-op training at <bdi>Fairmont</bdi>. My work has no published field research or test with users."
    }
   }
  ],
  "link": {
   "slug": "fairmont-training",
   "t": {
    "ar": "دراسة حالة Fairmont",
    "en": "Read the Fairmont case study"
   }
  }
 },
 {
  "id": "ia",
  "t": {
   "ar": "هندسة المعلومات وتدفقات الاستخدام",
   "en": "Information architecture and user flows"
  },
  "s": {
   "ar": "أرتّب المحتوى والوظائف في مسار مفهوم.",
   "en": "I arrange content and functions into a path people can follow."
  },
  "rows": [
   {
    "k": {
     "ar": "ما أعمل عليه",
     "en": "What I work on"
    },
    "v": {
     "ar": "بنية الأقسام، وتدفق المهمة من البداية للنهاية، وحالات المستخدم المختلفة، والخطأ والانتظار وغياب البيانات، والتراجع وتأكيد الإجراءات المهمة.",
     "en": "Section structure, the task from start to finish, the different user states, errors, waiting and missing data, and undo and confirmation for important actions."
    }
   },
   {
    "k": {
     "ar": "في أعمالي",
     "en": "In my work"
    },
    "v": {
     "ar": "<bdi>Ittisaq</bdi>: يوم يُرتَّب بقواعد واضحة وسبب لكل اقتراح. سِراج: شاشتان للحاج والقائد ولحظة «الموقع غير متاح» مع حالة الساعة.",
     "en": "<bdi>Ittisaq</bdi>: a day arranged by clear rules with a reason for each suggestion. Siraj: pilgrim and leader screens and the “location unavailable” moment with the watch’s state."
    }
   }
  ],
  "link": {
   "slug": "ittisaq",
   "t": {
    "ar": "دراسة حالة اتّساق",
    "en": "Read the Ittisaq case study"
   }
  }
 },
 {
  "id": "uxui",
  "t": {
   "ar": "تصميم UX/UI للويب والجوال",
   "en": "UX/UI design for web and mobile"
  },
  "s": {
   "ar": "شاشات بحالاتها وتفاعلاتها، لا شكلًا ثابتًا فقط.",
   "en": "Screens with their states and interactions, not a static look alone."
  },
  "rows": [
   {
    "k": {
     "ar": "ما أهتم به",
     "en": "What I care about"
    },
    "v": {
     "ar": "التسلسل البصري ووضوح المعلومات، والحالات والتفاعلات، والتجاوب مع أحجام الشاشات، والعربية وRTL والإنجليزية وLTR من بداية التصميم، وحالات التحميل والخطأ والنجاح وعدم وجود بيانات، والوصول بقدر ما يسمح به نطاق المشروع.",
     "en": "Visual hierarchy and clarity, states and interactions, responsive layouts, Arabic/RTL and English/LTR from the start, loading, error, success and empty states, and accessibility as far as the project’s scope allows."
    }
   },
   {
    "k": {
     "ar": "في أعمالي",
     "en": "In my work"
    },
    "v": {
     "ar": "سِراج: تصميم للجوال والساعة في <bdi>Figma</bdi>. <bdi>Wejdan Studio</bdi>: واجهة ويب بالعربي والإنجليزي. لا أدّعي شهادة وصول أو إتقانًا موثقًا.",
     "en": "Siraj: phone and watch design in <bdi>Figma</bdi>. <bdi>Wejdan Studio</bdi>: a web interface in Arabic and English. I claim no accessibility certification and no documented mastery."
    }
   }
  ],
  "link": {
   "slug": "wejdan-studio",
   "t": {
    "ar": "دراسة حالة Wejdan Studio",
    "en": "Read the Wejdan Studio case study"
   }
  }
 },
 {
  "id": "proto",
  "t": {
   "ar": "النماذج الأولية والتفاعل",
   "en": "Prototypes and interaction"
  },
  "s": {
   "ar": "أحوّل الفكرة إلى نموذج يُشرح ويُجرَّب.",
   "en": "I turn an idea into something that can be explained and tried."
  },
  "rows": [
   {
    "k": {
     "ar": "ثلاثة مستويات لا أخلط بينها",
     "en": "Three levels I keep apart"
    },
    "v": {
     "ar": "نموذج بصري يوضح شكل الشاشات، ونموذج تفاعلي يربط بعض الخطوات، ومنتج مبني يعمل فعلًا.",
     "en": "A visual model showing the screens, an interactive prototype linking some steps, and a built product that actually works."
    }
   },
   {
    "k": {
     "ar": "في أعمالي",
     "en": "In my work"
    },
    "v": {
     "ar": "سِراج نموذج في <bdi>Figma</bdi> ببيانات تجريبية وليس منتجًا مكتملًا. <bdi>Ittisaq</bdi> و<bdi>Masar</bdi> منتجان مبنيان.",
     "en": "Siraj is a <bdi>Figma</bdi> prototype with demo data, not a finished product. <bdi>Ittisaq</bdi> and <bdi>Masar</bdi> are built products."
    }
   }
  ],
  "link": {
   "slug": "rafiq",
   "t": {
    "ar": "دراسة حالة سِراج",
    "en": "Read the Siraj case study"
   }
  }
 },
 {
  "id": "ds",
  "t": {
   "ar": "أنظمة التصميم",
   "en": "Design systems"
  },
  "s": {
   "ar": "ألوان ومكونات وقواعد تجعل التصميم متناسقًا وأسهل للتطوير.",
   "en": "Colour, components and rules that make a design consistent and easier to build."
  },
  "rows": [
   {
    "k": {
     "ar": "ما قد يدخل في العمل",
     "en": "What can be part of the work"
    },
    "v": {
     "ar": "الألوان الأساسية والدلالية، والخطوط ومستويات النص، والمسافات والأحجام والحواف، والمكونات وحالاتها ونسخها، ودعم العربية والإنجليزية، وتوثيق الاستخدام والتسليم.",
     "en": "Core and semantic colour, type and text levels, spacing, sizes and radius, components with their states and variants, Arabic and English support, usage and hand-off documentation."
    }
   },
   {
    "k": {
     "ar": "في أعمالي",
     "en": "In my work"
    },
    "v": {
     "ar": "ملف سِراج في <bdi>Figma</bdi> فيه صفحة نظام تصميم، و<bdi>Wejdan Studio</bdi> يعمل بقواعد تصميم موحدة. لا أصف نظامًا بأنه مكتمل قبل مراجعة ملفه ومكوناته.",
     "en": "The Siraj <bdi>Figma</bdi> file has a design-system page, and <bdi>Wejdan Studio</bdi> runs on shared design rules. I don’t call a system complete before its file and components have been reviewed."
    }
   }
  ],
  "link": null
 },
 {
  "id": "eval",
  "t": {
   "ar": "تقييم التجربة والبحث",
   "en": "Experience evaluation and research"
  },
  "s": {
   "ar": "مراجعة ومقارنة وتحليل، مع بيان حدود كل نتيجة.",
   "en": "Review, comparison and analysis, with the limits of each result stated."
  },
  "rows": [
   {
    "k": {
     "ar": "قد تشمل",
     "en": "Can include"
    },
    "v": {
     "ar": "مراجعة UX إرشادية لتجربة موجودة، واختبار قابلية الاستخدام، ومقابلات شبه منظمة، وتحليل ملاحظات المستخدمين، ومقارنة تجارب منافسة، وتلخيص النتائج حسب الأثر.",
     "en": "A heuristic UX review of an existing experience, usability testing, semi-structured interviews, analysis of user feedback, competitor comparison and impact-ranked findings."
    }
   },
   {
    "k": {
     "ar": "ما يستلمه العميل",
     "en": "What the client receives"
    },
    "v": {
     "ar": "منهج العمل، والمهام أو الأسئلة، والنتائج، والأولويات، وحدود العينة. لا وعود بعدد مشاركين ولا بنتائج مسبقة، ولا تُعرض نتيجة <bdi>SUS</bdi> إلا بعد التحقق من مصدرها وعينتها.",
     "en": "The method, the tasks or questions, the findings, the priorities and the sample’s limits. I promise no participant count or result in advance, and I show a <bdi>SUS</bdi> score only after checking its source and sample."
    }
   }
  ],
  "link": {
   "slug": "fairmont-training",
   "t": {
    "ar": "دراسة حالة Fairmont",
    "en": "Read the Fairmont case study"
   }
  }
 },
 {
  "id": "tech",
  "t": {
   "ar": "النماذج التقنية والتعاون مع التطوير",
   "en": "Technical prototypes and working with developers"
  },
  "s": {
   "ar": "أنفّذ نموذجًا وأوثّق بحيث يكمل المطوّر.",
   "en": "I build a prototype and document it so a developer can continue."
  },
  "rows": [
   {
    "k": {
     "ar": "أميّز بين ثلاثة مستويات",
     "en": "Three levels I keep apart"
    },
    "v": {
     "ar": "أداة استخدمتها في مشروع، وتقنية أستطيع تنفيذ نموذج بها، وتنفيذ إنتاجي لعميل. لا أساوي بينها، ولا أصف نفسي مطوّرة متخصصة في تقنية لا يدعمها عملي.",
     "en": "A tool I used on a project, a technology I can build a prototype with, and production work for a client. I don’t treat them as equal, and I don’t call myself a specialist developer in a technology my work doesn’t support."
    }
   },
   {
    "k": {
     "ar": "ما ظهر في عملي",
     "en": "What has shown up in my work"
    },
    "v": {
     "ar": "<bdi>Figma</bdi> و<bdi>FigJam</bdi> و<bdi>Framer</bdi> و<bdi>VS Code</bdi> و<bdi>GitHub</bdi> و<bdi>Flutter</bdi> و<bdi>Firebase</bdi> و<bdi>HTML</bdi> و<bdi>CSS</bdi> و<bdi>JavaScript</bdi> و<bdi>React</bdi> و<bdi>TypeScript</bdi> و<bdi>Python</bdi> و<bdi>PWA</bdi> و<bdi>IndexedDB</bdi>.",
     "en": "<bdi>Figma</bdi>, <bdi>FigJam</bdi>, <bdi>Framer</bdi>, <bdi>VS Code</bdi>, <bdi>GitHub</bdi>, <bdi>Flutter</bdi>, <bdi>Firebase</bdi>, <bdi>HTML</bdi>, <bdi>CSS</bdi>, <bdi>JavaScript</bdi>, <bdi>React</bdi>, <bdi>TypeScript</bdi>, <bdi>Python</bdi>, <bdi>PWA</bdi>, <bdi>IndexedDB</bdi>."
    }
   }
  ],
  "link": null
 }
];
