# brittanychiang.com: Design Map + Taste DNA

Reference analysis (/taste, 1440×900, single page, captured 2026-12-11). Used as the starting point for this portfolio; see `../design-system.md` for where we diverge.

## Design Map

### Color
| Role | Value | Notes |
|---|---|---|
| Page background | `#0F172A` | slate-900, flat; no section surfaces |
| Heading / emphasis | `#E2E8F0` | names, card titles, inline links |
| Body | `#94A3B8` | paragraphs, descriptions |
| Meta | `#64748B` | dates, inactive nav (≈3.75:1 on bg, below AA for 12px) |
| Inactive nav line | `#475569` | 1px rule |
| Accent | `#5EEAD4` on `rgba(45,212,191,.10)` | tech chips + `::selection` only |
| Cursor glow | `radial-gradient(600px at mouse, rgba(29,78,216,.15), transparent 80%)` | fixed layer |

### Typography
- Family: Inter only (429 of 433 text nodes).
- Scale: 48/48 −1.2px 700 · 20/28 −0.5px 500 · 16/26 400 body · 16/22 500 card title · 14/20 descriptions · 12/20 500 chips · 12/16 +1.2px UPPERCASE 700 nav/dates.
- Weight distribution: 500 (96) > 400 (20) > 600 (14) > 700 (9).

### Spacing
- 4px base; most frequent: 4, 8, 16, 48.
- Section rhythm: `margin-bottom: 144px` on every section.
- Card hover layer extends `-16px` vertical / `-24px` horizontal beyond content.

### Shape & depth
- Radii: 9999px chips (37) · 4px thumbnails (23) · 6px hover layer (14).
- Shadows at rest: none. Hover: `slate-800/50` fill + `inset 0 1px 0 rgba(148,163,184,.1)` + `drop-shadow-lg`.
- Thumbnails: 140×79 (16:9), `2px solid rgba(226,232,240,.1)`.

### Layout
- Two columns at `lg`: sticky header 48% (name, role, nav, socials pinned top/bottom via `justify-between`) and scrolling main 52%.
- `max-w-screen-xl`, `py-24`. Cards: `grid-cols-8`, 2 cols meta/thumbnail + 6 cols content.

### Motion & a11y
- 150–300ms, `cubic-bezier(0.4,0,0.2,1)`.
- List hover dims siblings to `opacity: .5`; hovered item stays at 1.
- `:focus-visible` and `prefers-reduced-motion` both present.

## Taste DNA

### 1. One accent, one place
- **Trigger:** a text-only page on a dark field, where any colour competes with the reading line.
- **Decision:** confine teal to the tech chips; links and titles stay in near-white `#E2E8F0`.
- **Reason:** the eye learns "teal = skills" in one pass, and headings win hierarchy without colour.
- **Evidence:** `#5EEAD4` appears in 37 chip nodes and `::selection`, and nowhere else.

### 2. Restraint: no cards until you ask (Restraint trade-off)
- **Trigger:** 6 experience items + 4 projects + 4 articles stacked in one column.
- **Decision:** render items as plain text; the surface appears only on hover, and siblings fade to 50%.
- **Reason:** borders around 14 items would turn a reading column into a grid of boxes; hover gives the same affordance at zero resting cost.
- **Evidence:** 0 box-shadows at rest; the `absolute -inset-x-6` layer only gets `bg-slate-800/50` in `group-hover`.

### 3. Hierarchy by tint, not size
- **Trigger:** a portfolio with many levels (role, company, dates, description, stack).
- **Decision:** only five sizes (48/20/16/14/12); levels split by four slate tints plus one uppercase-tracked meta style.
- **Reason:** a small scale never breaks when content grows, and tint shifts are quieter than size jumps.
- **Evidence:** card titles and body are both 16px, separated only by `#E2E8F0` vs `#94A3B8`.

### 4. The header is an index, not a hero
- **Trigger:** long single-page content.
- **Decision:** pin name, nav and socials in a sticky left column; the right column scrolls.
- **Reason:** the page reads like a document with a persistent table of contents; identity never scrolls away.
- **Evidence:** `header.lg:sticky.lg:max-h-screen.lg:justify-between`, 48/52 split.
