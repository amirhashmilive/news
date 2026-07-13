# UI Rules

## Design System

### Color Palette

| Token | Value | Use |
|-------|-------|-----|
| `--bg-primary` | `#0a0a0f` | Page background |
| `--bg-secondary` | `#111118` | Alternate section bg (stats, archive) |
| `--bg-card` | `rgba(255,255,255,0.04)` | Card surfaces |
| `--accent-red` | `#e63946` | CTAs, KZS tags, play buttons |
| `--accent-amber` | `#f4a261` | Feature News tags, labels |
| `--accent-blue` | `#4895ef` | Pradeshik News tags |
| `--accent-green` | `#2ec4b6` | Outstation tags |
| `--text-primary` | `#f0f0f5` | Headings, body text |
| `--text-secondary` | `#a0a0b8` | Subtitles, meta |
| `--text-muted` | `#6a6a80` | Timestamps, faint labels |

### Typography

| Element | Font | Weight | Size |
|---------|------|--------|------|
| Headings | Outfit | 700-900 | clamp(1.6rem–5rem) |
| Body | Inter | 400-500 | 0.85rem–1.15rem |
| Tags | Inter | 600 | 0.65rem–0.7rem |
| Nav links | Inter | 500 | 0.9rem |

### Component Patterns

- **Cards**: `border-radius: 16px`, glass background, hover lift `translateY(-8px)` + red glow
- **Tags**: pill-shaped (`border-radius: 9999px`), colored borders matching fill
- **Buttons**: primary = red gradient + shadow, secondary = glass + border
- **Modal**: backdrop blur, scale-in animation, 16:9 iframe

## Design Principles

1. **Content-first**: YouTube thumbnails are the visual anchors — make them prominent
2. **Hierarchy**: Hero (one story) → Featured (six) → Archive (all) — decreasing visual weight
3. **Restraint**: max 2 accent colors visible simultaneously per component
4. **Motion**: subtle and purposeful — hover lifts, scroll reveals, counter animations
5. **Darkness**: never pure black (`#000`), always tinted dark (`#0a0a0f` with blue undertone)

## Do Not

- Add background patterns or textures
- Use more than 2 Google Font families
- Use stock photos or placeholder images — YouTube thumbnails are the content
- Add cookie banners, popups, or notification prompts
- Use horizontal scrolling for any section
