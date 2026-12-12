/* Drive-thru voice assistant: dialogue engine. Pure TypeScript, no DOM, so it runs in tests.
   Built from the VUI design specification:
   - menu and price list (spec p.3). A "meal" is the main item plus medium fries and a medium drink at list prices.
   - confirmation rule: explicit for customised orders and payment, implicit for simple additions (spec p.6).
   - repair: invalid input, unclear input, mid-order changes (spec pp.8-9, 18-19).
   Prompts for silence and over-long speech are written for this prototype; the spec sets the timeouts only. */

export type Lang = "ar" | "en";
export type Kind = "bigmac" | "fries" | "nuggets" | "mcflurry" | "drink";
export type Size = "small" | "medium" | "large";
export type Flavor = "cola" | "sprite" | "fanta";
export type Mod = "no-pickles" | "cheddar" | "no-onions" | "ketchup";

export interface Line {
  id: number;
  kind: Kind;
  qty: number;
  size?: Size;
  pieces?: 6 | 9 | 20;
  flavor?: Flavor;
  mods: Mod[];
  /** undefined: no sauce. "" : sauce without a name. */
  sauce?: string;
}

interface Parsed extends Omit<Line, "id"> {
  meal?: boolean;
  fromMeal?: boolean;
  sizeSaid?: boolean;
  piecesSaid?: boolean;
  noSauce?: boolean;
}

export interface LogEntry {
  intent: string;
  confirm?: "explicit" | "implicit";
  repair?: "unclear" | "invalid" | "vague";
  note: string;
}

export interface Turn {
  say: string;
  log: LogEntry;
  order: Line[];
  total: number;
  stage: "ordering" | "paused" | "done";
  expects: string;
  chips: string[];
}

type Pending =
  | null
  | { type: "anything-else" }
  | { type: "confirm-items" }
  | { type: "correct" }
  | { type: "flavor"; index: number }
  | { type: "drink-size"; index: number }
  | { type: "offer"; offer: "sauce" | "large-drink" | "customize"; lineId: number }
  | { type: "which-meal"; extras: Parsed[] }
  | { type: "confirm-order" }
  | { type: "review-offer" }
  | { type: "add-what" }
  | { type: "modify-what" }
  | { type: "remove-what" }
  | { type: "confirm-clear" };

type Reason = "custom" | "many" | "repair" | "long" | "meal";
interface Draft { items: Parsed[]; reasons: Set<Reason> }
interface Out extends LogEntry { say: string }

/* ---------- prices (spec p.3) ---------- */
export function unitPrice(l: Omit<Line, "id">): number {
  switch (l.kind) {
    case "bigmac": return 25 + (l.mods.includes("cheddar") ? 3 : 0);
    case "fries": return l.size === "small" ? 5 : l.size === "large" ? 15 : 10;
    case "nuggets": return (l.pieces === 20 ? 35 : l.pieces === 9 ? 20 : 15) + (l.sauce !== undefined ? 2 : 0);
    case "mcflurry": return 12;
    case "drink": return l.size === "large" ? 13 : 8;
  }
}
export const linePrice = (l: Omit<Line, "id">) => unitPrice(l) * l.qty;
export const orderTotal = (lines: Omit<Line, "id">[]) => lines.reduce((s, l) => s + linePrice(l), 0);

/* ---------- text normalisation ---------- */
export function norm(s: string): string {
  return s
    .toLowerCase()
    .replace(/[ً-ٰٟـ]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const NUM_WORDS: Record<string, number> = {
  واحد: 1, واحده: 1, وحده: 1, حبه: 1, اثنين: 2, اثنتين: 2, ثنتين: 2, ثنين: 2, حبتين: 2, ثلاث: 3, ثلاثه: 3,
  اربع: 4, اربعه: 4, خمس: 5, خمسه: 5, ست: 6, سته: 6, سبع: 7, سبعه: 7, ثمان: 8, ثماني: 8, ثمانيه: 8,
  تسع: 9, تسعه: 9, عشر: 10, عشره: 10, عشرين: 20, عشرون: 20,
  a: 1, an: 1, one: 1, two: 2, couple: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twenty: 20,
};
function numOf(token: string): number | undefined {
  let t = token;
  if (/^\d+$/.test(t)) return parseInt(t, 10);
  if (NUM_WORDS[t] !== undefined) return NUM_WORDS[t];
  if (t.length > 1 && t.startsWith("و")) {
    t = t.slice(1);
    if (/^\d+$/.test(t)) return parseInt(t, 10);
    if (NUM_WORDS[t] !== undefined) return NUM_WORDS[t];
  }
  return undefined;
}
const toks = (s: string) => s.split(" ").filter(Boolean);

/* ---------- lexicon ---------- */
const ITEM_PATTERNS: { kind: Kind; flavor?: Flavor; generic?: boolean; re: RegExp }[] = [
  { kind: "bigmac", re: /بي[جقغك] ?ما[كقج]|بق ?ماك|big ?mac|همبر[جغ]ر|بر[جغ]ر|\bburgers?/gu },
  { kind: "fries", re: /بطاطس|بطاطا|فرايز|\bfrench fries|\bfries|\bchips/gu },
  { kind: "nuggets", re: /نا[جقغك]تس|ن[جقغ]تس|ناجيتس|قطع ال?دجاج|\bchicken nuggets?|\bnuggets?/gu },
  { kind: "mcflurry", re: /ما?ك ?فلوري|\bmc ?flurr(?:y|ies)|\bflurr(?:y|ies)|ايس ?كريم|\bice ?cream/gu },
  { kind: "drink", flavor: "cola", re: /كوكا ?كولا|كولا|كوك(?!\p{L})|\bcoca ?cola|\bcokes?|\bcola/gu },
  { kind: "drink", flavor: "sprite", re: /سبرا?يت|\bsprites?/gu },
  { kind: "drink", flavor: "fanta", re: /فانتا|\bfantas?/gu },
  { kind: "drink", generic: true, re: /مشروب(?:ات)?(?: غازي)?|\bsoft drinks?|\bdrinks?|\bsodas?/gu },
];
const SIZE_RE: [Size, RegExp][] = [
  ["small", /صغير|\bsmall|سمول/u],
  ["medium", /وسط|متوسط|\bmedium|\bregular|ميديم/u],
  ["large", /كبير|\blarge|\bbig(?! ?mac)|لارج/u],
];
const MEAL_RE = /وجب[هت]|\bmeal|\bcombo|كومبو/u;
const UNAVAILABLE_DRINK = /بي?بسي|\bpepsi|سفن ?اب|\bseven ?up|\b7 ?up|ميرندا|\bmirinda/u;
const UNAVAILABLE_ITEM = /(?:^| )(?:ماء|مويه|مياه|قهوه|شاي|عصير|سلطه|شاورما|بيتزا)(?: |$)|\bwater|\bcoffee|\btea\b|\bjuice|\bsalad|\bpizza|\bmilkshake/u;

const NO_PICKLES = /(?:بدون|بلا|من غير|شيل[يو]?|لا تحط[يو]?|ما (?:ابغي|ابي|اريد)) (?:ال)?مخلل|\b(?:no|without|remove(?: the)?|hold(?: the)?|minus) pickles?\b/u;
const NO_ONIONS = /(?:بدون|بلا|من غير|شيل[يو]?|لا تحط[يو]?|ما (?:ابغي|ابي|اريد)) (?:ال)?بصل|\b(?:no|without|remove(?: the)?|hold(?: the)?|minus) onions?\b/u;
const CHEESE = /جبن|شيدر|\bcheese|\bcheddar/u;
const NO_CHEESE = /(?:بدون|بلا|من غير) (?:ال)?(?:جبن|شيدر)|\b(?:no|without) (?:cheese|cheddar)/u;
const KETCHUP = /كا?تشب|\bketchup/u;
const SAUCE = /صوص|صلص[هت]|\bsauces?\b|باربي?كيو|\bbbq|\bbarbe[cq]ue|خردل|\bmustard/u;
const NO_SAUCE = /(?:بدون|بلا|من غير) (?:ال)?(?:صوص|صلص)|\b(?:no|without) sauces?\b/u;

function sauceName(t: string, lang: Lang): string {
  if (/باربي?كيو|\bbbq|\bbarbe[cq]ue/u.test(t)) return lang === "ar" ? "باربكيو" : "barbecue";
  if (KETCHUP.test(t)) return lang === "ar" ? "كاتشب" : "ketchup";
  if (/خردل|\bmustard/u.test(t)) return lang === "ar" ? "خردل" : "mustard";
  return "";
}
const findSize = (t: string): Size | undefined => SIZE_RE.find(([, re]) => re.test(t))?.[0];
function findMods(t: string): Mod[] {
  const m: Mod[] = [];
  if (NO_PICKLES.test(t)) m.push("no-pickles");
  if (NO_ONIONS.test(t)) m.push("no-onions");
  if (CHEESE.test(t) && !NO_CHEESE.test(t)) m.push("cheddar");
  return m;
}
function findPieces(t: string, allowBare: boolean): 6 | 9 | 20 | undefined {
  const ts = toks(t);
  for (let i = 0; i < ts.length; i++) {
    const v = numOf(ts[i]);
    if (v === undefined) continue;
    const unit = ts[i + 1] && /^(?:قطع|قطعه|حبات|حبه|pieces?|pcs?|pc)$/u.test(ts[i + 1]);
    if ((unit || allowBare) && (v === 6 || v === 9 || v === 20)) return v;
  }
  return undefined;
}

/* ---------- intents ---------- */
const YES = /^(?:نعم|ايوه|ايوا|ايه|اي|اجل|بلي|صح|صحيح|تمام|اكيد|طيب|اوكي|اوك|ماشي|يب|زين|مضبوط|موافق|اكد\p{L}*|تاكيد|ok|okay|yes|yeah|yep|yup|yea|correct|right|sure|confirm\p{L}*|please do|go ahead|that s right|that s correct)(?=\s|$)/u;
const NO = /^(?:لا|لاء|مو|مش|غلط|خطا|no|nope|nah|not|wrong|incorrect)(?=\s|$)/u;
const DONE = /(?:^|\s)(?:بس كذا|بس خلاص|بس|خلاص|هذا كل شي\p{L}*|هذا كله|كذا تمام|يكفي|لا شكرا|لا شي\p{L}*|ما (?:ابغي|ابي|اريد) (?:شي\p{L}*|غيره)|انتهيت|خلصت|that s (?:all|it)|thats (?:all|it)|that is (?:all|it)|that ll be all|nothing else|no thanks|no thank you|i m done|im done|i am done|done|finish(?:ed)?)(?=\s|$)/u;
const DONE_STRONG = /(?:^|\s)(?:بس كذا|بس خلاص|بس|خلاص|هذا كل شي\p{L}*|هذا كله|كذا تمام|يكفي|انتهيت|خلصت|that s (?:all|it)|thats (?:all|it)|that is (?:all|it)|that ll be all|nothing else|i m done|im done|i am done|done|finish(?:ed)?)(?=\s|$)/u;
const REVIEW = /راجع|مراجعه|كرر|اعد (?:ال)?طلب|عيد|وش طلبي|ايش طلبي|ما ?هو طلبي|اقرا\p{L}* (?:لي )?(?:ال)?طلب|\breview\b|\brepeat\b|read (?:it|that|my order)(?: back)?|what s (?:in )?my order|what did i order/u;
const MENU = /(?:ال)?قايمه|(?:ال)?قائمه|(?:ال)?منيو|وش عندك\p{L}*|ايش عندك\p{L}*|ماذا لديك\p{L}*|وش فيه|ايش فيه|ساعد\p{L}*|مساعده|\bmenu\b|what do you (?:have|sell|offer)|what can i (?:order|get|have)|\bhelp\b|\boptions\b/u;
const GUIDE = /ضعيف\p{L}* (?:ال)?بصر|كفيف|ما (?:ا|ن)شوف|ما اقدر اشوف|لا اري|ارشد\p{L}*|وجهني|محدود\p{L}* (?:ال)?حركه|can t see|cannot see|visually impaired|\bblind\b|low vision|guide me|limited mobility/u;
const PRICE = /بكم|كم سعر|كم يكلف|كم (?:ال)?سعر|how much (?:is|are|for|does)|price of|what s the price/u;
const TOTAL = /كم (?:صار )?(?:ال)?(?:مجموع|حساب)|(?:ال)?مجموع|(?:ال)?حساب|\btotal\b|how much/u;
const REMOVE = /احذف\p{L}*|حذف|الغ\p{L}*|امسح\p{L}*|بلاش|شيل\p{L}*|ما (?:ابغي|ابي|اريد)(?= )|\bcancel\b|\bremove\b|\bdelete\b|\bdrop\b|take off|get rid of|\bscratch\b/u;
const CLEAR = /(?:الغ\p{L}*|احذف\p{L}*|امسح\p{L}*) (?:ال)?(?:طلب|كل شي\p{L}*)|\b(?:cancel|clear|delete) (?:my |the )?(?:whole |entire )?(?:order|everything)|\bstart over\b|ابدا من جديد|نبدا من جديد/u;
const MODIFY = /غير\p{L}*|بدل\p{L}*|عدل\p{L}*|تعديل|تغيير|اخصص|خصص\p{L}*|تخصيص|كبر\p{L}*|صغر\p{L}*|(?:^|\s)(?:خل|خلي|خله|خليه|خلها|خليها)(?=\s)|\bchange\b|\bmake\b|\bswap\b|\bswitch\b|\bupgrade\b|\bmodify\b|\bupdate\b|\bcustomi[sz]e\b|\binstead\b|بدال|بدلا/u;
const GREETING = /^(?:السلام عليكم(?: ورحمه الله(?: وبركاته)?)?|سلام عليكم|سلام|مرحبا|هلا(?: والله)?|اهلا|هاي|صباح الخير|مساء الخير|hello|hi|hey|good (?:morning|evening|afternoon))(?=\s|$)/u;
const SALAM = /^(?:السلام عليكم|سلام عليكم|سلام)/u;
const THANKS = /^(?:شكرا(?: لك| جزيلا)?|مشكور\p{L}*|يعطيك العافيه|thanks(?: a lot)?|thank you(?: very much)?)$/u;
const WAIT = /^(?:لحظه|دقيقه|ثواني|ثانيه|انتظر\p{L}*|استن\p{L}*|لحظه لو سمحت|wait|hold on|one (?:sec|second|moment)|just a (?:sec|second|moment)|give me a (?:sec|second|moment))$/u;
const GROW = /كبر\p{L}*|\bupgrade\b|\bbigger\b|\bupsize\b/u;
const SHRINK = /صغر\p{L}*|\bsmaller\b|\bdownsize\b/u;
const ADD_BARE = /^(?:(?:لحظه|طيب|و)\s)?(?:اضف\p{L}*|اضيف\p{L}*|ضيف\p{L}*|زد|زود\p{L}*|زيد\p{L}*|ابغي|ابي|اريد|ودي|عطني|اعطني|حط\p{L}*|add|i want|i d like|i would like|give me|can i (?:get|have)|i ll (?:have|take|get))(?:\s(?:a|an|the|some|to|please|لي|لو سمحت))*$/u;

/* ---------- utterance parsing ---------- */
interface Utterance {
  items: Parsed[];
  mealWord: boolean;
  unavailable: "drink" | "item" | null;
  attrs: { size?: Size; pieces?: 6 | 9 | 20; mods: Mod[]; ketchup: boolean; sauce?: string; noSauce: boolean };
}

export function parseUtterance(n: string, lang: Lang): Utterance {
  type M = { kind: Kind; flavor?: Flavor; generic?: boolean; start: number; end: number; latin: boolean };
  let ms: M[] = [];
  for (const p of ITEM_PATTERNS) {
    p.re.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = p.re.exec(n))) {
      ms.push({ kind: p.kind, flavor: p.flavor, generic: p.generic, start: m.index, end: m.index + m[0].length, latin: /[a-z]/.test(m[0]) });
      if (m[0].length === 0) p.re.lastIndex++;
    }
  }
  ms.sort((a, b) => a.start - b.start || b.end - b.start - (a.end - a.start));
  const kept: M[] = [];
  for (const m of ms) if (!kept.length || m.start >= kept[kept.length - 1].end) kept.push(m);
  // "مشروب سبرايت" / "a drink ... sprite": one drink, not two
  ms = [];
  for (let i = 0; i < kept.length; i++) {
    const a = kept[i], b = kept[i + 1];
    if (b && a.kind === "drink" && b.kind === "drink" && a.generic !== b.generic && toks(n.slice(a.end, b.start)).length <= 1) {
      ms.push({ ...a, flavor: a.flavor ?? b.flavor, generic: false, end: b.end, latin: a.latin || b.latin });
      i++;
    } else ms.push(a);
  }

  const CONJ = /\b(?:and|plus|also|then|as well as)\b/g;
  const items: Parsed[] = [];
  let claimedByPrev: 6 | 9 | 20 | undefined;
  for (let i = 0; i < ms.length; i++) {
    const m = ms[i], prev = ms[i - 1], next = ms[i + 1];
    const gapB = n.slice(prev ? prev.end : 0, m.start);
    const gapA = n.slice(m.end, next ? next.start : n.length);
    let before = "", after = "", afterShared = false;
    if (m.latin) {
      const parts = gapB.split(CONJ);
      before = prev ? parts[parts.length - 1] : gapB;
      const aParts = gapA.split(CONJ);
      after = aParts[0];
      afterShared = !!next && aParts.length === 1;
    } else {
      const bt = toks(gapB);
      before = bt.slice(-2).join(" ");
      const at = toks(gapA);
      // a number right before the next Arabic item is that item's quantity
      if (next && !next.latin && at.length && numOf(at[at.length - 1]) !== undefined) {
        const v = numOf(at[at.length - 1])!;
        const loneNuggetCount = m.kind === "nuggets" && at.length === 1 && (v === 6 || v === 9 || v === 20);
        if (!loneNuggetCount) at.pop();
      }
      after = at.join(" ");
    }
    const it: Parsed = { kind: m.kind, qty: 1, mods: [] };
    if (m.flavor) it.flavor = m.flavor;

    const bTok = toks(before);
    const lastB = bTok[bTok.length - 1];
    const lastNum = lastB !== undefined ? numOf(lastB) : undefined;

    // size
    const sizeAfter = afterShared ? undefined : findSize(after);
    const size = m.latin ? findSize(before) ?? sizeAfter : findSize(after);
    if (size && (m.kind === "fries" || m.kind === "drink")) { it.size = size; it.sizeSaid = true; }

    // nuggets: pieces and quantity
    if (m.kind === "nuggets") {
      const pieces = findPieces(after, !afterShared) ?? findPieces(before, true) ?? claimedByPrev;
      if (pieces) { it.pieces = pieces; it.piecesSaid = true; }
      const q = bTok.map(numOf).filter((v): v is number => v !== undefined && v !== pieces && v >= 1 && v <= 5);
      if (q.length) it.qty = q[q.length - 1];
      if (NO_SAUCE.test(after)) it.noSauce = true;
      else if (SAUCE.test(after) || KETCHUP.test(after)) it.sauce = sauceName(after, lang);
    } else {
      const nums = (m.latin ? bTok.slice(-3) : bTok.slice(-1)).map(numOf).filter((v): v is number => v !== undefined);
      const q = nums.length ? nums[nums.length - 1] : lastNum;
      if (q !== undefined && q >= 1 && q <= 10) it.qty = q;
    }
    claimedByPrev = undefined;

    if (m.kind === "bigmac") {
      it.mods = findMods(after);
      if (KETCHUP.test(after)) it.mods.push("ketchup");
    }
    items.push(it);
  }

  const mealWord = MEAL_RE.test(n);
  if (mealWord) {
    const mains = items.filter((x) => x.kind === "bigmac" || x.kind === "nuggets");
    if (mains.length) {
      mains[0].meal = true;
      if (/وجبتين/u.test(n) && mains[0].qty === 1) mains[0].qty = 2;
    }
  }
  const noSauce = NO_SAUCE.test(n);
  return {
    items,
    mealWord,
    unavailable: UNAVAILABLE_DRINK.test(n) ? "drink" : UNAVAILABLE_ITEM.test(n) ? "item" : null,
    attrs: {
      size: findSize(n),
      pieces: findPieces(n, true),
      mods: findMods(n),
      ketchup: KETCHUP.test(n),
      sauce: !noSauce && SAUCE.test(n) ? sauceName(n, lang) : undefined,
      noSauce,
    },
  };
}

/* ---------- wording ---------- */
function riyals(n: number, lang: Lang): string {
  if (lang === "en") return `${n} riyal${n === 1 ? "" : "s"}`;
  const r = n % 100;
  if (n === 1) return "ريال واحد";
  if (n === 2) return "ريالان";
  if (r >= 3 && r <= 10) return `${n} ريالات`;
  if (r >= 11) return `${n} ريالاً`;
  return `${n} ريال`;
}
export const money = riyals;

const FLAVOR: Record<Lang, Record<Flavor, string>> = {
  ar: { cola: "كوكاكولا", sprite: "سبرايت", fanta: "فانتا" },
  en: { cola: "Coke", sprite: "Sprite", fanta: "Fanta" },
};
const SIZE: Record<Lang, Record<Size, string>> = {
  ar: { small: "صغير", medium: "وسط", large: "كبير" },
  en: { small: "small", medium: "medium", large: "large" },
};

export function describe(l: Omit<Line, "id">, lang: Lang): string {
  const q = l.qty > 1 ? `${l.qty} ` : "";
  const plural = l.qty > 1;
  if (lang === "ar") {
    switch (l.kind) {
      case "bigmac": {
        const parts = ["بيق ماك"];
        if (l.mods.includes("no-pickles")) parts.push("بدون مخلل");
        if (l.mods.includes("no-onions")) parts.push("بدون بصل");
        if (l.mods.includes("cheddar")) parts.push("مع جبنة شيدر");
        if (l.mods.includes("ketchup")) parts.push("مع كاتشب إضافي");
        return q + parts.join(" ");
      }
      case "fries": return `${q}بطاطس ${SIZE.ar[l.size ?? "medium"]}`;
      case "nuggets": {
        const p = l.pieces ?? 6;
        const s = l.sauce === undefined ? "" : l.sauce ? ` مع صوص ${l.sauce}` : " مع صوص";
        return `${q}ناجتس ${p} ${p === 20 ? "قطعة" : "قطع"}${s}`;
      }
      case "mcflurry": return `${q}ماكفلوري`;
      case "drink": return `${q}${l.flavor ? FLAVOR.ar[l.flavor] : "مشروب"} ${SIZE.ar[l.size === "large" ? "large" : "medium"]}`;
    }
  }
  switch (l.kind) {
    case "bigmac": {
      const parts = [plural ? "Big Macs" : "Big Mac"];
      const m: string[] = [];
      if (l.mods.includes("no-pickles")) m.push("without pickles");
      if (l.mods.includes("no-onions")) m.push("without onions");
      if (l.mods.includes("cheddar")) m.push("with extra cheddar");
      if (l.mods.includes("ketchup")) m.push("with extra ketchup");
      return q + parts.concat(m).join(" ");
    }
    case "fries": return `${q}${SIZE.en[l.size ?? "medium"]} fries`;
    case "nuggets": {
      const s = l.sauce === undefined ? "" : l.sauce ? ` with ${l.sauce} sauce` : " with sauce";
      return `${q}${l.pieces ?? 6}-piece Chicken Nuggets${s}`;
    }
    case "mcflurry": return q + (plural ? "McFlurries" : "McFlurry");
    case "drink": return `${q}${SIZE.en[l.size === "large" ? "large" : "medium"]} ${l.flavor ? FLAVOR.en[l.flavor] : "soft drink"}${plural ? "s" : ""}`;
  }
}
function listOf(items: Omit<Line, "id">[], lang: Lang): string {
  const d = items.map((x) => describe(x, lang));
  if (lang === "ar") return d.join("، و");
  if (d.length <= 1) return d.join("");
  return `${d.slice(0, -1).join(", ")} and ${d[d.length - 1]}`;
}
const KIND_NAME: Record<Lang, Record<Kind, string>> = {
  ar: { bigmac: "البيق ماك", fries: "البطاطس", nuggets: "الناجتس", mcflurry: "الماكفلوري", drink: "المشروب" },
  en: { bigmac: "the Big Mac", fries: "the fries", nuggets: "the nuggets", mcflurry: "the McFlurry", drink: "the drink" },
};

const KIND_BARE: Record<Lang, Record<Kind, string>> = {
  ar: { bigmac: "بيق ماك", fries: "بطاطس", nuggets: "ناجتس", mcflurry: "ماكفلوري", drink: "مشروب" },
  en: { bigmac: "Big Mac", fries: "fries", nuggets: "nuggets", mcflurry: "McFlurry", drink: "drink" },
};

const T = {
  ar: {
    greet: "أهلاً بك. ماذا تحب أن تطلب؟",
    askOrder: "ماذا تحب أن تطلب؟",
    askAnything: "أي شيء آخر؟",
    askWhatAdd: "ماذا تحب أن تضيف؟",
    added: (l: string) => `تمت إضافة ${l} إلى طلبك.`,
    confirmQ: (l: string) => `اخترت ${l}. هل هذا صحيح؟`,
    committed: (m: string) => `تمت الإضافة. المجموع الآن ${m}.`,
    whatFix: "حسناً، ما الذي تريد تصحيحه؟",
    flavorQ: "أي مشروب تفضّل: كوكاكولا أم سبرايت أم فانتا؟",
    flavorQMeal: "أي مشروب مع الوجبة: كوكاكولا أم سبرايت أم فانتا؟",
    drinkSizeQ: "المشروب متوفر بحجمين: وسط أو كبير. أيهما تفضّل؟",
    offerSauce: "هل تريد إضافة صوص للناجتس بريالين؟",
    offerLarge: "هل تريد تكبير المشروب بخمسة ريالات؟",
    offerCustomize: "هل تريد تخصيص البيق ماك؟ يمكن إزالة المخلل، أو إضافة جبنة شيدر بثلاثة ريالات.",
    customizeWhich: "ما التخصيص المطلوب: إزالة المخلل، أم إضافة جبنة شيدر؟",
    sauceAdded: (n: string) => (n ? `تمت إضافة صوص ${n}.` : "تمت إضافة الصوص."),
    enlarged: "تم تكبير المشروب.",
    ok: "حسناً.",
    whichMeal: "هل تقصد وجبة بيق ماك أم وجبة ناجتس؟",
    modifyWhat: "أي صنف أو تفصيل تريد تعديله؟",
    removeWhat: "أي صنف تريد حذفه؟",
    drinkChanged: (d: string) => `غيّرت المشروب إلى ${d}.`,
    changed: (d: string) => `تم التعديل: ${d}.`,
    totalNow: (m: string) => `المجموع الآن ${m}.`,
    reviewQ: "هل تريد مراجعة طلبك؟",
    removed: (k: string) => `حذفت ${k} من طلبك.`,
    notInOrder: (k: string) => `لا يوجد ${k} في طلبك.`,
    already: (d: string) => `${d} في طلبك بالفعل.`,
    readback: (l: string, m: string) => `طلبك: ${l}. المجموع ${m}.`,
    confirmOrderQ: "هل أؤكد الطلب؟",
    confirmOrChange: "هل تريد تأكيد الطلب، أم إجراء تغيير آخر؟",
    whatChange: "ما الذي تريد تغييره؟",
    done: "تم تأكيد طلبك. تفضل إلى نافذة الدفع.",
    empty: "طلبك فارغ حتى الآن. ماذا تحب أن تطلب؟",
    sorry: "عذراً، لم ألتقط ذلك.",
    sorryAdd: "عذراً، لم ألتقط ذلك. هل تقصد إضافة صنف؟",
    sorry2: "ما زلت لم ألتقط الإجابة.",
    yesNoHint: "يمكنك قول: نعم، أو لا.",
    miss2: "ما زلت لم ألتقط الطلب. يمكنك قول اسم صنف، مثل: بيق ماك، أو ناجتس، أو بطاطس.",
    miss3: "لنجعلها أسهل.",
    menu: "لدينا بيق ماك، وناجتس دجاج بست قطع أو تسع أو عشرين، وبطاطس، وماكفلوري، ومشروبات: كوكاكولا وسبرايت وفانتا. ماذا تحب أن تطلب؟",
    guide: "بكل سرور، سأذكر الخيارات بصوتي.",
    total: (m: string) => `المجموع حتى الآن ${m}.`,
    priceOf: (d: string, m: string) => `سعر ${d}: ${m}.`,
    unavailableDrink: "هذا المشروب غير متوفر. لدينا كوكاكولا وسبرايت وفانتا. أيها تفضّل؟",
    unavailable: "هذا الصنف غير متوفر في القائمة.",
    still: "ما زلت معك.",
    noRush: "لا داعي للعجلة.",
    pause: "سأتوقف عن الاستماع الآن. يمكن متابعة الطلب في أي وقت.",
    resume: "أهلاً من جديد.",
    stepByStep: "حتى لا يفوتني شيء، لنأخذ الطلب صنفاً صنفاً. ما أول صنف تريده؟",
    addWhich: "ما الصنف الذي تريد إضافته؟",
    okWhat: "حسناً. يمكنك قول اسم صنف، أو قول: راجع طلبي.",
    clearQ: "هل تريد إلغاء الطلب كله؟",
    cleared: "ألغيت الطلب. ماذا تحب أن تطلب؟",
    kept: "حسناً، الطلب كما هو.",
    dropped: "حسناً، ألغيت هذه الإضافة.",
    noSmallDrink: "المشروب متوفر بحجمين فقط: وسط أو كبير.",
    salam: "وعليكم السلام.",
    hello: "أهلاً بك.",
    welcome: "العفو.",
    afterDone: "طلبك مؤكد.",
    afterDoneNew: "لطلب جديد، يكفي ذكر أول صنف.",
    waiting: "لا داعي للعجلة، أنا في انتظارك.",
  },
  en: {
    greet: "Welcome. What would you like to order?",
    askOrder: "What would you like to order?",
    askAnything: "Anything else?",
    askWhatAdd: "What would you like to add?",
    added: (l: string) => `${cap(l)} added to your order.`,
    confirmQ: (l: string) => `You’ve selected ${l}. Is this correct?`,
    committed: (m: string) => `Added. Your total is now ${m}.`,
    whatFix: "Okay, what would you like to correct?",
    flavorQ: "Which drink would you like: Coke, Sprite or Fanta?",
    flavorQMeal: "Which drink with the meal: Coke, Sprite or Fanta?",
    drinkSizeQ: "Drinks come in two sizes: medium or large. Which would you like?",
    offerSauce: "Would you like to add a sauce to the nuggets for 2 riyals?",
    offerLarge: "Would you like to upgrade your drink to a large for 5 riyals?",
    offerCustomize: "Would you like to customize the Big Mac? You can remove the pickles, or add cheddar cheese for 3 riyals.",
    customizeWhich: "Which change would you like: remove the pickles, or add cheddar cheese?",
    sauceAdded: (n: string) => (n ? `${cap(n)} sauce added.` : "Sauce added."),
    enlarged: "Drink upgraded to large.",
    ok: "Okay.",
    whichMeal: "Did you mean a Big Mac meal or a Chicken Nuggets meal?",
    modifyWhat: "Could you specify what item or detail you’d like to change?",
    removeWhat: "Which item would you like to remove?",
    drinkChanged: (d: string) => `Drink updated to ${d}.`,
    changed: (d: string) => `Updated: ${d}.`,
    totalNow: (m: string) => `Your total is now ${m}.`,
    reviewQ: "Would you like to review your order?",
    removed: (k: string) => `I’ve removed ${k} from your order.`,
    notInOrder: (k: string) => `There is no ${k} in your order.`,
    already: (d: string) => `${cap(d)} is already in your order.`,
    readback: (l: string, m: string) => `Your order: ${l}. Your total is ${m}.`,
    confirmOrderQ: "Shall I confirm your order?",
    confirmOrChange: "Would you like to confirm, or make any further changes?",
    whatChange: "What would you like to change?",
    done: "Your order is confirmed. Please proceed to the payment window.",
    empty: "Your order is empty so far. What would you like to order?",
    sorry: "Sorry, I didn’t catch that.",
    sorryAdd: "Sorry, I didn’t catch that. Do you mean to add a product?",
    sorry2: "I still didn’t catch the answer.",
    yesNoHint: "You can say yes or no.",
    miss2: "I still didn’t catch the order. You can say an item name, such as Big Mac, nuggets or fries.",
    miss3: "Let’s make this easier.",
    menu: "We have the Big Mac, Chicken Nuggets in 6, 9 or 20 pieces, fries, the McFlurry, and soft drinks: Coke, Sprite and Fanta. What would you like to order?",
    guide: "Of course, I’ll read the options out loud.",
    total: (m: string) => `Your total so far is ${m}.`,
    priceOf: (d: string, m: string) => `${cap(d)}: ${m}.`,
    unavailableDrink: "That drink isn’t available. We have Coke, Sprite and Fanta. Which would you like?",
    unavailable: "That item isn’t on the menu.",
    still: "I’m still here.",
    noRush: "No rush.",
    pause: "I’ll stop listening for now. You can continue the order at any time.",
    resume: "Welcome back.",
    stepByStep: "So I don’t miss anything, let’s take the order one item at a time. What’s the first item?",
    addWhich: "Which item would you like to add?",
    okWhat: "Okay. You can say an item name, or say: review my order.",
    clearQ: "Do you want to cancel the whole order?",
    cleared: "Order cancelled. What would you like to order?",
    kept: "Okay, the order stays as it is.",
    dropped: "Okay, I’ve dropped that addition.",
    noSmallDrink: "Drinks come in two sizes only: medium or large.",
    salam: "Wa alaikum assalam.",
    hello: "Hello.",
    welcome: "You’re welcome.",
    afterDone: "Your order is confirmed.",
    afterDoneNew: "For a new order, just name the first item.",
    waiting: "No rush, I’m here when you’re ready.",
  },
};
function cap(s: string) { return s.charAt(0).toUpperCase() + s.slice(1); }

const NOTE = {
  ar: {
    greet: "ترحيب، ثم يسلّم الدور للسائق",
    implicit: "طلب بسيط ومعتاد: تأكيد ضمني، يذكر ما أضافه ويكمل",
    explicit: { custom: "طلب معدّل: تأكيد صريح وينتظر الموافقة", many: "عدة أصناف في جملة واحدة: تأكيد صريح", repair: "بعد سوء فهم: تأكيد صريح للاحتياط", long: "كلام طويل: تأكيد صريح للاحتياط", meal: "وجبة من عدة أصناف: تأكيد صريح" },
    yes: "موافقة: تُضاف الأصناف ويُذكر المجموع",
    no: "رفض: يفتح فرع التصحيح",
    corrected: "تصحيح: يعيد قراءة الأصناف بعد التعديل",
    slot: "فهم جزئي: يسأل عن التفصيل الناقص فقط",
    offer: "مبادرة: يقترح خياراً واحداً",
    offerYes: "قبول الاقتراح: ينفّذ ويؤكد ضمنياً",
    offerNo: "رفض الاقتراح: يكمل دون إلحاح",
    vague: "طلب مبهم: يعرض خيارين محددين",
    unclear: "فهم جزئي: يسأل عن التفصيل الناقص فقط",
    invalid1: "لم يُفهم الكلام: يعترف ويقترح المقصود الأقرب",
    invalid2: "تعثر ثانٍ: يعطي أمثلة لما يمكن قوله",
    invalid3: "تعثر ثالث: يقرأ القائمة كاملة",
    modify: "تعديل في منتصف الطلب: ينفّذ ويذكر الأثر ويعرض المراجعة",
    remove: "حذف صنف: ينفّذ ويذكر ما حُذف",
    review: "مراجعة: يقرأ الطلب كاملاً مع المجموع",
    menu: "طلب القائمة: يقرأ الخيارات بصوته",
    total: "سؤال عن السعر: يجيب مباشرة",
    final: "قبل الدفع: يقرأ الطلب كله وينتظر تأكيداً صريحاً",
    finalFresh: "الطلب قُرئ للتو ولم يتغير: يؤكد مباشرة",
    done: "تأكيد نهائي صريح: انتهى الطلب",
    silence1: "صمت 10 ثوانٍ: رسالة متابعة تعيد السؤال",
    silence2: "صمت ثانٍ: يطمئن السائق ويعيد السؤال",
    silence3: "صمت ثالث: يتوقف عن الاستماع",
    resume: "متابعة بعد توقف",
    long: "كلام تجاوز 7 ثوانٍ ولم يُفهم: يطلب الأصناف واحداً واحداً",
    unavailable: "صنف خارج القائمة: يذكر المتوفر",
    clearQ: "إلغاء الطلب كله: قرار خطير، يطلب تأكيداً صريحاً",
    cleared: "أُلغي الطلب بعد تأكيد صريح",
    empty: "لا يوجد طلب بعد: يعيد السؤال",
    social: "تحية أو شكر: يرد بلطف ويعود للسؤال",
    afterDone: "الطلب مؤكد مسبقاً: يبقى في التذكرة حتى يبدأ صنف جديد طلباً جديداً",
    wait: "السائق يطلب مهلة: يطمئنه وينتظر",
  },
  en: {
    greet: "Greeting, then the turn goes to the driver",
    implicit: "Simple, routine order: implicit confirmation, it says what it added and moves on",
    explicit: { custom: "Customised order: explicit confirmation, waits for a yes", many: "Several items in one sentence: explicit confirmation", repair: "After a misunderstanding: explicit confirmation to be safe", long: "Long speech: explicit confirmation to be safe", meal: "A meal of several items: explicit confirmation" },
    yes: "Approved: items are added and the total is stated",
    no: "Rejected: opens the correction branch",
    corrected: "Correction: reads the items back after the change",
    slot: "Partly understood: asks only for the missing detail",
    offer: "Proactive: suggests one option",
    offerYes: "Suggestion accepted: applied with an implicit confirmation",
    offerNo: "Suggestion declined: moves on without pushing",
    vague: "Vague request: offers two specific choices",
    unclear: "Partly understood: asks only for the missing detail",
    invalid1: "Not understood: admits the miss and proposes the likely intent",
    invalid2: "Second miss: gives examples of what can be said",
    invalid3: "Third miss: reads the whole menu",
    modify: "Mid-order change: applies it, states the effect and offers a review",
    remove: "Item removed: applies it and says what was removed",
    review: "Review: reads the whole order with the total",
    menu: "Menu requested: reads the options out loud",
    total: "Price question: answers directly",
    final: "Before payment: reads the whole order and waits for an explicit yes",
    finalFresh: "The order was just read and hasn’t changed: confirms directly",
    done: "Explicit final confirmation: the order is complete",
    silence1: "10 seconds of silence: a follow-up that repeats the question",
    silence2: "Second silence: reassures the driver and repeats the question",
    silence3: "Third silence: stops listening",
    resume: "Resumed after a pause",
    long: "Speech passed 7 seconds and wasn’t understood: asks for one item at a time",
    unavailable: "Item not on the menu: says what is available",
    clearQ: "Cancelling the whole order is risky: asks for an explicit yes",
    cleared: "Order cancelled after an explicit yes",
    empty: "No order yet: asks again",
    social: "Greeting or thanks: replies warmly and returns to the question",
    afterDone: "The order is already confirmed: it stays on the ticket until a new item starts a new order",
    wait: "The driver asks for a moment: reassures and waits",
  },
};

const isCustom = (x: Parsed) =>
  x.qty > 1 || x.mods.length > 0 || x.sauce !== undefined ||
  (x.kind === "fries" && !!x.size && x.size !== "medium") ||
  (x.kind === "drink" && x.size === "large") ||
  (x.kind === "nuggets" && !!x.pieces && x.pieces !== 6);

const sameLine = (a: Omit<Line, "id">, b: Omit<Line, "id">) =>
  a.kind === b.kind && (a.size ?? "medium") === (b.size ?? "medium") && (a.pieces ?? 6) === (b.pieces ?? 6) &&
  a.flavor === b.flavor && a.sauce === b.sauce && [...a.mods].sort().join() === [...b.mods].sort().join();

function clean(p: Parsed): Omit<Line, "id"> {
  const l: Omit<Line, "id"> = { kind: p.kind, qty: p.qty, mods: [...p.mods] };
  if (p.kind === "fries") l.size = p.size ?? "medium";
  if (p.kind === "drink") { l.size = p.size === "large" ? "large" : "medium"; l.flavor = p.flavor; }
  if (p.kind === "nuggets") { l.pieces = p.pieces ?? 6; if (p.sauce !== undefined) l.sauce = p.sauce; }
  return l;
}

/* ---------- the assistant ---------- */
export class Assistant {
  readonly lang: Lang;
  lines: Line[] = [];
  stage: "ordering" | "paused" | "done" = "ordering";
  private nextId = 1;
  private pending: Pending = null;
  private draft: Draft | null = null;
  private misses = 0;
  private silences = 0;
  private offered = new Set<string>();
  private flags = new Map<number, { sizeSaid?: boolean; noSauce?: boolean }>();
  private version = 0;
  private readVersion = -1;
  private get t() { return T[this.lang]; }
  private get note() { return NOTE[this.lang]; }

  constructor(lang: Lang) { this.lang = lang; }

  reset(): void {
    this.lines = []; this.stage = "ordering"; this.nextId = 1; this.pending = null; this.draft = null;
    this.misses = 0; this.silences = 0; this.offered.clear(); this.flags.clear(); this.version = 0; this.readVersion = -1;
  }

  greet(): Turn {
    this.reset();
    return this.turn({ say: this.t.greet, intent: "greet", note: this.note.greet });
  }

  /** The driver said something. `long` marks speech that ran past the 7-second limit. */
  hear(text: string, meta: { long?: boolean } = {}): Turn {
    const n = norm(text);
    const u = parseUtterance(n, this.lang);
    if (this.stage === "done") {
      // A confirmed order stays on the ticket until a new one actually starts:
      // only naming an item opens a new order; a stray "yes" or "thanks" does not wipe it.
      if (!u.items.length && !u.mealWord) {
        const thanks = THANKS.test(n);
        return this.turn({ say: thanks ? `${this.t.welcome} ${this.t.afterDone}` : `${this.t.afterDone} ${this.t.afterDoneNew}`, intent: thanks ? "thanks" : "after-done", note: this.note.afterDone });
      }
      this.reset();
    }
    if (this.stage === "paused") this.stage = "ordering";
    this.silences = 0;
    let out = this.route(n, u, !!meta.long);
    if (out.repair === "invalid") {
      // long speech that made no sense: ask for one item at a time, unless a specific question is still open
      const open = !this.pending || this.pending.type === "anything-else" || this.pending.type === "add-what";
      if (meta.long && open) { this.pending = null; out = { say: this.t.stepByStep, intent: "too-long", repair: "invalid", note: this.note.long }; }
    } else this.misses = 0;
    return this.turn(out);
  }

  /** 10 seconds passed with no speech. */
  silence(): Turn {
    this.silences++;
    if (this.silences >= 3) {
      this.stage = "paused";
      return this.turn({ say: this.t.pause, intent: "no-speech", note: this.note.silence3 });
    }
    const lead = this.silences === 1 ? this.t.still : this.t.noRush;
    return this.turn({ say: `${lead} ${this.reprompt()}`, intent: "no-speech", note: this.silences === 1 ? this.note.silence1 : this.note.silence2 });
  }

  resume(): Turn {
    this.stage = "ordering"; this.silences = 0;
    return this.turn({ say: `${this.t.resume} ${this.reprompt()}`, intent: "resume", note: this.note.resume });
  }

  get total(): number { return orderTotal(this.lines); }

  /* ----- routing ----- */
  private route(n: string, u: Utterance, long: boolean): Out {
    const t = this.t, note = this.note;
    const yes = YES.test(n), no = NO.test(n);
    const rest = n.replace(YES, "").replace(NO, "").trim();
    const hasAttrs = !!(u.attrs.size || u.attrs.pieces || u.attrs.mods.length || u.attrs.ketchup || u.attrs.sauce !== undefined || u.attrs.noSauce);
    const bare = !u.items.length && !hasAttrs && !u.mealWord;
    const p = this.pending;

    if (GUIDE.test(n) && !u.items.length) {
      return { say: `${t.guide} ${t.menu}`, intent: "menu", note: note.menu };
    }
    if (bare && GREETING.test(n) && !n.replace(GREETING, "").trim()) {
      return { say: `${SALAM.test(n) ? t.salam : t.hello} ${this.reprompt()}`, intent: "greeting", note: note.social };
    }
    if (bare && THANKS.test(n)) return { say: `${t.welcome} ${this.reprompt()}`, intent: "thanks", note: note.social };
    if (bare && WAIT.test(n)) return { say: t.waiting, intent: "wait", note: note.wait };

    switch (p?.type) {
      case "confirm-items":
      case "correct": {
        const d = this.draft!;
        if (p.type === "confirm-items" && yes && bare) {
          const wasEmpty = this.lines.length === 0;
          const ids = this.commit();
          if (wasEmpty) this.readVersion = this.version;
          return { say: `${t.committed(riyals(this.total, this.lang))} ${this.followUp(ids)}`, intent: "yes", confirm: "explicit", note: note.yes };
        }
        if (REMOVE.test(n) && bare && !(no && !rest)) {
          this.draft = null; this.pending = { type: "anything-else" };
          return { say: `${t.dropped} ${t.askAnything}`, intent: "remove", note: note.remove };
        }
        if ((no && !rest && p.type === "correct") || (bare && DONE.test(n) && !yes)) {
          this.draft = null; this.pending = { type: "anything-else" };
          return { say: `${t.dropped} ${t.askAnything}`, intent: "remove", note: note.remove };
        }
        if (no && !rest) {
          this.pending = { type: "correct" };
          return { say: t.whatFix, intent: "no", note: note.no };
        }
        if (this.correct(n, u, p.type === "correct")) {
          if (!d.items.length) {
            this.draft = null; this.pending = { type: "anything-else" };
            return { say: `${t.dropped} ${t.askAnything}`, intent: "remove", note: note.remove };
          }
          d.reasons.add("repair");
          return this.advanceDraft(note.corrected);
        }
        break;
      }
      case "flavor": {
        const d = this.draft!;
        const it = d.items[p.index];
        const f = u.items.find((x) => x.kind === "drink" && x.flavor);
        if (f) {
          it.flavor = f.flavor;
          if (f.sizeSaid) { it.size = f.size; it.sizeSaid = true; }
          return this.advanceDraft();
        }
        if (u.unavailable === "drink") return { say: t.unavailableDrink, intent: "unavailable", repair: "unclear", note: note.unavailable };
        if ((no && bare) || (REMOVE.test(n) && bare)) {
          d.items.splice(p.index, 1);
          if (!d.items.length) { this.draft = null; this.pending = { type: "anything-else" }; return { say: `${t.ok} ${t.askAnything}`, intent: "no", note: note.offerNo }; }
          return this.advanceDraft();
        }
        break;
      }
      case "drink-size": {
        const s = u.attrs.size;
        if (s === "medium" || s === "large") {
          const it = this.draft!.items[p.index];
          it.size = s; it.sizeSaid = true;
          return this.advanceDraft();
        }
        break;
      }
      case "offer": {
        const line = this.lines.find((l) => l.id === p.lineId);
        if (!line) { this.pending = null; break; }
        if (p.offer === "sauce") {
          if ((yes || u.attrs.sauce !== undefined || KETCHUP.test(n)) && !u.items.length) {
            line.sauce = u.attrs.sauce ?? (KETCHUP.test(n) ? sauceName(n, this.lang) : "");
            this.version++; this.pending = { type: "anything-else" };
            return { say: `${t.sauceAdded(line.sauce)} ${t.askAnything}`, intent: "offer-yes", confirm: "implicit", note: note.offerYes };
          }
        } else if (p.offer === "large-drink") {
          if ((yes || u.attrs.size === "large" || GROW.test(n)) && !u.items.length) {
            line.size = "large"; this.version++; this.pending = { type: "anything-else" };
            return { say: `${t.enlarged} ${t.askAnything}`, intent: "offer-yes", confirm: "implicit", note: note.offerYes };
          }
        } else {
          const mods = [...u.attrs.mods];
          if (u.attrs.ketchup) mods.push("ketchup");
          if (mods.length && !u.items.filter((x) => x.kind !== "bigmac").length) {
            for (const m of mods) if (!line.mods.includes(m)) line.mods.push(m);
            this.version++; this.pending = { type: "anything-else" };
            return { say: `${t.changed(describe(line, this.lang))} ${t.askAnything}`, intent: "offer-yes", confirm: "implicit", note: note.offerYes };
          }
          if (yes && bare) return { say: t.customizeWhich, intent: "offer", repair: "unclear", note: note.unclear };
        }
        if (no && bare && !rest.replace(DONE, "").trim() && !DONE_STRONG.test(n)) {
          this.pending = { type: "anything-else" };
          return { say: `${t.ok} ${t.askAnything}`, intent: "offer-no", note: note.offerNo };
        }
        this.pending = { type: "anything-else" };
        break;
      }
      case "which-meal": {
        const main = u.items.find((x) => x.kind === "bigmac" || x.kind === "nuggets");
        if (main) {
          main.meal = true;
          return this.add([...u.items, ...p.extras], long);
        }
        if (bare && !yes && !no && !DONE.test(n)) break;
        if (no || DONE.test(n)) { this.pending = { type: "anything-else" }; if (!rest) return { say: `${t.ok} ${this.lines.length ? t.askAnything : t.askOrder}`, intent: "no", note: note.offerNo }; }
        break;
      }
      case "anything-else": {
        if ((no || DONE.test(n)) && bare && !MODIFY.test(n) && !REVIEW.test(n)) return this.finalize();
        if (yes && bare && !rest) { this.pending = null; return { say: t.askWhatAdd, intent: "yes", note: note.slot }; }
        break;
      }
      case "confirm-order": {
        if (yes && bare) return this.finish();
        if (no && bare && !rest) { this.pending = null; return { say: t.whatChange, intent: "no", note: note.no }; }
        break;
      }
      case "review-offer": {
        if (yes && bare) return this.review();
        if (no && bare && !rest) { this.pending = { type: "anything-else" }; return { say: `${t.ok} ${t.askAnything}`, intent: "no", note: note.offerNo }; }
        break;
      }
      case "add-what": {
        if (yes && bare && !rest) { this.pending = null; return { say: t.addWhich, intent: "yes", note: note.slot }; }
        if (no && bare && !rest) { this.pending = null; return { say: t.okWhat, intent: "no", note: note.offerNo }; }
        break;
      }
      case "modify-what":
      case "remove-what": {
        if (bare && (no || DONE.test(n)) && !MODIFY.test(n)) {
          this.pending = { type: "anything-else" };
          if (DONE_STRONG.test(n)) return this.finalize();
          return { say: `${t.ok} ${t.askAnything}`, intent: "no", note: note.offerNo };
        }
        break;
      }
      case "confirm-clear": {
        if (yes) { this.reset(); return { say: t.cleared, intent: "clear", confirm: "explicit", note: note.cleared }; }
        if (no) { this.pending = { type: "anything-else" }; return { say: `${t.kept} ${t.askAnything}`, intent: "no", note: note.offerNo }; }
        break;
      }
    }
    return this.general(n, u, long, p);
  }

  private general(n: string, u: Utterance, long: boolean, p: Pending): Out {
    const t = this.t, note = this.note;
    const inDraft = p?.type === "confirm-items" || p?.type === "correct" || p?.type === "flavor" || p?.type === "drink-size";
    const hasAttrs = !!(u.attrs.size || u.attrs.pieces || u.attrs.mods.length || u.attrs.ketchup || u.attrs.sauce !== undefined || u.attrs.noSauce);
    const nMod = n.replace(/من غير/g, " ");
    const ingredientOnly = (NO_PICKLES.test(n) || NO_ONIONS.test(n)) && !u.items.filter((x) => x.kind !== "bigmac").length;

    if (!n) return this.invalid();
    if (CLEAR.test(n) && this.lines.length) {
      this.draft = null; this.pending = { type: "confirm-clear" };
      return { say: t.clearQ, intent: "clear", confirm: "explicit", note: note.clearQ };
    }
    if (u.unavailable && !u.items.length) {
      if (u.unavailable === "drink") {
        this.draft = { items: [{ kind: "drink", qty: 1, mods: [], size: u.attrs.size === "large" ? "large" : undefined, sizeSaid: !!u.attrs.size }], reasons: new Set() };
        this.pending = { type: "flavor", index: 0 };
        return { say: t.unavailableDrink, intent: "unavailable", repair: "unclear", note: note.unavailable };
      }
      return { say: `${t.unavailable} ${t.menu}`, intent: "unavailable", repair: "unclear", note: note.unavailable };
    }
    if (PRICE.test(n) && u.items.length) {
      const it = clean(u.items[0]);
      return { say: `${t.priceOf(describe(it, this.lang), riyals(unitPrice(it), this.lang))} ${this.reprompt()}`, intent: "price", note: note.total };
    }

    // questions that leave a pending question open: answer, then ask it again
    if (inDraft || p?.type === "offer" || p?.type === "confirm-order") {
      // (offers were already cleared in route(); drafts stay)
    }
    if (!u.items.length && !hasAttrs) {
      if (REVIEW.test(n)) return inDraft ? this.aside(this.readbackText() ?? t.empty) : this.review();
      if (MENU.test(n)) return this.aside(t.menu, "menu", note.menu, !inDraft);
      if (TOTAL.test(n) || PRICE.test(n)) return this.aside(this.lines.length ? t.total(riyals(this.total, this.lang)) : t.empty, "total", note.total, !inDraft && !this.lines.length);
    }
    if (inDraft) return this.invalid();

    const modVerb = MODIFY.test(nMod) || p?.type === "modify-what";
    const remVerb = (REMOVE.test(n) || p?.type === "remove-what") && !ingredientOnly;

    if (remVerb && u.items.length <= 1 && !(u.items.length === 0 && DONE.test(n))) return this.remove(u);
    if (modVerb || (remVerb && u.items.length >= 2)) return this.modify(n, u, long);
    const hasMain = u.items.some((x) => x.kind === "bigmac" || x.kind === "nuggets");
    if (u.items.length && (hasMain || !u.mealWord)) return this.add(u.items, long);
    if (u.mealWord) {
      this.pending = { type: "which-meal", extras: u.items };
      return { say: t.whichMeal, intent: "add", repair: "vague", note: note.vague };
    }
    if (hasAttrs && this.lines.length) return this.modify(n, u, long);
    if (DONE.test(n)) return this.finalize();
    if (ADD_BARE.test(n)) {
      this.misses++;
      this.pending = { type: "add-what" };
      return { say: t.sorryAdd, intent: "unknown", repair: "invalid", note: note.invalid1 };
    }
    return this.invalid();
  }

  /** Answer a side question, then return to the open question. */
  private aside(text: string, intent = "review", noteText = this.note.review, standalone = false): Out {
    if (standalone) { this.pending = this.lines.length ? { type: "anything-else" } : null; return { say: text, intent, note: noteText }; }
    const q = this.reprompt();
    return { say: text.endsWith("؟") || text.endsWith("?") ? text : `${text} ${q}`, intent, note: noteText };
  }

  /* ----- adding ----- */
  private add(items: Parsed[], long: boolean): Out {
    const expanded: Parsed[] = [];
    const hasFries = items.some((x) => x.kind === "fries");
    const hasDrink = items.some((x) => x.kind === "drink");
    const reasons = new Set<Reason>();
    for (const it of items) {
      expanded.push(it);
      if (it.meal) {
        reasons.add("meal");
        // two meals with one named drink means two of that drink
        if (it.qty > 1) for (const side of items) if ((side.kind === "fries" || side.kind === "drink") && side.qty === 1) side.qty = it.qty;
        if (!hasFries) expanded.push({ kind: "fries", qty: it.qty, mods: [], size: "medium", fromMeal: true });
        if (!hasDrink) expanded.push({ kind: "drink", qty: it.qty, mods: [], fromMeal: true });
      }
    }
    if (expanded.some(isCustom)) reasons.add("custom");
    if (items.length >= 3) reasons.add("many");
    if (this.misses > 0) reasons.add("repair");
    if (long) reasons.add("long");
    this.draft = { items: expanded, reasons };
    return this.advanceDraft();
  }

  private advanceDraft(noteOverride?: string): Out {
    const d = this.draft!, t = this.t, note = this.note;
    const i = d.items.findIndex((x) => x.kind === "drink" && !x.flavor);
    if (i >= 0) {
      this.pending = { type: "flavor", index: i };
      return { say: d.items[i].fromMeal ? t.flavorQMeal : t.flavorQ, intent: "add", repair: "unclear", note: note.slot };
    }
    const j = d.items.findIndex((x) => x.kind === "drink" && x.size === "small");
    if (j >= 0) {
      this.pending = { type: "drink-size", index: j };
      return { say: t.drinkSizeQ, intent: "add", repair: "unclear", note: note.slot };
    }
    if (d.items.some(isCustom)) d.reasons.add("custom");
    if (d.reasons.size) {
      this.pending = { type: "confirm-items" };
      const why: Reason = (["custom", "meal", "many", "repair", "long"] as Reason[]).find((r) => d.reasons.has(r))!;
      return { say: t.confirmQ(listOf(d.items.map(clean), this.lang)), intent: "add", confirm: "explicit", note: noteOverride ?? note.explicit[why] };
    }
    const list = listOf(d.items.map(clean), this.lang);
    const ids = this.commit();
    return { say: `${t.added(list)} ${this.followUp(ids)}`, intent: "add", confirm: "implicit", note: note.implicit };
  }

  private commit(): number[] {
    const ids: number[] = [];
    for (const p of this.draft!.items) {
      const l = clean(p);
      const same = this.lines.find((x) => sameLine(x, l));
      if (same) { same.qty += l.qty; ids.push(same.id); }
      else {
        const line: Line = { id: this.nextId++, ...l };
        this.lines.push(line); ids.push(line.id);
        this.flags.set(line.id, { sizeSaid: p.sizeSaid, noSauce: p.noSauce });
      }
    }
    this.draft = null; this.version++;
    return ids;
  }

  /** One proactive suggestion at most, each kind once per order (persona: proactive, not pushy). */
  private followUp(ids: number[]): string {
    const t = this.t;
    const mine = this.lines.filter((l) => ids.includes(l.id));
    const nug = mine.find((l) => l.kind === "nuggets" && l.sauce === undefined && !this.flags.get(l.id)?.noSauce);
    if (nug && !this.offered.has("sauce")) {
      this.offered.add("sauce"); this.pending = { type: "offer", offer: "sauce", lineId: nug.id };
      return t.offerSauce;
    }
    const bm = mine.find((l) => l.kind === "bigmac" && !l.mods.length);
    if (bm && !this.offered.has("customize")) {
      this.offered.add("customize"); this.pending = { type: "offer", offer: "customize", lineId: bm.id };
      return t.offerCustomize;
    }
    const dr = mine.find((l) => l.kind === "drink" && l.size !== "large" && !this.flags.get(l.id)?.sizeSaid);
    if (dr && !this.offered.has("large")) {
      this.offered.add("large"); this.pending = { type: "offer", offer: "large-drink", lineId: dr.id };
      return t.offerLarge;
    }
    this.pending = { type: "anything-else" };
    return t.askAnything;
  }

  /** Apply a correction to the items waiting for confirmation. */
  private correct(n: string, u: Utterance, replaceMode = false): boolean {
    const d = this.draft!;
    let changed = false;
    // "fries" ... "no" ... "nuggets": the second item replaces the first, unless it is clearly an addition
    if (replaceMode && d.items.length === 1 && u.items.length === 1 && u.items[0].kind !== d.items[0].kind && !/^(?:و|and\b|also\b|plus\b)|اضف|زد |زود|\badd\b/u.test(n)) {
      d.items = [u.items[0]];
      return true;
    }
    const removing = REMOVE.test(n) && !NO_PICKLES.test(n) && !NO_ONIONS.test(n);
    if (u.items.length) {
      for (const it of u.items) {
        const k = d.items.findIndex((x) => x.kind === it.kind);
        if (removing) { if (k >= 0) { d.items.splice(k, 1); changed = true; } continue; }
        if (k >= 0) {
          const old = d.items[k];
          d.items[k] = {
            ...old, ...it,
            flavor: it.flavor ?? old.flavor,
            size: it.sizeSaid ? it.size : old.size, sizeSaid: it.sizeSaid || old.sizeSaid,
            pieces: it.piecesSaid ? it.pieces : old.pieces, piecesSaid: it.piecesSaid || old.piecesSaid,
            mods: it.mods.length ? it.mods : old.mods,
            sauce: it.noSauce ? undefined : it.sauce ?? old.sauce,
            qty: it.qty > 1 ? it.qty : old.qty,
            fromMeal: old.fromMeal,
          };
        } else d.items.push(it);
        changed = true;
      }
      return changed;
    }
    const a = u.attrs;
    const one = (pred: (x: Parsed) => boolean) => { const f = d.items.filter(pred); return f.length === 1 ? f[0] : undefined; };
    if (a.pieces) { const x = one((y) => y.kind === "nuggets"); if (x) { x.pieces = a.pieces; changed = true; } }
    if (a.size) {
      const x = one((y) => y.kind === "fries" || y.kind === "drink");
      if (x) { x.size = a.size; x.sizeSaid = true; changed = true; }
    }
    if (a.mods.length || a.ketchup) {
      const x = one((y) => y.kind === "bigmac");
      if (x) { for (const m of a.mods) if (!x.mods.includes(m)) x.mods.push(m); if (a.ketchup && !x.mods.includes("ketchup")) x.mods.push("ketchup"); changed = true; }
    }
    if (a.sauce !== undefined || a.noSauce) {
      const x = one((y) => y.kind === "nuggets");
      if (x) { if (a.noSauce) { delete x.sauce; x.noSauce = true; } else x.sauce = a.sauce; changed = true; }
    }
    return changed;
  }

  /* ----- changing and removing ----- */
  private lastOf(kind: Kind, like?: Parsed): Line | undefined {
    const all = this.lines.filter((l) => l.kind === kind);
    if (like?.flavor) { const m = all.filter((l) => l.flavor === like.flavor); if (m.length) return m[m.length - 1]; }
    return all[all.length - 1];
  }

  private modify(n: string, u: Utterance, long: boolean): Out {
    const t = this.t, note = this.note;
    let target: Line | undefined;
    let ch: { flavor?: Flavor; size?: Size; pieces?: 6 | 9 | 20; mods: Mod[]; sauce?: string; noSauce?: boolean } = { mods: [] };
    const verbSize: Size | undefined = GROW.test(n) ? "large" : SHRINK.test(n) ? "medium" : undefined;

    if (u.items.length >= 2 && u.items[0].kind === u.items[1].kind) {
      target = this.lastOf(u.items[0].kind, u.items[0]);
      const b = u.items[1];
      ch = { flavor: b.flavor, size: b.sizeSaid ? b.size : undefined, pieces: b.piecesSaid ? b.pieces : undefined, mods: b.mods, sauce: b.sauce, noSauce: b.noSauce };
      if (!target) return this.add([b], long);
    } else if (u.items.length >= 2) {
      const from = this.lastOf(u.items[0].kind);
      if (!from) return this.add(u.items, long);
      this.lines = this.lines.filter((l) => l !== from);
      this.version++;
      const out = this.add(u.items.slice(1), long);
      return { ...out, say: `${t.removed(KIND_NAME[this.lang][from.kind])} ${out.say}`, intent: "modify", note: note.modify };
    } else if (u.items.length === 1) {
      const it = u.items[0];
      target = this.lastOf(it.kind);
      if (!target) return this.add([it], long);
      ch = { flavor: it.flavor, size: it.sizeSaid ? it.size : verbSize, pieces: it.piecesSaid ? it.pieces : undefined, mods: it.mods, sauce: it.sauce, noSauce: it.noSauce };
    } else {
      const a = u.attrs;
      const mods = [...a.mods];
      if (a.ketchup && this.lines.some((l) => l.kind === "bigmac") && !this.lines.some((l) => l.kind === "nuggets")) mods.push("ketchup");
      const sized = this.lines.filter((l) => l.kind === "fries" || l.kind === "drink");
      if (mods.length) { target = this.lastOf("bigmac"); ch = { mods }; }
      else if (a.pieces) { target = this.lastOf("nuggets"); ch = { mods: [], pieces: a.pieces }; }
      else if (a.sauce !== undefined || a.noSauce) { target = this.lastOf("nuggets"); ch = { mods: [], sauce: a.sauce, noSauce: a.noSauce }; }
      else if ((a.size || verbSize) && sized.length === 1) { target = sized[0]; ch = { mods: [], size: a.size ?? verbSize }; }
      if (!target) {
        const missing: Kind | undefined = mods.length ? "bigmac" : a.pieces || a.sauce !== undefined || a.noSauce ? "nuggets" : undefined;
        if (missing && this.lines.length) {
          this.pending = { type: "anything-else" };
          return { say: `${t.notInOrder(KIND_BARE[this.lang][missing])} ${t.askAnything}`, intent: "modify", note: note.modify };
        }
        this.pending = { type: "modify-what" };
        return { say: t.modifyWhat, intent: "modify", repair: "unclear", note: note.unclear };
      }
    }

    const before = JSON.stringify(target);
    if (target.kind === "drink") {
      if (ch.flavor) target.flavor = ch.flavor;
      if (ch.size === "small") {
        this.pending = { type: "anything-else" };
        return { say: `${t.noSmallDrink} ${t.askAnything}`, intent: "modify", repair: "unclear", note: note.unclear };
      }
      if (ch.size) target.size = ch.size;
    }
    if (target.kind === "fries" && ch.size) target.size = ch.size;
    if (target.kind === "nuggets") {
      if (ch.pieces) target.pieces = ch.pieces;
      if (ch.noSauce) delete target.sauce; else if (ch.sauce !== undefined) target.sauce = ch.sauce;
    }
    if (target.kind === "bigmac") for (const m of ch.mods) if (!target.mods.includes(m)) target.mods.push(m);

    const d = describe(target, this.lang);
    if (JSON.stringify(target) === before) {
      this.pending = { type: "anything-else" };
      return { say: `${t.already(d)} ${t.askAnything}`, intent: "modify", note: note.modify };
    }
    this.version++;
    this.pending = { type: "review-offer" };
    const head = target.kind === "drink" ? t.drinkChanged(d) : t.changed(d);
    return { say: `${head} ${t.totalNow(riyals(this.total, this.lang))} ${t.reviewQ}`, intent: "modify", confirm: "implicit", note: note.modify };
  }

  private remove(u: Utterance): Out {
    const t = this.t, note = this.note;
    if (!u.items.length) {
      this.pending = { type: "remove-what" };
      return { say: t.removeWhat, intent: "remove", repair: "unclear", note: note.unclear };
    }
    const kind = u.items[0].kind;
    const line = this.lastOf(kind, u.items[0]);
    const name = KIND_NAME[this.lang][kind];
    this.pending = this.lines.length ? { type: "anything-else" } : null;
    if (!line) return { say: `${t.notInOrder(KIND_BARE[this.lang][kind])} ${this.reprompt()}`, intent: "remove", note: note.remove };
    this.lines = this.lines.filter((l) => l !== line);
    this.version++;
    this.pending = this.lines.length ? { type: "anything-else" } : null;
    const tail = this.lines.length ? `${t.totalNow(riyals(this.total, this.lang))} ${t.askAnything}` : t.askOrder;
    return { say: `${t.removed(name)} ${tail}`, intent: "remove", confirm: "implicit", note: note.remove };
  }

  /* ----- review and payment ----- */
  private readbackText(): string | undefined {
    if (!this.lines.length) return undefined;
    return this.t.readback(listOf(this.lines, this.lang), riyals(this.total, this.lang));
  }

  private review(): Out {
    const text = this.readbackText();
    if (!text) { this.pending = null; return { say: this.t.empty, intent: "review", note: this.note.empty }; }
    this.pending = { type: "confirm-order" };
    this.readVersion = this.version;
    return { say: `${text} ${this.t.confirmOrChange}`, intent: "review", confirm: "explicit", note: this.note.review };
  }

  private finalize(): Out {
    const text = this.readbackText();
    if (!text) { this.pending = null; return { say: this.t.empty, intent: "done", note: this.note.empty }; }
    if (this.readVersion === this.version) return this.finish(this.note.finalFresh);
    this.pending = { type: "confirm-order" };
    this.readVersion = this.version;
    return { say: `${text} ${this.t.confirmOrderQ}`, intent: "done", confirm: "explicit", note: this.note.final };
  }

  private finish(noteText = this.note.done): Out {
    this.stage = "done"; this.pending = null;
    return { say: this.t.done, intent: "confirmed", confirm: "explicit", note: noteText };
  }

  /* ----- repair ----- */
  private invalid(): Out {
    const t = this.t, note = this.note;
    this.misses++;
    const p = this.pending;
    const specific = p && p.type !== "anything-else" && p.type !== "add-what";
    if (specific) {
      const yn = p.type === "confirm-items" || p.type === "confirm-order" || p.type === "review-offer" || p.type === "confirm-clear" || (p.type === "offer" && p.offer !== "customize");
      if (this.misses === 1) return { say: `${t.sorry} ${this.reprompt()}`, intent: "unknown", repair: "invalid", note: note.invalid1 };
      return { say: `${t.sorry2} ${this.reprompt()}${yn ? ` ${t.yesNoHint}` : ""}`, intent: "unknown", repair: "invalid", note: note.invalid2 };
    }
    if (this.misses === 1) {
      this.pending = { type: "add-what" };
      return { say: t.sorryAdd, intent: "unknown", repair: "invalid", note: note.invalid1 };
    }
    this.pending = this.lines.length ? { type: "anything-else" } : null;
    if (this.misses === 2) return { say: t.miss2, intent: "unknown", repair: "invalid", note: note.invalid2 };
    return { say: `${t.miss3} ${t.menu}`, intent: "unknown", repair: "invalid", note: note.invalid3 };
  }

  /** The open question, asked again. */
  private reprompt(): string {
    const t = this.t, p = this.pending;
    switch (p?.type) {
      case "confirm-items":
      case "correct": return t.confirmQ(listOf(this.draft!.items.map(clean), this.lang));
      case "flavor": return this.draft!.items[p.index]?.fromMeal ? t.flavorQMeal : t.flavorQ;
      case "drink-size": return t.drinkSizeQ;
      case "offer": return p.offer === "sauce" ? t.offerSauce : p.offer === "large-drink" ? t.offerLarge : t.offerCustomize;
      case "which-meal": return t.whichMeal;
      case "confirm-order": return t.confirmOrderQ;
      case "review-offer": return t.reviewQ;
      case "add-what": return t.addWhich;
      case "modify-what": return t.modifyWhat;
      case "remove-what": return t.removeWhat;
      case "confirm-clear": return t.clearQ;
      default: return this.lines.length ? t.askAnything : t.askOrder;
    }
  }

  /* ----- output ----- */
  private chips(): string[] {
    const ar = this.lang === "ar";
    const p = this.pending;
    if (this.stage !== "ordering") return [];
    switch (p?.type) {
      case "confirm-items": case "review-offer": case "add-what": case "confirm-clear":
        return ar ? ["نعم", "لا"] : ["Yes", "No"];
      case "correct": return [];
      case "flavor": return ar ? ["كوكاكولا", "سبرايت", "فانتا"] : ["Coke", "Sprite", "Fanta"];
      case "drink-size": return ar ? ["وسط", "كبير"] : ["Medium", "Large"];
      case "offer":
        if (p.offer === "sauce") return ar ? ["نعم، باربكيو", "لا"] : ["Yes, barbecue", "No"];
        if (p.offer === "customize") return ar ? ["بدون مخلل", "جبنة شيدر زيادة", "لا"] : ["No pickles", "Extra cheddar", "No"];
        return ar ? ["نعم", "لا"] : ["Yes", "No"];
      case "which-meal": return ar ? ["بيق ماك", "ناجتس"] : ["Big Mac", "Nuggets"];
      case "confirm-order": return ar ? ["نعم، أكّد الطلب", "لا"] : ["Yes, confirm", "No"];
      case "modify-what": case "remove-what":
        return [...new Set(this.lines.map((l) => KIND_NAME[this.lang][l.kind]))];
    }
    if (!this.lines.length) {
      return ar
        ? ["أبغى وجبة بيق ماك", "ناجتس 9 قطع وصوص زيادة", "بطاطس وسط وسبرايت", "وش عندكم؟"]
        : ["A Big Mac meal", "9 nuggets with extra sauce", "Medium fries and a Sprite", "What do you have?"];
    }
    const out = ar ? ["بس كذا", "راجع طلبي"] : ["That’s all", "Review my order"];
    const drink = this.lines.find((l) => l.kind === "drink");
    if (drink && !(drink.flavor === "sprite" && drink.size === "large")) out.push(ar ? "لحظة، غيّر المشروب إلى سبرايت كبير" : "Wait, change the drink to a large Sprite");
    else if (!this.lines.some((l) => l.kind === "mcflurry")) out.push(ar ? "زد ماكفلوري" : "Add a McFlurry");
    return out;
  }

  private turn(out: Out): Turn {
    const { say, ...log } = out;
    return {
      say, log,
      order: this.lines.map((l) => ({ ...l, mods: [...l.mods] })),
      total: this.total,
      stage: this.stage,
      expects: this.pending?.type ?? "open",
      chips: this.chips(),
    };
  }
}
