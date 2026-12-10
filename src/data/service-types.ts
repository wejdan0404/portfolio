// Service types shared by the services page (button ids) and the request form (options).
// Ids are what travels in ?service=<id>; labels are short so they fit the form's chips.
import type { Locale } from "../lib/i18n";
export const SERVICE_TYPES: { id: string; label: Record<Locale, string> }[] = [
  { id: "ux-audit", label: { ar: "تقييم تجربة المستخدم", en: "UX evaluation" } },
  { id: "usability-testing", label: { ar: "بحث واختبار مستخدمين", en: "Research and testing" } },
  { id: "product-design", label: { ar: "تصميم واجهات", en: "UI/UX design" } },
  { id: "figma-prototype", label: { ar: "نموذج تفاعلي", en: "Interactive prototype" } },
  { id: "not-sure", label: { ar: "لسا ما حدّدت / غير ذلك", en: "Not sure yet / Something else" } },
];
