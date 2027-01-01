// One order for the “next project” link on every case page: the order of the work page.
import type { Locale } from "../lib/i18n";
import { ARCHIVE } from "./archive";
import { CASES } from "./cases";

export const PROJECT_ORDER = [
  "mishkat", "arcadea", "wraf", "wejdan-studio", "khuzama", "rafiq",
  "nusuk-accessibility", "mental-health-platforms", "vui", "masar",
];

/** Next slug and name. A project outside the list (indexOf = -1) continues to the first one. */
export function nextProject(slug: string, locale: Locale): { slug: string; title: string } {
  const next = PROJECT_ORDER[(PROJECT_ORDER.indexOf(slug) + 1) % PROJECT_ORDER.length];
  const title = ARCHIVE.find((f) => f.slug === next)?.title ?? CASES[next].title;
  return { slug: next, title: title[locale].split(":")[0] };
}
