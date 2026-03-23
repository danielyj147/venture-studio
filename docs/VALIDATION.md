# Validation Protocol

Entry: idea.json score >= 15, max 3 ideas validating simultaneously.

Update `idea.json → status` to `"validating"` when starting.

## Step 1: Demand Signal Audit (Claude session)

Search target communities. Record findings in `ideas/idea-NNN/validation.md` (human-readable notes, quotes, URLs).

**Pass:** 10+ posts in 12 months, 3+ with significant engagement.
**Fail:** < 5 posts or existing solutions are satisfactory. Set `idea.json → status` to `"killed"`.

## Step 2: Competitive Teardown (Claude session)

Record in `validation.md`. Update `idea.json → market.alternatives` with structured data.

**Key question:** Gap between "free but bad" and "paid but overbuilt"?
**No gap:** Kill.

## Step 3: Fake Door Test (requires Daniel)

Claude builds landing page (static, Vercel free).

Queue 2-3 community posts in `data/queue.json` with full copy-pasteable text (see `templates/schemas/queue-item.json` for fields).

After Daniel posts, create engagement entries by appending to `data/engagements.jsonl` (see `templates/schemas/engagement.json`). Update metrics at day 1, 3, 7.

**Pass:** 30+ emails OR 3+ pre-orders in 7 days.
**Fail:** < 10 emails and 0 pre-orders. Kill.

## Step 4: Gate Decision

| Demand | Fake Door | Action |
|---|---|---|
| Pass | Pass | Set `idea.json → status` to `"promoted"`. Create project in `projects/`. |
| Pass | Fail | Diagnose. One retry allowed. |
| Fail | skip | Set status to `"killed"`. Move to graveyard. |
