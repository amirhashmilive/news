# Architecture

## Overview

Single-page static website. No build step. No framework. Pure HTML + CSS + JS.

## File Map

```
index.html          → Semantic HTML shell (nav, hero, stats, featured, archive, modal, footer)
css/style.css       → Full design system (custom props, components, responsive, animations)
js/main.js          → Data + rendering + interactions
assets/favicon.svg  → SVG favicon
```

## Data Architecture

All video data lives in `js/main.js` as the `VIDEOS` constant array.

### Video Object Schema

```javascript
{
  id: Number,           // Unique, sequential
  date: "YYYY-MM-DD",   // ISO date string
  title: String,        // Hindi or English, as-is from source
  location: String,     // City name (English)
  outstation: Boolean,  // true if not Dhamtari
  segments: {
    kzs: { url: String, timecode: String } | null,       // Khabre Zilo Se
    feature: { url: String, timecode: String } | null,    // Feature News
    pradeshik: { url: String, timecode: String } | null   // Pradeshik News
  }
}
```

### Key Constants

| Constant | Purpose | Location |
|----------|---------|----------|
| `VIDEOS` | All video entries | `js/main.js:7` |
| `FEATURED_IDS` | IDs shown in featured grid | `js/main.js` after VIDEOS |
| `HERO_ID` | ID of hero background story | `js/main.js` after FEATURED_IDS |

## Rendering Pipeline

1. `DOMContentLoaded` fires
2. `renderHero()` → sets background image + featured card from `HERO_ID`
3. `renderFeaturedGrid()` → builds 6 cards from `FEATURED_IDS`
4. `renderArchive()` → groups all `VIDEOS` by year, renders newest-first
5. `modal.init()` → wires up video modal open/close
6. `initNavbar()` → scroll-aware sticky nav
7. `initScrollAnimations()` → IntersectionObserver fade-in
8. `initStatsCounter()` → animated number counting
9. `initSmoothScroll()` → anchor link smooth scrolling

## YouTube Integration

- **Thumbnails**: `https://img.youtube.com/vi/{ID}/hqdefault.jpg` (480×360, always available)
- **High-res fallback**: `maxresdefault.jpg` used for hero only, with `naturalWidth` check
- **Embeds**: `https://www.youtube.com/embed/{ID}?autoplay=1&rel=0`
- **ID extraction**: Handles `youtube.com/watch?v=`, `youtu.be/`, `youtube.com/live/`, `youtube.com/embed/`

## Sections (DOM order)

1. `#navbar` — sticky, glassmorphic, smart hide-on-scroll-down
2. `#hero` — full-viewport, YouTube thumbnail bg + gradient overlay
3. `#stats` — animated counter bar
4. `#featured` — 3-column CSS grid, 6 cards
5. `#archive` — year-grouped list, all 24 entries
6. `#video-modal` — fullscreen overlay with iframe embed
7. `#footer` — branding + nav links
