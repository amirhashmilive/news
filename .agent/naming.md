# Naming Conventions

## Files & Directories

| Type | Convention | Example |
|------|-----------|---------|
| HTML | lowercase, kebab-case | `index.html` |
| CSS | lowercase, kebab-case | `style.css` |
| JS | lowercase, camelCase | `main.js` |
| Assets | lowercase, kebab-case | `favicon.svg` |
| Agent docs | lowercase, kebab-case | `coding-rules.md` |

## CSS Classes

- Pattern: `component-element-modifier`
- Examples: `video-card`, `video-card-thumb`, `video-card-play`
- Tags/badges: `tag-kzs`, `tag-feature`, `tag-pradeshik`, `tag-outstation`
- State classes: `active`, `open`, `hidden`, `visible`, `scrolled`
- Animation: `reveal`, `reveal-stagger`

## CSS Custom Properties

- Colors: `--accent-red`, `--bg-primary`, `--text-muted`
- Spacing: `--space-sm`, `--space-md`, `--space-xl`
- Typography: `--font-body`, `--font-heading`
- Layout: `--container-max`, `--nav-height`
- Transitions: `--transition-fast`, `--ease-out`

## JavaScript

| Type | Convention | Example |
|------|-----------|---------|
| Constants | UPPER_SNAKE | `VIDEOS`, `FEATURED_IDS`, `HERO_ID` |
| Functions | camelCase | `renderHero()`, `getYouTubeId()` |
| DOM elements | camelCase | `const heroEl = ...` |
| Event handlers | `on` + Event or descriptive | `closeBtn.addEventListener('click', ...)` |
| Data properties | camelCase | `video.segments.kzs` |

## HTML IDs

- Sections: `hero`, `stats`, `featured`, `archive`, `footer`
- Components: `navbar`, `video-modal`, `featured-grid`, `archive-list`
- Dynamic: `video-card-{id}`, `archive-card-{id}`
- Controls: `hero-watch-btn`, `modal-close`, `nav-hamburger`

## Git

- Branch: `main` (single branch workflow)
- Commits: imperative mood, e.g., "Add new video entry for July report"
