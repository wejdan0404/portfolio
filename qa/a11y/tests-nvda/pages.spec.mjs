// Every page of the sitemap as a real NVDA reads it: all headings (H), then all links (K).
// The verbatim speech of each page is saved to results/nvda-pages.json.
import { appendFileSync, mkdirSync, writeFileSync } from "node:fs";
import { expect } from "@playwright/test";
import guidepup from "@guidepup/playwright";
import { checkPage } from "../lib/checks.mjs";
import { pagePaths } from "../lib/pages.mjs";

const { nvdaTest: test } = guidepup;
test.use({ nvdaStartOptions: { capture: true } });
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

test("every page in the sitemap, as NVDA reads it", async ({ nvda, page }) => {
  test.setTimeout(50 * 60 * 1000);
  await page.route("**/*", (route) => (["GET", "HEAD", "OPTIONS"].includes(route.request().method()) ? route.fallback() : route.abort()));
  mkdirSync("results", { recursive: true });
  const report = [];
  const spoken = async () => await nvda.spokenPhraseLog();
  const say = async (key) => {
    await nvda.press(key);
    await pause(350);
  };

  for (const path of pagePaths()) {
    await page.goto(path, { waitUntil: "networkidle" });
    await pause(1500);
    await nvda.navigateToWebContent();
    const counts = await page.evaluate(() => {
      const visible = (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden";
      const count = (selector) => [...document.querySelectorAll(selector)].filter(visible).length;
      return { headings: count("h1,h2,h3,h4,h5,h6"), links: count("a[href]") };
    });
    const html = await page.content();
    const start = (await spoken()).length;
    let h1Speech = "";
    await say("Control+Home");
    for (let i = 0; i < counts.headings; i++) {
      const before = (await spoken()).length;
      await say("h");
      if (i === 0) h1Speech = (await spoken()).slice(before).join(" | ");
    }
    await say("Control+Home");
    for (let i = 0; i < counts.links; i++) await say("k");
    const phrases = (await spoken()).slice(start);
    report.push({ path, ...checkPage({ h1Speech, phrases, html }), phrases });
    writeFileSync("results/nvda-pages.json", JSON.stringify(report, null, 2), "utf8"); // after every page, so a crash keeps what was read
  }

  const lines = report.flatMap((r) => [...r.problems.map((p) => `- ❌ \`${r.path}\` ${p}`), ...r.warnings.map((w) => `- ⚠️ \`${r.path}\` ${w}`)]);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## NVDA: ${report.length} pages read\n\n${lines.join("\n") || "No problems found."}\n`, "utf8");
  expect(report.flatMap((r) => r.problems.map((p) => `${r.path}: ${p}`))).toEqual([]);
});
