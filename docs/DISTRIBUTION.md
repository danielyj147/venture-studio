# Distribution Playbook

## Daniel's Assets

| Platform | Status | Viable Now? |
|---|---|---|
| Reddit | Low activity | NO. 2-3 week warmup. |
| Twitter/X | Active | Indie/tech only. Supplement. |
| Hacker News | Active | One-shot spike. Save for post-launch. |

## Reddit Warmup (Parallel to Ideation)

While Claude generates ideas, Daniel builds Reddit presence in candidate subs.

**Week 1:** 10+ genuine comments in 2-3 target subs. Zero product mentions. Claude queues suggested comments in `data/queue.json` (platform: "reddit", project: "studio"). Daniel personalizes and posts.

**Week 2-3:** Continue. Start sharing experiences and asking about the problem. "Has anyone found a good solution for [problem]?" validates ideas AND builds posting history.

**Ready when:** 15+ comments in sub over 2+ weeks, positive karma from sub, sub rules read.

## Channel Ranking

Tier 1 (free, high intent): Target subreddits, niche forums, Facebook groups.
Tier 2 (one-shot): HN "Show HN", Twitter/X.
Tier 3 (compounds): SEO blog posts, 1-2 YouTube videos.
Not recommended: Paid ads, ProductHunt, cold email.

## How a Post Gets Made

1. Claude session writes 2-3 variants using HUMAN_FIRST.md community post formula
2. Each variant appended to `data/queue.json` as a queue item:
   - `content`: full post text, copy-pasteable
   - `platform`: reddit / hn / forum
   - `url`: exact subreddit or forum URL to post in
   - `why`: context on timing and warmup readiness
   - `estimated_minutes`: usually 3-5
3. Daniel reviews queue, personalizes if needed, posts
4. Daniel marks item `"done"` in queue, fills `result_url` with actual post URL
5. Claude (or Daniel via dashboard) appends engagement entry to `data/engagements.jsonl`:
   ```json
   {"id":"eng-001","project_id":"project-001","action_id":"aq-015","platform":"reddit","post_url":"https://...","subreddit_or_target":"r/landlord","post_date":"2026-04-15","upvotes":0,"comments":0,"clicks":0,"signups":0,"conversions":0,"updated_at":"2026-04-15T12:00:00Z"}
   ```
6. Metrics updated at day 1, 3, 7 (edit the JSONL line or update via dashboard)

## Post Timing

Best: Tuesday-Thursday, 9-11am ET. OK: Monday. Avoid: Friday-Sunday.

## Engagement Tracking

Every post is a line in `data/engagements.jsonl`. Schema: `templates/schemas/engagement.json`.

**Update cadence:** Day 1 (upvotes, comments, survival), Day 3 (clicks, signups), Day 7 (conversions, final snapshot).

**Attribution:** Use UTM params on links:
```
https://product.com?utm_source=reddit&utm_medium=post&utm_campaign=launch-r-landlord
```
Vercel Analytics (free) tracks these.

**Channel effectiveness** (computed in dashboard): For each platform, roll up total posts, clicks, signups, conversions, conversion rate, revenue. Answers: "Where should Daniel spend distribution time?"

## Success Signals

| Signal | Meaning |
|---|---|
| Post stays up 24hr | Mods OK |
| 10+ upvotes | Relevant to community |
| Product questions in comments | Intent signal |
| "How much?" | Strongest buying signal |
| Removed by mod | Wrong sub, bad warmup, too promotional |
