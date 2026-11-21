# INFORMATION ARCHITECTURE — Portfolio redesign v2

Owner: A03 experience-architect · Branch `feature/redesign-v2` · Date 2026-11-21
Inputs read: `docs/audit/{BASELINE,ARCHITECTURE_BASELINE,CONTENT_AUDIT,LINK_AUDIT}.md`, `src/pages/**`, `src/components/sections/*`, `src/lib/strings.ts`, `src/lib/i18n.ts`, `src/content/case-studies/*.json` (11), `astro.config.mjs`.
Scope: structure, journeys, navigation, taxonomy, templates, CTAs, acceptance criteria. It does not cover visual design or final copy.

Positioning constraint for every page: Wejdan is an **HCI graduate (Umm Al-Qura University, 2026)** who did **cooperative training at Fairmont Makkah (Guest Experience & Quality)**. No page may describe her as senior, as "experienced", or as having years of experience. Her public name is "Wejdan / وجدان", with no surname (CONTENT_AUDIT X4).

---

## 0. Findings from the current build that shape this IA

These were checked in the code. Each one is either fixed by this spec or handed to the named owner.

| # | Finding | Evidence | Consequence for IA |
|---|---|---|---|
| F1 | `/about` and `/contact` **exist** for both locales | `src/pages/[locale]/about.astro`, `contact.astro`; ARCHITECTURE_BASELINE §2 | No new routes are needed |
| F2 | Project order is hard-coded in **4 separate places**, and they disagree | `SelectedWork.astro` slugFallback, `work/index.astro` DEFAULT_ORDER, `work/[slug].astro` DEFAULT_ORDER, `WorkGrid.astro` order; JSON `order` collides (2, 2, 3, 3) | Home currently drops WRAF and VUI. This spec defines one order and one `featured` flag (§6.4) |
| F3 | The header never sets `aria-current` | `Header.astro`: the CSS rule `.nav-link[aria-current="page"]` exists, but no link gets the attribute | No active state today. Spec in §5.3 |
| F4 | The language toggle keeps the path but **drops `?query` and `#hash`** | `LangToggle.astro` builds the target from the server `path` prop; `switchLocaleFromPath` ignores search | Explorer filter state and case-study anchors would be lost on a language switch. Spec in §5.4 |
| F5 | The 404 page emits canonical, hreflang and toggle links to `/404/`, `/ar/404` and `/en/404`, none of which exist | LINK_AUDIT #10 | §1.3 |
| F6 | The CV page is a placeholder ("being updated") that only offers a `mailto:` link. About's CV card says "available soon" | `cv.astro`, `about.astro` | The recruiter journey breaks at the CV step. §1.2 makes `/cv` a real HTML CV |
| F7 | The principles appear **4 times** in 3 different wordings: home `About.astro`, unused `AboutStrip.astro`, `about.astro` inline, and `services.astro` PrincipleGrid | files | Duplicate content. Keep one source (§2) |
| F8 | LinkedIn is a live link on home but "not verified" plain text on `/contact` | LINK_AUDIT #1–2 | Every CTA inventory below treats LinkedIn as **hidden until the owner verifies it** |
| F9 | No case study has `role`, team size, or (for flagships) `year` | CONTENT_AUDIT X1, X2, X5 | The recruiter's question "what did *she* do?" cannot be answered today. The template makes a role statement a publish gate for featured cases (§7) |
| F10 | `Capabilities.astro` on home repeats the Services capability lists | files | Moved off home (§2) |

---

## 1. Sitemap

### 1.1 Current (as built: 36 pages)

```
/                               meta-refresh + JS → /ar or /en (navigator.languages; Arabic wins)
/404.html                       bilingual, Base locale="ar"
/{ar,en}/                       Hero · Chain · SelectedWork(5+1) · About(principles) · Capabilities · Contact
/{ar,en}/work/                  all 11 cards, evidence legend, Harlequin pattern
/{ar,en}/work/[slug]/           11 × ProjectView (full page, breadcrumb, prev/next)
/{ar,en}/services/              opening · 3 ServiceBlocks · WorkGrid · capabilities · 4 stages · principles · honesty · mailto CTA
/{ar,en}/about/                 who · how I work · principles · CTA cards (Services, CV)
/{ar,en}/contact/               email + copy · Elsewhere (LinkedIn text, X, site, GitHub)
/{ar,en}/cv/                    "CV is being updated" + mailto?subject=CV Request
```

Slugs (11): `mishkat`, `arcadea`, `rafiq`, `wraf`, `vui`, `nusuk-accessibility`, `mental-health-platforms`, `fairmont-training`, `flynas-redesign`, `smart-farm-srs`, `petcare`.

### 1.2 Proposed

Every existing URL is kept, and no route is added. The Explorer and interactive case studies run on the existing `/work/` and `/work/[slug]/` URLs.

```
/                               unchanged behaviour + honour a stored language choice (see §5.4)
/404.html                       noindex, no canonical/hreflang, links to /ar/ and /en/ (fix F5)
/{ar,en}/                       HOME (§2)
/{ar,en}/work/                  PROJECT EXPLORER, full mode (all 11)
   ?cat=ux-product|ux-research|engineering|lab      shareable filter state (query, not a path)
   ?ev=tested|review|planned|early                  evidence facet
/{ar,en}/work/[slug]/           INTERACTIVE CASE STUDY (§7)
   #summary #context #problem #contribution #approach #screens #evidence #open-questions #takeaway #links
                                section anchors are identical in both locales so they survive the language toggle
   ?from=<encoded explorer query>   optional; lets prev/next and "Back to projects" respect the visitor's filter
/{ar,en}/services/              CLIENT HUB: offers · deliverables · how work starts · "تبدأ من / From" price slots · CTA
/{ar,en}/about/                 WHO + HOW SHE THINKS: education, training, principles (the single source), tools
/{ar,en}/cv/                    HTML CV (education, Fairmont training, selected projects, skills) + PDF slot, hidden until a real file exists
/{ar,en}/contact/               email + copy, intent split (hiring / project), verified socials only
```

Content changes inside the kept routes:
- `/cv/` turns from a placeholder into a readable HTML CV. It is built only from facts already in the repo (degree, university, 2026, GPA and honours from `about.astro`, the Fairmont training, the project list). The "Download PDF" button renders only when `public/cv/<file>.pdf` exists, so a dead or fake button cannot ship. The `mailto:?subject=CV Request` link stays as a secondary CTA.
- `/about/` owns the principles. Home links to them, and Services shows a compressed reference rather than a fourth copy.

### 1.3 Redirects

| From | To | Type | Why |
|---|---|---|---|
| `/` | `/ar/` (default), `/en/` if the browser prefers English and has no Arabic, or the **stored choice** if one exists | existing meta-refresh + JS. Keep it. Add a check for `localStorage["wj-locale"]` before `navigator.languages` | Returning English visitors should not be bounced to Arabic |
| none other inside the site | — | — | No URL is renamed or removed |

Conditions that need verification before launch (not redirects to build now):
- **Legacy paths.** `lib/i18n.ts` still mentions a `/portfolio` GitHub Pages base. Before launch, A17/A20 should diff the live `https://wejdan.info/sitemap-index.xml` and any `wejdan0404.github.io/portfolio/...` URLs against the new build. GitHub Pages has no server redirects, so any old URL that is missing gets a static stub: meta refresh, `rel=canonical`, `noindex`.
- **Trailing slash.** With `trailingSlash: "ignore"`, canonicals use `/en/about/` while nav and hreflang use `/en/about` (LINK_AUDIT #11). GitHub Pages serves directory builds at the slash form and 301s the bare form, so **emit the trailing-slash form everywhere**: nav, hreflang, canonical, sitemap, language toggle. A17 implements this.
- **404.** Pass a `noAlternates` prop into Base: no canonical, no hreflang, add `robots noindex`. Replace the language toggle with the two explicit home links that already exist.

---

## 2. Homepage: section order

Both audiences arrive here. The first viewport has to say who she is and send each audience to its next step without scrolling.

| # | Section (component) | One-line job | Primary CTA |
|---|---|---|---|
| 1 | **Hero** (`Hero.astro`, revised) | Say who she is (HCI graduate, UQU 2026, UX/UI and UX research) and route recruiters to work and clients to services in the first viewport | `View projects` → Explorer anchor `#projects`; secondary `Services`; tertiary text link `CV` |
| 2 | **Project Explorer, featured mode** (new `components/explorer/`, replaces `SelectedWork`) | Put the strongest project (Mishkat) one click away and let a visitor narrow the set to the kind of work they care about | Each card → `/work/[slug]/`; `All 11 projects` → `/work/` (carrying the current `?cat=`) |
| 3 | **How she thinks** (`Chain.astro` with a link to the principles) | Show the research → decision → interface method in three steps, without repeating the principles | `How I work` → `/about/#principles` |
| 4 | **Education & training strip** (new, small) | Give recruiters the facts they scan for: HCI degree (UQU, 2026), cooperative training at Fairmont Makkah (Guest Experience & Quality) | `View CV` → `/cv/` |
| 5 | **Services teaser** (new compact block, replaces `Capabilities` on home) | Tell clients the 3 offers, one deliverable line each, and that a starting price exists (slot only) | `See services` → `/services/` |
| 6 | **Contact** (`Contact.astro`, revised) | Give either audience a zero-friction channel, split by intent | `Email` (mailto) + `Copy`; intent links "Hiring? / فرصة وظيفية" (subject preset) and "Start a project / ابدأ مشروعًا" (subject preset) |
| — | Footer (global) | A persistent safety net: all routes, email, CV | — |

Removed from home: `Capabilities` (it duplicates Services), the principles grid in `About.astro` (it moves to `/about/` as the single source), and `AboutStrip.astro` (unused; delete or merge).
Why the order changed: `Chain` used to sit between Hero and Work. It now comes after Work, because recruiters scan the work first and read method second.

---

## 3. Recruiter journey (recruiter, hiring manager, UX lead)

The goal is to reach the strongest project, see her real contribution, evidence and reasoning, then get the CV and contact her.

**Path A: lands on home**
1. Home first viewport: reads the positioning line (graduate, HCI, UQU 2026).
2. Scrolls or clicks `View projects` (0–1 click) to the Explorer. The **Mishkat** card comes first, with its evidence badge "Tested with users".
3. Clicks the card (**click 1**) and lands on `/work/mishkat/`. Above the fold: title, one-line sub, evidence badge, and an **At-a-glance** card (role*, year*, methods, evidence level). *Rows render only when the data exists (§7).
4. Uses the in-page section nav to jump to `#evidence` (results with n and method) and `#contribution`.
5. Clicks `CV` in the header or the case-study end strip (**click 2**) and lands on `/cv/`.
6. Clicks `Email` / `Hiring?` (**click 3**), which opens mailto with the subject preset.

**Path B: receives a shared case-study link** (the common real-world entry)
1. Lands on `/en/work/arcadea/` directly. A mini identity line under the breadcrumb (name, HCI graduate, link to About) gives context without a detour.
2. Reads the case. The end strip offers `Next project`, `CV` and `Contact`.
3. CV or contact: **1 click**.

**Targets**
| Step | Max clicks | From |
|---|---|---|
| Strongest project (Mishkat) | **1** | home |
| Any featured project | **1** | home |
| Her contribution and evidence | **0** (above the fold, or one jump-link) | case-study page |
| CV | **1** | any page (header) |
| Contact email | **1** | any page (footer email shown as text, plus header Contact) |
| Whole path, home → case → CV → contact | **3** | home |

---

## 4. Client journey (startup, small business)

The goal is to understand what she offers, see the deliverables, how work starts and the starting price, then contact her.

1. Home first viewport: clicks the Hero secondary CTA `Services`, or scrolls to the Services teaser (**click 1**). Lands on `/services/`.
2. `/services/` above the fold: a one-line statement and three offer cards. Each card shows:
   - name
   - who it is for
   - 3–4 deliverables
   - the **"تبدأ من ___ / From ___" price slot**. Until prices are approved it renders the agreed placeholder ("السعر حسب النطاق / Quoted after a short brief") and never a number.
   - `Start this project`
3. Scrolls to **How work starts**: the existing 4 stages (Qualify → Propose → Deliver → Close), with what the client sends first ("a short brief: product, user, question").
4. Scrolls to **Proof**: 2–3 Explorer cards matched to each offer. UX/UI design → Mishkat, Arcadea. Research → WRAF, Nusuk. Systems → Arcadea, WRAF.
5. Clicks `Start this project` (**click 2**). This opens mailto with the subject preset per offer ("Project enquiry — UX/UI design" / "استفسار مشروع — تصميم تجربة وواجهة المستخدم").

**Targets**
| Step | Max clicks | From |
|---|---|---|
| Services page | **1** | home, and any page via the header |
| Offers, deliverables, price slot | **0** | `/services/` first viewport (desktop); within 1 scroll (mobile) |
| How work starts | **0** (same page) | `/services/` |
| Contact with context | **2** | home |

---

## 5. Navigation spec

### 5.1 Desktop (≥ 900px, current breakpoint kept)

```
[W logo → /{locale}/]   Work · Services · About · Contact   [★ CV]   [English|العربية]  [Theme]
```
- Order: **Work, Services, About, Contact**. Services moves before About because it is the client audience's entry point. `CV` stays a separate outlined pill, the recruiter's fast lane.
- Labels: AR `الأعمال · الخدمات · نبذة عني · التواصل · السيرة الذاتية`; EN `Work · Services · About · Contact · CV`.
- The sticky header stays (68px). Expose a `--header-h` token so anchored sections and the case-study sticky bar do not hide behind it (ARCHITECTURE_BASELINE §3).
- A skip link to `#main` is the first focusable element (it exists today; keep it).

### 5.2 Mobile (< 900px)

```
[W logo]                          [English|العربية]  [☰]
```
- The **language toggle stays in the bar**, not only inside the menu, because the bilingual audience must find it without opening anything.
- Menu panel order: Work, Services, About, Contact, then the `CV` full-width button, then Theme.
- Menu behaviour (missing today):
  - `aria-controls` links the button to the panel
  - `Esc` closes the menu
  - focus moves to the first link on open and returns to the button on close
  - focus is trapped inside the open menu
  - body scroll is locked
  - the menu closes on `astro:before-swap`
- Tap targets ≥ 44 × 44px for every nav item and toggle.

### 5.3 Active state

| Current page | Nav item marked | Attribute |
|---|---|---|
| `/{l}/work/` | Work | `aria-current="page"` |
| `/{l}/work/[slug]/` | Work | `aria-current="true"` (a section, not the page itself), with the same visual treatment |
| `/{l}/services/`, `/about/`, `/contact/` | that item | `aria-current="page"` |
| `/{l}/cv/` | CV pill | `aria-current="page"` |
| `/{l}/` | none (the logo is home) | — |

The current state is computed on the server from `path` (Base already passes it to Header), and it is not colour-only: it also uses a background or underline plus `font-weight`, so it passes WCAG 1.4.1.

### 5.4 Language toggle

- Label: the *target* language in its own script and with its own `lang` attribute: `<a hreflang="en" lang="en">English</a>` / `<a hreflang="ar" lang="ar">العربية</a>`. Accessible name: "Switch to English" / "التبديل إلى العربية" (exists).
- Target = the equivalent page in the other locale. **Path, query and hash are all preserved.**
  - The server renders the path equivalent, so it works without JS.
  - A small client script appends `location.search` + `location.hash` on click, which fixes F4.
  - Because all section IDs and Explorer query values are locale-neutral ASCII (§1.2, §6), the toggled URL always resolves.
- Every one of the 18 locale pages per language has an equivalent, so the toggle never falls back to home. It must have no dead targets (acceptance §9).
- The choice is stored in `localStorage["wj-locale"]` and read only by the `/` redirect. The site never auto-redirects a visitor who opened a locale URL directly.
- 404: no toggle. Show two explicit home links instead (F5).
- `dir` and `lang` stay server-rendered per route (no flash). This exists; keep it.

### 5.5 Footer

Brand line ("HCI graduate · Umm Al-Qura University"), all 5 routes, the email as visible text plus a mailto link, and **verified** socials only (GitHub verified; X pending owner; LinkedIn hidden until verified, F8).

---

## 6. Project taxonomy (Explorer filters)

### 6.1 Category definitions

Each project gets **one primary category**, which sets card grouping and the no-JS headings, and **0–2 secondary tags**. A filter chip matches the primary **or** a secondary tag. Rules:

| Category | `cat` value | Rule: the main deliverable is… |
|---|---|---|
| UX / Product · تجربة المستخدم والمنتج | `ux-product` | a designed product experience: flows, screens, system states |
| UX Research · أبحاث تجربة المستخدم | `ux-research` | findings about people or an existing product: study, evaluation, audit |
| Engineering · هندسة | `engineering` | built software or a technical specification, **evidenced in the files** |
| Lab · مختبر | `lab` | an exploration: an emerging modality or an early course phase with no completed evaluation |

A second, independent facet is **Evidence** (`ev`). It replaces the overloaded `status: tested` (CONTENT_AUDIT X10):

| `ev` | Label EN / AR | Meaning |
|---|---|---|
| `tested` | Tested with users / اختُبر مع مستخدمين | sessions with participants, n stated |
| `review` | Expert or tool review / مراجعة خبير أو أداة | heuristic evaluation, accessibility tool audit, journey or standards review; no participants |
| `planned` | Evaluation planned / تقييم مخطط | a test plan exists, no sessions run |
| `early` | Early exploration / استكشاف أولي | a course phase or document with no evaluation |

### 6.2 Assignment for all 11 projects (validated against the JSON)

| Slug | Primary | Secondary | Evidence `ev` | Featured | Basis in file |
|---|---|---|---|---|---|
| `mishkat` | ux-product | ux-research | tested | **1** | GP1/GP2 tests n=6, 287 survey responses; mobile app flows. *Not* tagged Engineering: "implemented" is unverified until the demo links are confirmed (CONTENT_AUDIT §1) |
| `arcadea` | ux-product | engineering, ux-research | tested | **2** | Figma → Flutter, debug build on an Android emulator; SUS 79.5, n=5 |
| `rafiq` | ux-product | — | planned | **3** | state model, leader and pilgrim app screens; "no sessions were run" |
| `wraf` | ux-product | ux-research | tested | **4** (conditional) | n=7 moderated test. Featured only once the posterScreens vs "no screens survive" contradiction is resolved |
| `vui` | lab | ux-product | planned | fallback for #4 | voice / conversation design concept; Wizard-of-Oz plan, no sessions |
| `nusuk-accessibility` | ux-research | — | review | — | WAVE, Silktide, Accessibility Cloud Lite audit |
| `mental-health-platforms` | ux-research | — | review | — | heuristic evaluation of 3 platforms |
| `fairmont-training` | ux-research | — | review | — | journey mapping, heuristic + WCAG review in co-op training. Also surfaced as *experience* on home §2.4, About and CV |
| `flynas-redesign` | ux-product | — | early | — | redesign; only a survey count (42), no test result (CONTENT_AUDIT §6 recommends `early`) |
| `smart-farm-srs` | engineering | — | early | — | SRS document: requirements, constraints, offline behaviour |
| `petcare` | lab | — | early | — | Phase 1 only, "no evaluation recorded" |

Resulting counts (primary / matched by the filter):
- UX/Product: 5 / 7
- UX Research: 3 / 6
- Engineering: 1 / 2
- Lab: 2 / 2

Evidence:
- tested: 3
- review: 3
- planned: 2
- early: 3

**Validation notes**
- All 11 projects fit the four categories. None needed an "Other" bucket.
- **Engineering is thin**: 1 primary (an early SRS) and 1 secondary (Arcadea). It is a valid filter, but its chip would show only 2 results. Rule: **a chip whose result count is below 2 is not rendered.** Engineering survives at exactly 2. If Mishkat's demo is verified as a running app, add `engineering` to its secondary tags (count becomes 3).
- **Fairmont** is real work experience, not a course project. Keep it in the Explorer under UX Research, but its card carries a "Cooperative training / تدريب تعاوني" type badge, and home, About and CV present it as experience. Publishing still depends on the owner confirming that the internal TrustYou/LQA material may be shown (CONTENT_AUDIT §8).
- Rafiq vs VUI (both `planned`): Rafiq's deliverable is a screen-based product system, so it is UX/Product. VUI's is a voice modality concept, so it is Lab. This keeps Lab meaning "exploration", not "weaker work".

### 6.3 Explorer behaviour (structure, not visuals)

- **Home (featured mode).**
  - Default chip "Featured / مختارة" shows the 4 featured cards.
  - The category chips filter across all 11 projects but show **at most 4 cards**, plus a link "See all N in <category>" to `/work/?cat=<cat>`.
  - The evidence facet is not shown on home, which keeps the choice simple.
- **/work (full mode).**
  - Category chips: All · UX/Product · UX Research · Engineering · Lab.
  - Evidence chips follow as a second row or a disclosure.
  - A result count is shown, e.g. "7 projects / ٧ مشاريع" (the project uses Western digits per README deviation 1).
  - Sort is fixed: featured first, then `order`.
  - An evidence legend is always visible (it exists today).
- **State.**
  - Filter state lives in the URL (`history.replaceState`), which makes it shareable and preserves it across the language toggle.
  - Back from a case study restores the filter and the scroll position.
  - Chips are `<button aria-pressed>` inside a labelled group, and the result count is in an `aria-live="polite"` region.
- **Without JS.**
  - `/work/` renders all 11 cards grouped under the 4 primary-category headings (`#cat-ux-product`, …).
  - Chips render as in-page anchor links to those headings. Nothing is hidden behind JS.
- **Zero results** (possible with cat × ev combinations): "No projects match. Clear filters / لا توجد مشاريع مطابقة. إزالة التصفية", with a reset button that takes focus.
- **Opening a case study.** It is a normal navigation to `/work/[slug]/` with a ClientRouter view transition from the card to the hero. **Not a `<dialog>`.** Reasoning:
  - a real URL on first paint makes it shareable
  - the back button behaves as expected
  - search engines index each case
  - one template serves desktop and mobile (CLAUDE.md §6's dialog-on-desktop model is superseded)
  - with reduced motion, the transition is instant
- `?from=` carries the Explorer query, so prev/next on the case study walk the visitor's filtered set. With no `?from=` they walk the global order.

### 6.4 Data contract (for A17 / content owners)

Add these fields to each case-study JSON and drop the 4 hard-coded order arrays (F2):
- `featured: 1|2|3|4|null`
- `category: "ux-product"|…`
- `tags: string[]`
- `evidence: "tested"|"review"|"planned"|"early"`. The field `evidence` already exists as an array, so name this one `evidenceLevel` to avoid the clash.
- `kind: "academic"|"training"`, which drives the Fairmont badge.
- a unique `order` per project: mishkat 1, arcadea 2, rafiq 3, wraf 4, vui 5, nusuk 6, mental-health 7, fairmont 8, flynas 9, smart-farm 10, petcare 11.

Home, `/work/`, `[slug]` prev/next and the Services proof grid all read this one source.

---

## 7. Case-study section template (interactive)

Principle: **a section renders only when its source field exists and is non-empty.** There are no "—" placeholders, no "coming soon" and no empty headings. A missing field is a content gap for the owner, not a design element.

Interactive layer:
- A sticky in-page section nav lists only the sections present. It uses scroll-spy with `aria-current="true"` on the active item, and on mobile it collapses to a "Jump to / انتقل إلى" disclosure.
- Evidence tiles expand to show method / n / source.
- Images open in an accessible lightbox (Esc closes, focus returns).
- Every section has a copyable anchor link.

### 7.1 Sections and render rules

| # | Anchor | Section EN / AR | Source field(s) | Renders when |
|---|---|---|---|---|
| 0 | — | Header: title, sub, category, evidence badge, Featured | `title`, `sub`, `category`, `evidenceLevel` | always |
| 1 | `#summary` | At a glance / نظرة سريعة | `role`, `team` ("team of N"), `year`, `methods`, `evidenceLevel` | at least 2 of these exist; each row renders only if its own field exists |
| 2 | `#context` | Context / السياق | `context` | field present |
| 3 | `#problem` | Problem / المشكلة | `problem` | always (all 11 have it) |
| 4 | `#contribution` | My contribution / مساهمتي | `role` (bilingual statement, from Wejdan) | field present. **Publish gate: required for the 4 featured cases before launch** |
| 5 | `#approach` | Approach / المنهجية | `approach` + `methods[]` | always (all have `approach`); the methods list only if `methods` exists |
| 6 | `#screens` | Walkthrough / جولة في التصميم | `images[]`, `posterScreens[]` | at least 1 verified image. WRAF is blocked until the screens contradiction is resolved |
| 7 | `#evidence` | Evidence / الأدلة, with sub-groups in this order: **Results** (measured, n shown) · **Design spec** (counts that are not results) · **Participant voice** (quotes) · **Limits** (honesty callouts) | `evidence[]` split by a `kind` that distinguishes `result` from `spec` | at least 1 evidence item. A sub-group renders only if it has items. `planned` and `early` projects never render a "Results" group |
| 8 | `#open-questions` | Open questions / أسئلة مفتوحة | `openQuestions[]` (new) | field present **and** confirmed by the owner (VUI candidate) |
| 9 | `#takeaway` | Takeaway / الخلاصة | `closing` | field present **and** free of internal/self-praise notes (CONTENT_AUDIT fix 13) |
| 10 | `#reflection` | Reflection / تأمل | `reflection` | field present. **No file has it today**, so it is hidden everywhere |
| 11 | `#links` | Links / روابط | `links[]` (live demo, Figma) with a `verified: true` flag | at least 1 verified link |
| 12 | — | End strip: Next / Previous project · CV · Contact | collection order or `?from=` | always |
| — | — | Disclaimer line ("Academic concept — not affiliated with …") | `disclaimer` | real brand named in the title or sub (VUI exists; add for Flynas, Nusuk, Mental Health, Fairmont) |

### 7.2 What each project actually renders today

✓ = has evidence and renders · ◐ = renders after a listed owner fix · ✗ = no source, hidden

| Section | mishkat | arcadea | rafiq | wraf | vui | nusuk | mental-h | fairmont | flynas | smart-farm | petcare |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 At a glance | ◐ needs role/year | ◐ role/year | ◐ role/year | ◐ role/year | ◐ role/year | ✓ year+methods | ✓ | ✓ | ✓ | ✓ | ✗ |
| 2 Context | ✗ | ✗ | ✗ | ✗ | ✗ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ |
| 3 Problem | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 4 Contribution | ◐ gate | ◐ gate (evidence already says "screens I designed and built") | ◐ gate | ◐ gate | ◐ ("my ASR section") | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| 5 Approach | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ +methods | ✓ +methods | ✓ +methods | ✓ +methods | ✓ +methods | ✓ |
| 6 Screens | ✓ 3+4 | ✓ 4+4 (re-export auth-flow cover) | ✓ 4+4 (fix duplicate dashboard) | ◐ blocked | ✓ 3 diagrams | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| 7 Results | ✓ | ✓ (drop CI) | ✗ planned | ✓ | ✗ planned | ✓ tool counts, dated | ✗ | ✗ | ◐ survey count only, with source | ✗ | ✗ |
| 7 Design spec | ✗ | ✗ | ✓ 4/6/11 | ✗ | ✓ 90% target, timeouts | ✗ | ✗ | ✗ | ✗ | ✗ | ✓ artefact counts |
| 7 Voice | ✗ | ✓ P5 | ✗ | ✓ P2 | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| 7 Limits | ✓ no SUS; AI safety | ✓ informal setting | ✓ planned; privacy | ✓ fixes not recorded | ✓ planned; disclaimer | ✗ | ✓ 3 callouts | ✓ scope | ✗ | ✗ | ✓ |
| 8 Open questions | ✗ | ✗ | ✗ | ✗ | ◐ owner confirm | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| 9 Takeaway | ◐ drop "implemented" unless demo verified | ✓ | ✓ | ✓ | ◐ remove "without extra visuals" | ✓ | ◐ remove self-praise | ◐ remove internal note | ◐ remove internal note | ✓ | ◐ align with evidence |
| 10 Reflection | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| 11 Links | ◐ demo reachable (LINK_AUDIT #13), owner decides | ◐ Figma unverified | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |

Recruiter-critical gap: the "My contribution" section is empty for every project. This is the single biggest content blocker to the stated recruiter goal ("see her real contribution"). It needs Wejdan's own words (role and team of N), not inference.

---

## 8. CTA inventory per page

P = primary, S = secondary, T = tertiary. "Hidden" means not rendered until the stated condition is met.

| Page | CTA (EN / AR) | Level | Destination | Audience | Notes / change from today |
|---|---|---|---|---|---|
| **Header (global)** | Work / الأعمال · Services / الخدمات · About / نبذة عني · Contact / التواصل | nav | routes | both | Services moves before About |
| | CV / السيرة الذاتية | S (pill) | `/cv/` | recruiter | exists |
| | English / العربية | util | equivalent page + query + hash | both | fix F4 |
| **Home: Hero** | View projects / استعرض المشاريع | P | `#projects` (Explorer) | recruiter | today it goes to `/work/`; scrolling to the on-page Explorer saves a page load |
| | Services / الخدمات | S | `/services/` | client | promoted from a tertiary text link to a secondary button |
| | CV / السيرة الذاتية | T | `/cv/` | recruiter | text link |
| **Home: Explorer** | project card (whole card is one link) | P | `/work/[slug]/` | recruiter | one link per card, no nested links |
| | All 11 projects / كل المشاريع (١١) | S | `/work/?cat=…` | both | |
| **Home: How she thinks** | How I work / طريقتي في العمل | T | `/about/#principles` | recruiter | |
| **Home: Education strip** | View CV / السيرة الذاتية | S | `/cv/` | recruiter | new |
| **Home: Services teaser** | See services / الخدمات بالتفصيل | S | `/services/` | client | new |
| **Home: Contact** | Email (address shown) | P | mailto | both | |
| | Copy / نسخ | util | clipboard | both | fix the ClientRouter rebinding bug (ARCHITECTURE_BASELINE §5) |
| | Hiring? / فرصة وظيفية | S | mailto `?subject=Hiring enquiry / فرصة وظيفية` | recruiter | new |
| | Start a project / ابدأ مشروعًا | S | mailto `?subject=Project enquiry / استفسار مشروع` | client | new |
| | LinkedIn | S | external | recruiter | **hidden until the owner verifies the URL** (today it is live; conflicts with /contact) |
| | X | T | external | both | render after the owner confirms the handle |
| **/work** | chips | util | in-page filter | both | |
| | project card | P | `/work/[slug]/?from=…` | both | |
| | (end) CV · Contact | S | `/cv/`, `/contact/` | recruiter | new end strip |
| **/work/[slug]** | Back to projects / العودة للمشاريع | util | `/work/` + restored `?from` | both | exists as the bar back link |
| | section nav items | util | `#anchors` | recruiter | new |
| | Live demo / النسخة الحية | S | external | recruiter | **only if** `links[].verified` (Mishkat candidate) |
| | Figma file | T | external | recruiter | only if verified (Arcadea candidate) |
| | Next project / المشروع التالي · Previous | S | next/prev slug | recruiter | exists; must respect `?from` |
| | View CV · Contact | P (end strip) | `/cv/`, `/contact/` | recruiter | new |
| **/services** | Start this project / ابدأ هذا المشروع (×3, per offer) | P | mailto with the offer in the subject | client | new (today a single page-end mailto) |
| | "From / تبدأ من ___" price slot | info | — | client | renders the placeholder until `PRICING.published`; never a number, no number ever in `dist` |
| | proof cards (2–3 per offer) | S | `/work/[slug]/` | client | reuses the Explorer card |
| | Email me / راسلني (page end) | P | mailto `?subject=Project enquiry` | client | exists |
| **/about** | View CV | P | `/cv/` | recruiter | replace the "available soon" copy (F6) |
| | See projects | S | `/work/` | recruiter | |
| | Services | S | `/services/` | client | exists |
| **/cv** | Download PDF / تحميل PDF | P | `/cv/<file>.pdf` `download` | recruiter | **hidden until the file exists** |
| | Request a copy by email | P (until a PDF exists), then S | mailto `?subject=CV Request` | recruiter | exists |
| | Project links in the CV | S | `/work/[slug]/` | recruiter | new |
| **/contact** | Email + Copy | P | mailto / clipboard | both | exists |
| | Hiring? · Start a project | S | mailto with subjects | split | new |
| | GitHub | T | external | recruiter | verified (LINK_AUDIT #6) |
| | LinkedIn · X | T | external | both | hidden until verified (remove the "not verified" text row) |
| **404** | الرئيسية · Home | P | `/ar/`, `/en/` | both | exists; also add "Projects / المشاريع" links |
| **Footer** | 5 routes · email | T | — | both | exists; socials as in §5.5 |

---

## 9. Critical UX acceptance criteria

Each criterion is testable. The owner role is in brackets.

### Journeys
1. From `/{ar,en}/`, the Mishkat case study is reachable in **1 click**, and the Explorer (or a CTA to it) is visible in the first viewport at 1440×900 and 390×844 in both locales. [A20]
2. The CV route is linked from the header on **every** page (36 built pages, except 404 which links home); `/cv/` contains readable CV content, not only a placeholder. [A20]
3. The contact email address is visible as text on every page via the footer, and `/contact/` is 1 click away via the header. [A20]
4. `/services/` shows the 3 offers, their deliverables and a price slot in the first viewport on desktop, and within one scroll on mobile. [A20]

### Navigation and language
5. Header nav sets `aria-current="page"` on the current route and `aria-current="true"` on Work for `/work/[slug]/`. Exactly one item is current (none on home). [A17]
6. For every page, the language toggle target exists in `dist/`, and it preserves `?query` and `#hash`. Test it on `/work/?cat=ux-research` and `/work/mishkat/#evidence` in both directions. [A20]
7. Mobile menu: Esc closes it; focus moves in on open and back to the button on close; it closes on navigation; the toggle and menu button are each ≥ 44×44px. [A17]
8. 404: no canonical, no hreflang, `noindex`, no language toggle. [A17]

### Explorer
9. All 11 projects render, and filter correctly, under exactly the assignments in §6.2. A chip with fewer than 2 results is not rendered. [A17]
10. Chips are buttons with `aria-pressed`; the result count updates in a polite live region; everything is keyboard-operable; the visible focus ring meets contrast. [A17]
11. With JS disabled, `/work/` lists all 11 projects grouped by category, and the chips act as anchors. No content is hidden. [A20]
12. Filter state is in the URL; reload, share and back-from-case-study all restore it, along with the scroll position. [A20]
13. There is one source for order and featured set. Home shows Mishkat, Arcadea, Rafiq, WRAF (or VUI if WRAF is blocked) in that order. [A17]

### Case study
14. No section renders empty, "—", "TBD" or "coming soon". The section nav lists only the sections present. [A20]
15. `planned` and `early` projects never render a "Results" group. Spec counts (Rafiq 4/6/11, VUI 90% and timeouts, Pet Care artefacts) never use the result-metric style. [A14/A17]
16. Every result metric shows its n and method within the tile or its expansion. [A14]
17. No featured case is published without a "My contribution" statement written by Wejdan. [Owner gate]
18. External links render only when `verified: true`. There is no `href="#"`, and no Live Demo link points to GitHub. [A20]
19. Opening a case from the Explorer yields a real URL on first paint. A direct load of that URL renders the same view. The view transition is disabled under `prefers-reduced-motion`. [A17]

### Truth and positioning
20. `dist/` contains no surname ("Almalki", "المالكي") and no seniority claims. The grep guard covers: `senior`, `years of experience`, `سنوات خبرة`, `خبرة طويلة`, `experienced`. [A20]
21. With `PRICING.published === false`, `dist/` contains no price number next to "تبدأ من" / "From" or near "SAR" / "ر.س". [A20]
22. LinkedIn is not rendered anywhere until the owner verifies it, and it is treated the same way on all pages. [A20]

### Bidi / RTL
23. Directional icons mirror in RTL. The chip row scrolls from inline-start. Emails, URLs and handles are isolated (`dir="ltr"` / `<bdi>`) in both locales. [A17]

---

## 10. Owner decisions this IA depends on (not invented here)

- Role statement and "team of N" for each featured case, plus year (§7, criterion 17).
- WRAF screens: are they original or rebuilt? This decides WRAF vs VUI in the featured slot 4.
- Whether to show the Mishkat live demo and the Arcadea Figma link.
- LinkedIn URL; X handle.
- Fairmont publication permission for internal review data.
- Price figures. The slots ship empty until they are approved.
- A CV PDF file (optional; the HTML CV ships without one).
