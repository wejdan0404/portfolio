#!/usr/bin/env python3
"""Content guards for every cycle. Run after `npm run build`: python3 scripts/qa-guards.py
Fails (exit 1) on: surname, published prices, BMW marks/name, gendered Arabic imperatives in site copy,
and on the machine-checkable accessibility rules in docs/ACCESSIBILITY_RULES.md."""
import re, glob, sys, html
from html.parser import HTMLParser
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
def text_of(raw):
    raw = re.sub(r"<script\b.*?</script>|<style\b.*?</style>", " ", raw, flags=re.S | re.I)
    attrs = " ".join(re.findall(r'(?:alt|aria-label|title|content|placeholder|data-[a-z-]+)="([^"]*)"', raw))
    return html.unescape(re.sub(r"<[^>]+>", " ", raw) + " " + attrs)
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

# --- Accessibility guards (docs/ACCESSIBILITY_RULES.md). Redirect stubs (meta refresh) are skipped. ---
NEW_TAB = ("، يفتح في نافذة جديدة", ", opens in a new tab")
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}

class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack, self.links, self.open_links = [], [], []
        self.h1, self.imgs, self.slashes = 0, [], []
        self.refresh, self.main_ok, self.first_link = False, False, None

    def handle_starttag(self, tag, attrs):
        a = {k: (v or "") for k, v in attrs}
        if tag == "meta" and a.get("http-equiv", "").lower() == "refresh": self.refresh = True
        if tag == "h1": self.h1 += 1
        if tag == "img" and "alt" not in a: self.imgs.append(a.get("src", "?"))
        if tag == "main" and a.get("id") == "main" and a.get("tabindex") == "-1": self.main_ok = True
        if tag == "a":
            langs = [x["lang"] for x in [a] + [s[1] for s in reversed(self.stack)] if "lang" in x]
            self.open_links.append({"a": a, "text": [], "lang": langs[0] if langs else ""})
            if self.first_link is None: self.first_link = a
        if tag not in VOID: self.stack.append((tag, a))

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                del self.stack[i:]
                break
        if tag == "a" and self.open_links: self.links.append(self.open_links.pop())

    def handle_data(self, data):
        tags = [s[0] for s in self.stack]
        if "script" in tags or "style" in tags or "body" not in tags: return
        for link in self.open_links: link["text"].append(data)
        hidden = any(s[1].get("aria-hidden") == "true" for s in self.stack)
        bare = re.sub(r"\d\s*/\s*\d", "", data)  # a fraction such as "3.59 / 4.00" is content, not a separator
        if not hidden and re.search(r"(^|\s)/(\s|$)", bare): self.slashes.append(" ".join(data.split()))

A11Y = {k: [] for k in ("new-tab-notice", "one-h1", "img-alt", "mailto-lang-en", "bare-slash-separator", "skip-link-and-main")}
for f in FILES:
    p = Page()
    p.feed(open(f, encoding="utf-8").read())
    p.close()
    if p.refresh: continue
    where = f[5:]
    for link in p.links:
        a, text = link["a"], "".join(link["text"])
        if a.get("target") == "_blank" and not any(n in (a.get("aria-label") or text) for n in NEW_TAB):
            A11Y["new-tab-notice"].append(f"{where}: {a.get('href', '?')}")
        if a.get("href", "").startswith("mailto:") and "@" in text and not link["lang"].startswith("en"):
            A11Y["mailto-lang-en"].append(f"{where}: {a['href']}")
    if p.h1 != 1: A11Y["one-h1"].append(f"{where}: {p.h1} h1 elements")
    A11Y["img-alt"] += [f"{where}: {src}" for src in p.imgs]
    A11Y["bare-slash-separator"] += [f"{where}: {s[:80]}" for s in p.slashes]
    first = p.first_link or {}
    if "skip-link" not in first.get("class", "") or first.get("href") != "#main" or not p.main_ok:
        A11Y["skip-link-and-main"].append(where)

for name, hits in A11Y.items():
    print(f"a11y {name}: {len(hits)}")
    for h in hits[:8]: print("   ", h)
    fail |= bool(hits)
sys.exit(1 if fail else 0)
