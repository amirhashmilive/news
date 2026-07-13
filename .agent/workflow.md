# Workflow

## Standard Feature Workflow

- [ ] Read `AGENTS.md`
- [ ] Read `.agent/current-task.md`
- [ ] Read `.agent/architecture.md` (if touching structure)
- [ ] Read `.agent/coding-rules.md` (if writing code)
- [ ] Implement the change
- [ ] Run `.agent/testing.md` checklist
- [ ] Commit following `.agent/git-rules.md`
- [ ] Push to deploy
- [ ] Update `.agent/current-task.md` (mark done, set next task)

## Adding a New Video Entry

- [ ] Get video details (title, date, location, YouTube URLs, timecodes)
- [ ] Append entry to `VIDEOS` array in `js/main.js`
- [ ] Assign next sequential `id`
- [ ] Set `date` in `YYYY-MM-DD` format
- [ ] Fill `segments` (set unused to `null`)
- [ ] Optionally add `id` to `FEATURED_IDS`
- [ ] Test: verify thumbnail loads, modal plays correct video
- [ ] Commit and push

## Changing the Design

- [ ] Read `.agent/ui-rules.md`
- [ ] Make CSS changes using existing custom properties
- [ ] If adding a new color/token, add it to `:root` first
- [ ] Test at 375px, 768px, 1024px
- [ ] Check `prefers-reduced-motion` doesn't break anything
- [ ] Commit and push

## Adding a New Section

- [ ] Read `.agent/architecture.md`
- [ ] Add semantic HTML section to `index.html`
- [ ] Add CSS in the appropriate section of `style.css`
- [ ] Add rendering logic to `main.js` (if dynamic)
- [ ] Add `reveal` class for scroll animation
- [ ] Update `.agent/architecture.md` § Sections
- [ ] Test and deploy
