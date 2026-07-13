# Amir Hashmi — Video Reporter Portfolio

A dark-themed static portfolio website showcasing video reporting work with YouTube integration.

**Live**: [amirhashmilive.github.io/news](https://amirhashmilive.github.io/news/)

## Quick Start

```bash
# Preview locally — no build step required
npx -y http-server -p 8080 -o
```

Open `index.html` directly in a browser, or use any static file server.

## Stack

| Layer | Technology |
|-------|-----------|
| Structure | HTML5 (semantic) |
| Styling | Vanilla CSS (custom properties, no frameworks) |
| Logic | Vanilla JavaScript (ES6+, no frameworks) |
| Fonts | Google Fonts (Inter + Outfit) |
| Hosting | GitHub Pages |
| Video | YouTube embeds via iframe + thumbnail API |

## Project Structure

```
├── index.html              ← Single-page site
├── css/style.css           ← Design system + responsive styles
├── js/main.js              ← Video data array + all interactions
├── assets/favicon.svg      ← Crimson play-button favicon
├── AGENTS.md               ← AI agent instructions (table of contents)
└── .agent/                 ← AI agent memory & rules
```

## Adding New Video Reports

Edit `js/main.js` and append to the `VIDEOS` array:

```javascript
{
  id: 25,
  date: "2025-07-15",
  title: "Story title here",
  location: "Dhamtari",
  outstation: false,
  segments: {
    kzs: { url: "https://youtube.com/watch?v=...", timecode: "00:00-00:30" },
    feature: null,
    pradeshik: null
  }
}
```

To feature a story: add its `id` to the `FEATURED_IDS` array.
To change the hero story: update `HERO_ID`.

## License

See [LICENSE](LICENSE).