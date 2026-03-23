# Build Protocol

Entry: idea passed validation. Max 2 projects in active build. Update `data/portfolio.json` when promoting.

## Project Setup

When promoting idea-NNN to a project:

1. Create `projects/project-NNN-slug/`
2. Create `project.json` from `templates/schemas/project.json` (populate from idea.json)
3. Create `PROJECT.md` from `templates/PROJECT.md` (human context)
4. Create empty `devlog.jsonl` (append-only build log)
5. Create `src/` for product source code
6. Update `data/portfolio.json → project_index`
7. Set `idea.json → status` to `"promoted"`, `promoted_to` to project ID

## Tech Stack Defaults

| Layer | Default | Cost |
|---|---|---|
| Frontend | Next.js static export | $0 (Vercel free) |
| Backend | Supabase free tier | $0 |
| Auth | Supabase Auth | $0 |
| Payments | LemonSqueezy | 5% + $0.50/txn |
| Domain | Cloudflare | $10-15/yr, AFTER first sale |
| Email | Resend free tier | $0 |
| UI | shadcn/ui | $0 |

Record in `project.json → product.tech_stack`.

## MVP Rules

1. Two-week time box.
2. One core workflow: "[User] opens app → [action] → [result]." Record in `project.json → product.core_workflow`.
3. Payment from day one. LemonSqueezy checkout is MVP scope.
4. 60-second rule. Value before signup.
5. Data integrity non-negotiable. Supabase RLS from day 1.
6. Export-first. CSV minimum.
7. PWA default. No app store.

## Session Protocol

1. Read `projects/project-NNN/PROJECT.md` and `project.json → sprint`
2. Execute highest-priority task from `sprint.tasks`
3. Commit with business-context message
4. Append session entry to `devlog.jsonl` (schema: `templates/schemas/devlog-entry.json`)
5. Update `project.json → sprint` (mark tasks done, add new ones)
6. If task > 2 hours, stop. Reduce scope. Log blocker in devlog.

Don't: refactor pre-revenue, add tests pre-revenue, build outside MVP scope, spend > 30 min on UI decisions.

## Pre-Launch Checklist

Update `project.json → status` to `"pre-launch"` when all checked:

- [ ] Core workflow end-to-end
- [ ] Auth (signup, signin, signout, reset)
- [ ] Free tier limits enforced
- [ ] LemonSqueezy checkout works (test purchase + refund)
- [ ] Upgrade reflected in app
- [ ] CSV export works
- [ ] Landing page: value prop, screenshot, pricing, CTA
- [ ] Mobile usable
- [ ] Supabase RLS active

Then set status to `"live"` and `launch_date` after first community post.
