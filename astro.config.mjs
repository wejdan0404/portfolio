import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";

// Deployment base-path.
// Custom domain wejdan.info is bound at GitHub Pages (DNS check
// passed 2026-10-03) and Let's Encrypt has issued the cert, so
// the site serves at the custom-domain root. Default BASE_PATH
// off and SITE_URL to the custom domain.
const BASE_PATH = process.env.BASE_PATH ?? "/";
const SITE_URL = process.env.SITE_URL ?? "https://wejdan.info";

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  output: "static",
  trailingSlash: "ignore",
  i18n: {
    locales: ["ar", "en"],
    defaultLocale: "ar",
    routing: {
      prefixDefaultLocale: false,
      redirectToDefaultLocale: false,
    },
  },
  integrations: [
    tailwind({ applyBaseStyles: false }),
    react(),
    sitemap({
      i18n: { defaultLocale: "ar", locales: { ar: "ar", en: "en" } },
      // Static public/ pages are not part of Astro’s generated routes.
      customPages: [new URL("work/siraj/", new URL(BASE_PATH, SITE_URL)).href],
      // Arabic lives at the root, English under /en/. The legacy /ar/ redirect
      // pages and the 404 page stay out.
      filter: (page) => {
        const p = new URL(page).pathname.slice(BASE_PATH.replace(/\/$/, "").length);
        return !p.startsWith("/ar/") && !p.includes("404") && !p.endsWith("/tool-privacy/") && !p.endsWith("/work/rafiq/") && !p.endsWith("/work/fairmont-training/");
      },
    }),
  ],
  vite: {
    build: { assetsInlineLimit: 2048, inlineStylesheets: "always" },
  },
});
