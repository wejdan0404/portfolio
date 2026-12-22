// Service types shared by the services page (button ids) and the request form (options).
// Ids are what travels in ?service=<id>; labels are short so they fit the form's chips.
import type { Locale } from "../lib/i18n";
export const SERVICE_TYPES: { id: string; label: Record<Locale, string> }[] = [
  { id: "product-design", label: { ar: "تصميم واجهات", en: "UI/UX design" } },
  { id: "figma-prototype", label: { ar: "نموذج تفاعلي", en: "Interactive prototype" } },
  { id: "ux-audit", label: { ar: "تقييم التجربة واختبارها", en: "UX evaluation and testing" } },
  { id: "accessibility", label: { ar: "فحص إمكانية الوصول", en: "Accessibility audit" } },
  { id: "usability-testing", label: { ar: "بحث المستخدمين", en: "User research" } },
  { id: "not-sure", label: { ar: "لسا ما حدّدت / غير ذلك", en: "Not sure yet / Something else" } },
];
