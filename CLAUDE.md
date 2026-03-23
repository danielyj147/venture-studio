# CLAUDE.md — Venture Studio

A portfolio of micro-software products. Daniel (operator) makes go/kill decisions and executes queued actions. Claude Code sessions do everything else.

**Single metric: total portfolio net profit per month.**

## How Sessions Work

1. Read this file.
2. Load `data/portfolio.json` for current state. Load `data/queue.json` for pending/resolved actions.
3. Identify session type (Daniel will tell you, or infer).
4. Load ONLY the docs needed (see routing table).
5. Do the work. Update all relevant JSON state and markdown docs when done.
6. End by stating: what was done, what's queued for Daniel, what the next session should do.

## File System

Two kinds of files. Know which is which.

### Machine-Readable (JSON/JSONL — Claude Code reads and writes programmatically)

```
data/
  portfolio.json          ← Studio-level state: budget, totals, project index
  queue.json              ← Action queue: pending/approved/done/rejected items
  engagements.jsonl       ← Append-only log: every distribution post + metrics
ideas/idea-NNN/
  idea.json               ← Scoring, status, metadata, pricing
projects/project-NNN-slug/
  project.json            ← Status, metrics, financials, config
  devlog.jsonl            ← Append-only build log
graveyard/killed-NNN-slug/
  project.json            ← Final state snapshot at time of kill
```

**Rules for JSON files:**
- Read with standard JSON parsing. Write with pretty-print (2-space indent).
- JSONL files: one JSON object per line, append-only. Never rewrite entire file.
- Update `updated_at` timestamp on every write.
- Schemas are defined in `templates/schemas/`.

### Human-Readable (Markdown — humans read for direction and context)

```
CLAUDE.md                         ← You are here. Core direction.
README.md                         ← Public repo documentation.
docs/                             ← Operational playbooks (load per session type)
  DASHBOARD_SPEC.md, HUMAN_FIRST.md, SCORING.md, VALIDATION.md,
  BUILD.md, DISTRIBUTION.md, PAYMENTS.md, OPERATIONS.md
ideas/idea-NNN/
  brief.md                        ← Human-readable idea writeup
  validation.md                   ← Demand research notes, quotes, links
projects/project-NNN-slug/
  PROJECT.md                      ← Human-readable project doc (workflow, scope, decisions)
graveyard/killed-NNN-slug/
  POST_MORTEM.md                  ← Why it died, what was learned
```

### Templates & Schemas

```
templates/
  schemas/                        ← JSON schemas for machine-readable files
    portfolio.json
    queue-item.json
    idea.json
    project.json
    engagement.json
    devlog-entry.json
  brief.md                        ← Idea brief template
  validation.md                   ← Validation notes template
  PROJECT.md                      ← Project doc template
  POST_MORTEM.md                  ← Post-mortem template
```

## Session Routing

| Session Type | Load These Docs | Read/Write These Data Files |
|---|---|---|
| **Dashboard** | `docs/DASHBOARD_SPEC.md` | `data/portfolio.json`, `data/queue.json` |
| **Ideation** | `docs/HUMAN_FIRST.md`, `docs/SCORING.md` | Create `ideas/idea-NNN/` (idea.json + brief.md) |
| **Validation** | `docs/VALIDATION.md`, `docs/DISTRIBUTION.md` | Update `ideas/idea-NNN/idea.json`, write `validation.md`, append `data/queue.json` |
| **Build** | `docs/BUILD.md`, `docs/PAYMENTS.md`, project `PROJECT.md` | Update `project.json`, append `devlog.jsonl` |
| **Distribution** | `docs/DISTRIBUTION.md`, `docs/HUMAN_FIRST.md` | Append `data/queue.json`, append `data/engagements.jsonl` |
| **Operations** | `docs/OPERATIONS.md` | Update `project.json` (metrics), append `data/engagements.jsonl` |
| **Review** | All `project.json` files | Update `data/portfolio.json` |

## Core Philosophy

**Markets:** Small passionate communities that funded competitors ignore. Every product needs pre-existing online spaces where customers seek solutions. If you can't name the URLs, the idea dies.

**Humans:** People buy relief from frustration, a feeling of competence, or identity reinforcement. Read `docs/HUMAN_FIRST.md` before any customer-facing work.

**Money:** Total budget $100. LemonSqueezy for payments (no LLC needed). No runtime AI costs. Gross margin >85%. No spend until validated.

**Building:** Distribution is harder than building. 30% effort on product, 70% on reaching customers.

## Hard Rules

- Max 2 projects in active build.
- No spending pre-validation.
- Every idea scores through `docs/SCORING.md` before validation.
- Kill criteria in `docs/OPERATIONS.md` are automatic.
- Every human action goes through `data/queue.json` with pre-written content.
- Daniel's Reddit account is low-activity. 2-3 week warmup required (see `docs/DISTRIBUTION.md`).

## Anti-Patterns (flag immediately)

- **Planning-as-avoidance:** Speccing unvalidated ideas.
- **Breadth-over-depth:** Starting new projects with existing ones unfinished.
- **Feature creep:** Anything not required for payment.
- **Vanity metrics:** Anything other than revenue.
