# Project Memory

Living document. Updated as the project evolves.

## Libraries & External Resources

| Resource | URL | Usage |
|----------|-----|-------|
| Google Fonts | `fonts.googleapis.com` | Inter (body) + Outfit (headings) |
| YouTube Thumbnail API | `img.youtube.com/vi/{ID}/` | All video thumbnails |
| YouTube Embed | `youtube.com/embed/{ID}` | Modal video player |

**No npm packages. No JS libraries. No CSS frameworks.**

## Known Pitfalls

1. **Paths must be relative** — absolute paths break under `/news/` subdirectory on GitHub Pages
2. **`maxresdefault.jpg` is unreliable** — not all YouTube videos have high-res thumbnails; always provide `hqdefault.jpg` fallback with `naturalWidth` check
3. **YouTube URL formats vary** — must handle `youtube.com/watch?v=`, `youtu.be/`, `youtube.com/live/`, `youtube.com/embed/`
4. **Hindi text in JS** — always use UTF-8, never escape or encode Devanagari characters
5. **PowerShell `&&`** — doesn't work in older PowerShell; use `;` to chain commands
6. **GitHub Pages deploy delay** — changes take 1-2 minutes to appear after push

## Reusable Patterns

### Extract YouTube Video ID
```javascript
function getYouTubeId(url) {
  const patterns = [
    /(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/live\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}
```

### Scroll-Reveal with IntersectionObserver
```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
```

### CSS Glass Card
```css
.glass-card {
  background: var(--bg-card);
  border: 1px solid var(--border-card);
  border-radius: var(--radius-lg);
  backdrop-filter: blur(12px);
}
```

## Common Mistakes to Avoid

- Don't use `document.write()` — breaks the page
- Don't forget `loading="lazy"` on below-fold images
- Don't use `position: fixed` on mobile without testing — can cause iOS jank
- Don't add `autoplay` to `<video>` elements (we don't have any, but don't add them)
- Don't commit the `.agent/` directory changes without meaningful updates
