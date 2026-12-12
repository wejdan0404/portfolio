#!/usr/bin/env node
/* Scenario tests for the drive-thru voice assistant engine (src/lib/vui/engine.ts).
   Run: node scripts/test-vui.mjs            (add -v to print every conversation)
   Each scenario replays a conversation from the VUI specification and checks the decisions. */
import { build } from "esbuild";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert/strict";

const dir = mkdtempSync(join(tmpdir(), "vui-"));
const outfile = join(dir, "engine.mjs");
await build({ entryPoints: ["src/lib/vui/engine.ts"], bundle: true, format: "esm", outfile, logLevel: "silent" });
const { Assistant, orderTotal, parseUtterance, norm } = await import(outfile);

const verbose = process.argv.includes("-v");
let passed = 0, failed = 0;

function convo(name, lang, steps) {
  const a = new Assistant(lang);
  const lines = [];
  let t = a.greet();
  lines.push(`  A: ${t.say}`);
  try {
    for (const [said, check] of steps) {
      if (said === "<silence>") t = a.silence();
      else if (said === "<resume>") t = a.resume();
      else if (typeof said === "object") t = a.hear(said.text, { long: true });
      else t = a.hear(said);
      lines.push(`  U: ${typeof said === "object" ? said.text + " [long]" : said}`);
      lines.push(`  A: ${t.say}   [${t.log.intent}${t.log.confirm ? " · " + t.log.confirm : ""}${t.log.repair ? " · " + t.log.repair : ""} · total ${t.total}]`);
      if (check) check(t, a);
      assert.equal(t.total, orderTotal(t.order), "total matches the price list");
    }
    passed++;
    if (verbose) console.log(`ok   ${name}\n${lines.join("\n")}\n`);
    else console.log(`ok   ${name}`);
  } catch (e) {
    failed++;
    console.log(`FAIL ${name}\n${lines.join("\n")}\n  → ${e.message}\n`);
  }
}
const kinds = (t) => t.order.map((l) => l.kind).sort().join(",");
const has = (t, re) => assert.match(t.say, re);

/* ---------- Arabic ---------- */
convo("ar · simple items get implicit confirmation (spec 2.2.2)", "ar", [
  ["زد بطاطس وسط وسبرايت", (t) => { assert.equal(t.log.confirm, "implicit"); assert.equal(kinds(t), "drink,fries"); assert.equal(t.total, 18); }],
  ["وماكفلوري", (t) => { assert.equal(t.log.confirm, "implicit"); assert.equal(t.total, 30); }],
  ["بس كذا", (t) => { assert.equal(t.log.confirm, "explicit"); assert.equal(t.expects, "confirm-order"); has(t, /المجموع 30 ريالاً/); }],
  ["نعم", (t) => assert.equal(t.stage, "done")],
]);

convo("ar · customised order gets explicit confirmation (spec 2.2.1)", "ar", [
  ["أبغى ناجتس 9 قطع وصوص زيادة وكولا كبيرة", (t) => { assert.equal(t.log.confirm, "explicit"); assert.equal(t.expects, "confirm-items"); assert.equal(t.order.length, 0); }],
  ["نعم", (t) => { assert.equal(t.total, 22 + 13); assert.equal(kinds(t), "drink,nuggets"); }],
  ["بس", (t) => assert.equal(t.stage, "done", "order was just read back, so it confirms directly")],
]);

convo("ar · nuggets then sauce offer (spec 2.1.1)", "ar", [
  ["أبغى ناجتس 9 قطع", (t) => assert.equal(t.expects, "confirm-items")],
  ["ايه", (t) => { assert.equal(t.expects, "offer"); assert.equal(t.total, 20); }],
  ["نعم، باربكيو", (t) => { assert.equal(t.total, 22); assert.equal(t.order[0].sauce, "باربكيو"); }],
  ["لا شكراً", (t) => assert.equal(t.expects, "confirm-order")],
  ["نعم، أكّد الطلب", (t) => assert.equal(t.stage, "done")],
]);

convo("ar · vague meal offers two choices (spec 2.3.1), meal = main + fries + drink", "ar", [
  ["أبغى وجبة", (t) => { assert.equal(t.log.repair, "vague"); assert.equal(t.expects, "which-meal"); }],
  ["بيق ماك", (t) => { assert.equal(t.expects, "flavor"); assert.equal(t.log.repair, "unclear"); }],
  ["سبرايت", (t) => { assert.equal(t.expects, "confirm-items"); assert.equal(t.log.confirm, "explicit"); }],
  ["نعم", (t) => { assert.equal(t.total, 25 + 10 + 8); assert.equal(t.expects, "offer"); }],
  ["بدون مخلل", (t) => { assert.deepEqual(t.order[0].mods, ["no-pickles"]); assert.equal(t.total, 43); }],
  ["خلاص", (t) => assert.equal(t.expects, "confirm-order")],
  ["ايوه", (t) => assert.equal(t.stage, "done")],
]);

convo("ar · mid-order change (spec 2.3.2)", "ar", [
  ["أبغى ناجتس 9 قطع وسبرايت وسط", (t) => assert.equal(t.expects, "confirm-items")],
  ["نعم", (t) => assert.equal(t.total, 28)],
  ["نعم", (t) => assert.equal(t.total, 30, "sauce added")],
  ["لحظة، غيّر المشروب إلى كولا كبير", (t) => { assert.equal(t.log.intent, "modify"); assert.equal(t.total, 35); assert.equal(t.expects, "review-offer"); const d = t.order.find((l) => l.kind === "drink"); assert.equal(d.flavor, "cola"); assert.equal(d.size, "large"); }],
  ["نعم", (t) => { assert.equal(t.expects, "confirm-order"); has(t, /المجموع 35 ريالاً/); }],
  ["أكّد", (t) => assert.equal(t.stage, "done")],
]);

convo("ar · unclear input asks for the missing detail (spec 4.5.1)", "ar", [
  ["بيق ماك", (t) => assert.equal(t.log.confirm, "implicit")],
  ["لا", (t) => assert.equal(t.expects, "anything-else")],
  ["أبغى أعدّل طلبي", (t) => { assert.equal(t.log.repair, "unclear"); assert.equal(t.expects, "modify-what"); }],
  ["البيق ماك، شيل المخلل", (t) => { assert.deepEqual(t.order[0].mods, ["no-pickles"]); assert.equal(t.log.intent, "modify"); }],
  ["لا", (t) => assert.equal(t.expects, "anything-else")],
  ["بس كذا", (t) => assert.equal(t.expects, "confirm-order")],
  ["نعم", (t) => assert.equal(t.stage, "done")],
]);

convo("ar · invalid input admits the miss and escalates (spec 4.5.2)", "ar", [
  ["أضف", (t) => { assert.equal(t.log.repair, "invalid"); assert.equal(t.expects, "add-what"); has(t, /هل تقصد إضافة صنف/); }],
  ["نعم، بيق ماك", (t) => { assert.equal(kinds(t) || "pending", "pending"); assert.equal(t.expects, "confirm-items", "after a miss the next add is confirmed explicitly"); }],
  ["نعم", (t) => assert.equal(t.total, 25)],
  ["لا", null],
  ["هممم ططط", (t) => assert.equal(t.log.repair, "invalid")],
  ["ططط ههه", (t) => { assert.equal(t.log.repair, "invalid"); has(t, /بيق ماك، أو ناجتس/); }],
  ["ققق ففف", (t) => has(t, /لدينا بيق ماك/)],
]);

convo("ar · three silences: follow up, reassure, then pause", "ar", [
  ["<silence>", (t) => { has(t, /ما زلت معك/); assert.equal(t.stage, "ordering"); }],
  ["<silence>", (t) => has(t, /لا داعي للعجلة/)],
  ["<silence>", (t) => assert.equal(t.stage, "paused")],
  ["<resume>", (t) => { assert.equal(t.stage, "ordering"); has(t, /ماذا تحب أن تطلب/); }],
  ["سبرايت", (t) => assert.equal(t.total, 8)],
]);

convo("ar · long speech that parses is confirmed explicitly; unparsed long speech goes item by item", "ar", [
  [{ text: "يعني كنت أفكر وما أدري والله بصراحة يمكن شي خفيف ولا شي ثقيل" }, (t) => has(t, /صنفاً صنفاً/)],
  [{ text: "طيب خلنا نقول بطاطس وسط" }, (t) => assert.equal(t.log.confirm, "explicit")],
  ["صح", (t) => assert.equal(t.total, 10)],
]);

convo("ar · remove, price, total, menu, unavailable", "ar", [
  ["2 بيق ماك وبطاطس كبير وفانتا", (t) => assert.equal(t.expects, "confirm-items")],
  ["نعم", (t) => assert.equal(t.total, 50 + 15 + 8)],
  ["لا", null],
  ["احذف البطاطس", (t) => { assert.equal(t.total, 58); assert.equal(kinds(t), "bigmac,drink"); }],
  ["كم المجموع؟", (t) => has(t, /58 ريالاً/)],
  ["بكم الماكفلوري؟", (t) => has(t, /12 ريالاً/)],
  ["عندكم بيبسي؟", (t) => { assert.equal(t.expects, "flavor"); has(t, /غير متوفر/); }],
  ["لا", (t) => assert.equal(t.total, 58)],
  ["وش عندكم؟", (t) => has(t, /لدينا بيق ماك/)],
  ["الغ الطلب", (t) => assert.equal(t.expects, "confirm-clear")],
  ["نعم", (t) => assert.equal(t.total, 0)],
]);

convo("ar · rejecting an explicit confirmation opens correction", "ar", [
  ["ناجتس 20 قطعة وكولا كبير", (t) => assert.equal(t.expects, "confirm-items")],
  ["لا", (t) => assert.equal(t.expects, "correct")],
  ["9 قطع", (t) => { assert.equal(t.expects, "confirm-items"); has(t, /ناجتس 9 قطع/); }],
  ["لا، سبرايت", (t) => has(t, /سبرايت كبير/)],
  ["نعم", (t) => assert.equal(t.total, 20 + 13)],
]);

convo("ar · accessibility: guidance by voice (spec 2.4 scenario 1)", "ar", [
  ["أنا ضعيف البصر وما أشوف القائمة", (t) => has(t, /سأذكر الخيارات بصوتي/)],
  ["وجبة بيق ماك مع بطاطس كبيرة وسبرايت", (t) => { assert.equal(t.expects, "confirm-items"); has(t, /بطاطس كبير/); }],
  ["نعم", (t) => { assert.equal(t.total, 25 + 15 + 8); has(t, /إزالة المخلل، أو إضافة جبنة شيدر/); }],
  ["جبنة شيدر زيادة", (t) => assert.equal(t.total, 51)],
  ["لا، هذا كل شي", (t) => assert.equal(t.expects, "confirm-order")],
  ["نعم", (t) => assert.equal(t.stage, "done")],
]);

convo("ar · spelling variants from speech recognition", "ar", [
  ["ابي بيج ماك و نقتس ٩ و كوكا كولا", (t) => { assert.equal(t.expects, "confirm-items"); has(t, /بيق ماك، وناجتس 9 قطع، وكوكاكولا وسط/); }],
  ["تمام", (t) => assert.equal(t.total, 25 + 20 + 8)],
]);

/* ---------- English ---------- */
convo("en · implicit for routine items (spec 2.2.2)", "en", [
  ["Add a medium French Fries and a Sprite.", (t) => { assert.equal(t.log.confirm, "implicit"); assert.equal(t.total, 18); }],
  ["Also, add a McFlurry.", (t) => assert.equal(t.total, 30)],
  ["That's all.", (t) => assert.equal(t.expects, "confirm-order")],
  ["Yes, confirm the order.", (t) => assert.equal(t.stage, "done")],
]);

convo("en · explicit for customised order (spec 2.2.1)", "en", [
  ["I'd like Chicken Nuggets with 9 pieces, an extra sauce, and a large Coke.", (t) => { assert.equal(t.log.confirm, "explicit"); has(t, /9-piece Chicken Nuggets with sauce and large Coke/); }],
  ["Yes, that's correct.", (t) => assert.equal(t.total, 35)],
  ["No, that's all.", (t) => assert.equal(t.stage, "done")],
]);

convo("en · whole order in one sentence (spec 2.1.2)", "en", [
  ["I'd like to order Chicken Nuggets with 9 pieces and a Big Mac without pickles. Also, I'd like medium French fries and a Coke.", (t) => { assert.equal(t.log.confirm, "explicit"); has(t, /9-piece Chicken Nuggets, Big Mac without pickles, medium fries and medium Coke/); }],
  ["Yes", (t) => { assert.equal(t.total, 20 + 25 + 10 + 8); assert.equal(t.expects, "offer"); }],
  ["Yes, add barbecue sauce", (t) => assert.equal(t.total, 65)],
  ["no thanks", (t) => { assert.equal(t.expects, "confirm-order"); has(t, /65 riyals/); }],
  ["Yes, confirm the order.", (t) => assert.equal(t.stage, "done")],
]);

convo("en · vague meal, then interruption (spec 2.3.1, 2.3.2, 4.3)", "en", [
  ["I want a meal.", (t) => { assert.equal(t.log.repair, "vague"); has(t, /Big Mac meal or a Chicken Nuggets meal/); }],
  ["Big Mac meal.", (t) => assert.equal(t.expects, "flavor")],
  ["Coke", (t) => assert.equal(t.expects, "confirm-items")],
  ["yes", (t) => assert.equal(t.total, 43)],
  ["Wait, change the drink to a large Sprite.", (t) => { assert.equal(t.log.intent, "modify"); assert.equal(t.total, 48); has(t, /Drink updated to large Sprite/); }],
  ["Yes, review it.", (t) => has(t, /Your total is 48 riyals/)],
  ["Confirm.", (t) => assert.equal(t.stage, "done")],
]);

convo("en · unclear and invalid input (spec 4.5.1, 4.5.2)", "en", [
  ["I'd like to customize my order.", (t) => { assert.equal(t.log.repair, "unclear"); has(t, /what item or detail/); }],
  ["A Big Mac, please. I'd like to remove the pickles.", (t) => assert.equal(t.expects, "confirm-items")],
  ["yes", (t) => assert.equal(t.total, 25)],
  ["Add...", (t) => { assert.equal(t.log.repair, "invalid"); has(t, /Do you mean to add a product/); }],
  ["Yes, a Sprite.", (t) => assert.equal(t.expects, "confirm-items")],
  ["yes", (t) => assert.equal(t.total, 33)],
]);

convo("en · sizes, quantities and replacements", "en", [
  ["two large fries and a small fries", (t) => assert.equal(t.expects, "confirm-items")],
  ["yes", (t) => assert.equal(t.total, 35)],
  ["a small Fanta", (t) => assert.equal(t.expects, "drink-size")],
  ["large", (t) => assert.equal(t.expects, "confirm-items")],
  ["yes", (t) => assert.equal(t.total, 48)],
  ["remove the Fanta", (t) => assert.equal(t.total, 35)],
  ["make the nuggets 20 pieces", (t) => assert.equal(t.expects, "confirm-items", "no nuggets in the order, so it is treated as a new item")],
  ["no", (t) => assert.equal(t.expects, "correct")],
  ["cancel", (t) => assert.equal(t.total, 35)],
]);

convo("ar · greetings, thanks, waiting, and a meal named without its main item", "ar", [
  ["السلام عليكم", (t) => { has(t, /وعليكم السلام\. ماذا تحب أن تطلب/); assert.equal(t.log.repair, undefined); }],
  ["لحظة", (t) => has(t, /أنا في انتظارك/)],
  ["وجبة مع سبرايت كبير", (t) => assert.equal(t.expects, "which-meal")],
  ["ناجتس", (t) => { assert.equal(t.expects, "confirm-items"); has(t, /ناجتس 6 قطع، وبطاطس وسط، وسبرايت كبير/); }],
  ["نعم", (t) => assert.equal(t.total, 15 + 13 + 10)],
  ["لا", (t) => assert.equal(t.expects, "anything-else")],
  ["شكراً", (t) => has(t, /العفو\. أي شيء آخر/)],
  ["بس كذا", (t) => assert.equal(t.stage, "done", "the order was read back and has not changed since")],
]);

convo("ar · ways out of a correction and of an open question", "ar", [
  ["بطاطس كبير", (t) => assert.equal(t.expects, "confirm-items")],
  ["لا", (t) => assert.equal(t.expects, "correct")],
  ["ناجتس", (t) => has(t, /اخترت ناجتس 6 قطع\. هل هذا صحيح/)],
  ["لا", null],
  ["لا", (t) => { assert.equal(t.expects, "anything-else"); has(t, /ألغيت هذه الإضافة/); assert.equal(t.total, 0); }],
  ["سبرايت", (t) => assert.equal(t.total, 8)],
  ["لا", null],
  ["زود جبن", (t) => has(t, /لا يوجد بيق ماك في طلبك/)],
  ["أبغى أعدّل", (t) => assert.equal(t.expects, "modify-what")],
  ["لا خلاص", (t) => assert.equal(t.expects, "confirm-order")],
  ["نعم", (t) => assert.equal(t.stage, "done")],
]);

convo("ar · swapping and resizing", "ar", [
  ["بطاطس وسط وكولا وسط", (t) => assert.equal(t.total, 18)],
  ["كبّر البطاطس", (t) => { assert.equal(t.total, 23); assert.equal(t.log.intent, "modify"); }],
  ["لا", null],
  ["غيّر الكولا إلى فانتا", (t) => assert.equal(t.order.find((l) => l.kind === "drink").flavor, "fanta")],
  ["لا", null],
  ["بدّل البطاطس بماكفلوري", (t) => { assert.equal(kinds(t), "drink,mcflurry"); assert.equal(t.total, 20); }],
  ["وجبتين بيق ماك مع سبرايت", (t) => has(t, /2 بيق ماك، و2 بطاطس وسط، و2 سبرايت وسط/)],
]);

/* ---------- every suggested reply must be understood where it is offered ---------- */
for (const lang of ["ar", "en"]) {
  const seen = new Set();
  const walk = (path, depth) => {
    const a = new Assistant(lang);
    let t = a.greet();
    for (const s of path) t = a.hear(s);
    if (depth === 0 || t.stage !== "ordering") return;
    for (const chip of t.chips) {
      const key = `${t.expects}|${chip}`;
      const b = new Assistant(lang);
      b.greet();
      for (const s of path) b.hear(s);
      const r = b.hear(chip);
      try {
        assert.notEqual(r.log.repair, "invalid", `chip "${chip}" after [${path.join(" / ")}] was not understood`);
        assert.equal(r.total, orderTotal(r.order));
      } catch (e) { failed++; console.log(`FAIL chip: ${e.message}`); continue; }
      if (!seen.has(key)) { seen.add(key); walk([...path, chip], depth - 1); }
    }
  };
  walk([], 7);
  passed++;
  console.log(`ok   ${lang} · ${seen.size} suggested replies understood in context`);
}

/* ---------- after the order is confirmed ---------- */
convo("ar · a confirmed order stays on the ticket until a new item starts a new order", "ar", [
  ["بطاطس وسط", (t) => assert.equal(t.total, 10)],
  ["بس كذا", (t) => assert.equal(t.expects, "confirm-order")],
  ["نعم", (t) => { assert.equal(t.stage, "done"); assert.equal(t.total, 10); }],
  ["نعم", (t) => { assert.equal(t.stage, "done"); assert.equal(t.order.length, 1, "the ticket is kept"); assert.equal(t.log.intent, "after-done"); assert.equal(t.log.repair, undefined); }],
  ["شكرا", (t) => { assert.equal(t.stage, "done"); assert.equal(t.order.length, 1); assert.match(t.say, /العفو/); }],
  ["بيق ماك", (t) => { assert.equal(t.stage, "ordering"); assert.deepEqual(t.order.map((l) => l.kind), ["bigmac"], "a new order replaces the old one"); assert.equal(t.total, 25); }],
]);
convo("en · after confirmation: stray words keep the order, an item starts a new one", "en", [
  ["medium fries", (t) => assert.equal(t.total, 10)],
  ["that's all", (t) => assert.equal(t.expects, "confirm-order")],
  ["yes", (t) => assert.equal(t.stage, "done")],
  ["yes", (t) => { assert.equal(t.stage, "done"); assert.equal(t.order.length, 1); }],
  ["thank you", (t) => { assert.equal(t.stage, "done"); assert.match(t.say, /welcome/i); }],
  ["a Sprite", (t) => { assert.equal(t.stage, "ordering"); assert.deepEqual(t.order.map((l) => l.kind), ["drink"]); assert.equal(t.total, 8); }],
]);

/* ---------- parser spot checks ---------- */
const p = (s, lang = "ar") => parseUtterance(norm(s), lang).items;
try {
  assert.deepEqual(p("ناجتس و 2 بيق ماك").map((x) => [x.kind, x.qty, x.pieces]), [["nuggets", 1, undefined], ["bigmac", 2, undefined]]);
  assert.deepEqual(p("ناجتس 9 وبيق ماك").map((x) => [x.kind, x.qty, x.pieces]), [["nuggets", 1, 9], ["bigmac", 1, undefined]]);
  assert.deepEqual(p("ثلاث بطاطس كبير").map((x) => [x.kind, x.qty, x.size]), [["fries", 3, "large"]]);
  assert.deepEqual(p("مشروب سبرايت كبير").map((x) => [x.kind, x.flavor, x.size]), [["drink", "sprite", "large"]]);
  assert.deepEqual(p("a large coke and two big macs with extra cheese", "en").map((x) => [x.kind, x.qty, x.size, x.mods.join()]), [["drink", 1, "large", ""], ["bigmac", 2, undefined, "cheddar"]]);
  assert.deepEqual(p("20 piece nuggets no sauce", "en").map((x) => [x.kind, x.pieces, x.noSauce]), [["nuggets", 20, true]]);
  assert.deepEqual(p("big mac من غير مخلل").map((x) => [x.kind, x.mods.join()]), [["bigmac", "no-pickles"]]);
  passed++; console.log("ok   parser spot checks");
} catch (e) { failed++; console.log(`FAIL parser spot checks → ${e.message}`); }

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
