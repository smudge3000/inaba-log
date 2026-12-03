# Inaba Log — Player-Facing Walkthrough Readiness Audit

**Audit date:** 2026-12-03  
**Branch:** `research/full-game-database-foundation`  
**Baseline reviewed:** `39a91c3e80ef5d2daf5c213450153d5183245fc5`  
**UI implementation reviewed:** daily walkthrough priority update in this branch  
**Scope:** Existing June-onward data owners and current player-facing consumers. This is a walkthrough-readiness assessment, not a reopening of monthly research closure audits.

## Executive finding

The repository already contains meaningful walkthrough material, but it is not yet a complete, fully actionable day-by-day walkthrough. The largest issue is a mixture of partial underlying research and information that was technically present but buried in the daily view.

The daily view previously placed exact school/cooking answers, accepted quest deadlines, and date-specific milestones inside one collapsed “Answers, books, quests and deadlines” section. Missables were also collapsed. The UI update now surfaces critical reminders and accepted quest deadlines within the next seven days, followed by today's exact school/cooking answers, before the event and optional-reference sections. Books, study opportunities, invitations, jobs, fusion forecast, source confidence and coverage details remain available in expandable sections.

This improves presentation; it does not resolve the data gaps below.

## Readiness classifications

| Information type | Classification | Evidence and remaining work |
|---|---|---|
| Story conversations and exact choices | **Partial** | Date-specific event notes and some explicit choices exist, including the June 17 campout's stat-gated responses. There is no complete canonical catalogue of story prompts, all options, best answers and effects for June onward. |
| Social Link rank-up answers | **Partial** | `data/social-progression.js` contains 23 progression records, including 20 dialogue records, across a subset of characters, Arcana, ranks and club branches. The UI supports next-rank filtering, stat gates, CP values and matching-Arcana multiplier context. This is not full character/rank coverage; unrecorded ranks must not be presented as having no answers. |
| Marie poems, Velvet Room interactions and dated mini-events | **Partial** | June/July datebooks distinguish Marie's outdoor meeting candidates from Aeon progression and note poem/Velvet Room interactions, including a July 3 poem reference. A complete dated event model with exact trigger, first-visit/fixed-date distinction, prerequisites and recoverability is not established. Keep all optional meeting/hangout content metadata-only. |
| Quest lifecycle | **Partial** | The canonical quest owner contains 69 quest records with unlock date, NPC/location, objective, reward, prerequisite quest IDs, access flags and some deadlines. Some individual audit notes document item sources and multi-stage conditions. The core quest record does not consistently provide every acquisition location, intermediate step, branch, hand-in condition and last-safe date. |
| Persona and skill preparation | **Partial** | Persona profiles, skills, fusion recipes, enemy references and generic curated skill/persona guidance exist. Current preparation is not a complete, evidence-backed recommendation set tied to each mandatory encounter, available acquisition route and the player's confirmed roster. Do not infer inventory or roster. |
| Classroom, cooking, study and daily activities | **Partial overall; indexed answers are ready when present** | The canonical answer set contains 118 records: 51 classroom, 42 exam, 23 cooking and 2 homework entries. June has eight dated classroom/cooking records; July has 17 answer records across classroom, cooking and exams. June and July each have a full datebook record for every calendar date, with weather, time restrictions, event notes and candidate activity lists. These records do not mean every day has a positive answer or every activity is fully researched. |
| Jobs, invitations and outings | **Partial** | June/July datebooks contain daytime/nighttime Social Link candidates, phone invitations, day-off invitations, optional outings, study activities and job-shift candidates. Conditions and route alternatives are retained, but candidates are not guarantees; some dates, route gates and source conflicts remain unresolved. |
| Books, shops, prices and TV Shopping | **Partial** | The app has a 32-book catalogue with dates, prices and some quest/event acquisition notes. Datebook interactions contain selected stock and TV Shopping details. Month audits explicitly retain unverified or disputed shop-stock dates and incomplete item-level inventory. |
| Missables, deadlines and preparation reminders | **Partial** | The app has a milestone list, datebook missable arrays, quest deadlines and save-dependent rescue reminders. These cover important known cases but are not a demonstrated exhaustive audit of every permanent reward, last-safe completion date, invitation prerequisite or missable item across the whole game. |
| Fusion Forecast and daily reference | **Partial** | Forecast entries and datebook references exist, but June 27 retains a Jester/Hunger conflict; July 1 remains indexed/unverified and July 18 retains a terminology conflict. Other useful daily logistics are not consistently complete across all months. |

### Canonical ownership and UI consumers

- `data/daily-life.js`: quest records, school/cooking/exam/homework answers and legacy daily summaries.
- `data/june-calendar.js`, `data/july-calendar.js`: date-specific calendar and daily-life records, candidate schedules, invitations, event notes, forecasts and missables.
- `data/august-september-calendar.js`, `data/october-november-calendar.js`, `data/late-calendar.js` and related research files: later datebook data; their presence is not evidence that the August monthly research closure has been completed.
- `data/social-progression.js` with `app/social-progression.js`: rank-answer and progression references.
- `data/persona-index.js`, `data/persona-skills.js`, `data/persona-fusion.js`, `data/bathhouse.js`: Persona, skill, fusion and dungeon reference data.
- `app/strategist.js`, `app/social-plan.js`, `app/coverage.js` and `index.html`: briefing, progression guidance, coverage reporting and daily/calendar/reference UI.

Reuse these owners. Do not create duplicate catalogues to make a UI panel easier to render.

## UI readiness before and after this update

| Priority layer | Before | After this update |
|---|---|---|
| Critical missables and deadlines | Date-specific suggested checks were visible, but missables and deadline details were mostly collapsed or elsewhere in the app. | Datebook missables are visible as critical reminders. Milestones within the next seven in-game days and accepted/collected quest deadlines within that window are surfaced in a “Do not miss” section. |
| Today's exact answers/actions | School/cooking answers were nested inside a collapsed combined reference section, despite existing answer records. | Today's exact school/cooking answer cards are visible in the datebook before expandable reference sections. Existing fixed event notes and one-time action details remain visible. |
| Preparation | Existing Preparation, Persona, Skills and enemy references are separate destinations; daily actionable preparation remains incomplete. | No unsupported encounter recommendations were invented. Continue to improve contextual links only when source-backed data is available. |
| Best use of today's time | Afternoon/evening planning panels and candidate lists already existed. | Preserved. Candidate status remains conditional and save-dependent. |
| Useful extras | Invitations, study, jobs, books and Fusion Forecast were largely expandable. | Preserved as expandable material; books are explicitly grouped as a useful extra. |
| Expandable reference | Source confidence and coverage details already existed. | Preserved. Full quest, Persona, enemy, inventory and source references remain in their existing pages. |

## Safeguards

- The seven-day future-detail boundary remains based on the tracked save date. Upcoming critical reminders are filtered through the same boundary.
- The daily view does not mark a quest accepted, a book owned, a job accepted, an outing available, or an activity completed.
- Quest deadline reminders are personalized only to quests marked Accepted or Collected in the user's save.
- Optional hangouts and outings remain metadata-only. No dialogue, scene descriptions, character reactions, actions or narrative outcomes are surfaced.
- Character-specific identity and encounter gates continue to use the existing confirmation safeguards.
- The localStorage key and save schema are unchanged.
- April and May are outside this audit and remain untouched.
- June and July closure records and aggregate research classifications remain unchanged. This audit does not reopen either month.
- August research has not been started or closed by this UI task. Existing later-month datebook data is not a substitute for the monthly closure workflow.
- PR #87 remains separate and untouched. No merge or deployment was performed.

## Remaining research backlog

1. Build a source-backed story-choice catalogue with exact prompts, options, best answers and known effects.
2. Expand Social Link dialogue coverage to every relevant character/rank/branch, recording gaps as unknown rather than silently omitting them.
3. Reconcile Marie poem/Velvet Room dates and trigger stages separately from outdoor Aeon meeting candidates.
4. Expand quest records into complete acquisition-to-hand-in lifecycles where sources support each step.
5. Tie mandatory encounter preparation to explicit encounter confirmation, documented enemy mechanics and feasible Persona/skill acquisition.
6. Reconcile dated book, shop and TV Shopping inventory/prices and preserve unresolved source/platform differences.
7. Complete the missable/reward/deadline sweep and daily logistics review without treating source omissions as verified no-entry.
8. Continue the player-facing readiness gate for each future month only after its research data has been reconciled and closed.

## Verification note

The implementation is accompanied by smoke assertions for the June 8 exact classroom answer appearing before expandable reference sections and the July 15 invitation reminder appearing within the seven-day critical window. Final verification must be reported against the exact final commit and its matching GitHub Actions run.
