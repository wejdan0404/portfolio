// The full evaluation shown under each platform on the mental-health page.
// Rendered to HTML at build time, so it reads without JavaScript.
// Every finding, number and quote comes from the original page data; the small screens are simplified drawings.

type Key = "l" | "t" | "e";
type Pic = () => string;
interface Issue { t: string; p: string; s: 1 | 2 | 3 | 4; mine: 0 | 1; fix: string; pic: [Pic, Pic] }
interface Task { t: string; done?: number; pct?: number; meta?: string; q: string; i: string }
interface App {
  name: string; kind: string; ac: string; at: string; act: string; thumb: string;
  goals: [string, string, string][];
  issues: Issue[]; prio: string[];
  walk: { role: string; steps: [string, string][]; recs: [string, string][] };
  klm: { goal: string; m: [string, number][] };
  users: { n: string; protocol: string[]; tasks: Task[]; rank?: [string, number, string][]; sus?: number[]; avg?: number; recs: [string, string][] };
  eye?: [string, number][];
  shots: [string, string][];
}

/* ---------- icons: one 24-grid line set ---------- */
const G: Record<string, string> = {
  scope: '<rect x="3" y="4.500" width="18" height="12" rx="2"/><path d="M8 20h8M12 16.500V20"/>',
  phone: '<rect x="7" y="2.500" width="10" height="19" rx="2"/><path d="M11 18.500h2"/>',
  target: '<circle cx="12" cy="12" r="8.800"/><circle cx="12" cy="12" r="4.300"/><path d="M12 12v.1"/>',
  steps: '<path d="M3 20h5v-5h5v-5h5V5h3"/>',
  smile: '<path d="M12 3l7.500 2.800V11c0 5-3.200 8.200-7.500 10-4.300-1.800-7.500-5-7.500-10V5.800z"/><path d="M8.500 11.800l2.500 2.500 4.500-4.700"/>',
  learn: '<path d="M12 4.500L2.500 9l9.500 4.500L21.500 9zM6 11v5c3 2.700 9 2.700 12 0v-5M21.500 9v5.500"/>',
  user: '<circle cx="12" cy="7.500" r="4"/><path d="M4.500 21c0-4.500 3-7 7.500-7s7.500 2.500 7.500 7"/>',
  list: '<path d="M9 6h11.500M9 12h11.500M9 18h11.500M4.500 6v.1M4.500 12v.1M4.500 18v.1"/>',
  talk: '<path d="M4.500 4h15A1.500 1.500 0 0121 5.500v10a1.500 1.500 0 01-1.500 1.500H12l-5 4v-4H4.500A1.500 1.500 0 013 15.500v-10A1.500 1.500 0 014.500 4zM7.500 8.500h9M7.500 12.500h6"/>',
  card: '<rect x="2.500" y="5" width="19" height="14" rx="2"/><path d="M2.500 9.500h19M6 15h4"/>',
  cal: '<rect x="3.500" y="5" width="17" height="15.500" rx="2"/><path d="M3.500 9.500h17M8 3v4M16 3v4M9 15l2.200 2.200 4-4.200"/>',
  check: '<circle cx="12" cy="12" r="8.800"/><path d="M8 12.300l2.800 2.800 5.200-5.600"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.500 6.500L12 13l8.500-6.500"/>',
  back: '<path d="M4 12h15.500M13.500 6l6 6-6 6"/>',
  star: '<path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1.100 5.900-5.300-2.900-5.300 2.900 1.100-5.900L3.500 9.700l5.900-.8z"/>',
  filter: '<path d="M3.500 5h17l-6.500 8v6l-4 2v-8z"/>',
  sort: '<path d="M7 4v16M3.500 16.500L7 20l3.500-3.500M13 6h7.500M13 11h5.500M13 16h3.500"/>',
  book: '<path d="M12 6c-2.500-2-6-2-8.500-1v13.500c2.500-1 6-1 8.500 1 2.500-2 6-2 8.500-1V5c-2.500-1-6-1-8.500 1zM12 6v13.500"/>',
  clock: '<circle cx="12" cy="12" r="8.800"/><path d="M12 7v5l3.300 2"/>',
  bell: '<path d="M6 16.500V11a6 6 0 0112 0v5.500l1.500 2h-15zM10 21h4"/>',
  play: '<rect x="3" y="4.500" width="18" height="14" rx="2"/><path d="M10.500 8.500v6l4.500-3z"/>',
  help: '<circle cx="12" cy="12" r="8.800"/><path d="M9.500 9.800c0-3.200 5-3.100 5 0 0 1.900-2.500 1.900-2.500 3.600M12 16.400v.1"/>',
  route: '<circle cx="6" cy="18" r="2.500"/><circle cx="18" cy="6" r="2.500"/><path d="M8.500 18H15a3 3 0 000-6H9a3 3 0 010-6h6.500"/>',
  bolt: '<path d="M13 2.500L5 14h6l-1 7.500L19 10h-6.500z"/>',
  edit: '<path d="M4 20l1-4.500L16.500 4 20 7.500 8.500 19zM14 6.500l3.500 3.500"/>',
  search: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/>',
};
const ic = (n: string) => `<svg class="ev-i" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round">${G[n]}</g></svg>`;

/* ---------- small screens (drawings of the problem and of the suggested fix) ---------- */
const scr = (inner: string, cls = "") => `<span class="ev-scr ${cls}">${inner}</span>`;
const ln = (w: number, c = "") => `<i class="ln ${c}" style="width:${w}%"></i>`;
const slot = (t: string, c = "") => `<span class="sl ${c}">${t}</span>`;
const fld = (label: string, val: string, c = "", tail = "") => `<span class="fl ${c}"><small>${label}</small><span>${val}${tail ? `<b>${tail}</b>` : ""}</span></span>`;
const btn = (t: string, c = "") => `<span class="bt ${c}">${t}</span>`;
const note = (t: string, c = "") => `<span class="nt ${c}">${t}</span>`;

const pics: Record<string, [Pic, Pic]> = {
  summary: [
    () => scr(`<b class="hd">الدفع</b><span class="gap">؟</span>${btn("إتمام الدفع")}`),
    () => scr(`<b class="hd">الدفع</b><span class="rw">الجلسة<i class="ln"></i></span><span class="rw">الموعد<i class="ln"></i></span><span class="rw tot">المجموع<i class="ln ok"></i></span>${btn("إتمام الدفع")}`),
  ],
  moods: [
    () => scr(`<b class="hd">بماذا تشعر؟</b><span class="dots">${"<i></i>".repeat(84)}</span>`),
    () => scr(`<b class="hd">بماذا تشعر؟</b><span class="cs"><span class="cp on">قلق</span></span>${note("شرح قصير للمصطلح", "tip")}`),
  ],
  name: [
    () => scr(fld("الاسم", "12345", "good", "✓") + btn("التالي")),
    () => scr(fld("الاسم", "12345", "bad", "✕") + note("حروف فقط", "bad") + btn("التالي", "off")),
  ],
  timeout: [
    () => scr(`<span class="tm bad">0:00</span><span class="ar">↩</span>${note("من بداية الحجز", "bad")}`, "mid"),
    () => scr(`<span class="tm">1:00</span>${note("الوقت يقارب الانتهاء")}${btn("تمديد الوقت", "ok")}`, "mid"),
  ],
  card: [
    () => scr(fld("رقم البطاقة", "•••• ••••") + fld("تاريخ الانتهاء", "•• / ••") + note("حدث خطأ", "bad")),
    () => scr(fld("رقم البطاقة", "•••• ••••") + fld("تاريخ الانتهاء", "•• / ••", "bad", "!") + note("المشكلة هنا، وهذا حلها", "bad")),
  ],
  help: [
    () => scr(`${ln(70)}${ln(90)}${ln(55)}<span class="hp none"></span>`),
    () => scr(`${ln(70)}${ln(90)}${ln(55)}<span class="hp">؟</span>`),
  ],
  filters: [
    () => scr(`<span class="it">${ln(60)}</span><span class="it">${ln(70)}</span><span class="it">${ln(50)}</span>`),
    () => scr(`<span class="cs"><span class="cp on">فلتر</span><span class="cp">الأقرب</span></span><span class="it">${ln(60)}<b>★</b></span><span class="it">${ln(70)}<b class="o">☆</b></span>`),
  ],
  unavailable: [
    () => scr(`<b class="hd">الخيارات</b><span class="cs">${slot("متاح")}${slot("غير متاح", "sel")}</span>${note("قابل للاختيار", "bad")}`),
    () => scr(`<b class="hd">الخيارات</b><span class="cs">${slot("متاح", "sel")}${slot("غير متاح", "dim")}</span>${note("رمادي ولا يُختار", "good")}`),
  ],
  back: [
    () => scr(`<span class="bk none"></span>${ln(80)}${ln(60)}${btn("التالي")}`),
    () => scr(`<span class="bk">→ السابق</span>${ln(80)}${ln(60)}${btn("التالي")}`),
  ],
  reschedule: [
    () => scr(`<span class="ap"><b>موعدك</b>${ln(70)}</span><span class="gap s">؟</span>`),
    () => scr(`<span class="ap"><b>موعدك</b>${ln(70)}</span><span class="cs">${btn("تغيير الوقت", "ok sm")}${btn("إلغاء", "gh sm")}</span>`),
  ],
  rebook: [
    () => scr(`<b class="hd">حجز جديد</b>${fld("المختص", "—")}${fld("الوقت", "—")}`),
    () => scr(`<b class="hd">من حجوزاتك السابقة</b><span class="cs">${slot("الأحد 8:00", "sel")}${slot("الاثنين 8:00")}</span>${btn("حجز سريع", "ok")}`),
  ],
  progress: [
    () => scr(`<span class="thin"></span>${ln(80)}${ln(60)}${btn("التالي")}`),
    () => scr(`<span class="stp"><b class="d">✓</b><i></i><b class="c">2</b><i></i><b>3</b></span><span class="stl"><small>المختص</small><small>الموعد</small><small>الدفع</small></span>${btn("التالي")}`),
  ],
  noprogress: [
    () => scr(`<span class="bk none w"></span>${ln(80)}${ln(60)}${btn("التالي")}`),
    () => scr(`<span class="stp"><b class="d">✓</b><i></i><b class="c">2</b><i></i><b>3</b></span><span class="stl"><small>الخدمة</small><small>الموعد</small><small>التأكيد</small></span>${btn("التالي")}`),
  ],
  required: [
    () => scr(fld("الجوال", "&nbsp;") + fld("المدينة", "&nbsp;") + btn("التالي")),
    () => scr(fld('الجوال <em>*</em>', "&nbsp;", "bad") + fld("المدينة", "&nbsp;") + btn("التالي", "off")),
  ],
  alternative: [
    () => scr(`<span class="cs">${slot("8:00", "dim")}</span>${note("الموعد غير متاح", "bad")}<span class="gap s">؟</span>`),
    () => scr(`<span class="cs">${slot("8:00", "dim")}</span>${note("مواعيد قريبة", "good")}<span class="cs">${slot("9:00")}${slot("10:00")}</span>`),
  ],
  balance: [
    () => scr(`${fld("رصيد المحفظة", "0")}${btn("إتمام الدفع")}`),
    () => scr(`${fld("رصيد المحفظة", "0", "bad", "!")}${note("الرصيد لا يكفي", "bad")}${btn("إتمام الدفع", "off")}`),
  ],
  booked: [
    () => scr(`<span class="cs g">${slot("11:00 ✓")}${slot("12:00 ✓")}${slot("1:00 ✓")}${slot("9:00")}</span>${note("✓ تعني محجوز!", "bad")}`),
    () => scr(`<span class="cs g">${slot("11:00", "dim")}${slot("12:00", "dim")}${slot("1:00", "dim")}${slot("9:00", "free")}</span>${note("الواضح هو المتاح", "good")}`),
  ],
  prefs: [
    () => scr(`<b class="hd">زيارة ثانية</b><span class="cs"><span class="cp">اللغة</span><span class="cp">المختص</span></span>${note("الاختيار من جديد", "bad")}`),
    () => scr(`<b class="hd">زيارة ثانية</b><span class="cs"><span class="cp on">اللغة ✓</span><span class="cp on">المختص ✓</span></span>${note("محفوظة من قبل", "good")}`),
  ],
  clear: [
    () => scr(fld("البحث", "قلق") + note("المسح حرفًا حرفًا", "bad")),
    () => scr(fld("البحث", "قلق", "", "✕") + note("مسح بضغطة", "good")),
  ],
};

/* ---------- data ---------- */
export const APPS: Record<Key, App> = {
  l: {
    name: "لبيه", kind: "موقع", ac: "#2F7BEA", at: "#E7F1FD", act: "#255CAC", thumb: "labayh-heat-aoi.webp",
    goals: [["scope", "النطاق", "الحجز الفوري من الموقع على الحاسوب"], ["target", "الفعالية", "يختار الوقت ونوع الجلسة بسرعة"], ["bolt", "الكفاءة", "خطوات أقل للتصفح والحجز"], ["smile", "الرضا", "ثقة وراحة، ويُقاس بالاستبيان"]],
    issues: [
      { t: "تفاصيل الدفع لا تظهر وقت الدفع", p: "رؤية حالة النظام", s: 4, mine: 1, fix: "ملخص الحجز واضح وقت الدفع", pic: pics.summary },
      { t: "قائمة «بماذا تشعر؟» تضم 84 حالة نفسية", p: "التوافق مع الواقع", s: 3, mine: 1, fix: "تلميح أو شرح قصير لكل مصطلح", pic: pics.moods },
      { t: "حقل الاسم يقبل الأرقام", p: "منع الأخطاء", s: 3, mine: 1, fix: "قبول الحروف فقط", pic: pics.name },
      { t: "تأخر الدفع يعيد المستخدم إلى بداية الحجز", p: "رؤية حالة النظام", s: 3, mine: 1, fix: "تنبيه قبل انتهاء الوقت مع تمديد", pic: pics.timeout },
      { t: "رسائل خطأ البطاقة عامة", p: "التعافي من الأخطاء", s: 3, mine: 1, fix: "رسالة تحدد المشكلة وحلها", pic: pics.card },
      { t: "لا يوجد دليل للحجز", p: "المساعدة والتوثيق", s: 3, mine: 1, fix: "قسم مساعدة", pic: pics.help },
      { t: "لا توجد فلاتر ولا مفضلة", p: "المرونة", s: 2, mine: 1, fix: "فلاتر وحفظ تفضيلات", pic: pics.filters },
      { t: "اختيار خيارات غير متاحة", p: "منع الأخطاء", s: 2, mine: 0, fix: "الخيار غير المتاح رمادي", pic: pics.unavailable },
    ],
    prio: ["تفاصيل الدفع", "رسائل خطأ البطاقة", "منع الأخطاء", "مركز مساعدة"],
    walk: { role: "عرضتُ المنصة", steps: [["list", "خصائص الجلسة"], ["talk", "نوع الاستشارة"], ["card", "الدفع"]], recs: [["check", "خطوة تأكيد مرئية"], ["back", "زر «السابق»"]] },
    klm: { goal: "الوصول لمقالات «الأسرة»", m: [["البحث بالكتابة", 2.2], ["الفلتر", 1.4]] },
    users: {
      n: "5 مشاركين · حضوري",
      protocol: ["الأهداف", "المشاركون", "الطريقة", "السيناريوهات", "البيئة", "تجربة أولية (2)", "الجلسات", "التحليل"],
      tasks: [
        { t: "الحجز الفوري", done: 5, meta: "الرضا 4.8/5", q: "تم التأكيد! كان سريعًا.", i: "bolt" },
        { t: "المقاييس النفسية", done: 5, meta: "4 دقائق · 4.5/5", q: "الوصف تحت كل اختبار مفيد، لكن ما معنى (الشخصية النرجسية)؟", i: "list" },
        { t: "استعراض المختصين", done: 4, meta: "1:50 دقيقة", q: "هناك فلاتر في الأعلى وعلى اليمين، ولا أعرف أيها أستخدم.", i: "search" },
        { t: "قراءة مقال", done: 3, meta: "3 دقائق", q: "لم أنتبه لفلاتر اليمين إلا لاحقًا.", i: "book" },
      ],
      rank: [["التباس الفلاتر في المقالات", 40, "عالية"], ["مصطلحات المقاييس", 20, "متوسطة"], ["فلاتر المختصين", 20, "منخفضة"]],
      sus: [82.5, 82.5, 72.5, 90, 87.5], avg: 83,
      recs: [["filter", "توحيد مكان الفلاتر"], ["sort", "توضيح طريقة الترتيب"], ["book", "قاموس للمصطلحات"], ["clock", "وقت تقديري لكل مقياس"], ["check", "إبقاء الحجز الفوري كما هو"]],
    },
    eye: [["م1 · الترويسة", 1.75], ["م1 · بطاقة المختص", 0.31], ["م2 · البانر", 0.29], ["م2 · بطاقة المختص", 1.39], ["م3 · الترويسة", 0.25]],
    shots: [["labayh-feelings.webp", "«بماذا تشعر؟» و84 خيارًا"], ["labayh-payment-error.webp", "خطأ عام بعد بطاقة اختبار"], ["labayh-timeout.webp", "انتهاء وقت الدفع"], ["labayh-blog-search.webp", "نتائج «الأسرة»"]],
  },
  t: {
    name: "تطمّن", kind: "تطبيق", ac: "#0E9F8A", at: "#E2F6F2", act: "#0E7569", thumb: "tetamman-list.webp",
    goals: [["phone", "النطاق", "حجز موعد على الجوال"], ["bolt", "الكفاءة", "الحجز في أقل من 3 خطوات"], ["target", "الفعالية", "95% يحجزون بلا مساعدة"], ["learn", "التعلّم", "أول حجز بدون مساعدة"]],
    issues: [
      { t: "حقل الاسم يقبل الأرقام", p: "منع الأخطاء", s: 3, mine: 1, fix: "تحقق من الصيغة مع رسالة", pic: pics.name },
      { t: "لا يوجد زر رجوع", p: "حرية المستخدم", s: 3, mine: 1, fix: "زر «السابق» بدون خسارة المدخلات", pic: pics.back },
      { t: "لا توجد إعادة جدولة ولا إلغاء", p: "حرية المستخدم", s: 3, mine: 0, fix: "أزرار إعادة جدولة وإلغاء", pic: pics.reschedule },
      { t: "لا يوجد حجز سريع للمستخدم العائد", p: "المرونة", s: 3, mine: 0, fix: "أوقات مقترحة من الحجوزات السابقة", pic: pics.rebook },
      { t: "شريط التقدم خط يبدو كزخرفة", p: "رؤية حالة النظام", s: 2, mine: 1, fix: "خطوات مسمّاة وتلميح", pic: pics.progress },
      { t: "الحقول الإلزامية غير مميزة", p: "منع الأخطاء", s: 2, mine: 1, fix: "تمييزها وتعطيل المحفظة عند نقص الرصيد", pic: pics.required },
      { t: "لا توجد مساعدة أثناء الحجز", p: "المساعدة والتوثيق", s: 2, mine: 0, fix: "زر مساعدة ظاهر", pic: pics.help },
      { t: "الموعد غير متاح بلا بديل", p: "التعافي من الأخطاء", s: 1, mine: 0, fix: "اقتراح مواعيد بديلة", pic: pics.alternative },
    ],
    prio: ["شريط تقدم بتسميات", "زر رجوع", "الحقول الإلزامية", "إعادة جدولة وإلغاء", "حجز سريع", "زر مساعدة", "بدائل للمواعيد"],
    walk: { role: "أدرتُ الجلسة", steps: [["user", "اختيار الطبيب"], ["cal", "احجز الآن"], ["list", "تفاصيل الجلسة"], ["card", "الدفع"]], recs: [["steps", "شريط تقدم بخطوات"], ["bolt", "حجز سريع"]] },
    klm: { goal: "حجز موعد", m: [["التصفح اليدوي", 1.02], ["الفلاتر", 1.12]] },
    users: {
      n: "5 مشاركين · عن بُعد",
      protocol: ["تجنيد عبر وسائل التواصل", "18–40 سنة", "Zoom ومشاركة الشاشة", "4 مهام", "ترميز", "مواضيع"],
      tasks: [
        { t: "إيجاد مختص", pct: 100, meta: "40 ثانية · 4.5", q: "خيارات الفلتر مفيدة.", i: "search" },
        { t: "التقييم الذاتي", pct: 100, meta: "90 ثانية · 4.2", q: "لم أفهم معنى درجتي.", i: "list" },
        { t: "المحتوى التعليمي", pct: 90, meta: "50 ثانية · 4.3", q: "بعض الروابط لا تعمل.", i: "play" },
        { t: "حجز موعد", pct: 80, meta: "60 ثانية · 4.0", q: "رسالة التأكيد أربكتني.", i: "cal" },
      ],
      sus: [82.5, 92.5, 67.5, 90, 100], avg: 87,
      recs: [["filter", "فلترة حسب الخبرة والتقييمات"], ["bell", "تأكيد واضح وتذكير قبل الجلسة"], ["help", "شرح درجة التقييم الذاتي"], ["play", "فيديوهات أكثر وإصلاح الروابط"]],
    },
    shots: [["tetamman-name-field.webp", "حقل الاسم"], ["tetamman-filters.webp", "الفلاتر"], ["tetamman-session.webp", "شريط التقدم خط"], ["tetamman-payment.webp", "الدفع بلا رجوع"]],
  },
  e: {
    name: "استنارة", kind: "تطبيق", ac: "#7C5CE0", at: "#F0EBFD", act: "#5B46A5", thumb: "estenarh-calendar.webp",
    goals: [["phone", "النطاق", "رحلة حجز موعد"], ["bolt", "الكفاءة", "تاريخ ووقت وتأكيد فقط"], ["target", "الفعالية", "95% بلا أخطاء"], ["learn", "التعلّم", "حجز بدون مساعدة"]],
    issues: [
      { t: "لا يوجد شريط تقدم", p: "رؤية حالة النظام", s: 3, mine: 1, fix: "شريط تقدم بخطوات مسمّاة", pic: pics.noprogress },
      { t: "لا يوجد زر «السابق»، والرجوع مربك", p: "حرية المستخدم", s: 3, mine: 1, fix: "«السابق» وتعديل قبل التأكيد", pic: pics.back },
      { t: "لا توجد مساعدة ولا تلميحات", p: "المساعدة والتوثيق", s: 3, mine: 1, fix: "قسم مساعدة وتلميحات", pic: pics.help },
      { t: "نقص الرصيد لا يعطّل الزر", p: "منع الأخطاء", s: 2, mine: 1, fix: "زر رمادي مع تنبيه", pic: pics.balance },
      { t: "✓ على الأوقات المحجوزة", p: "التوافق مع الواقع", s: 2, mine: 1, fix: "مؤشر واضح لغير المتاح", pic: pics.booked },
      { t: "لا يحفظ التفضيلات", p: "المرونة", s: 2, mine: 1, fix: "حفظ التفضيلات", pic: pics.prefs },
      { t: "لا يوجد مسح سريع للإدخال", p: "التعافي من الأخطاء", s: 2, mine: 1, fix: "أيقونة X في الحقل", pic: pics.clear },
    ],
    prio: ["شريط تقدم", "زر «السابق»", "مساعدة وتلميحات", "منع الأخطاء", "حفظ التفضيلات"],
    walk: { role: "قيّمتُ", steps: [["list", "اختيار الخدمة"], ["cal", "التاريخ والوقت والمختص"], ["check", "التأكيد"], ["mail", "استلام التأكيد"]], recs: [["star", "تمييز الحقول الإلزامية"], ["help", "تلميحات سياقية"]] },
    klm: { goal: "حجز موعد", m: [["الفلاتر", 3.05], ["التصفح", 2.21], ["الحجز السريع", 2.37]] },
    users: {
      n: "5 مشاركين · حضوري",
      protocol: ["نسخ", "تقسيم", "ترميز", "مواضيع", "نقاط ألم"],
      tasks: [
        { t: "حجز استشارة", q: "التصميم احترافي ومريح.", i: "cal" },
        { t: "استكشاف المعالجين", q: "أين الفلتر؟ كدت لا أراه.", i: "search" },
        { t: "إضافة للمفضلة", q: "بضغطة واحدة فقط.", i: "star" },
        { t: "إضافة إيميل", q: "بحثت في أكثر من مكان ولم أجده.", i: "mail" },
      ],
      recs: [["filter", "أيقونات فلاتر أوضح"], ["edit", "إرشاد لتعديل الملف والإيميل"], ["route", "جولة تعريفية اختيارية"], ["check", "اختبار بعد التحسينات"]],
    },
    shots: [["estenarh-slots.webp", "✓ على المحجوز"], ["estenarh-filters.webp", "تصفية البحث"], ["estenarh-no-slots.webp", "لا مواعيد متاحة"], ["estenarh-list.webp", "قائمة المستشارين"]],
  },
};
export const ORDER: Key[] = ["l", "t", "e"];

/* ---------- blocks ---------- */
const row = (title: string, sub: string, mini: string, body: string, open = false) =>
  `<details class="dz"${open ? " open" : ""}><summary><b>${title}</b> <span class="ev-sub">${sub}</span><span class="ev-mini" aria-hidden="true">${mini}</span></summary><div class="dzb">${body}</div></details>`;
const tiles = (items: [string, string][]) => `<ul class="ev-tiles">${items.map(([i, t]) => `<li><span class="ev-ic">${ic(i)}</span>${t}</li>`).join("")}</ul>`;
const people = (n: number) => `<span class="ev-ppl" aria-hidden="true">${[0, 1, 2, 3, 4].map((i) => `<i class="${i < n ? "on" : ""}">${ic("user")}</i>`).join("")}</span>`;

export function renderEvaluation(k: Key, img: string): string {
  const A = APPS[k], N = A.issues.length, mine = A.issues.filter((x) => x.mine).length;
  let h = "";
  h += row("الأهداف والنطاق", "ما الذي قسته", A.goals.map((g) => ic(g[0])).join(""),
    `<ul class="ev-goals">${A.goals.map((g) => `<li><span class="ev-ic">${ic(g[0])}</span><b>${g[1]}</b>${g[2]}</li>`).join("")}</ul>`);

  const cnt = [4, 3, 2, 1].map((s) => [s, A.issues.filter((x) => x.s === s).length]).filter((c) => c[1]);
  const principles = [...new Set(A.issues.map((x) => x.p))];
  h += row("عين الخبير", `${N} مشكلات · رصدتُ ${mine}`, A.issues.map((x) => `<i class="sq s${x.s}">${x.s}</i>`).join(""),
    `<div class="ev-sev"><span class="ev-sevt">الخطورة</span>${cnt.map(([s, n]) => `<span class="ev-sevg"><span class="sqs" aria-hidden="true">${`<i class="sq s${s}"></i>`.repeat(n)}</span>درجة ${s}: <b>${n}</b></span>`).join("")}</div>
    <div class="flt" role="group" aria-label="تصفية المشكلات"><button type="button" class="on" aria-pressed="true" data-f="all">الكل</button><button type="button" aria-pressed="false" data-f="mine">ما رصدته</button>${principles.map((p) => `<button type="button" aria-pressed="false" data-f="${p}">${p}</button>`).join("")}</div>
    <ul class="ev-iss">${A.issues.map((x) => `<li class="ev-is" data-p="${x.p}" data-m="${x.mine}">
      <div class="ev-pair" aria-hidden="true"><div class="ev-side"><span class="lbl p">المشكلة</span>${x.pic[0]()}</div><span class="ev-to">←</span><div class="ev-side"><span class="lbl f">الحل</span>${x.pic[1]()}</div></div>
      <div class="ev-tx"><span class="sq s${x.s}"><span class="sr-only">الخطورة </span>${x.s}</span><p><b>${x.t}</b> <small>${x.p}${x.mine ? " · رصدته" : ""}</small></p></div>
      <p class="ev-fix">${x.fix}</p></li>`).join("")}</ul>
    <button type="button" class="ev-more" hidden>عرض باقي المشكلات (${N - 3})</button>
    <p class="hint">الشاشات رسوم مبسّطة للمشكلة وحلها، واللقطات الحقيقية في «الأدلة».</p>
    <h4 class="vt2">ترتيب الإصلاح</h4><ol class="ev-prio">${A.prio.map((p, i) => `<li><b aria-hidden="true">${i + 1}</b>${p}</li>`).join("")}</ol>`, true);

  const W = A.walk;
  h += row("المحاكاة مع سارة", W.role, W.steps.map(() => `<i class="ok">✓</i>`).join("<u></u>"),
    `<div class="persona2"><div class="av" aria-hidden="true">س</div><div><b>سارة، 24</b>خريجة جديدة · تستخدم المنصة أول مرة · شخصية افتراضية</div></div>
    <ol class="ev-walk">${W.steps.map((s) => `<li><span class="ev-stp">${ic(s[0])}<i aria-hidden="true">✓</i></span>${s[1]}<span class="sr-only">، نجحت</span></li>`).join("")}</ol>
    <h4 class="vt2">التوصيات</h4>${tiles(W.recs)}`);

  const mx = Math.max(...A.klm.m.map((m) => m[1])), mn = Math.min(...A.klm.m.map((m) => m[1]));
  h += row("حساب الوقت", A.klm.goal, `<span class="ev-mb">${A.klm.m.map((m) => `<i class="${m[1] === mn ? "win" : ""}" style="width:${(m[1] / mx) * 100}%"></i>`).join("")}</span><em>${mn.toFixed(2)} ث</em>`,
    `<div class="ev-race">${A.klm.m.map((m) => `<div class="ln${m[1] === mn ? " win" : ""}"><span>${m[0]}</span><div class="tk" aria-hidden="true"><i style="width:${(m[1] / mx) * 100}%"></i></div><b>${m[1].toFixed(2)} ث</b>${m[1] === mn ? '<em>الأسرع</em>' : ""}</div>`).join("")}</div><p class="hint">زمن نظري لمستخدم خبير، للمقارنة فقط</p>`);

  const U = A.users;
  const score = (t: Task) => t.done !== undefined ? `${people(t.done)}<span class="ev-n">${t.done}/5</span>` : t.pct !== undefined ? `<span class="ev-pct" aria-hidden="true"><i style="width:${t.pct}%"></i></span><span class="ev-n">${t.pct}%</span>` : "";
  const uMini = U.sus ? `<span class="ev-mu">${ic("user").repeat(5)}</span><em>SUS ${U.avg}</em>` : `<span class="ev-mu">${ic("user").repeat(5)}</span>`;
  const sus = U.sus ? `<h4 class="vt2">مقياس SUS · كل نقطة مشارك</h4><div class="sus2" role="img" aria-label="درجات المشاركين: ${U.sus.join("، ")}. المتوسط ${U.avg}، والمتوسط المرجعي 68"><div class="ax"></div><div class="ref" style="left:68%"><span>متوسط مرجعي 68</span></div>${U.sus.map((s) => `<i style="left:${s}%"></i>`).join("")}<b style="left:${U.avg}%">${U.avg}</b></div>` : "";
  const rank = U.rank ? `<h4 class="vt2">ترتيب المشكلات حسب التكرار</h4>${U.rank.map((r) => `<div class="rk"><span>${r[0]}</span><div aria-hidden="true"><i style="--w:${(r[1] / 40) * 100}%"></i></div><b>${r[1]}% · ${r[2]}</b></div>`).join("")}` : "";
  h += row("المستخدمون", U.n, uMini,
    `<ul class="ev-task">${U.tasks.map((t) => `<li><div class="ev-th"><span class="ev-ic">${ic(t.i)}</span><b>${t.t}</b></div>${score(t) ? `<div class="ev-sc">${score(t)}</div>` : ""}${t.meta ? `<small>${t.meta}</small>` : ""}<q>${t.q}</q></li>`).join("")}</ul>${rank}${sus}
    <h4 class="vt2">التوصيات</h4>${tiles(U.recs)}
    <h4 class="vt2">خطوات الاختبار</h4><ol class="ev-prio line">${U.protocol.map((p, i) => `<li><b aria-hidden="true">${i + 1}</b>${p}</li>`).join("")}</ol>`);

  if (A.eye) {
    h += row("تتبع العين", "ثلاثة مشاركين", `<img src="${img}labayh-heat.webp" alt="" loading="lazy" decoding="async">`,
      `<div class="eyeg"><img src="${img}labayh-heat.webp" alt="خريطة حرارية تبيّن أماكن النظر في موقع لبيه" loading="lazy" decoding="async"><div>${A.eye.map((e) => `<div class="rk"><span>${e[0]}</span><div aria-hidden="true"><i style="--w:${(e[1] / 1.75) * 100}%;background:${e[1] > 1 ? "#E0663F" : "var(--ac)"}"></i></div><b>${e[1]} ث</b></div>`).join("")}<p class="hint">طول الشريط يمثل وقت أول نظرة، والبرتقالي يعني التأخر</p></div></div>`);
  }
  h += row("الأدلة", "لقطات من التقييم", A.shots.slice(0, 3).map((s) => `<img src="${img}${s[0]}" alt="" loading="lazy" decoding="async">`).join(""),
    `<div class="shots2">${A.shots.map((s) => `<figure><img src="${img}${s[0]}" alt="${s[1]}" loading="lazy" decoding="async"><figcaption>${s[1]}</figcaption></figure>`).join("")}</div>`);

  const i = ORDER.indexOf(k), other = ORDER.filter((x) => x !== k).sort((a, b) => ((ORDER.indexOf(a) - i + 3) % 3) - ((ORDER.indexOf(b) - i + 3) % 3));
  h += `<div class="ev-next" role="group" aria-label="الانتقال إلى منصة أخرى"><p>انتهى تقييم ${A.name}، والباقي منصتان:</p>${other.map((o) => `<button type="button" data-go="${ORDER.indexOf(o)}" style="--ac:${APPS[o].ac};--at:${APPS[o].at};--act:${APPS[o].act}"><img src="${img}${APPS[o].thumb}" alt="" loading="lazy" decoding="async"><span><small>تقييم</small> <b>${APPS[o].name}</b></span><i aria-hidden="true">←</i></button>`).join("")}</div>`;
  return h;
}
