// Every page of the built site, read from the sitemap, so a new page is checked without touching the tests.
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const sitemap = fileURLToPath(new URL("../../../dist/sitemap-0.xml", import.meta.url));

export function pagePaths() {
  if (!existsSync(sitemap)) throw new Error("No dist/sitemap-0.xml: run `npm run build` in the site root first.");
  const xml = readFileSync(sitemap, "utf8");
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname).sort();
}
