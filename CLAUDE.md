# CLAUDE.md

Personal portfolio (zeinaciocb.dev): React 19 + Vite + Tailwind CSS v4 + framer-motion. Content in 3 languages lives in `src/data/translations.js` (en/pt/es): any copy change must touch all three.

## Design System

Full spec: `docs/design-system.md`. Reference analysis: `docs/reference/brittanychiang.com.md`.

Non-negotiable rules:
- Use semantic utilities only (`text-secondary`, `text-text-main`, `text-text-muted`, `text-primary`, `bg-background`, `border-border`, `bg-card-hover`, `bg-scrim`). No raw hex/rgba in components; add a token in `src/styles/index.css` instead.
- Dark only. Final theme = "Ardósia" (`:root`, bg `#1F2328`). "Floresta" (`[data-palette="floresta"]`) is kept for tests only, loaded via `?palette=floresta` (`PaletteSwitcher`). Do not remove it, and do not make it the default.
- Everything tokenised: presets override base tokens only; tints of primary are derived tokens (`--card-hover`, `--grid-line`, `--accent-halo`, `--link-sweep`).
- Three colours at 60-30-10: base (bg) · `primary` (`--accent`): role line, prose links, tech tags, hovers, focus, outcomes, background grid, reading spine · `accent-2` (personality): name period, card hover top line, thumbnail hover border, list markers, `::selection`, glow. Never body text.
- Fonts: Red Hat Display 800 only for the name (`.display-name`); Red Hat Text for reading; `font-mono` (Red Hat Mono) for dates, tags, sector/meta lines, metrics, nav labels. No uppercase-tracked meta.
- Nothing above the fold uses `ScrollReveal`.
- Every text/background pair ≥ 4.5:1.
- Project `outcome` must be a real, measured result provided by the owner. Never invent metrics.
- Changing tokens: update `:root` in `src/styles/index.css`, then `docs/design-system.md`.
