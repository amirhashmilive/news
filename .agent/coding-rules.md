# Coding Rules

## General

- No frameworks, no build tools, no npm packages in production
- ES6+ JavaScript (const/let, arrow functions, template literals, destructuring)
- Semantic HTML5 elements (`<section>`, `<article>`, `<nav>`, `<footer>`)
- All paths must be **relative** (not `/absolute`) — site runs under `/news/` subdirectory

## CSS

- All design tokens go in `:root` as CSS custom properties
- Use `var(--token)` everywhere — never hardcode colors, spacing, or fonts
- Mobile-first responsive: base styles → `@media (min-width)` overrides
- Breakpoints: `480px`, `640px`, `768px`, `1024px`, `1280px`
- Class naming: `component-element` (e.g., `video-card-thumb`, `archive-card-title`)
- Transitions: always use `var(--transition-fast/med/slow)` — never hardcode durations
- Animations: define `@keyframes` at bottom of stylesheet, use sparingly

## JavaScript

- All video data in the `VIDEOS` array — never scatter data across HTML
- Pure functions preferred: `getYouTubeId(url)`, `formatDate(dateStr)`, `buildTagsHtml(video)`
- DOM queries: `getElementById` for singletons, `querySelectorAll` for collections
- Event delegation where possible (especially on dynamically rendered content)
- No `innerHTML` with user-supplied data (all data is developer-controlled, but keep the habit)
- Use `loading="lazy"` on all `<img>` except hero background

## Performance

- No external JS libraries
- Fonts: only `Inter` and `Outfit` from Google Fonts, `display=swap`
- Images: YouTube CDN only — no local images except favicon
- Lazy load: all thumbnails below the fold
- `IntersectionObserver` for scroll animations — no scroll-event listeners

## Accessibility

- All interactive elements must be keyboard-navigable
- Modal: close on `Escape`, trap focus while open
- Images: meaningful `alt` text (use video title)
- Color contrast: minimum 4.5:1 on all text against backgrounds
- `prefers-reduced-motion`: disable all animations
