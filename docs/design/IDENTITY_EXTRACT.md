# IDENTITY EXTRACT — Wejdan Studio and the Figma identity (S-05, 2026-11-21)

This file records the identity as Wejdan's own work actually uses it, so the portfolio can be redesigned to match. It describes what exists and does not make design decisions.

**Sources read**
- **Studio (local clone)**, `/home/claude/src/wejdan-studio`. The live site (`wejdan0404.github.io/wejdan-studio/`) matches it: `style.css?v=2cc35436bd`, and the `guide/index.html` md5 is identical. The parts read in full:
  - `assets/style.css`, the site chrome.
  - `index.html`.
  - `guide/index.html`. The task listed 16 sections, but the file actually has 20 numbered sections plus an Appendix. All were read, including the inline JS that draws the specimens.
  - `assets/engine.js`, which is the code that draws the 200 post templates. The core layer (lines 1–800) was read in full, along with the registry (1324–1460) and the thread module (4130–4270). The 2,800 lines in between (category-specific blocks) were only sampled by grep.
- **Figma** `pei6kBFtNKDcYAwPBG1gTN`, read only:
  - **Node 733:174 is NOT the identity.** It is the page "Portfolio Content", which holds project case-study frames (Mishkāt, Rafiq, Arcadea, WRAF, presentation V2s, an IA text block) and has no identity frames. The graphic language lives on page 188:151 "06 — Graphic Language". Its sections §01, §03, §04, §06, §07, §09 and §10 were screenshotted from the EN·Dark frame (1025:26441), and the typography variables were read from 1025:26785.
- **Portfolio, for comparison**: `src/styles/tokens.css` and `docs/design/ART_DIRECTION.md`.

Labels used below: `S:` = studio file:line · `G:` = `guide/index.html`:line · `E:` = `assets/engine.js`:line · `F:` = Figma node · **UNVERIFIED** = not readable in any source.

---

## 0. Headline findings

1. **The studio is mostly light, not mostly dark.** Of the 180 registry designs, 111 are light and 69 are dark (E:1331–1460, counted). The dark look the owner wants comes from these dark expressive templates: ink `#0E121C` or the Aurora gradient, a glowing gradient star, the W in white, and a serif display at weight 900.
2. **Headlines are serif.** The studio renders them in `Thmanyah Serif Display`, falling back to `Thmanyah Serif Text`, at weight 900 (E:66–71). The guide and Figma name `Thmanyah Serif Text` Bold (G:29–30, F:1025:26785). The portfolio currently uses no serif at all (tokens.css:104–118). See the licence flag in §2.
3. **There are two different four-point star paths.** The engine's is slimmer than the guide's (§3). Figma also states a 1 : 0.89 height-to-width ratio, which neither path matches (both are 24×24, ratio 1:1).
4. **Grain does not exist in the studio code.** Figma defines five texture variants as components, but the exact recipe is **UNVERIFIED** (§3.6).
5. **The portfolio's W files are not the official mark.** The official mark is `W-monogram-{ink|white}.svg` with viewBox `0 0 227 205`. The portfolio's `public/brand/W.svg`, `w-ink900.svg` and `w-white.svg` use viewBox `0 0 48 48` and a different path (starting `M2.798`).

---

## 1. Colour

### 1.1 Core and ramps (G:1064–1069)
| Core | Hex | Role |
|---|---|---|
| Ink | `#0E121C` | neutral/1000: light-mode text, dark-mode page, W on light. OKLCH L 0.183, hue 267°. White on it = 18.72:1 |
| White | `#FFFFFF` | light surfaces, dark text, W on dark |
| Cloud Blue | `#BEDAF7` | sky/200, brand/secondary; leads interaction in dark |
| Misty Purple | `#6172B5` | violet/500, brand/primary; actions in light |

- **Violet** 50→900: `#EEF0F8 #DCE0EF #B9C1DE #96A1CD #7587CF #6172B5 #4E5C96 #3D4877 #2B3358 #1A1F3A`
- **Sky** 50→900: `#F2F7FE #DDEBFC #BEDAF7 #9BC4EE #7FAAE3 #5E93D6 #4A79B8 #3A5F94 #2A4470 #1B2E4C`
- **Neutral** 0,50…900,950,1000: `#FFFFFF #FBFBFB #F6F7F7 #E5E6E7 #D1D2D5 #A2A4A9 #86898F #6E7179 #50545C #40444D #222630 #181C26 #0E121C`
- **Stops that sit outside the ramps** but are used in gradients: `#0F1220 · #1E243F · #4A5793 · #8E9CCB · #EAF2FB` (G:520)

### 1.2 Semantic tokens (G:19–59, G:1071)
The portfolio `tokens.css` already matches these one-to-one. Values are Light / Dark.

| Token | Light | Dark |
|---|---|---|
| surface/default | `#FFFFFF` | `#0E121C` |
| surface/subtle | `#F2F7FE` | `#181C26` |
| surface/elevated | `#FFFFFF` | `#222630` |
| surface/dark | `#0E121C` | `#0E121C` |
| text/primary | `#0E121C` | `#FFFFFF` |
| text/secondary | `#2B3358` | `#D1D2D5` |
| text/muted | `#50545C` | `#A2A4A9` |
| text/accent | `#4E5C96` | `#BEDAF7` |
| border/subtle | `#BEDAF7` | `#40444D` |
| border/default | `#9BC4EE` | `#6E7179` |
| border/strong | `#0E121C` | `#86898F` |
| brand/primary | `#6172B5` | `#7587CF` |
| brand/secondary | `#9BC4EE` | `#BEDAF7` |
| action/default | `#6172B5` | `#9BC4EE` |
| action/hover | `#3D4877` | `#BEDAF7` |
| action/pressed | `#2B3358` | `#7FAAE3` |
| glow/accent | `#9BC4EE` | `#BEDAF7` |
| logo/primary | `#0E121C` | `#FFFFFF` |

Shadows (G:27, 46):
- Light: `0 4px 16px rgba(14,18,28,.12)` (subtle) and `0 12px 32px rgba(14,18,28,.18)` (elevated).
- Dark: the same geometry at `rgba(0,0,0,.36)` and `rgba(0,0,0,.48)`.

### 1.3 Engine palettes: what the posts actually paint (E:15–37)
| Role | light | dark | violet (on violet surfaces) |
|---|---|---|---|
| text / sec / muted | `#0E121C` / `#2B3358` / `#50545C` | `#FFF` / `#D1D2D5` / `#A2A4A9` | `#FFF` / `#EEF0F8` / `#DCE0EF` |
| accent (overline) | `#4E5C96` | `#BEDAF7` | `#FFF` |
| line / line2 | `#BEDAF7` / `#96A1CD` | `#40444D` / `#6E7179` | `rgba(255,255,255,.28)` / `.55` |
| card / card2 | `#F2F7FE` / `#FFF` | `#181C26` / `#222630` | `rgba(14,18,28,.22)` / `rgba(255,255,255,.10)` |
| chip | `#DDEBFC` | `#222630` | `rgba(255,255,255,.18)` |
| **star / starSoft** | `#6172B5` / `#9BC4EE` | **`#BEDAF7` / `#7587CF`** | `#FFF` / `#BEDAF7` |
| **glow** | `rgba(155,196,238,.60)` | **`rgba(97,114,181,.55)`** | `rgba(190,218,247,.45)` |
| arc | `#96A1CD` | `rgba(190,218,247,.45)` | `rgba(255,255,255,.45)` |
| pattern / patStar | `#6172B5` / `#FFF` | `#6172B5` / `#FFF` | `#2B3358` / `#FFF` |
| card shadow | `0 12px 32px rgba(14,18,28,.10)` | `0 12px 32px rgba(0,0,0,.35)` | `0 12px 32px rgba(14,18,28,.25)` |

### 1.4 Surfaces and gradients actually used (E:41–62)
| Surface | Light | Dark |
|---|---|---|
| plain | `#FFFFFF` | `#0E121C` |
| subtle | `#F2F7FE` | `#181C26` |
| **soft** (two radial lights) | `radial-gradient(70% 55% at 12% 8%, rgba(190,218,247,.95) 0%, rgba(190,218,247,0) 70%), radial-gradient(60% 50% at 92% 88%, rgba(220,224,239,.95) 0%, rgba(220,224,239,0) 72%), #F7FAFE` | `radial-gradient(65% 50% at 88% 6%, rgba(97,114,181,.42) 0%, rgba(97,114,181,0) 70%), radial-gradient(60% 50% at 6% 96%, rgba(43,51,88,.85) 0%, rgba(43,51,88,0) 72%), #0E121C` |
| **aurora** | `linear-gradient(170deg,#FFFFFF 0%,#EAF2FB 50%,#BEDAF7 100%)` | `linear-gradient(160deg,#0F1220 0%,#1E243F 50%,rgba(97,114,181,.85) 100%), #0F1220` |
| brand | `linear-gradient(160deg,#FFFFFF 0%,#DDEBFC 55%,#BEDAF7 100%)` | `linear-gradient(160deg,#6172B5 0%,#4E5C96 45%,#2B3358 100%)` (violet palette) |
| frost | `linear-gradient(180deg,#EAF2FB 0%,#F7FAFE 100%)` | `linear-gradient(180deg,#0F1220 0%,#1E243F 100%)` |
| violet | `linear-gradient(160deg,#6172B5 0%,#4E5C96 50%,#3D4877 100%)` | `linear-gradient(160deg,#4E5C96 0%,#2B3358 60%,#1A1F3A 100%)` |

Other gradients found in the code:
- **Studio site hero** (S:5, 11):
  - Light: `linear-gradient(160deg,#FFFFFF 0%,#EAF2FB 55%,#DCE0EF 100%)`
  - Dark: `linear-gradient(160deg,#0F1220 0%,#1E243F 60%,#2B3358 100%)`
- **Image card** (E:287):
  - Light: `linear-gradient(150deg,#7B88BF 0%,#A9B3D8 45%,#CFE2F8 100%)`
  - Dark: `linear-gradient(160deg,#4E5C96 0%,#2B3358 45%,#151A2B 100%)`
- **Announce panel, dark** (E:519): `radial-gradient(70% 70% at 30% 30%, rgba(97,114,181,.55) 0%, rgba(0,0,0,0) 70%), linear-gradient(180deg,#1E243F 0%,#0E121C 100%)`
- **Colour block** (E:732): `linear-gradient(160deg,#6172B5 0%,#4E5C96 55%,#2B3358 100%)`

Gradient verdicts from the guide (G:1077), each named Figma style:
- `Hero/Aurora` = 135° `#0F1220 → #1E243F 55% → #6172B5@.85`. OK on dark.
- `Social/High Impact` = `#0F1220 → #4A5793 → #6172B5`. OK on dark.
- `Surface/Dark Glow` = `#0F1220 → #1E243F`. OK on dark.
- Light-only: Atmospheric, Ice, Soft Background, Light Wash, Frost, Editorial Soft Field, Ambient, Image Overlay Light.
- `Dark Surface` = `#1A1D24 → #090C14`: watch.
- `Gradient/Depth` = `#090C14 → #1A1F3A → #2B3358`: **clash, keep it off dark boards.**
- Another 12 accent gradients (Glow, Highlight, Beam, Star/Dimensional, Star/Luminous, Accent/Halo …) have no readable values: **UNVERIFIED** (G:1078).

### 1.5 Glow recipes (all radial; the code uses no CSS `blur()`)
| Recipe | Value | Source |
|---|---|---|
| Ambient glow (`M.glow`) | `radial-gradient(circle, <pal.glow> 0%, rgba(0,0,0,0) 68%)`. Disc of 640 px by default; focal 1100–1200 px; corner 900–1000 px, offset −400 off-frame | E:223–227, 717–719, 755–757 |
| Star halo (`B.glowStar`) | light: `radial-gradient(circle, rgba(190,218,247,.95) 0%, rgba(221,235,252,.6) 42%, rgba(0,0,0,0) 70%)`<br>dark: `radial-gradient(circle, rgba(97,114,181,.75) 0%, rgba(43,51,88,.55) 42%, rgba(0,0,0,0) 70%)`<br>The star inside is drawn at 48 % of the halo size | E:228–233 |
| W in glow (closing / announce) | `radial-gradient(circle, rgba(190,218,247,.95)` (light) or `rgba(97,114,181,.6–.65)` (dark) `0%, rgba(0,0,0,0) 70%)`. Disc 300–440 px; W at 120–200 px | E:514, 4168 |
| Quote glow | the same radial on a 300 px disc at top 40 / end 40 | E:503 |
| Star drop-glow | `filter: drop-shadow(0 0 18px rgba(255,255,255,.65))` on a 72 px white star<br>`drop-shadow(0 0 30px rgba(255,255,255,.55))` on a 200–220 px star | E:291, 733 |
| Guide preview | Glow/Micro: `radial-gradient(circle, color-mix(glow 55%), transparent 70%)` on a 72 px disc<br>Glow/Hero: `radial-gradient(circle at 50% 50%, color-mix(glow 32%), transparent 60%)`<br>The guide marks the exact values **[CONTENT REQUIRED]** | G:566–570 |
| Figma Glow orb | "Soft radial light behind a subject. **Blur 120**; Screen blend on dark, Normal on light." Ellipse 320×320 | F:1025:26793 |
| Figma Light beam | "Three stacked copies of one curved shape at **blur 24, 35 and 100**, Screen blend." Vectors 1025:26800–26802. The path data was not extracted: **UNVERIFIED** | F:1025:26798 |

---

## 2. Typography

| Use | Studio engine (E:66–71) | Guide / Figma | Weights used | Licence |
|---|---|---|---|---|
| Display EN | `'Thmanyah Serif Display','Thmanyah Serif Text','Thmanyah','Source Serif 4',Georgia,serif` | `Thmanyah Serif Text` (G:29); Figma `EN / Heading / H2` = "thmanyah serif text" Bold 40/48, H3 Bold 30/38 (F:1025:26785) | 900 for display, 300 for quotes, 700 for headings | **Thmanyah: no web embedding** |
| Display AR | `'Thmanyah Serif Display','Thmanyah Serif Text','Thmanyah','Noto Naskh Arabic',serif` | `"Thmanyah Serif Text","Noto Naskh Arabic"` (G:30) | 900 / 300 / 700 | same |
| Text EN | `'IBM Plex Sans'` | Figma Body M 17/28, Body S 14/22, Overline SemiBold 11/16 ls 10, Label L SemiBold 20/28, Caption 12/18 | 300–700 | OFL, ships |
| Text AR | `'IBM Plex Sans Arabic'` | same | 300–700 | OFL, ships |
| Numerals | Always sans, `tnum`, letter-spacing −0.02em (E:136–150) | "No numbers in serif" (G:540) | 600 | — |

**How the studio handles the licence today.** Thmanyah is never shipped. The headings use the font only when it is installed on the viewer's device, and the site shows a download note otherwise (README; `index.html:69–73`). The fallbacks are loaded from Google Fonts: Source Serif 4 (opsz 8–60, weights 300/400/700/900) and Noto Naskh Arabic (400/700) (`index.html:12`).

**Display ladders actually used, as [size, line-height] in px** (E:81–88):
- EN display: 190/202 · 150/160 · 104/116 · 88/100 · 72/80 · 56/64 · 40/48
- AR display: 200/236 · 112/150 · 96/130 · 64/90 · 56/78 · 44/62 · 34/48
- Settings: EN display letter-spacing −0.01em, `text-wrap: balance`, `font-synthesis: none`.
- The full guide type scale (44 styles, AR and EN separated) is at G:1081–1085.

> **LICENCE FLAG (decision for the owner, not made here).**
> - The studio's headline face is **Thmanyah Serif Display** (with Serif Text as its fallback). The portfolio may only reference Thmanyah through `local()`; `tokens.css:8–50` quotes the LICENSE.pdf clause that forbids web embedding.
> - So visitors without Thmanyah installed will see a fallback serif. Candidates that can be embedded, with licences checked in `google/fonts` METADATA.pb on 2026-11-21:
>
> | Candidate | Licence | Script | Weight range | Fit |
> |---|---|---|---|---|
> | **Source Serif 4** | OFL | Latin | variable 200–900, opsz | The studio's own EN fallback. It reaches 900, so EN display can match |
> | **Noto Naskh Arabic** | OFL | Arabic | variable 400–700 | The studio's own AR fallback. Max 700, so it cannot reach the AR display weight of 900 |
> | **Markazi Text** | OFL | Arabic + Latin | variable 400–700 | Contemporary Naskh with display character and its own Latin. Max 700 |
> | Amiri | OFL | Arabic | 400, 700 | Classical book Naskh, more traditional than Thmanyah |
> | Scheherazade New | OFL | Arabic | 400–700 | Text face. Weak at display sizes |
>
> - No OFL Arabic serif found reaches weight 900. Whether any of these is visually "closest" to Thmanyah Serif is **UNVERIFIED**: no side-by-side render was made.
> - Whether a `local()`-only serif is acceptable is a policy question. The note at tokens.css:46–49 already rejects mixing faces by visitor.

---

## 3. Stars and graphic language

### 3.1 The four-point star: exact paths
| Where | Path (viewBox `0 0 24 24`) |
|---|---|
| **Engine (all 200 templates)**, `STAR_D`, E:163 | `M12 0C12.55 7.1 16.9 11.45 24 12C16.9 12.55 12.55 16.9 12 24C11.45 16.9 7.1 12.55 0 12C7.1 11.45 11.45 7.1 12 0Z` |
| Guide `#spark` symbol, G:344 (fuller waist) | `M12 0C12.8 6.4 17.6 11.2 24 12C17.6 12.8 12.8 17.6 12 24C11.2 17.6 6.4 12.8 0 12C6.4 11.2 11.2 6.4 12 0Z` |
| Figma spec (F:1025:26515) | "Every style keeps the same form: height to width **1 : 0.89**, soft concave sides." The vector itself was not exported: **UNVERIFIED**. Neither code path matches 0.89; to approximate it, scale the engine path by `scaleX(.89)` (inference) |

**Gradient star** (E:167–171): radial at cx/cy 50 %, r 55 %, stops `#FFFFFF` → `#7FAAE3` (light palette) or `#FFFFFF` → `#BEDAF7` (dark palette).

**Figma star styles** (F:1025:26515), all from one form:
- The eight styles are Solid, Gradient, Glow, Volumetric, Sparkle, Burst, Outline and Ring.
- On light surfaces, use Solid or Outline only. The full set is for dark surfaces.

**Figma spark library** (F:1025:26588):
- **Core markers**: Four Point · Solid (focus), Four Point · Soft (the same mark at 60 %, for quiet emphasis), Dot · Soft (evidence point).
- **Extended markers**: Thin Four Point, Diamond, Cross, Dot, Asymmetric, Burst, Orbital, Long Ray. These are "special use only".
- **Compositions**: Pair, Trio, Cluster, Corner Cluster, Linear Cluster, Orbit Cluster.

### 3.2 Sizes, counts and placement actually used
| Template | Stars | Sizes (px, on a 1200×1500 canvas) | Placement |
|---|---|---|---|
| Sparkle trio (`M.sparkles`, E:234) | 3 | 84·s (primary colour), 40·s (soft colour), 26·s (primary colour) in a 150·s box | big: top 38 / start 10<br>small: top 0 / start 94<br>tiny: top 110 / start 110.<br>Scale s = 1.1 portrait, 0.8 landscape (E:698–703) |
| Centre glow star (E:461–473) | 1 | halo 400 (portrait) / 470 (landscape); star 48 % of the halo | Centred above the title; W 64 at the top |
| Big star (E:746–753) | 1 gradient star | 900 portrait / 760 landscape, opacity .85 light / .90 dark | Bleeds off the top-end corner (−260 / −300) |
| Glow corner (E:755–762) | 1 + glow | star 150 / 120; glow 1000 / 900 | Star at top 110 / end 120; glow off-frame at top-end |
| Image card (E:284–293) | 1 white star | 72 (110 in the split card) + drop-glow | top 44 / end 48 inside a card of radius 32–40 |
| Colour block (E:731–744) | 1 white star | 220 / 200 + drop-glow 30 px | Centred in the violet top 40 % |
| Guide LinkedIn demo (G:1141) | 2 | 120 white + 44 `#BEDAF7` | right 150 / top 170 and right 96 / top 120, on Aurora |
| Guide motif tile (G:1110) | 3 | 60 white + 18 and 12 `#BEDAF7` | Clustered upper-centre |

**Figma rules** (F:1025:26578–26585):
- **Quantity**: low = 1–2 sparks; medium = 3–5 around a focal image; feature = one hero star plus up to 6 supporting sparks, on covers and hero art only.
- **Placement**: stars stay out of reading zones. They never go behind body text, never in every card, and never as filler.
- **Glow**: reserved for hero and cover moments.

### 3.3 Patterns
- **Harlequin** (E:245–263):
  - A violet argyle of solid diamonds. Default diamond is 96×128, tile 192×256.
  - A star at 42 % of min(dw, dh) sits in every other diamond (`pal.patStar`, white).
  - Opacity: Subtle .16 · Standard .48 · Expressive 1.0.
  - Scale: Small = Dense, Medium = Standard, Large = Standard at 200 % (G:595).
  - Used as a band in the top 36 % (portrait) or the end 34 % (landscape) at .48, or as a full field at .16 behind a card (E:661–680).
- **Star Dotted Line** (E:265–270): a row of 7 px dots in `line2`, gap 10, height 30. A 30 px star in `brand` replaces every 8th dot. The guide version (G:1107) uses 1.6 r dots at .35/.9 opacity with a 14 px `#BEDAF7` spark every 8th position.
- **Halftone Field** (E:272–282):
  - A grid of stars. Each star's size is `cell*.62*(1−.85t)`, minimum 4, and its opacity is `1−.7t`, fading down or to one side.
  - Field opacity is .45 on light and .32 on dark.
  - Portrait: 9×4 cells of 133. Landscape: 6×7 cells of 128.
- **Arc** (E:219–222): a circle outline, 2 px, colour `pal.arc`, radius 470–520, cropped off a corner. The echo version adds a second 1 px arc at r+64 (E:723–729).

### 3.4 Density (G:575–581)
| Level | decor opacity | max motifs | glow opacity | pattern opacity | Channel |
|---|---|---|---|---|---|
| 0 Functional | 0 % | 0 | 0 % | 0 % | CV, documents, dense reading |
| 1 Subtle | 12 % | 1 | 0 % | 16 % | |
| 2 Standard | 24 % | 1 | 0 % | 48 % | Social posts |
| 3 Expressive | 32 % | 1 | 12 % | 100 % | |
| 4 Hero | 40 % | 1 | 20 % | 100 % | Covers, posters |

### 3.5 Motif hierarchy (F:1025:26446)
- **Rank 1** Star = focal identity signal. **Rank 2** Light and depth = atmosphere. **Rank 3** Pattern = surface rhythm. **Rank 4** Spark = emphasis only.
- **One dominant motif per composition.**
- "Texture is a surface treatment, not a motif."

### 3.6 Grain / texture: **UNVERIFIED recipe**
- The studio code has no grain, noise or `feTurbulence` anywhere (grep returned 0). The guide lists the textures as Clean (default), Soft Grain, Paper Grain, Digital Noise and Pixel, and marks their values **[CONTENT REQUIRED]** (G:603).
- Figma has the textures as component instances, `Texture` 320×320, at F:1025:26746 / 26752 / 26758 / 26764 / 26770. The fill or recipe was not exposed through metadata.
- **Figma rules** (F:1025:26738):
  - "On surfaces only — never on type or the logo."
  - "From Density Level 2, one texture at a time, at the opacity built into the variant."
  - **Never**: raised opacity, stacked textures, or texture behind dense Arabic text.
  - The grain overlay sample is noise over a violet-to-sky gradient, "backgrounds only".
- **For comparison only (not from the studio)**: the portfolio already has `feTurbulence type=fractalNoise baseFrequency=0.9 numOctaves=2` in `globals.css:263`.

---

## 4. The W monogram

| File (copied to `identity-assets/`) | Origin | Notes |
|---|---|---|
| `W-monogram-ink.svg` | studio `assets/brand/W-monogram-ink.svg` | viewBox `0 0 227 205`, fill `#0E121C`, transparent. One compound path: crescent arc + W + **three four-point stars** (top-left of the W, at ≈x 33–55 / 43–65 / 87–105) |
| `W-monogram-white.svg` | studio `assets/brand/W-monogram-white.svg` | Same path, fill `white` |
| `W-favicon-adaptive.svg` | studio `assets/favicon.svg` (renamed) | Same path, `fill-rule=evenodd`. CSS fill `#4E5C96`, switching to `#BEDAF7` under `prefers-color-scheme: dark` |

- **The stars inside the W are stair-stepped traced geometry, not the smooth `STAR_D` curve.** The engine embeds the same path as `MARK_D` (E:7) and renders it with `fill="currentColor"` (E:157–160).
- **Rules** (G:428–481):
  - W is the only mark. The full name is written as plain text, never as a logo.
  - Ink on light, white on dark. No brand colour, gradient or frame.
  - Never place it in a box. No echo, and never use it as a pattern or texture (F:1168:16886).
  - Clear space = ¼ of the mark size. Minimum 16 px; the three stars merge below 32 px.
  - Social posts use 64 (header) or 56 (footer). Business card front: 256, centred. Guide top bar: 32.
- **Archived, do not use**: the old WEJDAN wordmark (asset-3), W with a violet arc (asset-2/6), and `logo-full.svg` (G:978–983).

No standalone star or grain SVG file exists in the studio repo, so none was copied. The star paths are in §3.1.

---

## 5. Composition (how the posts and the guide are built)

**Post templates** (E:9–12, 384–410, G:757–766):
- **Canvas**: LinkedIn and carousel posts are 1200×1500; X posts are 1600×900. The margin is **96** on all of them.
- **Frame**:
  - The background layer holds the motifs (z 0).
  - The content is a flex column (z 1) with a header row (overline + W 64, min-height 64), a fitted region, and a footer (signature + optional W 56).
- **Hero type**:
  - Display 900, set from the EN ladder (88–190 px) or the AR ladder (96–200 px), and auto-fitted downward.
  - Demo sizes: 88/100 on LinkedIn EN, 96/130 on AR, 104/116 on X (G:1144–1152).
- **Text roles**:
  - Overline: EN 600 30/40, uppercase, letter-spacing .08em, colour accent `#BEDAF7` on dark; AR 500 32/50.
  - Body: minimum 46 px on a 1080 canvas and 51 px on 1200.
  - Signature: EN 600 28/38, AR 500 30/46.
- **Radii**:
  - Post cards: 32 (plainCard), 36 (cardEcho), 40 (harlequinCard), 32–40 (image cards).
  - Pills: 999. Framed border: 2 px `line2`, radius 8, inset 44.
  - Token radii: 4 / 12 / 20 / 32 / 999 (G:35, 549).
- **Echo**:
  - A card outline offset 16 px, 2 px `line2`, opacity .6 (E:705–715).
  - Rule (G:413–414): one echo at most, offset 8–16 px or opacity 12–28 %. Hero work only, and never on the W.
- **Pill / chip**: padding 8×24 (EN) or 6×26 (AR), radius 999, background `pal.chip`, label 600 26/36, optional leading star (E:190–195).

**Guide chrome** (G:63–338):
- **Bar**: sticky, 60 px tall, W 32, chip nav (13 px, radius 999, the active chip on `surface-subtle`, weight 600). A 220 px chapter rail appears from 1100 px.
- **Section head**: mono number + display H2 `clamp(30px,5vw,44px)` + a 2 px rule in `--text`.
- **Cover**: H1 in display AR, `clamp(44px,8vw,80px)`/1.25; W at 128 px.
- **Stat cards (`.facts`)**:
  - A grid with gaps of 1 px over a `border-subtle` background, so the gaps read as hairlines; radius 12.
  - Numbers 600 24/32 sans, tabular; labels 13 px muted.
- **Cards (`.cardx`)**: radius 20, `surface-elevated`, 1 px `border-subtle`, padding 20; numbers 600 40/48.
- **Buttons**: min-height 44, radius 12, weight 600 15/20.

**Studio site chrome** (S:28–104):
- Hero radius 24, padding 28 × clamp(18–40), H1 `clamp(24px,4vw,34px)` 700.
- Stat chips radius 14; panels radius 16 with the site shadow; cards radius 14 that shift border colour on hover.
- The studio site itself is plain UI with no stars or glow. **The identity look lives in the templates, not in the site chrome.**

---

## 6. Motion

- **Studio**: there are no keyframes or animations. The only motion is `transition: border-color .15s` on cards (S:91) and `background .15s` on buttons (G:215). Both sites honour `prefers-reduced-motion` (S:133, G:337).
- **Figma star motion** (F:1025:26585):
  - "Twinkle only at Micro or Ambient size: **1200–1800 ms, ease-in-out, at most once every six seconds**. Under reduced motion, stars stay still."
- **Guide §19** (G:935–948):
  - Tiers: Instant, Quick, Gentle, two unread tiers, and an Ambient loop.
  - The millisecond values are **[CONTENT REQUIRED] / UNVERIFIED**.
  - "The identity stays recognisable without motion."

---

## 7. Rules the portfolio must respect (verbatim intent, sourced)

1. One dominant motif per composition. Never combine a pattern with a spark cluster (G:598–606; F:1168:16886).
2. Stars never sit behind body text or act as filler, and they are not used as a rating (F:1025:26515).
3. Glow appears at most once per layout:
   - Glow/Hero is for one focal element; Glow/Micro is only for the W and the hero star (G:570).
   - The only glow colour is `glow/accent`, and there is no glow under long text.
4. One light source only (F:1025:26785, "One light source. Never more.").
5. Texture goes on surfaces only. It never goes on type, the logo, or dense Arabic text, and it is never stacked (F:1025:26738).
6. No light gradient goes on a dark board (G:534). Keep `Gradient/Depth` off dark boards (G:1077).
7. Never put text over the lightest part of a gradient (G:770).
8. Numbers are always set in sans. Minimum text size is 12 px, with the 11 px EN overline as the only exception. Arabic uses AR styles and is never a mirrored English layout (G:538–542).
9. Patterns stay out of body-text backgrounds and critical UI (G:605).
10. Every number carries a source or is marked SAMPLE; nothing is invented (G:419–420).
11. What the identity must not become (G:420):
    - a generic SaaS look;
    - astrological, cosmic or zodiac styling (**relevant: glowing stars must read as "evidence", not as a night sky**);
    - fashion gradients with no function.
12. "The work is the hero": brand elements frame the evidence and never cover research artefacts (G:742).

---

## 8. Gaps / UNVERIFIED (consolidated)
- Exact Figma star vector (the 1 : 0.89 form) and the light-beam path.
- The grain/texture recipes and their built-in opacities.
- The 12 accent gradients (including Star/Luminous and Halo).
- Exact Glow/Micro and Glow/Hero values; motion tier values.
- Whether Thmanyah Serif **Display** or **Text** is canonical. The engine prefers Display; the guide and Figma say Text.
- engine.js lines 800–3845 were sampled by grep, not read line by line. They contain category-specific blocks such as stat bars and carousel slides.
