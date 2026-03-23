# Idea Scoring

Score ideas into `ideas/idea-NNN/idea.json` using the schema at `templates/schemas/idea.json`. Write the human narrative in `ideas/idea-NNN/brief.md`.

## Must-Haves (all TRUE or idea is dead)

Stored in `idea.json → scoring.must_haves`. All must be `true`.

- **congregation**: 1-3 online spaces with URLs and subscriber counts
- **repeated_pain**: recurs weekly/monthly/seasonally
- **existing_spend**: customers already pay for something in this domain
- **solo_buildable**: MVP ships in 2 weeks
- **no_runtime_ai**: core product runs on deterministic logic
- **legal_clarity**: no regulatory risk, no ToS-dependent scraping

## Scoring (1-5, minimum total 15/25)

Stored in `idea.json → scoring.scores`. Sum in `scoring.total`.

| Dimension | 1 | 3 | 5 |
|---|---|---|---|
| pain_intensity | Nice-to-have | Public complaints, bad workarounds | Actively searching with intent to pay |
| price_tolerance | Resist $1 | $5-10/mo, some paid tools | $20+/mo, proven spend |
| distribution_ease | No gathering place | 2-3 communities, need warmup | One dominant community, weekly discussion |
| competition_moat | Trivial clone | Domain knowledge needed | Data moat + expertise + switching costs |
| expansion_path | Dead end | 2-3 adjacent niches | Platform potential |

20-25: Strong. Fast-track. | 15-19: Viable. | < 15: Kill.

## Generation Angles

1. Hobbyists who track/calculate/manage manually
2. Non-tech professionals lacking affordable specialized tools
3. Regulated activities requiring record-keeping
4. Communities that outgrew spreadsheets (signal: shared Google Sheets templates)
5. Seasonal pain points
6. Non-trivial calculators

## Honest Check

After scoring: Am I rationalizing? What would stop me?
