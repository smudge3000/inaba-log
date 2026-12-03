# Inaba Log — Monthly Research Closure Workflow

**Authority:** This document governs future month-by-month calendar research and supersedes older handoff instructions that imply reopening April/May or advancing after partial category passes.

## Permanent player-facing walkthrough quality gate — adopted 2026-12-03

The [Player-Facing Walkthrough Completeness Standard](PLAYER_FACING_WALKTHROUGH_STANDARD.md) applies to June 2011 onward and supplements, rather than replaces, the 13-category research closure gate.

A month can be research-closed while still needing better player-facing coverage or presentation. For each month, distinguish:
- research/data readiness (are the facts, answers, prerequisites, locations, steps, rewards and evidence actually recorded?);
- presentation readiness (does the UI surface important information at the right time and priority?).

The daily view should prioritize critical missables/deadlines, exact answers and actions, preparation, best use of time, useful extras, then expandable reference detail. Required domains include story dialogue answers, Social Link rank answers, Marie poem/mini-event triggers, full quest lifecycle, evidence-backed Persona/skill recommendations and practical daily logistics.

**Closed-month rule:** June and July remain closed for their original research audits. Conduct a retrospective walkthrough-readiness audit without reopening their month closure records or changing central coverage aggregates. Identify ready, buried, partial and missing information. Any factual correction must be a separate, narrowly scoped, evidence-backed follow-up; do not silently rewrite closure status.

**Future-month rule:** August and every later monthly research batch must satisfy both the existing evidence-based closure gate and a player-facing readiness review. Research gaps must be recorded as gaps, not papered over with UI changes. Preserve the seven-day spoiler boundary and metadata-only optional hangout policy.

## User's current playthrough boundary

- **April 2011 and May 2011 are strictly deferred.** The user has completed gameplay for both months and does not want research time spent on them right now.
- Do not reopen, audit, reconcile, expand, or otherwise work on April or May unless the user explicitly asks.
- Preserve every existing April/May research record, conflict, source note, status and aggregate. "Skip" means no new work, not delete or mark the research complete.
- June and July 2011 have passed their monthly closure gates. Resume chronological research at **August 2011**. April and May remain strictly deferred.

## Current monthly position — 2026-12-03

- April and May are strictly skipped by user request; do not research or alter them.
- June closure passed at 390/390 cells; do not reopen.
- July closure passed at 403/403 cells with zero applicable `not_researched` cells; see `data/july-13-category-month-closure-audit.js`.
- August is the next eligible month. Do not begin August in a July closure chat.

## One-month-per-chat completion rule

A research chat is expected to close one month, not merely make incremental progress and hand the same month back repeatedly. Before starting, inspect the current branch, all governing docs, existing month data, audits, sources and prior work. Build one consolidated remaining-gap checklist, then work through the whole checklist in the same chat.

Do not move to a later month until the current month meets the closure gate below. Do not spend a later chat redoing already completed categories; make targeted follow-ups only if new material evidence or a concrete defect is discovered.

## Monthly closure gate

A month is **closed for current research purposes** only when all applicable date/category cells have been reviewed and:

1. Every one of the 13 categories has an explicit, date-scoped classification for every applicable date.
2. No applicable cell remains `not_researched`.
3. Positive candidates have been checked against the best available sources; source limitations, selected-route scope, platform differences and inaccessible references are recorded.
4. No-entry findings are explicitly source-scoped and supported; omissions or blank walkthrough entries are never treated as proof of universal absence.
5. Conditional and save-dependent opportunities have their prerequisites and state distinctions recorded.
6. Source conflicts have been investigated as far as practical in the session. Any irreducible conflict is documented with competing claims, source/platform provenance, confidence and a clear reason it cannot be resolved. A documented unresolved conflict does not require endless repetition.
7. Related monthly cross-checks are complete: date-specific walkthrough references, ordinary Social Link candidate/route comparison, invitations (trigger/receipt/acceptance/availability kept separate), optional hangouts/outings, study, job shifts, classroom/cooking, books/shops/items, fusion forecasts and missables/deadlines, as applicable.
8. Existing research is reused; no records or source history are discarded, and aggregate totals are recalculated only from defensible row-level changes.
9. Documentation and regression tests are updated. The exact final branch head and exact-head CI result are verified before reporting success.
10. A month-closure record states the month, applicable date/cell denominator, category results, remaining documented limitations, changed files, commit and test result.

Use a practical stopping rule: exhaust reasonable independent sources and direct evidence avenues in the current session. If a source is inaccessible or the game state/platform cannot be directly observed, document the limitation and close the research task as **closed with evidence limitation**, rather than leaving a vague task that causes the same month to be reopened indefinitely. Never falsely label the underlying game fact verified.

## Required session sequence

1. Re-fetch the branch head and latest Actions run. Confirm the correct research branch.
2. Read `README.md`, `ROADMAP.md`, `SOURCES.md`, `AI_WORKING_README.md`, `FULL_GAME_RESEARCH_DATABASE.md`, `REPOSITORY_COVERAGE_AUDIT.md`, this workflow, and the current month’s data/audit files.
3. Respect the skip boundary: April and May are out of scope unless explicitly reauthorized.
4. Work on the earliest not-yet-closed month, currently August 2011. June and July are closed; do not reopen them. Inspect all 13 categories and all applicable dates, not just the category that prompted the last handoff.
5. Reconcile the entire month's outstanding list in one consolidated pass. Keep gameplay spoilers out of hangout descriptions; hangout research is metadata-only.
6. Update canonical data and source ledger without duplicating existing facts. Preserve target platform as North American Nintendo Switch; label Vita/XBSX/PS4/PC/guidebook material as supplementary.
7. Update the month audit, closure record, README/roadmap/working handoff as appropriate. Do not inflate or alter aggregate counts without row-level support.
8. Run or await the smoke workflow, then verify it passed on the exact final commit. Report the exact SHA and run URL.
9. Only after the closure gate passes, identify the next month. Current sequence: **August → September → October → November**. June and July are closed; December 2011–March 2012 remain closed unless new evidence justifies reopening.
10. End the chat with a fresh copy-ready continuation prompt that starts with the next eligible month and explicitly carries forward the April/May skip and one-month closure rule.

## Scope and safety constraints

- Target North American Nintendo Switch Golden. Other platforms are supplementary and must be labelled.
- Never reveal optional hangout scene content, dialogue, actions or narrative outcomes. Record only metadata such as dates, candidates, prerequisites, rank conditions, sequence, invitation stages, provenance and conflicts.
- Preserve the seven-day future spoiler boundary in player-facing guidance.
- Do not change the user's save, localStorage/save schema, app implementation, or broad integrations during research-only work.
- Do not merge, deploy, alter PR #87, or use Netlify without explicit authorization.
- Every substantial Inaba Log update starts with a plain-English TL;DR and ends with a fresh next-chat continuation prompt.
