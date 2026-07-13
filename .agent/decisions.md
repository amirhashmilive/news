# Decisions

Log of architectural and design decisions. Newest first.

---

## 2025-07-13: Hero image fallback strategy

**Context**: YouTube returns a 120×90 gray placeholder for missing `maxresdefault.jpg` instead of a 404 error, so `onerror` never fires.

**Decision**: Added `onload` handler that checks `naturalWidth <= 120` and falls back to `hqdefault.jpg`.

**Alternatives considered**: Using only `hqdefault.jpg` everywhere (simpler but lower quality for hero).

---

## 2025-07-13: Data-driven rendering vs. static HTML

**Context**: 24 video entries with complex metadata (3 segments each, timecodes, locations).

**Decision**: Store all data as a JS array and render dynamically. This makes adding new entries a 1-object edit instead of duplicating ~20 lines of HTML.

**Trade-off**: First paint shows empty containers until JS executes. Acceptable since the hero background image loads via JS anyway.

---

## 2025-07-13: Single-page vs. multi-page

**Context**: Portfolio with 24 items.

**Decision**: Single page with sections (hero → featured → archive). 24 items is manageable on one page with good sectioning.

**Revisit if**: Video count exceeds ~50, then consider pagination or category filtering.

---

## 2025-07-13: No build step

**Context**: GitHub Pages static site.

**Decision**: Pure HTML/CSS/JS with no bundler, no preprocessor, no npm. Keeps deployment trivial (push to main).

**Revisit if**: Need TypeScript, CSS preprocessor, or component framework.

---

## 2025-07-13: YouTube CDN for all images

**Context**: Need thumbnails for 24+ videos.

**Decision**: Use `img.youtube.com/vi/{ID}/hqdefault.jpg` — universally available, no local storage needed, auto-updates if YouTube thumbnail changes.

**Known limitation**: `hqdefault.jpg` is 480×360. Acceptable for cards; hero uses `maxresdefault.jpg` with fallback.

---

## 2025-07-13: Relative paths only

**Context**: Site deploys to `/news/` subdirectory on GitHub Pages.

**Decision**: All `<link>`, `<script>`, and asset references use relative paths (`css/style.css`, not `/css/style.css`).

**Critical**: Absolute paths break under subdirectory deployment.
