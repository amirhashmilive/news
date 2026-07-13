# Amir Hashmi — Video Reporter Portfolio

You are working on a GitHub Pages static portfolio website for Amir Hashmi, a video reporter based in Dhamtari, Chhattisgarh.

**Before writing any code, follow this protocol:**

## Mandatory Reads

1. Read `.agent/architecture.md` — project structure and tech stack
2. Read `.agent/coding-rules.md` — code style and conventions
3. Read `.agent/current-task.md` — what to work on right now
4. Read any file referenced by `current-task.md`
5. **Do not read unrelated documents** — keep context minimal

## When Needed

| Situation | Read |
|-----------|------|
| Changing UI or design | `.agent/ui-rules.md` |
| Deploying changes | `.agent/deployment.md` |
| Adding/modifying video data | `.agent/architecture.md` § Video Data |
| Writing commit messages | `.agent/git-rules.md` |
| Naming files, variables, IDs | `.agent/naming.md` |
| Unsure about a past decision | `.agent/decisions.md` |
| Need project terminology | `.agent/glossary.md` |

## Quick Reference

- **Live URL**: https://amirhashmilive.github.io/news/
- **Repo**: github.com/amirhashmilive/news
- **Stack**: HTML + CSS + Vanilla JS (no frameworks, no build step)
- **Data source**: `js/main.js` → `VIDEOS` array
- **Add a story**: append to `VIDEOS[]`, optionally update `FEATURED_IDS`
