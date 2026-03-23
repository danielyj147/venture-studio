# Venture Studio

A solo venture studio OS. Claude Code sessions act as project managers: generating ideas, validating markets, building products, writing distribution copy, and tracking metrics. You make go/kill decisions and execute pre-written, queued actions.

## Structure

```
CLAUDE.md                      Core direction (Claude Code reads every session)
docs/                          Operational playbooks (loaded per session type)
templates/
  schemas/                     JSON schemas for machine-readable state
  *.md                         Markdown templates for human-readable docs
data/                          Machine state: portfolio, queue, engagements (gitignored)
ideas/                         Scored ideas: idea.json + brief.md (gitignored)
projects/                      Active projects: code, metrics, logs (gitignored)
graveyard/                     Killed projects with post-mortems (gitignored)
dashboard/                     Portfolio dashboard (Next.js + Supabase)
```

### Machine vs Human files

| File type | Format | Who reads it | Examples |
|---|---|---|---|
| State & metrics | JSON | Claude Code (programmatic R/W) | idea.json, project.json, portfolio.json, queue.json |
| Event logs | JSONL (append-only) | Claude Code + dashboard | engagements.jsonl, devlog.jsonl |
| Direction & context | Markdown | Humans + Claude (read-only) | CLAUDE.md, docs/*.md, brief.md, PROJECT.md |
| Schemas | JSON | Claude Code (reference) | templates/schemas/*.json |

## Setup

```bash
# Clone and initialize private state files
cp data/portfolio.example.json data/portfolio.json
cp data/queue.example.json data/queue.json
touch data/engagements.jsonl

# First session: build the dashboard
# Open Claude Code and say: "This is a Dashboard session. Read CLAUDE.md."

# Second session: generate ideas
# "Ideation session. Generate 10 ideas."

# Then: validate → build → launch → operate. Repeat.
```

## Session Types

| Type | Claude Code loads | Output |
|---|---|---|
| Dashboard | DASHBOARD_SPEC.md | Dashboard app in dashboard/ |
| Ideation | HUMAN_FIRST.md, SCORING.md | ideas/idea-NNN/ (idea.json + brief.md) |
| Validation | VALIDATION.md, DISTRIBUTION.md | Updated idea.json, validation.md, queue items |
| Build | BUILD.md, PAYMENTS.md, PROJECT.md | Product code, devlog.jsonl entries |
| Distribution | DISTRIBUTION.md, HUMAN_FIRST.md | Queue items, engagement entries |
| Operations | OPERATIONS.md | Updated project.json metrics, kill/scale checks |
| Review | All project.json files | Updated portfolio.json |

## Principles

- Build for small passionate communities that funded competitors ignore.
- People buy relief, identity, and safety. Not software.
- Distribution is harder than building. 70% effort on reaching customers.
- Budget under $100. LemonSqueezy for payments. Free tier hosting.
- Kill fast. Most ideas die. That's the system working.
