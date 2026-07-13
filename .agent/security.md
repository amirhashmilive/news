# Security

## Threat Model

This is a public, static portfolio site with no user input, no backend, and no authentication. The attack surface is minimal.

## Rules

### Content Security

- Never use `eval()` or `new Function()`
- Never insert user-supplied content via `innerHTML` — all data is developer-controlled
- All external links use `rel="noopener noreferrer"` and `target="_blank"`
- YouTube iframes use `allow="autoplay; encrypted-media"` — no `allow-scripts` wildcard

### Dependencies

- **Zero runtime dependencies** — no npm, no CDN-hosted JS libraries
- Google Fonts loaded via `<link>` (not JS) — no execution risk
- YouTube thumbnails loaded via `<img>` (not script) — no execution risk
- YouTube embeds use sandboxed `<iframe>` — no parent page access

### Data

- No cookies, no localStorage, no sessionStorage
- No analytics scripts (add only if user explicitly requests)
- No form submissions, no API calls from the client
- All video data is hardcoded — no dynamic fetch from external APIs

### GitHub

- Repository is public — no secrets in code
- No GitHub Actions workflows (deploy via Pages, not Actions)
- No `.env` files, no API keys
