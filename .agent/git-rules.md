# Git Rules

## Branch Strategy

Single branch: `main`. No feature branches for this project.

## Commit Messages

Imperative mood. Short first line (≤72 chars). Optional body for context.

### Format

```
<type>: <description>

[optional body]
```

### Types

| Type | When |
|------|------|
| `Add` | New feature or content |
| `Fix` | Bug fix |
| `Update` | Modify existing content or behavior |
| `Style` | CSS-only changes |
| `Refactor` | Code restructuring, no behavior change |
| `Docs` | Documentation, README, .agent/ files |
| `Chore` | Config, cleanup, non-code changes |

### Examples

```
Add: video entry #25 — water conservation drive
Fix: hero thumbnail fallback for missing maxresdefault
Update: featured grid to include CM visit story
Style: increase card border-radius on mobile
Docs: add deployment checklist to .agent/
```

## Workflow

```bash
# 1. Make changes
# 2. Stage
git add -A

# 3. Commit
git commit -m "Add: description of change"

# 4. Push (triggers GitHub Pages deploy)
git push origin main
```

## Rules

- Never force-push to `main`
- Never commit `.env`, API keys, or secrets
- Keep commits atomic: one logical change per commit
- Don't commit `node_modules/` or temp files (there shouldn't be any)
