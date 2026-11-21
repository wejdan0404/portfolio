// Single source for the 4 featured projects and their order (D009, FIX-07, FIX-16).
// `slug` matches src/content/case-studies/<slug>.json once that file exists.
export interface Featured { slug: string; title: { ar: string; en: string }; status: { ar: string; en: string }; }
export const FEATURED: Featured[] = [
  { slug: "wejdan-studio", title: { ar: "Wejdan Studio", en: "Wejdan Studio" }, status: { ar: "منفّذ · موقع منشور", en: "Built · live site" } },
  { slug: "rafiq", title: { ar: "رفيق", en: "Rafiq" }, status: { ar: "دراسة تصميم · بيانات تجريبية", en: "Design study · demo data" } },
  { slug: "ittisaq", title: { ar: "اتّساق", en: "Ittisaq" }, status: { ar: "منفّذ · استخدام شخصي", en: "Built · personal use" } },
  { slug: "masar", title: { ar: "مِسار", en: "Masar" }, status: { ar: "منفّذ · الدروس قيد المراجعة", en: "Built · lessons in review" } },
];
