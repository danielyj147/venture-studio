# Dashboard Specification

The studio's command center. Claude Code builds it in `dashboard/`. Internal tool, not a product.

## Architecture

Two data layers that stay in sync:

```
JSON files (data/, ideas/, projects/)     Supabase (dashboard database)
  ↑ Claude Code reads/writes                ↑ Dashboard web UI reads/writes
  |                                          |
  └──────── vs sync ─────────────────────────┘
            (CLI pushes JSON → Supabase)
```

- **JSON files** are the source of truth for Claude Code sessions. Schemas in `templates/schemas/`.
- **Supabase** is the source of truth for the dashboard web UI.
- **`vs sync`** CLI script reads all JSON files and upserts to Supabase. Run after Claude Code sessions.
- Dashboard can also write to Supabase directly (e.g. inline metric edits). These can be exported back to JSON via `vs export`.

## Tech Stack

- Next.js (App Router), Tailwind, shadcn/ui
- Supabase (database only, no auth — single-user internal tool)
- Deploy on Vercel free tier
- CLI companion: Node.js script in `dashboard/cli/`

## Design

Dense, information-first. Linear/Vercel aesthetic. Dark theme.

- Background: #09090B. Borders: #1E1E2E. 
- Green: #10B981 (revenue). Red: #EF4444 (costs/kills). Amber: #F59E0B (warnings). Blue: #3B82F6 (building).
- Monospace for all numbers. System sans for labels.
- Desktop-optimized. Functional on mobile, not designed for it.

## Supabase Schema

```sql
create table projects (
  id text primary key,
  name text not null,
  slug text,
  description text,
  status text not null default 'idea',
  health text default 'green',
  score integer,
  mrr numeric default 0,
  costs numeric default 0,
  paid_users integer default 0,
  free_users integer default 0,
  price_point text,
  congregation text,
  next_action text,
  killed_date date,
  kill_reason text,
  data jsonb,  -- full project.json stored as JSONB for flexible querying
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table queue (
  id text primary key,
  project text,
  title text not null,
  what text,
  content text,
  platform text,
  url text,
  why text,
  priority text default 'medium',
  estimated_minutes integer default 5,
  status text default 'pending',
  resolved_at timestamptz,
  rejection_reason text,
  result_url text,
  created_at timestamptz default now()
);

create table engagements (
  id text primary key,
  project_id text references projects(id),
  action_id text,
  platform text not null,
  post_url text,
  subreddit_or_target text,
  post_date date not null,
  impressions integer default 0,
  upvotes integer default 0,
  comments integer default 0,
  clicks integer default 0,
  signups integer default 0,
  conversions integer default 0,
  revenue_attributed numeric default 0,
  notes text,
  updated_at timestamptz default now()
);

create table snapshots (
  id uuid primary key default gen_random_uuid(),
  project_id text references projects(id),
  month date not null,
  mrr numeric,
  costs numeric,
  paid_users integer,
  free_users integer,
  churn_count integer default 0,
  new_signups integer default 0,
  unique (project_id, month)
);

create table budget (
  id integer primary key default 1,
  total numeric default 100,
  spent numeric default 0,
  updated_at timestamptz default now()
);
```

## Pages

### 1. Overview (/)

Top metric cards: MRR, Costs, Profit, Paying Users, Active Projects, Budget Left, Pending Actions (clickable → /queue).

Alerts (only when triggered): projects hitting kill criteria, HIGH priority queue items, RED health, stale validations (>14d), live projects with zero revenue (>30d).

Projects table: health dot, name + description, status pill, score, MRR, costs, profit, users (paid/free), last updated. Sorted by MRR desc. Row click → /project/[id].

Engagement summary (last 7d): posts made, total engagement, clicks, signups, conversions. Best post this week.

### 2. Project Detail (/project/[id])

Header: name, status, health, score, dates.
Metric row: MRR, costs, profit, paid, free, conversion rate.

Tabs:
- **Status**: sprint objective, tasks, blockers, next actions (read from project.json sprint field)
- **Financials**: monthly table, unit economics, MRR trend chart (from snapshots)
- **Engagement**: all posts for this project, per-post metrics, channel breakdown, trend chart
- **Settings**: edit project fields, kill/archive

### 3. Queue (/queue)

Pending section (prominent): each item shows title, project, priority badge, minutes, platform. Expand to see pre-written content (monospace block), URL, context. Buttons: Approve, Done, Reject.

Done and Rejected sections: collapsed by default.

### 4. Engagement (/engagement)

Summary: total posts, clicks, signups, conversions, click→signup rate, signup→paid rate.

Channel breakdown table: platform rows, columns for post count, impressions, clicks, signups, conversions, conversion rate, revenue.

Recent posts feed: reverse chronological, inline-editable metrics (click number, type, tab, auto-save).

### 5. Pipeline (/pipeline)

Kanban: Idea → Validating → Building → Live → Maintenance. Cards show name, score/MRR, health dot. Click → project detail. Graveyard collapsed at bottom.

## CLI Companion (dashboard/cli/)

```bash
# Sync JSON files → Supabase
./vs sync

# Sync specific project
./vs sync --project project-001-landlord-tracker

# Export Supabase → JSON (after dashboard edits)
./vs export

# Quick status
./vs status

# Update project metrics from CLI (writes to both JSON and Supabase)
./vs update project-001 --mrr 120 --paid-users 4

# Add engagement entry
./vs engage project-001 --platform reddit --url "https://..." --upvotes 45 --comments 12
```

## Build Order

1. Supabase project setup (tables, no RLS needed)
2. Next.js scaffold + Tailwind + shadcn/ui
3. CLI sync script (JSON → Supabase)
4. Overview page
5. Queue page
6. Project Detail page
7. Engagement page
8. Pipeline page
9. CLI update/engage commands

## Not Building

- Auth (single user)
- Tests (internal tool)
- Dark/light toggle (dark only)
- Push notifications
- Mobile optimization beyond "not broken"
