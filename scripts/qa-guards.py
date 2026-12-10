#!/usr/bin/env python3
"""Content guards for every cycle. Run after `npm run build`: python3 scripts/qa-guards.py
Fails (exit 1) on: surname, published prices, BMW marks/name, gendered Arabic imperatives in site copy."""
import re, glob, sys, html
FILES = glob.glob("dist/**/*.html", recursive=True)
if not FILES:
    sys.exit("qa-guards: no dist/ — run npm run build first")
AR = r"؀-ۿ"
RULES = {
    "surname": r"Almalki|Al-Malki|Al Malki|المالكي",
    "price": r"ريال|ر\.س|\bSAR\b|﷼",
    "bmw": r"\bBMW\b",
    # gendered / second-person imperatives the brand rule bans (whole Arabic words only)
    "gendered-imperative": rf"(?<![{AR}])(اختر|اختاري|اكتب|اكتبي|جرّب|جرب|جرّبي|جربي|اختصر|تبي|تشوف|تشوفين|اقرأ|اقرئي|تواصلي|اضغط|اضغطي|انقر|شوف|شوفي|حمّلي|ارسلي|أعد|أعيدي|أرجع|أرجِع|أرجعي|ابدأ|ابدئي|اعرض|اعرضي|حمّل|حمل|انسخ|انسخي|أرسل|أرسلي|ارسل|اطلب|اطلبي|تصفّح|تصفح|استكشف|ادخل|سجّل|اكتشف|خذ|خذي|تعال|تعالي|راسل|راسلي|راسلني|اتصل|اتصلي)(?![{AR}])",
}
# Labels the owner approved verbatim (master brief, Dec 2026): masculine imperatives allowed only in these exact phrases.
APPROVED = ["استكشف أعمالي", "ابدأ مشروعك معي", "جرّب المشروع", "استكشف دراسة الحالة"]
def text_of(raw):
    raw = re.sub(r"<script\b.*?</script>|<style\b.*?</style>", " ", raw, flags=re.S | re.I)
    attrs = " ".join(re.findall(r'(?:alt|aria-label|title|content|placeholder|data-[a-z-]+)="([^"]*)"', raw))
    out = html.unescape(re.sub(r"<[^>]+>", " ", raw) + " " + attrs)
    for ph in APPROVED: out = out.replace(ph, " ")
    return out
fail = 0
for name, pat in RULES.items():
    hits = []
    for f in FILES:
        t = text_of(open(f, encoding="utf-8").read())
        for m in re.finditer(pat, t):
            hits.append(f"{f[5:]}: …{t[max(0,m.start()-30):m.end()+20].strip()}…")
    print(f"{name}: {len(hits)}")
    for h in hits[:8]: print("   ", h)
    fail |= bool(hits)
sys.exit(1 if fail else 0)
