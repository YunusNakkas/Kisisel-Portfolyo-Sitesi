# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Running the site

No build step. Open `index.html` directly in a browser, or serve it:

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

## Architecture

Single-page static portfolio with three files:

- `index.html` — all content and structure; sections are `#home`, `#skills`, `#projects`, `#about`, `#contact`
- `styles/index.css` — all styles; uses CSS custom properties defined in `:root` for colors/fonts/transitions
- `scripts/main.js` — vanilla JS for navbar scroll effect, mobile hamburger menu, scroll-to-top button, and `IntersectionObserver`-based `.fade-in-up` animations

External dependencies (CDN only, no npm):
- Google Fonts: Inter + Outfit
- Font Awesome 6.4.0 for icons

## Key conventions

- Primary accent color is `--primary-color: #58a6ff` (GitHub blue). Use this variable, not the hex value, for new UI elements.
- Cards use `var(--card-bg)` + `var(--border-color)` + `backdrop-filter: blur(5px)` — match this pattern for any new card.
- Scroll-reveal animations: add class `fade-in-up` to an element; `IntersectionObserver` in `main.js` adds `.visible` at 15% threshold.
- The `.dual-grid` layout (About + Contact side by side) collapses to single column at 900px; skills/projects grids collapse at 768px.
- Left sidebar (`.side-bar.side-left`) hides at ≤1024px via `display: none !important`.
- Language is Turkish throughout the UI.
