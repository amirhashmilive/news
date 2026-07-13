# Deployment

## Platform

GitHub Pages — static hosting from the `main` branch root.

## URL

- **Production**: https://amirhashmilive.github.io/news/
- **Repository**: https://github.com/amirhashmilive/news

## GitHub Pages Settings

- Source: Deploy from branch
- Branch: `main`
- Folder: `/ (root)`

## Deploy Process

```bash
git add -A
git commit -m "Your commit message"
git push origin main
```

GitHub Pages automatically rebuilds within 1-2 minutes after push.

## Pre-Deploy Checklist

- [ ] All paths are **relative** (not `/absolute`) — critical for `/news/` subdirectory
- [ ] `index.html` is at repository root
- [ ] No broken YouTube video IDs
- [ ] Test locally with `npx -y http-server -p 8080`
- [ ] Check mobile layout (Chrome DevTools, 375px width)
- [ ] Verify new video thumbnails load from YouTube CDN

## Known Constraints

- No server-side processing (no PHP, no Node.js backend)
- No `.htaccess` or redirect rules
- Maximum repository size: 1 GB (we're ~60 KB, not a concern)
- GitHub Pages bandwidth: 100 GB/month soft limit
- Custom domain: not configured (using default `github.io`)

## Rollback

```bash
git log --oneline -5         # Find the commit to revert to
git revert HEAD              # Revert last commit
git push origin main
```
