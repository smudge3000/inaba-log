# Inaba Log — Monthly Research Closure Workflow

**Authority:** This document governs future month-by-month calendar research and supersedes older handoff instructions that imply reopening April/May or advancing after partial category passes.

## Superseding current checkpoint — November closed; December Phase 2 active (2026-12-04)

This checkpoint supersedes all older statements below that November is OPEN or December is BLOCKED. November 2011 is CLOSED with documented evidence limits: 390/390 date/category classifications, central coverage reconciliation, player-facing readiness PASS, and exact-head Actions run #2160 passed 1,055/1,055 on commit `c6c94301059b49b75df7f96947cf35d19094d29f`. The closure record is `data/november-13-category-month-closure-audit.js`.

December 2011 Phase 1 is READY FOR HANDOFF. The user authorized Phase 2 on 2026-12-04. Reuse the existing registered English-language guide websites only; do not discover new guides or use videos/creator playthroughs. Convert the 403-row source-scope baseline into formal classifications for 351 route-inclusive cells, retaining 52 fixed skips as not applicable. Then reconcile central coverage, complete the separate player-facing readiness gate, make only evidence-supported UI changes if needed, add regression tests and verify exact-head Actions. December remains OPEN until both formal monthly closure and player-facing readiness pass. Preserve source/platform conflicts, metadata-only optional activities and the seven-day spoiler boundary.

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
- June and July 2011 have passed their monthly closure gates; August's closure and separate readiness gate are complete; September is closed at 390/390 with readiness PASS; October is formally closed at 403/403 with central coverage reconciliation and readiness PASS. November 2011 is the active Phase 2 implementation/verification month. Its 390 date/category classifications now reconcile to the central grid, and selected-route job examples are surfaced as conditional Daily Plan candidates. The separate player-facing readiness gate and exact-head passing smoke run remain open. December is BLOCKED until all November gates pass. April and May remain strictly deferred.

## Current monthly position — 2026-12-03

- April and May are strictly skipped by user request; do not research or alter them.
- June and July remain closed; August's research closure and separate player-facing readiness gate are complete; September is closed at 390/390 with readiness PASS; October is formally closed at 403/403 with central coverage reconciliation and readiness PASS.
- November 2011 is closed with all documented gates passed. December 2011 Phase 1 is active and remains OPEN pending its own evidence review and later closure gates.
- The November source-scope review and subsequent source follow-ups are evidence inputs only. Formal 390-row date/category classification, central coverage reconciliation and the separate player-facing readiness gate remain pending.
- The active work phase is research/documentation only. Do not begin implementation or smoke testing until the user explicitly authorizes the transition.

## Research-first phase separation — current user direction (2026-12-03)

The user's current workflow supersedes the older instruction below that expected a month to be fully closed in one chat and bundled research, implementation and testing together.

### Phase 1: research and evidence reconciliation

- Continue one month at a time, using existing records and completed checks. Research may span multiple chats; do not force premature closure just to finish within one conversation.
- Build and work through a consolidated evidence-gap list. Compare independent sources, inspect datebook/candidate rosters, resolve or explicitly preserve conflicts, and record source platform, version, date, access limitations, route assumptions and confidence.
- Update documentation and source registers as findings accumulate. Documentation-only commits and pushes are allowed when the user asks for repository updates or has authorized them.
- Do **not** edit application code, canonical datebook/gameplay records, formal coverage classifications, central coverage aggregates, UI, tests, or save/localStorage structures during this phase.
- Do **not** run smoke tests during this phase. A documentation push can trigger Actions automatically; report any resulting run accurately, but do not rerun or repair tests until the implementation phase.
- End a research session with the remaining evidence gaps, unresolved conflicts, what is now sufficiently researched, and a concise continuation prompt. Keep the month open unless the formal closure requirements later pass.

### Phase 2: implementation and verification

- Begin only after the research phase has been reconciled and the user explicitly authorizes the transition.
- Then update canonical data owners and date/category classifications only where evidence supports the change; reconcile the central coverage grid; complete the player-facing readiness audit and any approved UI work; update regression tests; and run the required smoke checks.
- Keep research/documentation commits distinct from implementation/test commits where practical.
- Verify the exact final branch head and its matching Actions result before reporting a technical or monthly closure.

A completed source review or a documentation checkpoint is not itself a formal month closure. November is closed; December remains open until both the formal monthly research gate and separate player-facing readiness gate pass.

## One-month-per-chat completion rule

Work on one month at a time, but do not require research, implementation and closure to happen in one chat. The research phase may continue across multiple sessions. At each handoff, preserve the consolidated remaining-gap checklist and continue from the latest evidence.

Do not move to a later month until the current month meets the closure gate below. Do not repeat completed source checks; make targeted follow-ups only when new material evidence or a concrete defect is discovered. Keep research/documentation separate from implementation and testing as described above.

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

1. Fetch the actual current branch head and latest Actions result. If the latest run failed, inspect the failure and record it accurately. Do not rerun it during the research phase.
2. Read the four required files in the order defined by `AI_WORKING_README.md`, then read any additional governing standards and current-month audit/data files.
3. Respect all protected month boundaries. For the current checkpoint, December Phase 1 is active; November is closed; April/May remain skipped and June–October remain closed.
4. Continue evidence gathering and source reconciliation for November only. Reuse completed checks and keep optional activities metadata-only.
5. Update source provenance and project-status documentation as findings change. Do not edit canonical gameplay data or coverage classifications during Phase 1.
6. Historical November/December instructions above are superseded. Current work is December Phase 2 under the latest checkpoint.
7. Only after the user explicitly authorizes Phase 2 may canonical data, formal classifications, central coverage, UI, tests or save structures be changed as appropriate.
8. During Phase 2, complete the formal monthly gate and separate player-facing readiness gate, update regression coverage, run smoke tests and verify the exact final head's Actions result.
9. End every substantial update with a fresh, concise continuation prompt that carries forward the current phase and essential restrictions.

## Scope and safety constraints

- Target North American Nintendo Switch Golden. Other platforms are supplementary and must be labelled.
- Never reveal optional hangout scene content, dialogue, actions or narrative outcomes. Record only metadata such as dates, candidates, prerequisites, rank conditions, sequence, invitation stages, provenance and conflicts.
- Preserve the seven-day future spoiler boundary in player-facing guidance.
- Do not change the user's save, localStorage/save schema, app implementation, or broad integrations during research-only work.
- Do not merge, deploy, alter PR #87, or use Netlify without explicit authorization.
- Every substantial Inaba Log update starts with a plain-English TL;DR and ends with a fresh next-chat continuation prompt.
