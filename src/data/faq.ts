// Contact FAQ. Every commitment here was set by Wejdan (2026-12-09):
// quote within 3 business days, revisions and post-handoff follow-up set per quote. No prices.
type L = { ar: string; en: string };
export interface FaqItem { id: string; q: L; a: L; }
export const FAQ: FaqItem[] = [
  { id: "cost",
    q: { ar: "كم يكلّف تصميم تطبيق أو موقع؟", en: "How much does an app or website design cost?" },
    a: { ar: "يعتمد على حجم المشروع وعدد الشاشات والبحث الذي يحتاجه. أفهم الاحتياج أولًا، ثم يصلك خلال 3 أيام عمل عرض مكتوب فيه السعر والمدة.",
         en: "It depends on the size of the project, the number of screens and the research it needs. I start by understanding the need, then send a written quote with the price and timeline within 3 business days." } },
  { id: "start",
    q: { ar: "متى نبدأ؟", en: "When can we start?" },
    a: { ar: "بعد الاتفاق على العرض نحدد موعد البداية مع بعض. ولو فيه موعد إطلاق، أبني الخطة عليه من البداية.",
         en: "Once the quote is agreed, we set the start date together. If there is a launch date, I build the plan around it from day one." } },
  { id: "revisions",
    q: { ar: "كم مرة أقدر أعدّل؟", en: "How many rounds of revisions do I get?" },
    a: { ar: "عدد جولات التعديل يتحدد في العرض حسب المشروع، ويكون واضحًا ومكتوبًا قبل أن نبدأ.",
         en: "The number of revision rounds is set in the quote for each project, in writing, before we start." } },
  { id: "existing",
    q: { ar: "عندي تصميم جاهز، تقدرين تحسّنينه؟", en: "I already have a design. Can you improve it?" },
    a: { ar: "نعم. أبدأ بتقييم التصميم الحالي: أين يتعثر المستخدم ولماذا، ثم أرتّب التحسينات حسب أثرها وأصمم ما يحتاج إلى تعديل.",
         en: "Yes. I start by evaluating the current design: where people struggle and why. Then I rank the fixes by impact and redesign what needs it." } },
  { id: "languages",
    q: { ar: "تصممين بالعربي والإنجليزي؟", en: "Do you design in Arabic and English?" },
    a: { ar: "نعم. أصمم الواجهة العربية من البداية من اليمين إلى اليسار، لا ترجمةً لواجهة إنجليزية، والنسختان بالمستوى نفسه. هذا الموقع نفسه مثال.",
         en: "Yes. I design the Arabic interface right-to-left from the start, not as a translation of an English one, and both versions get the same care. This site is an example." } },
  { id: "handoff",
    q: { ar: "وش يستلم المطور منك؟", en: "What does the developer get from you?" },
    a: { ar: "ملفات Figma مرتّبة، ونظام تصميم فيه الألوان والخطوط والمكوّنات، وحالات الشاشات المهمة. ولأني أبرمج، أكتب التسليم بلغة يفهمها المطور.",
         en: "Organised Figma files, a design system with colours, type and components, and the key screen states. I code too, so I write the handoff in terms a developer works with." } },
  { id: "after",
    q: { ar: "بعد التسليم، تتابعين مع المطور؟", en: "Do you stay in touch with the developer after handoff?" },
    a: { ar: "نعم، حسب الاتفاق في العرض. نحدد قبل البداية شكل المتابعة ومدتها، ليظهر التصميم في المنتج كما رُسم.",
         en: "Yes, as agreed in the quote. We set the form and length of follow-up before we start, so the product ships the way it was designed." } },
];
