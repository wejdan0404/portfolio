// Nusuk audit page: the three long paragraphs of the journey (WAVE, Silktide, recommendations) as counted drawings.
// Silktide counts follow the tool's own screenshot (10 / 5 / 4), not the report text (64 / 32 / 2).
type Text = { ar: string; en: string };
export interface Finding { n: number; label: Text; note?: Text; art: (locale: "ar" | "en") => string; }
export interface Fix { icon: string; label: Text; note?: Text; }

const FACE = "var(--nf-face)", DEEP = "var(--nf-deep)", LINE = "var(--text-muted)", INK = "var(--text-accent)", FAINT = "var(--nf-faint)";
const svg = (w: number, h: number, body: string) =>
  `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true" focusable="false">${body}</svg>`;
const times = (n: number, draw: (i: number) => string) => Array.from({ length: n }, (_, i) => draw(i)).join("");

/** n words too faint to read. */
const faintWords = (n: number, cols: number, dx: number, dy: number, size: number) => (locale: "ar" | "en") =>
  svg(cols * dx, Math.ceil(n / cols) * dy, times(n, (i) =>
    `<text x="${(i % cols) * dx + dx / 2}" y="${Math.floor(i / cols) * dy + dy * 0.68}" text-anchor="middle" font-size="${size}" style="fill:${FAINT}">${locale === "ar" ? "نص" : "Aa"}</text>`));
/** n raised buttons with nothing written on them. */
const emptyButtons = (n: number, cols: number) => () =>
  svg(cols * 30 - 6, Math.ceil(n / cols) * 20 - 3, times(n, (i) => {
    const x = (i % cols) * 30, y = Math.floor(i / cols) * 20;
    return `<rect x="${x}" y="${y + 4}" width="24" height="13" rx="6" style="fill:${DEEP}"/><rect x="${x}" y="${y}" width="24" height="13" rx="6" style="fill:${FACE}"/>`;
  }));
/** Fourteen first-level headings over an empty second level. */
const headings = () => svg(196, 88,
  times(14, (i) => `<rect x="${i * 14}" y="0" width="9" height="38" rx="4.5" style="fill:${DEEP}"/>`)
  + `<rect x="1" y="55" width="189" height="30" rx="8" style="fill:none;stroke:${LINE};stroke-width:2;stroke-dasharray:6 6"/>`);
const fields = () => svg(200, 30, times(5, (i) => `<rect x="${i * 40 + 5}" y="2" width="30" height="26" rx="7" style="fill:none;stroke:${LINE};stroke-width:1.8"/><path d="M${i * 40 + 20} 9v12" style="stroke:${INK};stroke-width:2"/>`));
const controls = () => svg(140, 24, times(5, (i) => `<rect x="${i * 28 + 4}" y="2" width="20" height="20" rx="6" style="fill:${FACE};stroke:${LINE};stroke-width:1.6"/><path d="M${i * 28 + 11} 9l6 6m0-6-6 6" style="stroke:${INK};stroke-width:2;stroke-linecap:round"/>`));
const links = () => svg(200, 26, times(5, (i) => `<circle cx="${i * 40 + 13}" cy="9" r="3.5" style="fill:${LINE}"/><circle cx="${i * 40 + 24}" cy="9" r="3.5" style="fill:${LINE}"/><path d="M${i * 40 + 5} 21h30" style="stroke:${INK};stroke-width:2.4;stroke-linecap:round"/>`));
const pictures = () => svg(232, 44, times(4, (i) => { const x = i * 59; return `<rect x="${x + 1}" y="1" width="52" height="42" rx="8" style="fill:${FACE};stroke:${LINE};stroke-width:1.6"/><path d="M${x + 9} 36l13-15 9 9 7-7 9 13z" style="fill:${DEEP}"/><circle cx="${x + 38}" cy="13" r="4" style="fill:${INK}"/>`; }));
const missingId = () => svg(80, 34, `<rect x="1.5" y="3" width="77" height="28" rx="8" style="fill:none;stroke:${LINE};stroke-width:2;stroke-dasharray:5 5"/><text x="40" y="22" text-anchor="middle" font-size="14" style="fill:${INK}">id</text>`);

export const WAVE: Finding[] = [
  { n: 85, label: { ar: "حالة تباين منخفض", en: "low-contrast instances" }, art: faintWords(85, 17, 19, 11.5, 10) },
  { n: 30, label: { ar: "زرًا فارغًا", en: "empty buttons" }, art: emptyButtons(30, 10) },
  { n: 14, label: { ar: "عنوانًا من المستوى الأول", en: "first-level headings" }, note: { ar: "دون أي عنوان من المستوى الثاني", en: "with no second-level heading at all" }, art: headings },
];
export const SILKTIDE: Finding[] = [
  { n: 10, label: { ar: "حالات تباين منخفض", en: "low-contrast instances" }, note: { ar: "بين 2.15:1 و2.93:1", en: "between 2.15:1 and 2.93:1" }, art: faintWords(10, 5, 28, 25, 15) },
  { n: 5, label: { ar: "حقول بلا تسمية", en: "fields without a label" }, art: fields },
  { n: 5, label: { ar: "مشكلات في العناصر التفاعلية", en: "issues in interactive controls" }, art: controls },
  { n: 5, label: { ar: "روابط غير واضحة الغرض", en: "links with unclear purpose" }, art: links },
  { n: 4, label: { ar: "صور بلا نص بديل", en: "images without alt text" }, art: pictures },
  { n: 1, label: { ar: "معرّف ARIA مفقود", en: "missing ARIA label ID" }, art: missingId },
];

export const FIXES: Fix[] = [
  { icon: "M12 3a9 9 0 1 0 0 18zM12 3a9 9 0 0 1 0 18", label: { ar: "التباين إلى 4.5:1", en: "Contrast to 4.5:1" } },
  { icon: "M3 5h18v10H3zM7 12l3-3 3 3 2-2 3 3M6 19h12", label: { ar: "نص بديل مفيد للصور", en: "Useful alt text" } },
  { icon: "M4 7h16v7H4zM8 10.5h8M12 14v4M9 18h6", label: { ar: "تسميات ARIA صحيحة", en: "Correct ARIA labels" }, note: { ar: "بلا أزرار أو روابط فارغة", en: "with no empty buttons or links" } },
  { icon: "M5 5h14M9 11h10M13 17h6", label: { ar: "عناوين وقوائم أوضح", en: "Clearer headings and lists" }, note: { ar: "ومعالجة الروابط المكررة", en: "with redundant links fixed" } },
];
export const FIXES_TOOL_3: Fix[] = [
  { icon: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11zM12 19a4 4 0 0 1-3-4", label: { ar: "ألوان وتباين وخطوط قابلة للتغيير", en: "Adjustable colours, contrast and fonts" } },
  { icon: "M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.5 15.5 20 20M10.5 7.500v6M7.5 10.500h6", label: { ar: "تكبير دون فيضان النص", en: "Zoom without text overflow" } },
  { icon: "M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M8 14h8", label: { ar: "تنقل بلوحة المفاتيح", en: "Keyboard navigation" } },
  { icon: "M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4", label: { ar: "تنقل بالأوامر الصوتية", en: "Navigation by speech recognition" } },
  { icon: "M11 5 6.5 9H3v6h3.500L11 19zM15 9.200a4 4 0 0 1 0 5.600M17.8 6.500a8 8 0 0 1 0 11", label: { ar: "تنقل بقارئ الشاشة", en: "Navigation with a screen reader" } },
];
