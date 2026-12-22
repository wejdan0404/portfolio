// Copy and data for the Masar road page.
// Weeks, lessons and quiz texts are copied from wejdan0404/masar-bmw data/course.json; the English is a translation.
// Review intervals are the study site's own rule (study-coach.js): right answers wait 1, 3, 7, 14, 30, then 60 days; a wrong one comes back today.
export type T = { ar: string; en: string };
const t = (ar: string, en: string): T => ({ ar, en });

export const WEEKS: { t: T; l: [T, T, T] }[] = [
  { t: t("التعرف على السيارة", "Getting to know the car"), l: [t("أدوات السيارة", "The car’s controls"), t("التهيئة والسلامة", "Getting ready and safety"), t("لوحة القيادة", "The dashboard")] },
  { t: t("أجزاء الطريق ومستخدموه", "Parts of the road and who uses it"), l: [t("أجزاء الطريق", "Parts of the road"), t("المسارات", "Lanes"), t("مستخدمو الطريق", "Road users")] },
  { t: t("الإشارات المرورية", "Traffic signs"), l: [t("إشارات التحذير", "Warning signs"), t("الإشارات التنظيمية", "Regulatory signs"), t("الإشارات الإرشادية والمؤقتة", "Guide and temporary signs")] },
  { t: t("الإشارات والأولوية الأساسية", "Signals and basic priority"), l: [t("الإشارات الضوئية", "Traffic lights"), t("التقاطعات والأولوية", "Junctions and priority"), t("معابر المشاة ومراجعة الشهر", "Pedestrian crossings and month review")] },
  { t: t("الخطوط والمسارات", "Lines and lanes"), l: [t("أجزاء الطريق والمسارات", "Parts of the road and lanes"), t("الخطوط المتصلة والمتقطعة", "Solid and broken lines"), t("اختيار المسار", "Choosing a lane")] },
  { t: t("التقاطعات والأولوية", "Junctions and priority"), l: [t("قف وأعط الأفضلية", "Stop and give way"), t("الإشارات الضوئية", "Traffic lights"), t("أولوية التقاطعات", "Priority at junctions")] },
  { t: t("الدوارات والمشاة", "Roundabouts and pedestrians"), l: [t("أولوية الدخول إلى الدوار", "Priority when entering a roundabout"), t("اختيار مسار الدوار والمخرج الصحيح", "Choosing the lane and the right exit"), t("أولوية المشاة", "Pedestrian priority")] },
  { t: t("تغيير المسار والتجاوز", "Changing lanes and overtaking"), l: [t("تغيير المسار والنقطة العمياء", "Changing lanes and the blind spot"), t("التجاوز من اليسار أو اليمين", "Overtaking on the left or right"), t("متى يكون التجاوز محظورًا؟", "When is overtaking not allowed?")] },
  { t: t("السرعة ومسافة الأمان", "Speed and safe distance"), l: [t("السرعة المناسبة", "The right speed"), t("مسافة التوقف", "Stopping distance"), t("مسافة الأمان وقاعدة الثانيتين", "Safe distance and the two-second rule")] },
  { t: t("القيادة الوقائية واكتشاف المخاطر", "Defensive driving and spotting hazards"), l: [t("القيادة الوقائية واكتشاف الأخطار", "Defensive driving and spotting hazards"), t("عادات القيادة الخطرة", "Dangerous driving habits"), t("اختبارات اكتشاف الأخطار بالفيديو", "Hazard-spotting video tests")] },
  { t: t("المواقف والرجوع للخلف", "Parking and reversing"), l: [t("أنواع المواقف", "Types of parking"), t("الرجوع للخلف", "Reversing"), t("الخروج من الموقف بالرجوع للخلف", "Reversing out of a space")] },
  { t: t("المناورات والمرتفعات", "Manoeuvres and hills"), l: [t("الركن الموازي", "Parallel parking"), t("مناورات X وT وY", "X, T and Y manoeuvres"), t("المرتفعات وفرامل التوقف", "Hills and the parking brake")] },
  { t: t("المطر والغبار والقيادة الليلية", "Rain, dust and night driving"), l: [t("المطر والتماسك ومسافة الأمان", "Rain, grip and safe distance"), t("الغبار والضباب", "Dust and fog"), t("القيادة الليلية وأنواع الأنوار", "Night driving and types of lights")] },
  { t: t("الأعطال والتحذيرات والحوادث", "Breakdowns, warnings and accidents"), l: [t("تعطل السيارة على الطريق", "Breaking down on the road"), t("لمبات التحذير في هوندا", "Warning lights in a Honda"), t("الحوادث وأرقام الطوارئ", "Accidents and emergency numbers")] },
  { t: t("المراجعة الشاملة", "Full review"), l: [t("مراجعة الإشارات والخطوط", "Reviewing signs and lines"), t("الأولوية والتقاطعات والدوارات", "Priority, junctions and roundabouts"), t("السرعة والمخاطر والطوارئ", "Speed, hazards and emergencies")] },
  { t: t("الاختبارات والرخصة", "Tests and the licence"), l: [t("إجراءات إصدار الرخصة", "How the licence is issued"), t("برامج التدريب والاختبارات", "Training programmes and tests"), t("الاستعداد للاختبار النهائي وما بعد الرخصة", "Preparing for the final test, and after the licence")] },
];

// o is in reading order (first lane is the right one in Arabic, the left one in English); c marks the right answer.
export const QUIZ: { q: T; o: T[]; c: number; w: T }[] = [
  { q: t("متى نضبط المرايا الأساسية؟", "When do we adjust the main mirrors?"), o: [t("والسيارة متوقفة قبل بدء السير", "While parked, before setting off"), t("أثناء الالتفاف", "While turning"), t("فقط عند الوقوف في إشارة", "Only when stopped at a light")], c: 0, w: t("الضبط قبل التحرك يقلل التشتت.", "Adjusting them before moving means less distraction.") },
  { q: t("أي جزء ليس مسارًا عاديًا للقيادة؟", "Which part is not a normal driving lane?"), o: [t("المسار المرسوم", "The marked lane"), t("الطريق الرئيسي", "The main road"), t("كتف الطريق", "The hard shoulder")], c: 2, w: t("الكتف لا يُستخدم للاختصار العادي.", "The shoulder is not an everyday shortcut.") },
  { q: t("هل ثلاثة مسارات تعني ثلاثة اتجاهات؟", "Do three lanes mean three directions?"), o: [t("نعم دائمًا", "Yes, always"), t("لا، قد تكون جميعها في اتجاه واحد", "No, all may run in one direction"), t("تعني ثلاث تقاطعات", "They mean three junctions")], c: 1, w: t("المسارات والاتجاهات مفهومان مستقلان.", "Lanes and directions are two separate ideas.") },
];

export const DAYS = [1, 3, 7, 14, 30, 60];

export const STOPS: { s: T; h: T; src: T; limit: T }[] = [
  { s: t("المسار", "Path"), h: t("مسار من 16 أسبوعًا و48 درسًا", "A 16-week path of 48 lessons"), src: t("الموقع المنشور", "The published site"), limit: t("محتوى للمذاكرة، والمرجع هو دليل المرور الرسمي.", "Study content; the official traffic guide is the reference.") },
  { s: t("الأسئلة", "Questions"), h: t("أسئلة وتبرير ومراجعة", "Questions, reasons and review"), src: t("الموقع المنشور", "The published site"), limit: t("كل سؤال يذكر أنه ليس سؤال اختبار رسمي.", "Every question says it is not an official exam question.") },
  { s: t("التسميات", "Labels"), h: t("تسميات لا تبالغ", "Labels that don’t overclaim"), src: t("الموقع المنشور", "The published site"), limit: t("لم تُختبر مع متعلّمين.", "Not tested with learners.") },
  { s: t("الجهاز", "Device"), h: t("العمل على الجهاز ودون اتصال", "On the device and offline"), src: t("فحوص المشروع المسجّلة", "The project’s recorded checks"), limit: t("اختبار آلي، لا اختبار مع متعلّمين.", "An automated test, not a test with learners.") },
  { s: t("الفحص", "Checks"), h: t("فحص البيانات والمسارات", "Data and route checks"), src: t("فحوص المشروع المسجّلة", "The project’s recorded checks"), limit: t("يتأكد من سلامة البيانات والصفحات، لا من صحة المحتوى القانونية.", "They check the data and pages are sound, not that the content is legally correct.") },
  { s: t("التالي", "Next"), h: t("الخطوة التالية", "Next step"), src: t("خطة المشروع", "The project plan"), limit: t("لم يبدأ أيٌّ منها.", "Neither has started.") },
];

const P = (d: string) => d;
export const ICON: Record<string, string> = {
  week: P('<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M8.500 3v4M15.500 3v4M8 14h.01M12 14h.01M16 14h.01"/>'),
  ask: P('<path d="M4 4.500h16v11.500h-7.500L8.500 20v-4H4z"/><path d="M10.200 8.700a1.850 1.850 0 1 1 2.600 1.700c-.6.25-.8.600-.8 1.100M12 13.600v.01"/>'),
  tag: P('<path d="M4.500 5.500H13L21 12l-8 6.500H4.500A1.500 1.500 0 0 1 3 17V7a1.500 1.500 0 0 1 1.500-1.500z"/><path d="M7.500 12.200l2.300 2.300 4.200-4.700"/>'),
  lock: P('<rect x="6.500" y="2.500" width="11" height="19" rx="2.500"/><rect x="9.500" y="10.500" width="5" height="4.500" rx="1" fill="currentColor"/><path d="M10.400 10.500V9.300a1.600 1.600 0 0 1 3.200 0v1.200"/>'),
  list: P('<rect x="4.500" y="3" width="15" height="18" rx="3"/><path d="M7.800 8.700l1.200 1.200L11 7.600M13.500 9h3M7.800 15.200l1.200 1.200 2-2.300M13.500 15.500h3"/>'),
  flag: P('<path d="M6.500 21V4M6.500 4.800h11.500l-2.500 4 2.500 4H6.500"/>'),
  line: P('<rect x="2.500" y="5" width="7.500" height="14" rx="1.800"/><path d="M5.200 9.800a1.200 1.200 0 1 1 1.700 1.100c-.4.2-.6.500-.6.900M6.300 14.600v.01M12 3v2.500M12 8v2.500M12 13.500V16M12 18.500V21"/><rect x="14" y="5" width="7.500" height="14" rx="1.800"/><circle cx="17.750" cy="10" r="1.800"/><path d="M16.700 11.700l-.5 3.300 1.550-.9 1.550.9-.5-3.300"/>'),
  star: P('<path d="M2.500 20h5v-4.500h5V11h4"/><path d="M18.800 2.800l1.100 2.200 2.400.35-1.750 1.700.4 2.400-2.150-1.130-2.150 1.130.4-2.400L15.300 5.350l2.400-.35z" fill="currentColor"/>'),
  book: P('<path d="M12 6c-2-1.600-5-2-8-1.600V18c3-.4 6 0 8 1.600 2-1.600 5-2 8-1.600V4.400c-3-.4-6 0-8 1.600zM12 6v13.600"/>'),
  why: P('<path d="M9 17.500h6M10 20.500h4M12 3a6 6 0 0 0-3.500 10.900c.6.5 1 1.200 1 2v.6h5v-.6c0-.8.4-1.500 1-2A6 6 0 0 0 12 3z"/>'),
  off: P('<path d="M4 4l16 16M8.500 15.500a5 5 0 0 1 7 0M5.500 12.300a9 9 0 0 1 4-2.300M14 9.900a9 9 0 0 1 4.500 2.400M3 9a13 13 0 0 1 4-2.600M11 5.100A13 13 0 0 1 21 9M12 19v.1"/>'),
  net: P('<path d="M8.500 15.500a5 5 0 0 1 7 0M5.500 12.300a9.200 9.200 0 0 1 13 0M3 9a13 13 0 0 1 18 0M12 19v.1"/>'),
  ok: P('<path d="M5 12.500l4.500 4.500L19 7.500"/>'),
  no: P('<path d="M7 7l10 10M17 7L7 17"/>'),
  ppl: P('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c.5-4 3-6 6.500-6s6 2 6.500 6M16 5a3.300 3.300 0 0 1 0 6.200M18 14.500c2 .8 3.200 2.600 3.500 5.500"/>'),
  sync: P('<path d="M4 12a8 8 0 0 1 13.700-5.600L20 8.500M20 4v4.500h-4.500M20 12a8 8 0 0 1-13.700 5.600L4 15.500M4 20v-4.500h4.500"/>'),
  turn: P('<path d="M4 12a8 8 0 0 1 13.700-5.600L20 8.500M20 4v4.500h-4.500M20 12a8 8 0 0 1-13.700 5.600L4 15.500M4 20v-4.500h4.500"/>'),
  mark: P('<path d="M12 7v6M12 16.500v.01"/><circle cx="12" cy="12" r="9"/>'),
  fwd: P('<path d="M9 5l7 7-7 7"/>'),
};
export const STOP_ICON = ["week", "ask", "tag", "lock", "list", "flag"];
export const DEC_ICON = ["line", "star", "tag", "lock"];
