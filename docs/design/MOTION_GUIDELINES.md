# MOTION GUIDELINES (2026-11-21)

Owner: A07 motion-director · Branch `feature/redesign-v2` · Spec only, no source changed.

Inputs read: `src/scripts/reveal.ts`, `src/styles/{globals,tokens,depth,sparks,patterns,textures}.css`, `src/layouts/Base.astro`, `docs/audit/ARCHITECTURE_BASELINE.md`.

Fixed decisions this spec follows:
- **GSAP only**: core, ScrollTrigger, Flip, SplitText, CustomEase. No Motion or framer-motion, no Lenis, no React.
- **Native scroll** everywhere.
- **Arabic SplitText** splits by words or lines only, never by characters.
- **Reduced motion** is handled through `gsap.matchMedia()`.
- **ClientRouter-safe** lifecycle.
- **Content is never hidden before JS runs.**

---

## 0. What exists today (read before changing anything)

| Item | Where | Status against this spec |
|---|---|---|
| 160ms `ease` on hover and colour | 26 places (`.btn`, Header, ThemeToggle, LangToggle, Contact, ProjectView, WorkCard) | Keep the duration. Rename to `--motion-fast` / `--ease-soft`. |
| Reveal: `opacity 0` + `translateY(14px)`, 700ms `cubic-bezier(.2,.7,.2,1)`, delay steps of 60ms up to 360ms | `globals.css` 369–399, `reveal.ts` | **Conflict.** `[data-reveal]` is `opacity:0` in plain CSS, so content stays hidden until the JS runs, and stays hidden for good if JS fails. Migrate it (see §6.4). The curve becomes `wj.out`, 14px becomes `--motion-shift-md`, 60ms becomes `--motion-stagger`. |
| Tilt: ±2.5deg, 280ms, 60ms while hovering, fine pointer only | `globals.css` 403–423, `reveal.ts` | Keep it as CSS plus a pointer handler. It is not a GSAP job. It runs on media only, never on text. |
| Count-up: 900ms easeOutExpo, written as a hand-rolled rAF loop | `reveal.ts` | Port it to `gsap.to(obj,{val})` with `wj.out`. Western digits. |
| View transition root: 220ms crossfade, `site-logo` name | `globals.css` 426–434 | Keep. It becomes `--motion-route`. |
| WorkCard transforms 240ms and 320ms on `wj.out` | `WorkCard.astro` 170, 264 | Fold into `--motion-base` / `--motion-medium`. |
| Spark twinkle: 6.6s loop, 1200–1800ms active, ease-in-out, still under reduced motion | `sparks.css` 86–97 | Brand rule from Figma page 06. Unchanged. |
| Global reduced-motion kill switch: `0.001ms !important` | `globals.css` 37–40 | Keep it as a CSS safety net. GSAP does not read it, so every GSAP effect must also be gated (§5). |
| `reveal.ts` calls `init()` at module eval **and** on `astro:page-load` | `reveal.ts` last lines | `astro:page-load` already fires on first load, so this inits twice. It is harmless only because the code is idempotent. The new module listens to `astro:page-load` alone. |
| `Contact.astro` bundled `<script>` binds `.copy-btn` once at module eval | baseline §5 | The copy feedback (§3.11) must bind via `astro:page-load` or event delegation. |
| `gsap` is **not** in `package.json` | — | Someone needs to run `npm i gsap` (3.13 or later is the free build with all plugins). |

---

## 1. Principles

1. **Soft, not mechanical.** Ease out of every entrance with a long, gentle tail (`wj.out`, `wj.flow`).
   - No linear motion except scroll-scrubbed progress.
   - No bounce. No elastic.
   - At most a barely visible settle (`wj.settle`) on confirmation feedback.
   - Shapes fade and drift. They never slide hard or snap.
2. **Content first, motion second.**
   - Text is readable at first paint.
   - Motion adds continuity, never gatekeeping.
   - If JS, GSAP or fonts fail, the page is complete and still.
3. **Meaning over decoration.** Every motion answers one of these:
   - *Where did this come from?* (open transition, Flip)
   - *What changed?* (filter, copy, toggle)
   - *Where am I?* (reading progress, active chapter)
   - *What is new on screen?* (reveal)

   Motion that answers none of them is cut.
4. **Direction follows reading.** "Forward" is inline-end: right in English, left in Arabic. Every x offset is multiplied by `dirSign` (§4). Vertical motion never flips.
5. **Quiet by default, expressive once.**
   - The hero and the explorer-to-case-study open are the only "feature" moments.
   - Everything else uses short distances (8–14px) and a single property pair (opacity + transform).
   - This mirrors the spark quantity rule: one hero star, the rest supporting.
6. **Reduced means reduced, not broken.** Under `prefers-reduced-motion: reduce`:
   - Spatial motion goes: translate, scale, parallax, Flip, split text, scrub smoothing.
   - Short opacity crossfades (≤160ms) and state feedback stay.
   - Progress indicators stay, because they carry information.
7. **Interruptible and cheap.**
   - Every tween can be overwritten mid-flight (`overwrite: "auto"`).
   - Only `transform` and `opacity` are animated.
   - Everything is torn down on `astro:before-swap`.

---

## 2. Tokens

### 2.1 CSS custom properties (add to `tokens.css`, `:root`, theme-independent)

```css
:root {
  /* Durations */
  --motion-instant: 80ms;    /* press, focus ring fade */
  --motion-fast: 160ms;      /* hover colour/bg, reduced-motion crossfades */
  --motion-base: 240ms;      /* small transforms: lift, chevron nudge, icon swap */
  --motion-medium: 400ms;    /* menus, panels, filter Flip */
  --motion-slow: 700ms;      /* section reveal (existing value) */
  --motion-slower: 900ms;    /* hero choreography item, count-up (existing value) */
  --motion-route: 220ms;     /* ClientRouter root crossfade (existing value) */
  --motion-ambient: 1500ms;  /* spark twinkle active phase (within the 1200-1800 rule) */

  /* Easings (CSS mirror of the GSAP CustomEase names) */
  --ease-out:    cubic-bezier(.2, .7, .2, 1);   /* wj.out    entrances, reveals (existing curve) */
  --ease-flow:   cubic-bezier(.16, 1, .3, 1);   /* wj.flow   Flip, open transition, panels */
  --ease-in-out: cubic-bezier(.65, 0, .35, 1);  /* wj.inOut  looping/ambient, toggles */
  --ease-in:     cubic-bezier(.4, 0, .9, .4);   /* wj.in     exits only (short) */
  --ease-soft:   cubic-bezier(.25, .1, .25, 1); /* wj.soft   colour/bg hover (replaces bare `ease`) */
  /* wj.settle = tiny overshoot (~2%) — GSAP only, used for confirmation icons */

  /* Stagger */
  --motion-stagger: 60ms;        /* list/section items (existing step) */
  --motion-stagger-tight: 40ms;  /* dense grids, menu links, split words */
  --motion-stagger-max: 360ms;   /* total stagger cap per group (existing ceiling) */

  /* Distances */
  --motion-shift-sm: 8px;    /* hero supporting items, menu panel, toasts */
  --motion-shift-md: 14px;   /* section reveal (existing value) */
  --motion-shift-lg: 24px;   /* case-study chapter images, explorer enter */
  --motion-lift: -2px;       /* card/button hover lift (Y) */
  --motion-nudge: 3px;       /* arrow/chevron nudge along inline axis */
  --motion-press-scale: .98; /* press */
  --motion-tilt: 2.5deg;     /* pointer tilt max (existing) */
}
[dir="rtl"] { --dir-sign: -1; --origin-start: right; --origin-end: left; }
[dir="ltr"], :root { --dir-sign: 1; --origin-start: left; --origin-end: right; }
```

**CSS rule:** components use only these tokens. Writing `160ms ease`, `cubic-bezier(...)` or a pixel offset directly in a component is a review failure.

### 2.2 Token table (CSS ↔ GSAP)

| Role | CSS var | GSAP value (`src/scripts/motion/tokens.ts`) | Used for |
|---|---|---|---|
| Instant | `--motion-instant` | `D.instant = 0.08` | press, focus |
| Fast | `--motion-fast` | `D.fast = 0.16` | hover colour, reduced crossfade, copy label swap |
| Base | `--motion-base` | `D.base = 0.24` | lift, nudge, icon swap, menu close |
| Medium | `--motion-medium` | `D.medium = 0.4` | menu open, filter Flip, chapter TOC indicator |
| Slow | `--motion-slow` | `D.slow = 0.7` | section reveal, chapter reveal |
| Slower | `--motion-slower` | `D.slower = 0.9` | hero items, count-up |
| Route | `--motion-route` | — (CSS view-transition only) | page crossfade |
| Ambient | `--motion-ambient` | — (CSS keyframes only) | spark twinkle |
| Ease out | `--ease-out` | `"wj.out"` = `CustomEase "M0,0 C0.2,0.7 0.2,1 1,1"` | default for all entrances (`gsap.defaults`) |
| Ease flow | `--ease-flow` | `"wj.flow"` = `"M0,0 C0.16,1 0.3,1 1,1"` | Flip, panels, open |
| Ease in-out | `--ease-in-out` | `"wj.inOut"` = `"M0,0 C0.65,0 0.35,1 1,1"` | toggles, ambient |
| Ease in | `--ease-in` | `"wj.in"` = `"M0,0 C0.4,0 0.9,0.4 1,1"` | exits (always ≤ `D.base`) |
| Ease soft | `--ease-soft` | `"wj.soft"` = `"M0,0 C0.25,0.1 0.25,1 1,1"` | colour-like tweens |
| Settle | — | `"wj.settle"` = `"back.out(1.2)"` | copy check icon only |
| Stagger | `--motion-stagger` | `S.base = 0.06` | reveals |
| Stagger tight | `--motion-stagger-tight` | `S.tight = 0.04` | words, menu links, grid batch |
| Stagger cap | `--motion-stagger-max` | `S.max = 0.36` → `stagger: { amount: Math.min(n*S.base, S.max) }` | every group |
| Shift sm/md/lg | `--motion-shift-*` | `X.sm = 8, X.md = 14, X.lg = 24` (px) | y offsets. x offsets are always `× dirSign()` |
| Lift / nudge / press | `--motion-lift` / `--motion-nudge` / `--motion-press-scale` | CSS only | hover/press. Not GSAP. |

GSAP defaults, set once in `gsap.ts`:

```ts
gsap.defaults({ duration: D.slow, ease: "wj.out", overwrite: "auto" });
ScrollTrigger.defaults({ start: "top 88%", once: true }); // matches existing rootMargin -8%
```

Durations live in two places: the CSS custom properties and `tokens.ts`. They must stay identical. The QA check in §8 greps both.

### 2.3 Which engine for what

- **CSS transitions:** hover, focus, press, colour, the tilt transform, spark twinkle, and the route crossfade. These need no JS and are always on.
- **GSAP:**
  - anything sequenced (hero)
  - anything scroll-linked (reveals, progress)
  - layout changes (Flip)
  - split text
  - count-up
  - the mobile menu timeline
- **Native View Transitions** (Astro `transition:name`): cross-document continuity, i.e. explorer card → case-study header. GSAP cannot survive a document swap, so it never tries to.

---

## 3. Choreography per surface

Each row gives the full-motion behaviour and the **reduced** equivalent.

### 3.1 Page load / route change
- **No splash, no loader, no intro curtain. Ever.**
- **First load:** the document paints complete. Below-the-fold items get their "from" state set by JS **only if they are outside the viewport at init** (§6.4), so nothing that is already visible ever disappears.
- **Route change (ClientRouter):**
  - The root crossfade stays at `--motion-route` (220ms). `site-logo` keeps its shared name.
  - No GSAP runs during the swap.
  - After `astro:page-load`, the new page's above-the-fold items do **not** replay the hero sequence. They are visible straight away (`data-motion-seen` session flag; see §3.2).
- **Reduced:** Astro's built-in view-transition animations should be skipped under reduced motion; verify this in Chrome DevTools rendering emulation. The global CSS kill switch covers the root animation in any case. GSAP inits nothing spatial.

### 3.2 Hero (home)
- **LCP rule:** the hero headline (the element Lighthouse reports as LCP; today the `display-xl` H1) is **never hidden, split or moved** on first load. It is the anchor; the motion happens around it.
- **Sequence**, total ≤ 1.0s, starting at `astro:page-load`. It does not wait for fonts, because it does not split text.
  1. Brand art / W composition: opacity 0→1, `y: X.sm`→0, `D.slower`, `wj.out`, delay 0.
  2. `.wj-beam` / `.wj-glow`: opacity 0→its token opacity, `D.slower`, `wj.inOut`, delay 0.1. Opacity only; blur is never animated.
  3. Eyebrow, subline, CTA row: opacity + `y: X.sm`, `D.slow`, `stagger: S.base`, delay 0.15.
  4. Sparks: start their CSS twinkle after the sequence by setting `data-twinkle="true"`. They do not join the timeline.
- **Pre-hide mechanism:**
  - Only items 1–3 may be pre-hidden.
  - They are hidden only by an `html.wj-motion` class set by the **inline head script** (which already runs before paint for the theme), and only when `matchMedia('(prefers-reduced-motion: no-preference)')` matches.
  - CSS: `.wj-motion [data-hero-item] { opacity: 0 }`, plus a CSS failsafe that reveals them anyway if the module never boots: `animation: wj-failsafe 0s 1.2s forwards`, with `@keyframes wj-failsafe { to { opacity: 1 } }`.
  - The module removes the failsafe by calling `gsap.set(items, { animation: "none" })` before tweening.
- **Replay:** once per session. `sessionStorage["wj-hero-seen"]`; on later visits the items render visible.
- **Parallax:** at most one layer (brand art), `y` scrubbed by ±`X.lg` over the hero height, `scrub: 0.6`, desktop and fine pointer only.
- **Reduced:** no pre-hide class, no sequence, no parallax. Sparks stay still, as the brand rule already says.

### 3.3 Section reveal (all pages, `[data-reveal]`)
- **Batch:** `ScrollTrigger.batch("[data-reveal]", { onEnter: els => gsap.to(els, { opacity: 1, y: 0, stagger: { each: S.base, amount: cap } }) })`.
- **From state:** `opacity: 0, y: X.md`, set in JS only for off-screen elements.
- **Duration:** `D.slow`, `wj.out`, `once: true`.
- **Delays:** `data-reveal-delay="n"` maps to `n × S.base`, capped at `S.max`. It is the same contract as today, so the markup does not change.
- **Section headings:** `display-l` and up, `[data-split]`.
  - SplitText by **lines** (en) or **words** (ar). Use `mask: "lines"` for en only.
  - Each piece animates `y: "0.6em"` → 0 plus opacity, `stagger: S.tight`.
  - Runs only after `document.fonts.ready`, raced against an 800ms timeout. On timeout, skip the split and use the plain reveal.
  - **Arabic:** `type: "words"` or `"lines"`, **never `"chars"`**, because character splitting breaks letter joining. Keep `aria: "auto"` (the SplitText 3.13 default, which puts `aria-label` on the parent and `aria-hidden` on the pieces). Confirm the label is in the DOM after the split.
  - `split.revert()` on `before-swap` and in reduced-motion mode.
- **Count-up** (`[data-count-to]`): `gsap.to(proxy, { v: to, duration: D.slower, ease: "wj.out", snap: { v: 1 }, onUpdate })` on enter. The final value is server-rendered in the HTML; JS sets it to 0 only when the element is off-screen.
- **Reduced:** no from-states at all, so everything stays visible. Count-up shows the final number. No split.

### 3.4 Project Explorer: hover, focus, press (CSS only)
- **Hover** (fine pointer, `@media (hover: hover)`):
  - Card lifts `translateY(var(--motion-lift))`, `D.base`, `--ease-out`.
  - The shadow is a pre-rendered `::after` layer whose **opacity** goes 0→1. `box-shadow` is never animated.
  - The cover image scales 1→1.03 inside an `overflow: clip` frame, `D.medium`.
  - The arrow nudges `translateX(calc(var(--motion-nudge) * var(--dir-sign)))`.
  - The existing tilt stays on the cover media only.
- **Focus-visible:** the same end state as hover, but the ring appears with `--motion-instant`. The ring is never delayed or animated in from scale.
- **Press:** `scale(var(--motion-press-scale))`, `--motion-instant`. Release returns over `D.base`.
- **Touch:** no hover state (`hover: none`). Press feedback only.
- **Reduced:**
  - No lift, scale, nudge or tilt.
  - Shadow and colour change with a `--motion-fast` crossfade.
  - The focus ring is instant.

### 3.5 Explorer filter (Flip)
1. Before the DOM change: `const state = Flip.getState(cards)`.
2. Apply the filter: toggle `hidden` and reorder.
3. Animate:

```ts
Flip.from(state, {
  duration: D.medium,
  ease: "wj.flow",
  absolute: true,
  scale: false,
  stagger: S.tight,
  onEnter: els => gsap.fromTo(els, { opacity: 0, y: X.sm }, { opacity: 1, y: 0, duration: D.medium }),
  onLeave: els => gsap.to(els, { opacity: 0, duration: D.base, ease: "wj.in" }),
})
```

- **Fallback:** if there are more than 40 visible cards, or a Flip is already running, `state.kill()` and use a plain crossfade (`D.fast`).
- **Position:** Flip reads real positions, so RTL needs no special handling. Never hand-code x for reordering.
- **Focus:** if the focused card is filtered out, move focus to the result count.
- **Announcements:** the `aria-live="polite"` result count is announced whatever the motion setting.
- **Filter-chip active state:** CSS, `D.base` background and colour.
- **Reduced:** no Flip. Instant DOM change with a `D.fast` opacity fade-in of the grid. The live-region announcement is identical.

### 3.6 Explorer → case-study open transition
- **Cross-document, native View Transitions** via the ClientRouter.
  - Card cover: `transition:name={"cover-" + slug}`; the case-study hero image gets the same name.
  - Card title: `transition:name={"title-" + slug}`; the case-study H1 gets the same name.
  - Names must be unique per page. Only the cards rendered on the current page carry them.
- **Morph timing**, via CSS:

```css
::view-transition-group(cover-*) { animation-duration: var(--motion-medium); animation-timing-function: var(--ease-flow); }
```

  If the wildcard is not supported, scope the rule per page with a class.
- **Root:** the root keeps its 220ms crossfade.
- **After `astro:page-load`:**
  - The case-study meta row and the first chapter play the chapter reveal (§3.7) with delay `D.base`, so they arrive after the morph settles.
  - The H1 is already in place from the morph and is not animated again.
- **Back navigation:** the same names morph in reverse, automatically.
- **Reduced:** no named transitions. Add `transition:name` only when motion is allowed, or neutralise it with `@media (prefers-reduced-motion: reduce) { ::view-transition-group(*) { animation: none } }`. The plain route crossfade then follows §3.1.

### 3.7 Case-study chapter reveals + reading progress
- **Chapter** (`[data-chapter]`):
  - The heading reveals like a section heading (split by lines/words).
  - The first paragraph and the evidence row use the plain reveal.
  - Figures: opacity + `scale: 1.02→1` + `y: X.lg`, `D.slow`.
  - Walkthrough items (`.pv-walk-l` / `.pv-walk-r`) may enter from their own side with `x: ∓X.md × dirSign()` (§4), and never more than `X.md`.
- **Metric tiles:** count-up (§3.3).
- **Reading progress bar:**
  - Fixed 2px bar under the `.pv-bar`, `transform-origin: var(--origin-start)`.
  - `gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: article, start: "top top", end: "bottom bottom", scrub: 0.3 } })`.
  - The fill grows from the inline-start, so from the right in Arabic.
- **Active-chapter indicator** (TOC, if it is built): a single indicator element moves by `y` to the active item, `D.medium`, `wj.flow`. `aria-current` is set by the ScrollTrigger `onToggle`, not by the tween.
- **Reduced:**
  - Chapters render static.
  - The progress bar stays (it is information) with `scrub: true`, so there is no smoothing lag.
  - The indicator jumps without a tween.
  - `aria-current` is unchanged.

### 3.8 Nav / mobile menu
- **Header on scroll:** no hide-on-scroll and no shrinking header. The only change is a background and border opacity swap after 8px of scroll: CSS `D.fast`, toggled by one ScrollTrigger `onToggle`.
- **Menu open** (GSAP timeline, paused, built once per page):
  - Scrim: opacity 0→1, `D.medium`, `wj.soft`.
  - Panel: opacity + `y: -X.sm`→0, `D.medium`, `wj.flow`.
  - Links: opacity + `y: X.sm`, `stagger: S.tight`, starting at 0.08.
- **Menu close:** `tl.timeScale(1.6).reverse()`, about 250ms in effect, so the close is faster than the open.
- **Focus:**
  - Focus moves into the panel at open start; it does not wait for the tween.
  - `inert` and `aria-expanded` are set synchronously.
  - Esc closes the menu.
- **Desktop link hover:** an underline grows via `scaleX` from `var(--origin-start)`, `D.base`, `--ease-out`.
- **Reduced:** scrim and panel use an opacity-only `D.fast` crossfade. No link stagger. The underline appears without scaling.

### 3.9 Toggles (theme, language)
- **Theme:**
  - The page colours swap **instantly**. A full-page colour transition is expensive and smears contrast.
  - Only the icon animates: sun and moon crossfade with a `rotate: ±90deg` and `scale .8→1`, `D.base`, `wj.inOut`. Rotation is not directional, so it does not flip in RTL.
- **Language:** the toggle is a navigation link. The motion is the route crossfade (§3.1), plus the `dir` change of the new document. There is no extra choreography, and mirrored content never animates its mirroring.
- **Reduced:** icon crossfade `D.fast`, no rotate or scale.

### 3.10 Buttons and links
- **Background and colour:** `D.fast`, `--ease-soft`.
- **Press:** primary keeps the existing `translateY(1px)`; others use `scale(--motion-press-scale)`, `--motion-instant`.
- **Trailing arrow:** nudges `var(--motion-nudge) × --dir-sign` toward inline-end, `D.base`.
- **Loading state** (if any): opacity pulse 0.6↔1, `--motion-ambient`, `wj.inOut`. No spinners that rotate fast.
- **Never:** magnetic buttons, cursor followers, ripples.
- **Reduced:** the colour change stays. Press and nudge are removed.

### 3.11 Contact copy feedback
- **On copy success:**
  - Label crossfade, "Copy" → "Copied" / «نسخ» → «تم النسخ», `D.fast`.
  - Check icon: `scale .8→1` + opacity, `D.base`, `wj.settle`.
  - After 2000ms, revert with `D.fast`.
  - A repeated click restarts the same timeline (`tl.restart()`), never stacks a new one.
- **On failure:** the label reads "Select and copy" and the email text is selected. No shake animation.
- **Live region:** an `aria-live="polite"` region announces the result. It is the same in every motion mode.
- **Binding:** use event delegation on `document`, or bind on `astro:page-load`. This fixes the module-eval binding bug in the baseline.
- **Reduced:** instant label and icon swap, the same 2000ms revert, the same announcement.

---

## 4. Direction-awareness (RTL)

- **Single source:** `dirSign()` returns `document.documentElement.dir === "rtl" ? -1 : 1`.
  - Read it **at every init**, because a locale switch swaps the document.
  - Never cache it at module scope.
- **Helpers** (`dir.ts`):
  - `fromStart(d) = -d * dirSign()`: enters from inline-start, the side the reader starts from.
  - `fromEnd(d) = d * dirSign()`.
  - Use them for every `x` and `xPercent`. A literal x value in an effect module is a review failure.
- **CSS:** use `calc(<distance> * var(--dir-sign))` for transforms, and `var(--origin-start)` / `var(--origin-end)` for `transform-origin`. Logical keywords do not exist for origin.
- **What flips:**
  - x offsets
  - inline-axis nudges (arrows, chevrons)
  - progress and underline growth origin
  - walkthrough side entrances
  - a directional `skewX` (none is planned)
- **What never flips:**
  - y offsets, scale, opacity
  - icon rotation for the theme toggle
  - Flip (it measures real layout)
  - view-transition morphs (real geometry)
  - spark twinkle
- **Hand mirrors:** the existing `translateX(-50%)` / `[dir=rtl] translateX(50%)` hand mirrors (Hero, WorkCard, ProjectView, depth.css) are static centring, not motion. Do not add GSAP tweens to those elements' `x`, or GSAP will overwrite the centring transform. Animate a child wrapper instead, or move the centring to `translate:` / grid.
- **Split text:** order and direction are handled by the browser. Stagger follows DOM order, which is reading order in both languages. Never reverse the stagger for RTL.

---

## 5. Reduced motion (consolidated)

All GSAP effects are registered inside one `gsap.matchMedia()` with two conditions:

```ts
mm.add({
  full: "(prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
  fine: "(hover: hover) and (pointer: fine)",
  desktop: "(min-width: 900px)",
}, (ctx) => { const { full, reduce, fine, desktop } = ctx.conditions!; ... });
```

| Surface | Full | Reduced |
|---|---|---|
| Route | 220ms crossfade, named morphs | crossfade killed by CSS, no named morphs |
| Hero | sequence ≤1s, one parallax layer | static, no pre-hide class |
| Section reveal | batch fade + 14px rise, split headings | visible, no from-state, no split |
| Count-up | 0→N over 900ms | final number |
| Explorer hover/press | lift, scale 1.03, nudge, tilt | colour/shadow crossfade 160ms |
| Filter | Flip 400ms | instant change + 160ms grid fade |
| Chapters | reveal + figure settle | static |
| Reading progress | scrub 0.3 | scrub true (no smoothing). Stays. |
| Menu | timeline 400ms open / ~250ms close | 160ms opacity |
| Theme icon | rotate + scale + fade | 160ms fade |
| Buttons | colour + press + nudge | colour only |
| Copy | crossfade + settle check | instant swap |
| Sparks | CSS twinkle | still (brand rule) |

When the OS setting changes mid-session, `matchMedia` reverts the old branch and runs the new one. Effects must therefore be fully reversible: use `gsap.from/fromTo` or `set` inside the context, never a raw `el.style` write.

---

## 6. Performance rules

1. **Animate `transform` and `opacity` only.**
   - Never animate width, height, top/left, margin, box-shadow, filter or blur, backdrop-filter, `clip-path` on large areas, or colour on large surfaces.
   - The one exception is CSS colour/background transitions on small controls (buttons, chips) at `D.fast`.
2. **`will-change` policy.**
   - Never in static CSS. The current `[data-reveal] { will-change: opacity, transform }` must be removed, because it permanently promotes every revealed element.
   - GSAP adds `force3D` during a tween and clears it after; that is enough.
   - Allowed in CSS only on the parallax layer while its ScrollTrigger is active, and on the menu panel while open.
3. **Concurrency.**
   - At most about 12 simultaneously running tweens on mobile and 24 on desktop. Batch reveals (`ScrollTrigger.batch`, `interval: 0.1`, `batchMax: 6` mobile / 12 desktop) instead of one trigger per element.
   - At most 1 scrubbed ScrollTrigger per page on mobile (reading progress) and 2 on desktop (progress + hero parallax).
   - At most about 30 ScrollTriggers per page in total, counting batches as their items.
4. **No pinning, no scroll-jacking.** Native scroll, so no `pin` sections and no smooth-scroll proxies.
5. **Code-split GSAP.**
   - `motion/index.ts` statically imports nothing heavy.
   - It dynamic-imports `gsap` + `ScrollTrigger` only when the page has `[data-reveal], [data-motion], [data-count-to]`.
   - It loads `Flip` only on the explorer page and `SplitText` only when `[data-split]` exists.
   - Measure the gz size in the build. The target is ≤ 45 KB gz of motion JS on the heaviest page. Check this number against the actual build output; it is not measured yet.
6. **Mobile budget** (`max-width: 899px` or `pointer: coarse`):
   - No parallax, no tilt, no hover effects.
   - Split headings by lines only (fewer nodes).
   - Hero sequence ≤ 0.8s.
   - Reveal distance `X.sm`.
   - Target: no long task over 50ms caused by motion init (check the Performance panel at 4× CPU throttle).
7. **Layout reads before writes.** Flip handles this. For any manual measurement, read in one pass, then tween. `ScrollTrigger.refresh()` runs once after `document.fonts.ready` and once after the last image above the fold has loaded, never on every resize: ScrollTrigger already debounces resize.
8. **No CSS transition on a property GSAP tweens.** It causes double easing and jank. Elements with `[data-reveal]` lose their CSS `transition` once GSAP owns them.

### 6.4 Never hide content before JS (LCP and resilience)
- Delete the static `[data-reveal] { opacity: 0; transform: … }` rule.
- From-states are applied **by JS, at init, only to elements whose `getBoundingClientRect().top > innerHeight`**. They were never seen, so hiding them causes no flash. Anything already in view at init stays visible and is not animated.
- The only pre-paint hiding is the hero's supporting items (§3.2). It is gated by the inline-script class plus reduced-motion, and has a 1.2s CSS failsafe.
- The LCP element is never pre-hidden, split, or given an opacity/clip entrance.
- With JS disabled, every page is fully visible. Test it (§8).

---

## 7. ClientRouter lifecycle: `src/scripts/motion/`

Files:
- `index.ts`: lifecycle entry, imported from `Base.astro` in place of, or after, `reveal.ts`.
- `gsap.ts`: lazy loader plus registration, CustomEase names and defaults.
- `tokens.ts`: D, S, X.
- `dir.ts`: `dirSign`, `fromStart`, `fromEnd`.
- Effect modules: `effects/{hero,reveal,count,explorer,chapter,menu,copy}.ts`. Each exports `(root, cond) => void` and registers everything inside the active matchMedia context, so a single revert cleans it.

```ts
// src/scripts/motion/index.ts
import { D, S, X } from "./tokens";
import { dirSign } from "./dir";

type Cond = { full: boolean; reduce: boolean; fine: boolean; desktop: boolean };
let mm: gsap.MatchMedia | null = null;
let splits: { revert(): void }[] = [];
let generation = 0;                       // guards async init racing a navigation

async function init() {
  const gen = ++generation;
  const root = document;
  const needs = root.querySelector("[data-reveal],[data-motion],[data-count-to],[data-split],[data-chapter],[data-explorer]");
  if (!needs) return;

  const { gsap, ScrollTrigger, loadFlip, loadSplit } = await import("./gsap");
  if (gen !== generation) return;          // user navigated away while loading

  const hasSplit = !!root.querySelector("[data-split]");
  const hasExplorer = !!root.querySelector("[data-explorer]");
  const [Flip, SplitText] = await Promise.all([
    hasExplorer ? loadFlip() : null,
    hasSplit ? loadSplit() : null,
  ]);
  if (gen !== generation) return;

  mm = gsap.matchMedia();
  mm.add(
    {
      full: "(prefers-reduced-motion: no-preference)",
      reduce: "(prefers-reduced-motion: reduce)",
      fine: "(hover: hover) and (pointer: fine)",
      desktop: "(min-width: 900px)",
    },
    (ctx) => {
      const c = ctx.conditions as Cond;
      const sign = dirSign();               // re-read every init (locale swap)

      if (c.reduce) {
        // Static end-states only; keep information-bearing motion.
        import("./effects/count").then((m) => m.finalValues(root));
        import("./effects/chapter").then((m) => m.progress(root, { smooth: false }));
        document.documentElement.classList.remove("wj-motion");
        return;                              // matchMedia reverts this branch if the setting flips
      }

      import("./effects/hero").then((m) => m.hero(root, c));
      import("./effects/reveal").then((m) => m.reveal(root, c));       // batch, off-screen from-states
      import("./effects/count").then((m) => m.countUp(root));
      import("./effects/chapter").then((m) => m.chapters(root, c, sign));
      if (Flip) import("./effects/explorer").then((m) => m.explorer(root, Flip));

      if (SplitText) {
        const fontsOrTimeout = Promise.race([
          document.fonts.ready,
          new Promise((r) => setTimeout(r, 800)),
        ]);
        fontsOrTimeout.then(() => {
          if (gen !== generation || !document.fonts.check("1em " + getComputedStyle(document.body).fontFamily)) return;
          const ar = document.documentElement.lang === "ar";
          root.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
            if (el.getBoundingClientRect().top < innerHeight) return; // never split what is already seen
            const s = SplitText.create(el, {
              type: ar ? "words" : "lines",  // NEVER "chars" for Arabic
              mask: ar ? undefined : "lines",
              aria: "auto",                  // aria-label on el, pieces aria-hidden
            });
            splits.push(s);
            gsap.from(ar ? s.words : s.lines, {
              opacity: 0, y: "0.6em", stagger: S.tight, duration: D.slow,
              scrollTrigger: { trigger: el },
            });
          });
          ScrollTrigger.refresh();
        });
      }

      return () => {                        // runs on matchMedia change or mm.revert()
        splits.forEach((s) => s.revert());
        splits = [];
      };
    },
  );
}

function cleanup() {
  generation++;                             // cancel in-flight async init
  mm?.revert();                             // reverts tweens, ScrollTriggers, sets made inside
  mm = null;
  splits.forEach((s) => s.revert());
  splits = [];
  // Belt and braces for anything created outside a context:
  (window as any).ScrollTrigger?.getAll().forEach((t: any) => t.kill());
}

// Bind once per full page load; ClientRouter does not re-evaluate bundled modules.
if (!(window as any).__wjMotionBound) {
  (window as any).__wjMotionBound = true;
  document.addEventListener("astro:page-load", init);     // fires on first load too: do NOT also call init()
  document.addEventListener("astro:before-swap", cleanup);
}
```

```ts
// src/scripts/motion/gsap.ts
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { D } from "./tokens";

gsap.registerPlugin(ScrollTrigger, CustomEase);
CustomEase.create("wj.out",   "M0,0 C0.2,0.7 0.2,1 1,1");
CustomEase.create("wj.flow",  "M0,0 C0.16,1 0.3,1 1,1");
CustomEase.create("wj.inOut", "M0,0 C0.65,0 0.35,1 1,1");
CustomEase.create("wj.in",    "M0,0 C0.4,0 0.9,0.4 1,1");
CustomEase.create("wj.soft",  "M0,0 C0.25,0.1 0.25,1 1,1");
gsap.registerEase?.("wj.settle", gsap.parseEase("back.out(1.2)"));
gsap.defaults({ duration: D.slow, ease: "wj.out", overwrite: "auto" });
ScrollTrigger.defaults({ start: "top 88%", once: true });
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger };
export const loadFlip  = async () => { const { Flip } = await import("gsap/Flip"); gsap.registerPlugin(Flip); return Flip; };
export const loadSplit = async () => { const { SplitText } = await import("gsap/SplitText"); gsap.registerPlugin(SplitText); return SplitText; };
```

Lifecycle rules:
- `astro:page-load` is the only init trigger. `astro:before-swap` is the only teardown trigger.
- Event handlers on page elements must be added inside the matchMedia context with `ctx.add()`, or be delegated on `document` and bound once under a `window.__wj*Bound` guard. This matches the existing Header and ThemeToggle pattern.
- `astro:after-swap`: no motion work, because the new DOM is not settled.
- Persisted elements (`transition:persist`, if ever used) must not be targeted by page-scoped tweens.
- The `generation` counter protects against a fast double navigation resolving a stale dynamic import into the new page.

---

## 8. Acceptance checklist

**Tokens and code**
- [ ] `tokens.css` defines every `--motion-*` / `--ease-*` / `--dir-sign` / `--origin-*` token in §2.1, and `tokens.ts` values match (grep both; same numbers).
- [ ] No raw `ms`, `cubic-bezier(` or bare `ease` in component styles. The count of `160ms ease` goes to 0.
- [ ] No literal `x:` / `xPercent:` in effect modules without `dirSign`, `fromStart` or `fromEnd`.
- [ ] `gsap` is in `dependencies`. No Motion, framer-motion, Lenis or React import was added for motion.
- [ ] Static `[data-reveal]` opacity/transform and its `will-change` were removed from `globals.css`.

**Content visibility / LCP**
- [ ] With JS disabled, every page renders fully visible (`chrome://settings/content/javascript` off, check home, explorer, one case study, contact in ar and en).
- [ ] The LCP element is never at opacity < 1 at any point (Performance panel: LCP timing is not later than the same page with motion module removed, ±50ms).
- [ ] If `motion/index.ts` is blocked (DevTools request blocking), the hero supporting items appear by 1.2s through the CSS failsafe.
- [ ] Nothing that is visible at load flashes out and back in, on first load or on soft navigation.

**ClientRouter**
- [ ] Navigating home → work → case study → back → contact 10 times leaves `ScrollTrigger.getAll().length` equal to the count for the current page only. No growth.
- [ ] No duplicate listeners: copy works once per click after soft navigation. Menu opens and closes correctly after 5 soft navigations.
- [ ] Switching ar ↔ en via the toggle reverses all x-direction motion on the new page with no reload.
- [ ] A fast double click on two links never throws and never animates the wrong page (generation guard).

**RTL**
- [ ] In `/ar`: the reading-progress bar grows from the right; arrows nudge left; walkthrough items enter from their own side; Flip reorder looks the same as in `/en`, mirrored.
- [ ] Arabic split headings keep letter joining (visual check at 200% zoom). Each split parent carries `aria-label` and its pieces carry `aria-hidden`. VoiceOver/NVDA read the heading once, whole.
- [ ] No `type: "chars"` anywhere in the repo (`grep -rn '"chars"' src` returns 0).

**Reduced motion**
- [ ] With DevTools "prefers-reduced-motion: reduce" emulated, every row of the §5 table behaves as listed. No translate, scale, Flip, split or parallax. Progress bar present. Sparks still.
- [ ] Toggling the emulation mid-page switches behaviour without reload and without leaving elements hidden.

**Performance**
- [ ] Only `transform` / `opacity` in GSAP tweens (grep the effect modules for other properties; the only exception is the count-up proxy).
- [ ] Motion JS ≤ 45 KB gz on the heaviest page (measured from `dist/_astro`), and 0 KB on a page without motion hooks.
- [ ] At 4× CPU throttle on mobile emulation, no long task over 50ms from motion init, and the scroll stays at 60fps on the explorer and a case study (Performance panel, no red frames during reveal batches).
- [ ] ≤ 1 scrubbed trigger on mobile and ≤ 2 on desktop. No `pin`.

**Feel (design review)**
- [ ] No bounce or elastic anywhere. The only overshoot is the copy check (`wj.settle`).
- [ ] The hero sequence finishes in ≤ 1.0s desktop and ≤ 0.8s mobile, and plays once per session.
- [ ] Every close or exit is faster than its open or entrance.
- [ ] Every motion maps to one of the four questions in principle 3. Anything that does not is removed.
