# Design system: zeinaciocb.dev

Source of truth for visual decisions. The structure comes from the brittanychiang.com reference (`reference/brittanychiang.com.md`); colour, type and the meta/case-study components are our own.

**Status: Ardósia is final, dark only (2026-12-11).** "Ardósia" lives in `:root` and is what every visitor sees. "Floresta" (`[data-palette="floresta"]`) stays in the CSS as a **test preset only**: it loads when a URL carries `?palette=floresta`, which also shows the `PaletteSwitcher` panel. It is hidden in dev and production unless that param is present. Typography is the Red Hat superfamily.

**Tokenisation:** every colour lives in `:root` as a raw token. Tailwind semantic utilities map onto those tokens in `@theme`, and components use only the utilities or the vars, never raw values. Tints of primary are derived tokens (`--card-hover` 7%, `--grid-line` 9%, `--accent-halo` 15%, `--link-sweep` 18%, all `color-mix` of `--accent`), so a preset only overrides the base tokens and everything else follows. The overlay scrim is `--scrim` (`bg-scrim`). Literal values allowed outside `:root`: `#000` inside mask gradients (the mask's alpha channel, not a colour) and `<meta name="theme-color">` in `index.html` (must equal `--bg`).

**Three-colour model:** base (page mood) · primary `--accent` (most highlights) · personality `--accent-2` (memorability, used sparingly).

| Preset | Base | Primary | Personality |
|---|---|---|---|
| **Ardósia (final)** | `#1F2328` slate | `#C5E478` lime (11.1:1) | `#FF8C69` coral (6.9:1) |
| Floresta (test only) | `#013D30` deep forest (hover surface `#015D47`) | `#FF7A3D` mandarin (4.7:1) | `#E0F354` crest yellow (10:1) |

Floresta notes: mandarin is lifted from the supplied `#FD550A` (2.4:1 on `#015D47`) so text passes AA.

**60-30-10 weighting** (visual weight, not literal area):
- **60 base:** page bg and neutral text.
- **30 primary (`--accent`):**
  - role line under the name;
  - inline links in prose (primary + 30% underline);
  - tech tags (primary text, `primary/25` border, `primary/5` fill);
  - card hover surface (`color-mix(accent 7%)`);
  - active nav line, link and title hovers, focus ring, outcomes;
  - the background grid.
- **10 personality (`--accent-2`):**
  - the period after the name;
  - the card hover top line and the thumbnail hover border;
  - the achievement list markers;
  - `::selection` and the cursor glow;

`--accent-2` must reach ≥ 3:1 on bg (non-text / large text only); never use it for body copy.

**Background grid (`.ambient` in `App.jsx`):** static 48px grid lines in `color-mix(accent 9%)`, masked by a radial fade from the top-left so it sits behind the header and dissolves before the reading column. No motion. (Replaced the drifting colour blobs, rejected as generic.)

**Reading spine (`ScrollSpine.jsx`, desktop only):** 1px rail in `--border` 44px left of the content column. The `primary` fill ends at the vertical middle of the viewport, with a 48px fade at the tip. Each section (About, Experience, Projects) has a 7px marker: `text-meta` outline until reached, then solid `primary` with a 4px halo at 15%. Driven by CSS vars on scroll (rAF, no re-renders). The fade mask sits on `.scroll-spine__track` so the markers are not clipped. Decorative (`aria-hidden`). The rail ends at the bottom of the footer (`bottom: 6rem` = main's `lg:py-24`). Over the last half-viewport of scroll the reading point slides from mid-viewport to the bottom edge, so at the end of the page the fill is complete (solid, no tip fade) and a closing marker at the end of the rail lights up.

**Brand assets (`public/`, sources in `docs/brand/`):**
- **Logo "Zi" (Zé Inácio):** a geometric Z and a lowercase i stem in primary `#C5E478`. The dot of the i is the personality coral `#FF8C69`, the same coral as the period after the name in the header. It sits on an Ardósia `#1F2328` tile with a 14/64 radius. Built on a 64-unit grid with 8-unit strokes; the i stem is 22 units tall against a 32-unit Z. Files: `favicon.svg` (tile), `logo-mark.svg` (mark only, transparent), `favicon.ico` (16/32/48), `apple-touch-icon.png` (180, square), `icon-192.png` / `icon-512.png` (in `site.webmanifest`). SVG/PNG assets hold literal Ardósia hex values because they cannot read CSS vars; regenerate them if the tokens change.
- **OG image** (`og-image.jpg`, 1200×630, static `og:image` / `twitter:image` in `index.html` and `SEO.jsx`): rendered from `docs/brand/og-template.html` through the dev server (`/docs/brand/og-template.html`, viewport 1200×630, screenshot). The portrait is the owner's LinkedIn photo turned into an Ardósia duotone (`docs/brand/og-photo.jpg`: shadows `#15181C`, highlights `#ECEFF2`), fading into the bg from the left. Next to it, vertically centred: the grid, the name in Red Hat Display 800 with the coral period, the role "Software Engineer · Freelancer" in primary (separator in meta), and a freelance-focused description. The image has no logo, no domain and no spine (owner's choice).

All text pairs ≥ 4.5:1 in both presets. To add another test preset: add a `[data-palette="…"]` block overriding base tokens only, plus an entry in `PRESETS` in `PaletteSwitcher.jsx`.

### Decision log
- 2026-12-11: amber `#F5B454` on `#121110` + Instrument Serif/Geist was rejected. The base read too dark and the serif is overused.
- 2026-12-11: three presets on the live content: A Papel (terracotta + Newsreader italic), B Ardósia (lime + Schibsted Grotesk), C Crepúsculo (coral + Bodoni Moda). B kept; A and C dropped; D Areia and E Musgo added. Then D was dropped, a third "personality" colour (`--accent-2`) was introduced, and F Marinha and G Floresta were added from palettes the owner supplied. Next: B personality lilac → coral, E primary/personality swapped (saffron primary, rose personality), and 60-30-10 elements + ambient background added. Then: reduced to B and G, both on Red Hat fonts, dark only; blobs replaced by a static grid; link hover sweep added; non-link card titles get the hover colour. Reading spine (scroll progress) added on top of the grid. Instagram and email moved from the footer to the header icons. **Ardósia chosen as the final theme**; Floresta kept as an opt-in test preset (`?palette=floresta`); remaining hardcoded tints and the scrim tokenised.

## Principles
1. **Structure borrowed, identity owned.** Keep the sticky 48/52 index layout and the hover-to-reveal cards. Never copy the reference's navy/teal, pill chips or uppercase meta.
2. **60-30-10.** Base carries the mood, primary carries the recurring highlights (role, links, tags, hovers), personality appears in a handful of signature spots.
3. **One superfamily, three cuts.** Red Hat Display 800 for identity, Red Hat Text for reading, Red Hat Mono for facts (dates, stack, sector, metrics).
4. **Mid-tone, not black.** The base is `#1F2328`, a lifted grey. Never go darker than this for page or surfaces.
5. **First screen is never faded.** Nothing above the fold waits on a scroll animation.
6. **Every text pair ≥ 4.5:1.** Including 12px meta.

## Tokens (`src/styles/index.css`, `:root`)
| Raw token | Value | Contrast on bg | Tailwind utility |
|---|---|---|---|
| `--bg` | `#1F2328` | — | `bg-background` |
| `--surface` | `rgba(236,239,242,.04)` | — | `bg-surface` |
| `--surface-hover` | `rgba(236,239,242,.05)` | — | `bg-surface-hover`, `bg-card-hover` |
| `--border` | `rgba(236,239,242,.11)` | — | `border-border` |
| `--text-heading` | `#ECEFF2` | 13.7:1 | `text-secondary` |
| `--text-body` | `#A9B1BA` | 7.3:1 | `text-text-main` |
| `--text-meta` | `#8B949E` | 5.1:1 | `text-text-muted` |
| `--accent` | `#C5E478` | 11.1:1 | `text-primary`, `bg-primary` |
| `--glow` | `rgba(197,228,120,.06)` | — | `.glow-container` |

`::selection` = lime background + `--bg` text. `theme-color` meta = `#1F2328`.

## Typography
| Role | Font | Size / line | Weight / tracking | Used for |
|---|---|---|---|---|
| Display | Red Hat Display | 48→56 / 1.0 | 800 / −0.03em | Name in header only (`.display-name`) |
| Role | Red Hat Text | 18→20 / 28 | 500, primary | "Software Engineer" |
| Body | Red Hat Text | 16 / 26 | 400 | About paragraphs |
| Card title | Red Hat Text | 16 / 22 | 500 | Experience + project titles |
| Description | Red Hat Text | 14 / 21 | 400 | Card text |
| Meta | Red Hat Mono | 12 / 20, +0.02em | 400–500 | Dates, nav labels, sector line, tags, outcomes |

No uppercase-tracked meta: that was the reference's signature. Uppercase survives only in the language codes (`EN`/`PT`/`ES`).

## Spacing & shape
- 4px base. Section gap `lg:mb-32` (128px).
- Radii: 4px tags and thumbnails · 6px hover layer · 9999px nowhere.
- Shadows at rest: none. Hover layer: `bg-card-hover` + `inset 0 1px 0 var(--border)` + `drop-shadow-lg`.
- Thumbnails: 5:3, `1px solid var(--border)`, border to `secondary/30` on hover.

## Components
- **Nav (header):** 1px line + mono label in sentence case. Active: 64px line in `--accent`, label `--text-heading`. Inactive: 32px line `--text-meta`.
- **Tech tag (`CardTechChips`):** `rounded border border-primary/25 bg-primary/5 px-2 py-0.5 font-mono text-xs text-primary`; border to `primary/50` on card hover.
- **Project card = case study (`ProjectCard`):**
  1. `meta`: optional, mono, "Sector · Place"
  2. title + ↗ arrow (moves on hover)
  3. description: one or two sentences, problem then solution
  4. `outcome`: optional, mono, accent, preceded by a 16px accent rule. **Only real, measured numbers** (e.g. "PageSpeed 41 → 96"). Never invent one.
  5. tech tags (primary)
- **Experience card:** mono dates column (2/8), content (6/8).
- **Links in prose:** primary + 1px `primary/40` underline, offset 4px. Hover/focus: a `primary 18%` highlight sweeps in from the left (`background-size` 0→100%, 300ms), text turns heading colour, and the underline goes full primary.
- **Card titles:** turn primary on card hover, including cards without a link (e.g. Freelancer).
- **Social icons:** primary on hover/focus.
- **Focus:** 2px `--accent` outline, 3px offset, on every focusable element.
- **Glow:** 500px radial in `--glow`; hidden under `prefers-reduced-motion`.

## Motion
- 150–300ms, `cubic-bezier(.4,0,.2,1)` for colour and indicator changes.
- `ScrollReveal` (fade + 20px rise) only below the fold: never on About.
- List hover dims siblings to 50%.
- No looping or attention-seeking animation.

## How to change
- **Accent:** edit `--accent` + `--glow` in `:root`, re-check contrast ≥ 4.5:1.
- **Fonts:** edit `--ff-*` / `--display-*` in `:root` and the Google Fonts URL in `index.html`.
- **Light mode (later):** add a `[data-theme="light"]` block that overrides the same raw tokens (a tuned light Ardósia was `#F6F7F5` bg, `#1B1F23` heading, `#4B535C` body, `#636C76` meta, `#4D7C0F` accent, all ≥ 4.5:1), then set `data-theme` on `<html>`.

## Resolved discrepancies (vs. the previous build)
| Was | Now |
|---|---|
| Inter loaded but never applied (`--font-family-primary` undefined; body in Times / system-ui) | Fonts defined as tokens and applied on `body` |
| Dark glow fell back to the reference's blue `rgba(29,78,216,.15)` | `--glow` token |
| About paragraphs started at opacity 0 (faded first screen) | Rendered immediately |
| Meta `#64748B` on `#0F172A` ≈ 3.75:1; white-on-teal selection ≈ 1.5:1 | All text pairs ≥ 4.5:1 |
| Hardcoded `rgba(148,163,184,.1)` / `rgba(94,234,212,…)` in components | Token-driven |
| 6 unused files in `src/styles/themes/` | Deleted |
| Resume link pulsed on every scroll into view | Static; arrow moves on hover like the other links |
| Auto light mode via `prefers-color-scheme` | Dark only |

## Open content work
- Fill `outcome` on projects where a real metric exists (PageSpeed, Core Web Vitals, traffic, leads, launch time). The field is in the data model and currently empty.
- Consider adding role and year to `meta` once confirmed per project.
