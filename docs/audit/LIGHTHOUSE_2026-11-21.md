# Lighthouse (mobile emulation, local preview) — 2026-11-21 13:46 UTC

Lighthouse 12, headless Chromium, default mobile throttling. Scores: perf / a11y / best-practices / SEO.

```
ar/ {'perf': 92, 'acce': 100, 'best': 100, 'seo': 100} LCP 3.1 s TBT 130 ms CLS 0.001
en/ {'perf': 98, 'acce': 100, 'best': 100, 'seo': 100} LCP 2.3 s TBT 0 ms CLS 0.016
ar/work/masar {'perf': 98, 'acce': 100, 'best': 100, 'seo': 100} LCP 2.4 s TBT 0 ms CLS 0
ar/work/wejdan-studio {'perf': 100, 'acce': 100, 'best': 100, 'seo': 100} LCP 1.8 s TBT 0 ms CLS 0
ar/work/ittisaq {'perf': 98, 'acce': 100, 'best': 100, 'seo': 100} LCP 2.4 s TBT 50 ms CLS 0
ar/work/rafiq {'perf': 94, 'acce': 100, 'best': 100, 'seo': 100} LCP 2.8 s TBT 0 ms CLS 0
ar/work {'perf': 96, 'acce': 100, 'best': 100, 'seo': 100} LCP 2.7 s TBT 0 ms CLS 0
en/work/wejdan-studio {'perf': 100, 'acce': 100, 'best': 100, 'seo': 100} LCP 1.4 s TBT 0 ms CLS 0
```

JS on home: Base script ~2 KB gz + ClientRouter ~5.4 KB gz + GSAP 49.1 KB gz (motion, loaded after first paint). React runtime is built but not loaded on any page. Flip no longer loaded.
Fixes made to get here: font subsets (Plex latin-only + Plex Arabic arabic-only; main CSS 22.5 → 11.4 KB gz), unused serif fonts removed, preload of the first-viewport faces (Studio CLS 0.111 → 0), /work heading order (h1 → h2).
Not measured here: real devices, Safari, production CDN.
