# BASELINE — before redesign (2026-11-21)

Owner: A20 quality-gate-engineer · Commit measured: `67bde30` (main) on branch `feature/redesign-v2`

## Build
- `npm ci` OK (engine warning: package.json pins node 20.x, environment is 22 — build still passes)
- `npm run build` OK — **36 pages** in ~10.7s, sitemap-index.xml generated
- Routes: `/`, `/{ar,en}/`, `/{ar,en}/work/`, `/{ar,en}/work/[slug]` ×11, `/{ar,en}/services/`, `/{ar,en}/cv/`, 404

## Weight
| Item | Size |
|------|------|
| dist total | 5.4 MB |
| JS total | 160.9 KB (raw) |
| — React client runtime `client.*.js` | 143.5 KB |
| — ClientRouter (view transitions) | 15.4 KB |
| — Base inline script | 2.1 KB |
| CSS total | 190 KB (raw) |
| public/img | 1.6 MB (webp + thumbs) |

## First findings (to verify, not yet conclusions)
1. `grep client:` finds **no `client:*` directives in src/**, yet a 143 KB React runtime ships. Hypothesis: the React integration is loaded with no island using it → ~89% of the JS is unused. A17 to confirm; if true, removing or deferring it is a free performance win.
2. CSS at 190 KB raw is heavy for a static portfolio — likely six global style files (tokens, globals, depth, patterns, sparks, textures) shipped on every page. A18 to measure unused CSS.
3. `ClientRouter` is in use — note for later: Astro's built-in CSP is incompatible with `<ClientRouter />` (relevant only when the commerce/CSP phase starts).
4. There is no About route in the build output (`/about/` missing) — About content lives in sections on the home page. A03 to decide whether a dedicated About page is needed.

## Corrections from A17 (ARCHITECTURE_BASELINE.md)
- Finding 1 corrected: the 143 KB React runtime is emitted but **no page loads it**; real JS per page ≈ 6 KB gz.
- Finding 4 corrected: an About route does exist.
- CSS weight is mostly unneeded font subsets (~21 KB gz global CSS).

## Pending audits (running this cycle)
- docs/audit/CONTENT_AUDIT.md — A14
- docs/audit/LINK_AUDIT.md — A14b
- docs/audit/ARCHITECTURE_BASELINE.md — A17

## Not yet done (needs a browser)
- Visual screenshots of live wejdan.info (desktop + mobile, ar + en)
- Lighthouse lab scores
