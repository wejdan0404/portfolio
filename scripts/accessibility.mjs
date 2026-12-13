import { chromium } from "playwright";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const axe = createRequire(import.meta.url).resolve("axe-core/axe.min.js");
const root = fileURLToPath(new URL("../dist/", import.meta.url));
const urls = [...readFileSync(resolve(root,"sitemap-0.xml"),"utf8").matchAll(/<loc>(.*?)<\/loc>/g)]
  .map(m => new URL(m[1]).pathname);
if (!urls.includes("/") || !urls.includes("/en/") || !urls.includes("/work/siraj/")) throw Error("Incomplete sitemap");
urls.push("/404.html", "/en/404/");
const origin = "https://portfolio.test";
const jobs = urls.flatMap(path => [[path,1440,"dark"],[path,320,"light"],[path,390,"dark"],[path,1440,"light"]]);
const total = jobs.length;
const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || undefined, headless: !!process.env.CI });
let failures = 0, completed = 0;
async function worker() {
  const page = await browser.newPage({ reducedMotion:"reduce",serviceWorkers:"block" });
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) return route.abort();
    const path = decodeURIComponent(url.pathname);
    const file = resolve(root, "." + path + (path.endsWith("/") ? "index.html" : ""));
    if (!file.startsWith(root.endsWith(sep) ? root : root + sep)) return route.abort();
    return route.fulfill({ path:file }).catch(() => route.abort());
  });
  await page.addInitScript(() => localStorage.setItem("wj-theme", matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  while (jobs.length) {
    const [path,width,theme] = jobs.shift();
    await page.setViewportSize({width,height:900});
    await page.emulateMedia({colorScheme:theme});
    const response = await page.goto(origin+path,{waitUntil:"load"});
    if (response.status() !== 200 || new URL(page.url()).pathname !== path) throw Error(path);
    await page.addScriptTag({path:axe});
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(350);
    if (path !== "/work/siraj/" && await page.locator("html").getAttribute("data-theme") !== theme) throw Error("Theme not applied on "+path);
    if (path === "/work/khuzama/") await page.locator(".gp").first().waitFor({state:"attached", timeout:5000});
    if (/\/work\/arcadea\/$/.test(path)) {
      const disclosure = page.locator(".ag-results summary");
      await disclosure.press("Enter");
      await page.locator(".ag-results[open] p").waitFor({state:"visible", timeout:5000});
      const chip = page.locator("[data-pool] .ag-chip").first();
      const status = await chip.getAttribute("data-st");
      await chip.press("Space");
      await page.locator('[data-drop="'+status+'"]').press("Enter");
      if (await page.locator("[data-sort-count]").textContent() !== "1/9") throw Error("Keyboard sort failed");
    }
    if (path.endsWith("/contact/")) {
      // No external requests can leave the intercepted test origin.
      await page.locator("form.cf button[type=submit]").press("Enter");
      await page.locator(".cf-topics[aria-invalid=true]").first().waitFor({timeout:5000});
      await page.waitForTimeout(200);
      const visible = await page.evaluate(() => {
        const chip = document.activeElement.closest(".cf-chip")?.getBoundingClientRect();
        return chip && chip.top > 75 && chip.bottom <= innerHeight;
      });
      if (!visible) throw Error("First error out of view on "+path+" "+width);
    }
    const issues = await page.evaluate(async () => {
      const result = await window.axe.run({runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"]}});
      const problems = result.violations.map(v=>[v.id,v.nodes.length,v.nodes[0].target,v.nodes[0].failureSummary]);
      const overflow = document.documentElement.scrollWidth-innerWidth;
      if (overflow > 1) problems.push(["overflow",overflow]);
      if (!document.querySelector("main")) problems.push(["missing main"]);
      return problems;
    });
    if (issues.length) { failures++; console.error(JSON.stringify({path,width,theme,issues})); }
    if (++completed % 20 === 0) console.log(completed,total);
  }
}
try { await Promise.all([worker(),worker(),worker()]); } finally { await browser.close(); }
console.log({completed,failures});
if (failures || completed !== total) process.exitCode = 1;
