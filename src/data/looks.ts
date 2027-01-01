// The picture and kind line of each project, used by the work page folders and the "next project" link.
import type { Locale } from "../lib/i18n";
import { SHOWCASE } from "./archive";
type Copy = Record<Locale, string>;
export type Pic = { img: string; w: number; h: number };
export type Look = { kind: "phone" | "browser" | "scene"; pics: Pic[]; at?: string };

/** The kind of work each of the smaller projects shows (what a reader skims for). */
export const KIND: Record<string, Copy> = {
  "nusuk-accessibility": { ar: "تدقيق إمكانية الوصول", en: "Accessibility audit" },
  "mental-health-platforms": { ar: "تقييم تجربة · 3 منصات", en: "UX evaluation · 3 platforms" },
  "vui": { ar: "مفهوم مساعد صوتي · خطة اختبار", en: "Voice assistant concept · test plan" },
  "masar": { ar: "موقع تعليمي · منفّذ", en: "Learning site · built" },
};
const mh = (n: string, w: number, h: number): Pic => ({ img: `/img/projects/mental-health/${n}.webp`, w, h });

/** Real screens of the project, or a scene from its own case page. Decorative wherever it is used. */
export function lookFor(slug: string, locale: Locale): Look {
  const cover = (n: string, w: number, h: number, at = "50%"): Look => ({ kind: "scene", at, pics: [{ img: `/img/projects/work-covers/${n}-${locale}.webp`, w, h }] });
  const f = SHOWCASE.find((x) => x.slug === slug);
  if (f) return { kind: f.kind, pics: f.kind === "browser" ? [{ img: f.img, w: f.w, h: f.h }] : [{ img: f.img, w: f.w, h: f.h }, ...f.more] };
  if (slug === "nusuk-accessibility") return cover("nusuk", 760, 469);
  if (slug === "vui") return cover("vui", 1240, 413, "72%");
  if (slug === "masar") return cover("masar", 1240, 413, "80%");
  return { kind: "phone", pics: [mh("estenarh-calendar", 386, 836), mh("tetamman-list", 298, 551), mh("estenarh-slots", 736, 1600)] };
}
export const kindFor = (slug: string, locale: Locale) => SHOWCASE.find((x) => x.slug === slug)?.cat[locale] ?? KIND[slug][locale];
