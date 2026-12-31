// Quick visual check (/site-check/): eight pairs of pictures, and a map of where a visitor gets stuck.
// A self-check, not an audit: no score, no percentage and no claim about results. `rank` is the order I would fix them in.
// WCAG references are only on the items that have a matching success criterion.
type L = { ar: string; en: string };
const l = (ar: string, en: string): L => ({ ar, en });
export type CheckItem = {
  id: string; rank: number; when: L; bad: L; good: L; /** picture order: true = the weak one comes first */ badFirst: boolean;
  title: L; feel: L; fix: L; wcag?: string; a11y?: boolean; pin: [number, number];
};
export const CHECKS: CheckItem[] = [
  { id: "first", rank: 4, badFirst: true, pin: [30, 29], when: l("أول ما يفتح الموقع", "When the site opens"),
    bad: l("ترحيب وصورة كبيرة", "A welcome and a big picture"), good: l("الخدمة واضحة من أول سطر", "The first line says what you offer"),
    title: l("البداية ما تشرح الخدمة", "The opening does not say what you offer"),
    feel: l("يفتح الزائر الصفحة ولا يعرف هل هو في المكان الصحيح.", "Visitors open the page and cannot tell if they are in the right place."),
    fix: l("سطر واحد في الأعلى: ما الخدمة، ولمن.", "One line at the top: what it is, and who it is for.") },
  { id: "button", rank: 5, badFirst: false, pin: [24, 38], when: l("عند اتخاذ الخطوة", "When it is time to act"),
    bad: l("أزرار كثيرة بنفس الشكل", "Many buttons that look the same"), good: l("زر رئيسي واحد", "One main button"),
    title: l("الأزرار تتنافس", "The buttons compete"),
    feel: l("كل زر يبدو مهمًا، فيتأخر القرار.", "Every button looks important, so the decision slows down."),
    fix: l("زر واحد بارز في كل شاشة، والباقي روابط هادئة.", "One strong button per screen, and quiet links for the rest.") },
  { id: "mobile", rank: 3, badFirst: true, pin: [86, 40], when: l("على شاشة الجوال", "On a phone"),
    bad: l("الصفحة أعرض من الشاشة", "The page is wider than the screen"), good: l("المحتوى على عرض الشاشة", "The content fits the screen"),
    title: l("الجوال يحتاج تكبيرًا وسحبًا", "The phone needs zooming and dragging"),
    feel: l("يكبّر الزائر الصفحة ويحرّكها يمينًا ويسارًا ليقرأ سطرًا.", "Visitors zoom and drag sideways to read one line."),
    fix: l("عمود واحد على الجوال، بلا تمرير أفقي.", "One column on phones, with no sideways scrolling."), wcag: "1.4.10" },
  { id: "contrast", rank: 6, badFirst: false, a11y: true, pin: [62, 61], when: l("عند قراءة النص", "When reading the text"),
    bad: l("نص فاتح على أبيض", "Pale text on white"), good: l("نص غامق على أبيض", "Dark text on white"),
    title: l("النص باهت", "The text is faint"),
    feel: l("تصعب القراءة تحت الشمس، وعلى من نظره أضعف.", "It is hard to read in sunlight, and harder with weaker sight."),
    fix: l("تباين النص مع خلفيته 4.5 إلى 1 على الأقل.", "Text contrast of at least 4.5 to 1."), wcag: "1.4.3" },
  { id: "direction", rank: 8, badFirst: true, pin: [90, 60], when: l("في الصفحات العربية", "On Arabic pages"),
    bad: l("العربي يبدأ من اليسار", "Arabic starts from the left"), good: l("العربي يبدأ من اليمين", "Arabic starts from the right"),
    title: l("اتجاه العربي مقلوب", "The Arabic runs the wrong way"),
    feel: l("تقفز العين بين جهتين في كل سطر.", "The eye jumps between two sides on every line."),
    fix: l("اتجاه الصفحة كلها من اليمين، والنص والقوائم والأسهم معها.", "Set the whole page right to left: text, menus and arrows.") },
  { id: "form", rank: 2, badFirst: false, pin: [26, 74], when: l("عند تعبئة نموذج", "When filling in a form"),
    bad: l("حقول كثيرة قبل الإرسال", "Many fields before sending"), good: l("الضروري فقط", "Only what is needed"),
    title: l("النموذج طويل", "The form is long"),
    feel: l("يؤجّل الزائر التعبئة، وقد لا يرجع.", "Visitors put it off, and may not come back."),
    fix: l("ما يلزم للرد فقط، والباقي يُسأل لاحقًا.", "Ask only for what you need to reply, and the rest later.") },
  { id: "error", rank: 1, badFirst: false, pin: [68, 81], when: l("عند الخطأ في الإدخال", "When something is typed wrong"),
    bad: l("رسالة عامة بلا تفاصيل", "A general message, no details"), good: l("رسالة عند الحقل تشرح الحل", "A message at the field, with the fix"),
    title: l("رسالة الخطأ لا تدلّ على الحل", "The error does not say how to fix it"),
    feel: l("يعرف الزائر أن هناك خطأ، ولا يعرف أين.", "Visitors know something is wrong, but not where."),
    fix: l("الرسالة تحت الحقل نفسه، وتقول ما الناقص.", "Put the message under the field, and say what is missing."), wcag: "3.3.1" },
  { id: "keyboard", rank: 7, badFirst: true, a11y: true, pin: [72, 13], when: l("عند التنقل بزر Tab", "When moving with the Tab key"),
    bad: l("لا علامة على المكان الحالي", "Nothing shows where you are"), good: l("إطار حول العنصر الحالي", "A frame around the current item"),
    title: l("التنقل بلوحة المفاتيح بلا علامة", "Keyboard users cannot see where they are"),
    feel: l("من لا يستخدم الماوس يضيع بين الروابط.", "Anyone not using a mouse gets lost between links."),
    fix: l("إطار واضح حول العنصر الحالي في كل الصفحات.", "A clear frame around the current item on every page."), wcag: "2.4.7" },
];

const ln = (w: number, c = "") => `<i class="ln ${c}" style="inline-size:${w}%"></i>`;
const head = `<span class="hd"><i class="lg"></i><i class="nv"></i><i class="nv"></i><i class="nv"></i></span>`;
/** The pictures. Decorative markup only (the caption under each one says it in words), drawn with logical properties so it mirrors itself. */
export function picture(id: string, good: boolean, ar: boolean): string {
  const s = (a: string, e: string) => (ar ? a : e);
  switch (id) {
    case "first": return head + (good
      ? `<span class="bd"><b class="big">${s("تنظيف مكيفات<br>في نفس اليوم", "AC cleaning,<br>same day")}</b>${ln(70)}<i class="bt">${s("حجز موعد", "Book a visit")}</i></span>`
      : `<span class="im"><svg viewBox="0 0 120 60" preserveAspectRatio="none"><path d="M0 60 34 22l22 24 20-18 44 32Z"/></svg><b>${s("أهلًا بكم في موقعنا", "Welcome to our website")}</b></span>`);
    case "button": return head + `<span class="bd">${ln(80, "dk")}${ln(58)}${good ? `<i class="bt wide">${s("طلب الخدمة", "Order now")}</i><i class="lk"></i>` : `<span class="six">${"<i class=\"bt\"></i>".repeat(6)}</span>`}</span>`;
    case "mobile": return `<span class="ph">${good
      ? `<span class="col"><i class="bx"></i>${ln(90, "dk")}${ln(100)}${ln(74)}<i class="bt wide"></i></span>`
      : `<span class="wd"><i class="bx"></i><i class="bx"></i><i class="bx"></i>${"<i class=\"ln xs\"></i>".repeat(9)}</span><i class="sc"></i>`}</span>`;
    case "contrast": {
      // The words are generated content: they are part of the drawing, and the pale one is pale on purpose.
      const tx = (v: string) => `data-w="${v}"`;
      return head + `<span class="bd para ${good ? "" : "pale"}"><b class="big" ${tx(s("مواعيد العمل", "Opening hours"))}></b><span ${tx(s("من الأحد إلى الخميس، من التاسعة صباحًا إلى الخامسة عصرًا.", "Sunday to Thursday, from nine in the morning to five."))}></span></span>`;
    }
    case "direction": return `<span class="dir" dir="${good ? "rtl" : "ltr"}" lang="ar">${head}<span class="bd"><b class="big">من نحن</b><span>متجر سعودي للقهوة المختصة.</span>${ln(64)}${ln(40)}</span></span>`;
    case "form": return `<span class="bd fm ${good ? "" : "many"}">${"<span class=\"fd\"></span>".repeat(good ? 3 : 10)}<i class="bt wide"></i></span>`;
    case "error": return `<span class="bd fm">${good ? "" : `<em class="er top">${s("حدث خطأ", "Error")}</em>`}<span class="fd"></span><span class="fd ${good ? "red" : ""}"><bdi dir="ltr">05 12345</bdi></span>${good ? `<em class="er">${s("الرقم ناقص 3 خانات", "3 digits are missing")}</em>` : ""}<i class="bt wide"></i></span>`;
    default: return `<span class="hd tall"><i class="lg"></i><i class="nv"></i><i class="nv ${good ? "on" : ""}"></i><i class="nv"></i></span><span class="bd">${ln(60, "dk")}${ln(84)}<span class="key">Tab</span></span>`;
  }
}
