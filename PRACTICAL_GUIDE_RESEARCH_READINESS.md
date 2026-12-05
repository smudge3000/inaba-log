## New user-authorized practical research task — item acquisition

A separate item/equipment acquisition audit is now active by explicit user direction. It does not reopen December or any closed month. The initial repository inventory is documented in [ITEM_ACQUISITION_RESEARCH_AUDIT.md](ITEM_ACQUISITION_RESEARCH_AUDIT.md): 69 quest records and 43 supplemental guidance entries already exist, but item and equipment facts remain distributed across quest text, enemy references, shop notes and the application. There is no complete connected item/equipment catalogue. The next task is a quest-item dependency crosswalk using existing evidence, followed by a targeted review of registered shop/equipment sources. This is research/documentation only; no canonical data, application/UI, tests or save structures are authorized.

# Practical Guide Research Readiness Audit — 2026-12-05

## Plain-English status

Inaba Log has completed its current December research closure and the broad 69-quest review, but neither should be described as independently verified on North American Nintendo Switch. The remaining work is now specific and documented rather than an unbounded search.

The active tracked research workstream is the 226-form Persona database. Its profile records exist, but none currently meets the project's full acceptance standard. Quest evidence is reconciled across the approved source pool, but named source conflicts remain. December is closed with limitations; this audit does not reopen its formal closure.

This is a documentation/research audit only. It does not change canonical gameplay data, date/category classifications, coverage aggregates, application code, UI, tests, save structures, PRs, merges or deployments.

## Verified repository checkpoint

- Repository: https://github.com/smudge3000/p0gger0n1
- Branch: `research/full-game-database-foundation`
- Audited HEAD: `d5bed701c43631418bbc13ab6a38fc7a2089f04a`
- Matching automatic Actions run: [#2564](https://github.com/smudge3000/p0gger0n1/actions/runs/47536688910), run ID `47536688910`
- Run result: failed in the `Run smoke tests` step. This research pass did not rerun or repair it. The existing protected documentation-contract assertion must not be edited merely to turn the run green.
- No PR #87 changes, merge or deployment were made.

## December 2011 — closed with documented limitations

The December 4 closure remains authoritative:

- 351/351 applicable date/category rows classified; zero `not_researched`.
- 52 fixed calendar skips remain separately not applicable.
- December classifications: 27 indexed/unverified, 218 source-scoped verified-no-entry, 58 conditional, 1 source conflict, 2 save-dependent and 45 source-cross-checked.
- Central coverage: 3,978 entries across 306 reachable dates. The closure record reports 471 not researched, 825 indexed/unverified, 1,840 source-scoped verified-no-entry, 350 conditional, 89 source conflicts, 20 save-dependent and 383 source-cross-checked.

The separate player-facing content-readiness gate passed **with documented limitations**. This is not proof that every game fact was independently verified on Switch.

### Practical limitations still recorded

1. Exhaustive date-specific NPC and activity rosters are not established for every date and time slot.
2. A complete story-choice walkthrough is not established. Do not fill this gap with plot detail or violate the first-playthrough spoiler boundary.
3. Date-specific ordinary shop inventory snapshots are incomplete. Source-scoped absence from Tanaka/book indices does not establish that ordinary shops are closed or empty.
4. Claim-level comparison against the accepted IGN day pages remains blocked where the exact pages are inaccessible. An access failure is not evidence of source silence.
5. Date-specific Social Link candidate lists remain route/source-specific rather than exhaustive. The Neoseeker December 8–22 lists are indexed-only; the December 17 night list is partly corroborated and December 21 night matches the registered calendar, but neither proves an exhaustive roster.
6. The Neoseeker Q56 December 8 and Q60–64 December 12 mentions conflict with directly inspected guides that place those requests in November/January. Keep them as source-specific outliers, not first-availability corrections.
7. The December 22 recommended clear target, December 23/24 transition disagreement, December 24 absolute deadline, Marie-before-clear condition and Pub Dishwasher stat-gate disagreement must remain distinct and caveated.
8. The December quest-lifecycle limitation has been narrowed by the subsequent 69-quest research and practical-guidance work, but unresolved quest claims and incomplete direct-platform evidence remain. See the quest section below.

**Disposition:** December stays closed with its documented limitations. This audit does not change the formal classifications, central aggregates or closure result. The next stage for December is not another blanket month audit; it is only a claim-specific evidence follow-up if an already-approved source becomes newly accessible or reproducible Switch evidence is supplied.

## Quest reference — 69 IDs reviewed, evidence not universally settled

The repository contains all 69 core quest records. The quest audit reviewed all 69 against the approved English-language references and records the claim-level disagreements.

The current `questPracticalGuidance` object contains supplemental guidance for 43 quests. The 26 without a separate supplemental object are:

`1, 3–6, 16–20, 23–24, 26–31, 36, 38–39, 42–43, 48–50`.

**Important interpretation:** these 26 are not automatically missing from the Quest Journal. Their core records already contain the date, giver, objective, reward and prerequisite fields where applicable; many objectives themselves specify the requested item, enemy, dungeon/floor, answer or trade route. The full RPG Site quest guide, already registered in `SOURCES.md`, was directly rechecked for this sufficiency review. Its practical entries support the basic routes for these baseline-only records, including the quiz answers, TV-world table location, early enemy drops, Peach Seed chest source, Okina tissue-distribution requirement, cat location, twin hand-offs, gardening route, item exchanges and later dungeon drops.

A separate supplement is therefore not required merely to make the count 69/69. The remaining concern is **claim quality and source disagreement**, not the existence of 26 empty quest records.

### Targeted practical caveats to preserve

- Q31's main objective contains the multi-step weapon/trade/costume hand-in route. The source notes also preserve the additional Iai Katana unlock-material route and the disputed Cleaning Uniform availability/job gate; do not flatten these into a guaranteed single purchase route.
- Q39's exact drop-floor description differs between the core record and the RPG Site guide; keep the floor claim source-scoped.
- For other drop quests, retain the source-specific floor bands already listed in `QUEST_RESEARCH_AUDIT.md`; do not turn overlapping bands into a fabricated exact floor.
- Q47 must be completed and handed in before accepting Q51, because the reported Power Castle drops cannot be farmed simultaneously.
- Keep requested items, intermediate exchange items and final rewards separate.
- Keep acceptance windows, recommended completion targets and confirmed hard deadlines separate.

### Remaining quest evidence gaps

The quest audit's named reward, prerequisite, date, quantity, answer-wording and floor conflicts remain open where the existing evidence does not settle them. The most material examples are Q21/Q22, Q33/Q34/Q35, Q41, Q44–47, Q51–52, Q55–60 and Q68–69. The detailed competing claims and source provenance remain in `QUEST_RESEARCH_AUDIT.md` and `SOURCES.md`.

**Disposition:** all 69 IDs have been reviewed and the practical baseline is present. The quest research is evidence-reconciled for the current source pass, not fully accepted or directly Switch-verified. Do not mark every disputed field verified simply because a working value is shown.

## Persona database — active incomplete research workstream

- Scope: 205 standalone Golden records plus 21 party evolution forms = 226 individual forms.
- Profile-level research records: 226/226.
- Full acceptance: 0/226.
- This is not a missing-roster problem. The profile records exist; required evidence and conflicts remain.

Shared blockers include:
- No complete P4G individual-skill inheritance exception list; the available matrix is category-level, and its Ailment row is absent.
- Exact encounter floors, Shuffle Time floors, rates and guaranteed acquisition conditions remain incomplete for dungeon-listed profiles.
- Skill Card donor/price data is not a complete first-acquisition audit.
- No direct North American Switch capture has been established.
- Party `statsm` has no supported decoder in the pinned importer/model.
- Kamui's Ice null-versus-drain claim remains disputed.
- Named profile-level affinity, skill-effect, acquisition and fusion-count disagreements remain recorded in section 80 of `PERSONA_DATABASE_RESEARCH.md`.

The final shared-gap audit and final individual-profile acceptance pass are complete. Do not repeat them, regenerate the 8,178 completed normal-fusion pairs, or search broadly. The next Persona action is only a named-claim follow-up if an already-approved source becomes newly accessible, a concrete discrepancy is identified, or direct reproducible Switch evidence is supplied/authorized.

## Monthly and other workstreams

- April and May: deferred by the user; do not reopen.
- June and July: closed.
- August: closed with readiness pass.
- September: closed with readiness pass.
- October: closed with readiness pass.
- November: closed.
- December: closed with documented limitations as above.
- No other separate open month is identified by the current governing roadmap.
- Books, fishing, jobs, shops, items and other practical domains are represented in the existing monthly/datebook and quest records where supported. This audit does not claim every item or inventory field is independently verified or that a separate unfinished workstream exists without a corresponding current roadmap/ledger entry.

## Research-phase boundaries and next action

Continue to distinguish research completeness from presentation work. Do not begin a broad UI, responsive, accessibility or visual QA campaign. Do not change canonical data, formal classifications, aggregates, application code, UI, tests or save structures during the research-only phase. Documentation-only updates are permitted when they preserve a material status change. Do not discover new sources under the current user instruction; reuse only the approved sources already registered in `SOURCES.md`.

**What is actionable now:** preserve the exact unresolved claims and wait for a qualifying evidence change. The current approved-source reviews have already been exhausted for the named Persona and quest conflicts, and the December closure records the remaining evidence limitations. Without new access to an approved source or direct reproducible North American Switch evidence, further searching the same pages would repeat completed work rather than close a real gap.

The separate player-informed UI/content phase can happen later, when the user explicitly authorizes it. Manual browser/device/accessibility QA remains a separate later follow-up, not the next research task.
