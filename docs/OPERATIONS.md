# Operations

## Rhythm

**Weekly** (Claude session, ~30 min per live project):
- Fix critical bugs.
- Update `project.json → metrics` with actuals from LemonSqueezy dashboard.
- Update engagement entries in `data/engagements.jsonl`.
- Evaluate kill criteria (update `project.json → kill_criteria`).
- Queue any human actions in `data/queue.json`.
- Append session to `devlog.jsonl`.

**Monthly** (Claude session, ~1 hour all projects):
- Add monthly snapshot to `project.json → financials.monthly`.
- Retention analysis: compute churn from monthly data.
- Update `data/portfolio.json` totals and monthly_log.
- Write 1 SEO blog post per product.
- Review feature requests against willingness-to-pay.

**Quarterly** (Daniel decision):
- Portfolio go/kill review.
- New ideation cycle if pipeline thin.
- Pricing review.

## Kill Criteria

Stored in `project.json → kill_criteria`. During operations sessions, evaluate each flag and set `should_kill` to `true` if ANY flag is true.

| Flag | Condition |
|---|---|
| `zero_paying_after_30d` | status == "live" AND launch_date > 30 days ago AND paid_users == 0 AND posted in 3+ communities |
| `churn_above_50pct_90d` | launch_date > 90 days ago AND churn_rate > 0.50 |
| `zero_referrals_90d` | launch_date > 90 days ago AND no organic signups (all signups attributable to your own posts) |
| `costs_above_30pct_revenue_2mo` | last 2 months: costs / revenue > 0.30 |

**When `should_kill` is true:**
1. Set `project.json → status` to `"killed"`, set `killed_date` and `kill_reason`
2. Move folder to `graveyard/killed-NNN-slug/`
3. Create `POST_MORTEM.md` from template
4. Update `data/portfolio.json` (remove from index, increment killed_projects)
5. If paying customers: queue shutdown notice actions (30-day warning, data export, refunds)

## Scale Criteria

Check during monthly operations:

| Signal | Action |
|---|---|
| 50+ paid, < 10% churn | Add top feature request, expand distribution channels |
| 100+ paid | SEO investment, YouTube video, adjacent niches |
| Revenue > $500/mo | Evaluate Stripe migration, business entity, update `data/portfolio.json → budget` |
| Revenue > $1K/mo | Test paid acquisition ($50-100 experiment) |

## Health Indicators

Set in `project.json → health`. Dashboard uses this for display.

| Health | Criteria |
|---|---|
| green | Revenue growing/stable, churn < 10%, no critical bugs, costs < 10% revenue |
| yellow | Revenue flat 2+ months, OR churn 10-20%, OR unresolved bugs, OR costs 10-30% |
| red | Revenue declining, OR churn > 20%, OR critical bug > 1 week, OR costs > 30% |
