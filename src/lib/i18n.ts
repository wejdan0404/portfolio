export type Locale = "ar" | "en";

export const LOCALES: Locale[] = ["ar", "en"];
export const DEFAULT_LOCALE: Locale = "ar";

/**
 * Deployment base path, read from Vite's `import.meta.env.BASE_URL`.
 * Always exported with NO trailing slash so callers can concatenate cleanly.
 * Set via the `base` option in astro.config.mjs (which itself reads BASE_PATH
 * env var, defaulting to "/portfolio" for the GitHub Pages fallback URL).
 */
export const BASE: string = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");

export function isLocale(x: unknown): x is Locale {
  return x === "ar" || x === "en";
}

export function dirOf(locale: Locale): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}

export function otherLocale(locale: Locale): Locale {
  return locale === "ar" ? "en" : "ar";
}

/** Prefix an absolute path (eg. "/img/foo.webp" or "/favicon.svg") with BASE. */
export function withBase(path: string): string {
  if (!path) return BASE || "/";
  const slash = path.startsWith("/") ? "" : "/";
  return `${BASE}${slash}${path}`;
}

/** URL prefix of a locale: Arabic lives at the domain root, English under /en. */
export function prefixOf(locale: Locale): string {
  return locale === "ar" ? "" : "/en";
}

/** Route param for the [...locale] pages: undefined builds the root (Arabic). */
export function localeParam(locale: Locale): string | undefined {
  return locale === "ar" ? undefined : locale;
}

/** Locale of a [...locale] page from its route param. */
export function localeFrom(param: string | undefined): Locale {
  return param === "en" ? "en" : "ar";
}

/** getStaticPaths for pages that exist once per locale. */
export function localeStaticPaths() {
  return LOCALES.map((l) => ({ params: { locale: localeParam(l) } }));
}

/** Build a path for a route under a locale, with BASE prefixed. */
export function localePath(locale: Locale, path = ""): string {
  const route = path.replace(/^\/+/, "").replace(/\/+$/, "");
  // The Arabic story is static. Keep the English case study at its existing URL.
  const trimmed = locale === "ar" && route === "work/rafiq" ? "work/siraj" : route;
  // Trailing slash matches the built directory URLs, so GitHub Pages serves the
  // page directly instead of a 301 to the slashed URL.
  return `${BASE}${prefixOf(locale)}/${trimmed ? trimmed + "/" : ""}`;
}

/**
 * Convert the current path to the other locale, preserving the subpath.
 * Handles paths that include BASE as well as logical (no-BASE) paths,
 * and the legacy /ar/ prefix.
 */
export function switchLocaleFromPath(current: string, to: Locale): string {
  const basePattern = BASE ? new RegExp(`^${BASE.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`) : null;
  const stripped = (basePattern ? current.replace(basePattern, "") : current) || "/";
  const m = stripped.match(/^\/(?:ar|en)(\/.*)?$/);
  const sub = (m ? (m[1] ?? "/") : stripped).replace(/\/+$/, "");
  return localePath(to, sub);
}
