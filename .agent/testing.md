# Testing

## Strategy

No automated test framework — this is a 4-file static site. Testing is manual and visual.

## Manual Test Checklist

### Before Every Deploy

- [ ] Open `index.html` locally — page loads without errors
- [ ] Browser console: zero errors, zero warnings
- [ ] Hero section: background thumbnail loads, text readable
- [ ] Featured grid: all 6 cards render with thumbnails
- [ ] Archive: all entries render, grouped by year, newest first
- [ ] Click any card → modal opens with YouTube embed
- [ ] Modal: close via ✕ button, Escape key, and click-outside
- [ ] Scroll down → cards fade in (IntersectionObserver)
- [ ] Stats: numbers animate when scrolling into view
- [ ] Navbar: becomes glassy on scroll, hides on scroll-down, shows on scroll-up

### Responsive

- [ ] **375px** (iPhone SE): single-column, hamburger menu, cards stack
- [ ] **768px** (iPad): 2-column featured grid, cards still readable
- [ ] **1024px** (laptop): 3-column grid, full layout
- [ ] **1440px+** (desktop): content stays centered, doesn't stretch

### Links

- [ ] Pick 3 random video cards — verify YouTube links open correct video
- [ ] Verify all nav anchor links scroll to correct sections
- [ ] Footer links work

### New Content

When adding a new video entry:

- [ ] New card appears in archive (correct year group)
- [ ] Thumbnail loads from YouTube CDN
- [ ] Category tags display correctly
- [ ] Modal embed plays the correct video
- [ ] If added to `FEATURED_IDS`, card appears in featured grid
