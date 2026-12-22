// Copy for the About page («عني»). Every fact here is already stated elsewhere on the site
// (about.ts, academic.ts, archive.ts, featured.ts, services.ts) or was confirmed by the owner for this page.
// Dates, GPA and the graduation date are the site's own; nothing is added.
import type { Locale } from "../lib/i18n";
type L = Record<Locale, string>;

export const HERO = {
  h1a: { ar: "أنا وجدان.", en: "I’m Wejdan." } as L,
  h1b: { ar: "مصممة وباحثة تجربة مستخدم.", en: "A designer and UX researcher." } as L,
  lede: {
    ar: "أهتم بتصميم واجهات وتجارب المستخدم، وأبحاث تجربة المستخدم، وتصميم المنتجات، والتفاعل بين الإنسان والذكاء الاصطناعي، وتجربة العميل (<bdi>CX</bdi>). وأحب أن تبدأ التجربة بفهم الإنسان قبل تصميم الواجهة.",
    en: "I care about interface and user-experience design, UX research, product design, human–AI interaction and customer experience (<bdi>CX</bdi>). I like an experience to start with understanding people, before the interface is designed.",
  } as L,
  chapters: { ar: "محطات الصفحة", en: "On this page" } as L,
  card: { ar: "نبذة عني", en: "About" } as L,
  facts: {
    ar: [["الجامعة", "جامعة أم القرى"], ["التخصص", "تفاعل الإنسان مع الحاسب"], ["التخرّج", "28 يونيو 2026"], ["المعدل", "3.59 من 4.00 · ممتاز مع مرتبة الشرف الثانية"]],
    en: [["University", "Umm Al-Qura University"], ["Degree", "Human-Computer Interaction (HCI)"], ["Graduated", "28 June 2026"], ["GPA", "3.59/4.00 · Excellent, Second Honors"]],
  } as Record<Locale, string[][]>,
};

export const THINK = {
  title: { ar: "كيف أفكر.", en: "How I think." } as L,
  nav: { ar: "المبادئ", en: "Principles" } as L,
  of: { ar: "من", en: "of" } as L,
  items: [
    { t: { ar: "البحث يوجّه التصميم", en: "Research guides design" },
      d: { ar: "أربط القرارات بنتائج البحث، وأوضح إذا ما توفر دليل.", en: "I tie decisions to research findings, and say so when there is no evidence." },
      x: { ar: "أستخدم البحث والاختبار لتوجيه قرارات التصميم، ومع مستخدمين حقيقيين متى ما أمكن. أختار الأسلوب المناسب للسؤال، وأوثّق القرارات ليتمكّن الفريق من البناء عليها.", en: "I use research and testing to guide design decisions, with real users whenever I can. I choose the method to fit the question and document decisions so the team can build on them." } },
    { t: { ar: "العربي بنفس الدقة", en: "Arabic held to the same standard" },
      d: { ar: "أراعي اتجاه الكتابة من البداية، لا كخطوة أضيفها في النهاية.", en: "I plan for right-to-left from the first component, not as a step added at the end." },
      x: { ar: "أصمم بالعربي والإنجليزي من البداية، وأراعي اتجاه الكتابة في كل مكوّن.", en: "I design in Arabic and English from the start, and account for the writing direction in every component." } },
    { t: { ar: "الأنظمة قبل الشاشات", en: "Systems before screens" },
      d: { ar: "أرتّب الألوان والخطوط والمكوّنات أولًا، لتكون الشاشات متناسقة وسهلة التطوير.", en: "I set colours, type and components first, so the screens stay consistent and easy to develop." } },
    { t: { ar: "الزينة لخدمة الوضوح", en: "Decoration serves clarity" },
      d: { ar: "كل عنصر في الواجهة لازم يساعد على وضوح الفكرة.", en: "Every element in the interface has to help the idea come across." } },
  ],
};

export const DO = {
  title: { ar: "وش أسوي.", en: "What I do." } as L,
  intro: {
    ar: "بحث تجربة المستخدم، تصميم الواجهات والنماذج الأولية، أنظمة التصميم، وتطوير الواجهات.",
    en: "UX research, interface and prototype design, design systems, and front-end development.",
  } as L,
  prev: { ar: "القدرة السابقة", en: "Previous capability" } as L,
  next: { ar: "القدرة التالية", en: "Next capability" } as L,
  more: { ar: "المزيد", en: "More" } as L,
  less: { ar: "أقل", en: "Less" } as L,
  of: { ar: "من", en: "of" } as L,
  tools: { ar: "الأدوات", en: "Tools" } as L,
  toolsNote: {
    ar: "الأدوات التي ظهرت في أعمالي، بلا تصنيف لمستوى الإتقان.",
    en: "Tools that appear in my work, without proficiency ratings.",
  } as L,
};

export type Station = {
  when: L; t: L; d?: L; href?: string; hrefLabel?: L; proj?: boolean; now?: boolean;
};
export const PATH = {
  title: { ar: "طريقي.", en: "My path." } as L,
  sub: { ar: "من القبول في 2022 إلى اليوم.", en: "From admission in 2022 to today." } as L,
  stations: { ar: "محطات الطريق", en: "Stations on my path" } as L,
  prev: { ar: "المحطة السابقة", en: "Previous station" } as L,
  next: { ar: "المحطة التالية", en: "Next station" } as L,
  now: { ar: "الآن", en: "Now" } as L,
  of: { ar: "من", en: "of" } as L,
  works: { ar: "الأعمال", en: "Projects" } as L,
  projectPage: { ar: "صفحة المشروع", en: "Project page" } as L,
  allWork: { ar: "كل الأعمال", en: "All work" } as L,
  items: [
    { when: { ar: "2022", en: "2022" }, t: { ar: "القبول في جامعة أم القرى", en: "Admitted to Umm Al-Qura University" },
      d: { ar: "بدأت دراستي في كلية الحاسبات.", en: "Started my studies at the College of Computing." } },
    { when: { ar: "مارس – يوليو 2025", en: "Mar – Jul 2025" }, t: { ar: "تدريب تعاوني في Fairmont", en: "Co-op training at Fairmont" },
      d: { ar: "في السنة الثالثة، في قسم تجربة الضيوف والجودة: تحليل بيانات الملاحظات، ورحلة المستخدم، وتقييم الواجهة بمعايير قابلية الاستخدام وإمكانية الوصول.", en: "In my third year, in Guest Experience and Quality: feedback-data analysis, a user journey map, and an interface review for usability and accessibility." } },
    { when: { ar: "سبتمبر 2025 – 2026", en: "Sep 2025 – 2026" }, t: { ar: "مِشكاة، مشروع التخرج", en: "Mishkat, graduation project" },
      d: { ar: "في السنة الأخيرة، على فصلين دراسيين كاملين: عملت البحث، وصمّمت الشاشة الرئيسية والشخصيات والألعاب وتجربة اليقظة الذهنية، وربطت كل شعور بلونه من بحثي، وبنيت الواجهة الخلفية لشاشاتي. واختُبر التطبيق مع 6 طالبات.", en: "In my final year, over two full semesters: I did the research, designed the home screen, the characters, the games and the mindfulness experience, matched each feeling to its colour from my research, and built the backend for my screens. The app was tested with 6 students." },
      href: "work/mishkat", hrefLabel: { ar: "دراسة حالة مِشكاة", en: "Read the Mishkat case study" } },
    { when: { ar: "28 يونيو 2026", en: "28 June 2026" }, t: { ar: "التخرّج", en: "Graduation" },
      d: { ar: "بكالوريوس تفاعل الإنسان مع الحاسب من جامعة أم القرى، بمعدل 3.59 من 4.00 ومرتبة الشرف الثانية.", en: "B.Sc. in Human-Computer Interaction, Umm Al-Qura University, GPA 3.59/4.00 with Second Honors." } },
    { when: { ar: "سبتمبر 2026", en: "Sep 2026" }, t: { ar: "الهوية ونظام التصميم", en: "Identity and design system" },
      d: { ar: "بنيت هوية بصرية ونظام تصميم لموقعي: الألوان والخطوط والمكوّنات.", en: "I built a visual identity and a design system for my site: colours, type and components." } },
    { when: { ar: "أكتوبر 2026", en: "Oct 2026" }, t: { ar: "وثيقة العمل الحر", en: "Freelance licence" },
      d: { ar: "وثيقة ممارسة العمل الحر في هندسة البرمجيات، وبدأت أقدّم خدمات البحث والتصميم.", en: "A freelance licence in software engineering; I started offering research and design services." },
      href: "services", hrefLabel: { ar: "ما أقدّمه", en: "What I offer" } },
    { when: { ar: "يوليو – ديسمبر 2026", en: "Jul – Dec 2026" }, t: { ar: "ستة أعمال", en: "Six projects" }, proj: true },
    { when: { ar: "نوفمبر 2026 – يناير 2027", en: "Nov 2026 – Jan 2027" }, t: { ar: "برنامج تعزيز التوعية وبناء القدرات", en: "Awareness and Capacity Building Programme" },
      d: { ar: "برنامج من جمعية الحوسبة السحابية: 120 ساعة على ثلاثة أشهر في الذكاء الاصطناعي في الأعمال والأمن السيبراني والحوسبة السحابية، ومشروع تطبيقي. قيد الإكمال.", en: "A Cloud Computing Association programme: 120 hours over three months in AI for business, cybersecurity and cloud computing, with an applied project. In progress." },
      now: true },
  ] as Station[],
  /** Index of the station shown first: the six projects. */
  start: 6,
};

/** The six projects of Jul–Dec 2026, in the owner's month order. `slug` empty = this site (no page of its own). */
export const PROJECTS: { slug: string; src?: "FEATURED" | "ARCHIVE"; mo: L; tone: "sky" | "white" | "violet" | "ink"; name?: L; cat?: L; d?: L }[] = [
  { slug: "masar", src: "FEATURED", mo: { ar: "يوليو 2026", en: "Jul 2026" }, tone: "sky" },
  { slug: "wejdan-studio", src: "ARCHIVE", mo: { ar: "أغسطس 2026", en: "Aug 2026" }, tone: "white", name: { ar: "استديو وجدان", en: "Wejdan Studio" } },
  { slug: "rafiq", src: "ARCHIVE", mo: { ar: "سبتمبر 2026", en: "Sep 2026" }, tone: "violet" },
  { slug: "wraf", src: "ARCHIVE", mo: { ar: "أكتوبر 2026", en: "Oct 2026" }, tone: "ink" },
  { slug: "khuzama", src: "ARCHIVE", mo: { ar: "نوفمبر 2026", en: "Nov 2026" }, tone: "violet" },
  { slug: "", mo: { ar: "نوفمبر – ديسمبر 2026", en: "Nov – Dec 2026" }, tone: "sky",
    name: { ar: "هذا الموقع", en: "This site" }, cat: { ar: "موقع مهني منشور", en: "Published professional site" },
    d: { ar: "صمّمت الموقع وطوّرته.", en: "I designed the site and developed it." } },
];

export const NEXT = {
  title: { ar: "نكمل من هنا.", en: "Where next." } as L,
  items: [
    { t: { ar: "الأعمال", en: "Work" }, d: { ar: "مشاريع في البحث والتصميم والبناء، ودوري في كل مشروع.", en: "Projects in research, design and build, with my part in each." }, href: "work" },
    { t: { ar: "ما أقدّمه", en: "What I offer" }, d: { ar: "مراجعة تجربة المستخدم، وتصميم الواجهات، ونماذج تفاعلية.", en: "UX reviews, interface design and interactive prototypes." }, href: "services" },
    { t: { ar: "السيرة الذاتية", en: "CV" }, d: { ar: "التعليم والتدريب والمهارات في صفحة وحدة.", en: "Education, training and skills on one page." }, href: "cv" },
  ],
};

export const STUDIED = {
  summary: { ar: "ما درستُه", en: "What I studied" } as L,
};
