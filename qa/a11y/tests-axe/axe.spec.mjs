// axe-core (WCAG 2.0/2.1 A and AA) on every page of the sitemap, in both themes.
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { pagePaths } from "../lib/pages.mjs";

for (const theme of ["dark", "light"]) {
  for (const path of pagePaths()) {
    test(`axe ${theme} ${path}`, async ({ page }) => {
      await page.goto(path, { waitUntil: "networkidle" });
      if (theme === "light") await page.evaluate(() => (document.documentElement.dataset.theme = "light"));
      await page.waitForTimeout(1200); // let transitions finish before contrast is measured
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
      expect(violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
    });
  }
}
