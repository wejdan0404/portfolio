# Link Audit (A14b)

Date: 2026-11-21 · Branch: feature/redesign-v2 · Scope: `src/`, `public/`, and built `dist/` (36 HTML pages). Research only; no source files changed.

Method: grep for `http(s)://`, `mailto:`, `linkedin`, `github.com`, `x.com`, `twitter`, `.pdf`, `download`, `demo`, `live`, `figma.com`, content-JSON URL fields; a script resolved every root-relative and `https://wejdan.info/...` `href`/`src` in `dist/` against files on disk; external URLs checked with WebFetch (the shell has no general web access).

## Headline findings

1. **LinkedIn: only ONE URL variant exists in this tree** — `linkedin.com/in/wejdan-uiux` (3 occurrences, below). I searched the whole repo outside `node_modules`/`dist`, plus `/home/claude`. The brief said the project contains more than one variant, and that is not true of the current files; another variant may exist in Figma, a CV or an older branch. The real problem is **conflicting treatment**: the home-page Contact section links to it as a live link, while `/contact` shows it as plain text labelled "not verified". The URL also could not be verified (LinkedIn served a CAPTCHA). → **NEEDS OWNER**.
2. **No `href="#"`, no empty `href`, no "Download CV" button and no Live Demo / GitHub mix-ups** in `dist/`. The CV page says plainly that the CV is being updated and offers `mailto:` with the subject "CV Request". No PDF exists in `public/`.
3. **The 404 page emits links to routes that do not exist**: its canonical is `/404/`, its hreflang links are `/ar/404` and `/en/404`, and its language toggle points to `/en/404`. Only the root `404.html` exists.
4. Two URLs recorded only as owner notes in the content JSON (Mishkat demo, Arcadea Figma) are **not rendered** in `dist/`. Mishkat's demo site is reachable, so it can now be considered for linking.

## Table

| # | Link | Where used (file:line) | Type | Status | Recommended fix |
|---|------|------------------------|------|--------|-----------------|
| 1 | `https://linkedin.com/in/wejdan-uiux` (live `<a>`) | `src/components/sections/Contact.astro:14` (URL), `:15` (display handle), rendered `:72-73`; dist `en/index.html:113`, `ar/index.html:113` | External / social | **conflicting** + unverifiable (LinkedIn CAPTCHA) | NEEDS OWNER: Wejdan confirms the exact profile URL. Then use one constant from `lib/strings.ts` (or a `site.ts` config) in both places. Until then, don't render it as a live link (match `/contact`) or remove it. |
| 2 | `linkedin.com/in/wejdan-uiux` (plain text, no link, note "not verified at the time of writing") | `src/pages/[locale]/contact.astro:78` (text), `:23-25` (note); dist `en/contact/index.html:100`, `ar/contact/index.html:100` | Social (display only) | **conflicting** with #1 | Same decision as #1. When it is confirmed, make it an `<a rel="me noopener">` and delete the "unverified" note. |
| 3 | `mailto:wejdan4458@gmail.com` | `src/components/sections/ContactStrip.astro:18`; `src/components/sections/Footer.astro:29`; `src/components/sections/Contact.astro:13` (used `:45`); `src/pages/[locale]/contact.astro:11` (used `:44`); `src/pages/[locale]/cv.astro:11`; `src/pages/[locale]/services.astro:280, 396-397, 402`; `src/lib/strings.ts:145-146` (text). 39 plain `mailto` occurrences in dist | Email | OK (syntax) / delivery unverifiable | Correct everywhere and consistent. The address is hard-coded in 6+ files: centralise it in one constant so a future change can't diverge. |
| 4 | `mailto:...?subject=CV%20Request` | `src/pages/[locale]/cv.astro:34, :38` | Email (CV request) | OK | None. `strings.ts:139-147` (`cv.body`, `cv.contactLine`) duplicates the local consts in `cv.astro:14-21`. Keep one source. |
| 5 | `mailto:...?subject=Project enquiry` / Arabic `استفسار مشروع` | `src/pages/[locale]/services.astro:280` | Email | OK | None. |
| 6 | `https://github.com/wejdan0404` | `src/pages/[locale]/contact.astro:109` (display `:115`); dist `en/contact`, `ar/contact` | External / social | **OK** (WebFetch: profile exists, name "wejdan", 6 public repos) | None. It appears only on `/contact`. Optionally also add it to the home Contact section for parity. |
| 7 | `https://x.com/Wejdan404ui` (`@Wejdan404ui`) | `src/components/sections/Contact.astro:16-17`; `src/pages/[locale]/contact.astro:85, :91`; dist 4 hrefs (en/ar index + contact) | External / social | **unverifiable** (x.com blocks fetch via robots) | Owner opens it once to confirm the handle and capitalisation. It is consistent across files. |
| 8 | `https://wejdan.info` (canonical/hreflang/og:url base) | `src/layouts/Base.astro:31, 53-55`; `public/CNAME` = `wejdan.info` | Own domain | **OK** (WebFetch: loads, title "Wejdan Almalki — Portfolio", root redirects to `/ar`) | None. |
| 9 | `https://wejdan.info/ar` (root canonical + meta refresh/JS redirect) | `src/pages/index.astro:21-22` | Internal redirect | OK | None. |
| 10 | `/404/` canonical, `/ar/404` + `/en/404` hreflang, `/en/404` lang toggle | `src/pages/404.astro:5` (`path="/404"` into Base); `src/layouts/Base.astro:31, 53-55`; lang toggle component; dist `404.html` | Internal | **broken** (routes don't exist) | In Base, accept a `noAlternates`/`is404` prop: omit canonical and hreflang (add `noindex`) on the 404 page, and hide the lang toggle or point it at `/en`. |
| 11 | Trailing-slash mismatch: canonical `https://wejdan.info/en/about/` vs nav/hreflang `/en/about` | `src/layouts/Base.astro:31` vs `:53-55` and nav links; `astro.config.mjs:18` (`trailingSlash: "ignore"`) | Internal / SEO | OK (resolves), inconsistent | Choose one form (for example `trailingSlash: "never"`, or build canonical with the same rule as hreflang) so canonical, hreflang and sitemap agree. |
| 12 | All other internal routes (`/ar|/en` + about, contact, cv, services, work, 11 case-study slugs; `/_astro/*`, favicons, manifest icons, `/brand/*`, `/img/projects/*`) | all dist pages | Internal | **OK**: every link resolved to a file in `dist/`, except #10 | None. |
| 13 | `www.mishkat.us`, `pwa.mishkat.us` | `src/content/case-studies/mishkat.json:168` (owner-decision note only, not rendered) | External / Live demo (candidate) | www: **OK** (loads, Mishkat mood/habit platform); pwa: partially fetched (head metadata = Mishkat), so likely OK | Owner decides whether to add a "Live demo" link on the Mishkat case study. If yes, label it as a live site, not as GitHub. Then update the `demo_links_verified` flag (`mishkat.json:161`). |
| 14 | `figma.com/design/VKjezUKAiLfsbT0jBgmesK/` | `src/content/case-studies/arcadea.json:174` (owner note only, not rendered) | External / Figma | **unverifiable** (partial URL; likely needs login) | NEEDS OWNER: confirm the file is public and still exists before any link is added. |
| 15 | Download CV / PDF | none in `src/`, `public/` or `dist/` | Download | OK (no fake button) | When a real PDF exists, put it in `public/` (e.g. `/cv/wejdan-almalki-cv.pdf`) and link it with `download`. Until then, keep the current mailto approach. |
| 16 | `href="#"` / empty `href` / Live Demo pointing to GitHub | none found in dist | Placeholder check | OK | None. |

## Owner actions (NEEDS OWNER)
- Confirm the LinkedIn profile URL (#1, #2). No URL was invented here.
- Confirm the X handle `@Wejdan404ui` resolves (#7).
- Decide whether to link the Mishkat demo (#13) and the Arcadea Figma file (#14).
