// A component scenario: submitting the empty contact form must announce every field to fix.
// Nothing is sent: validation blocks it, and every non-GET request is aborted anyway.
// A new interactive component (form, tabs, dialog, menu) gets a file like this one.
import { mkdirSync, writeFileSync } from "node:fs";
import { expect } from "@playwright/test";
import guidepup from "@guidepup/playwright";
import { clean } from "../lib/checks.mjs";

const { nvdaTest: test } = guidepup;
test.use({ nvdaStartOptions: { capture: true } });
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

for (const [name, path, summary] of [
  ["ar", "/contact/", "الحقول اللي تحتاج تصحيح: الاسم، البريد الإلكتروني، الرسالة."],
  ["en", "/en/contact/", "Fields to fix: Name, Email, Message."],
]) {
  test(`empty contact form announces every field (${name})`, async ({ nvda, page }) => {
    await page.route("**/*", (route) => (["GET", "HEAD", "OPTIONS"].includes(route.request().method()) ? route.fallback() : route.abort()));
    await page.goto(path, { waitUntil: "networkidle" });
    await pause(1500);
    await nvda.navigateToWebContent();
    const onSubmit = () => page.evaluate(() => document.activeElement?.classList.contains("cf-submit") ?? false);
    for (let i = 0; i < 30 && !(await onSubmit()); i++) {
      await nvda.press("Tab");
      await pause(300);
    }
    expect(await onSubmit(), "the send button was reached with Tab").toBe(true);
    const start = (await nvda.spokenPhraseLog()).length;
    await nvda.press("Enter");
    await pause(3000);
    const phrases = (await nvda.spokenPhraseLog()).slice(start);
    mkdirSync("results", { recursive: true });
    writeFileSync(`results/nvda-contact-${name}.json`, JSON.stringify(phrases, null, 2), "utf8");
    expect(clean(phrases.join(" "))).toContain(clean(summary));
    await expect(page.locator("#cf-name")).toBeFocused();
  });
}
