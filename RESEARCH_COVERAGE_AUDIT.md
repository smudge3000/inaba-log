# Inaba Log — Full-Game Research Coverage and Readiness Audit

**Checkpoint:** 2026-12-02  
**Audit basis:** current PR #87 research branch and its exact head, before this successor-branch documentation update.  
**Target:** North American Nintendo Switch Persona 4 Golden.  
**Status:** Baseline inventory only. This is not a claim that full-game research is complete.

## 1. Repository checkpoint

- Live main: v0.8.24, commit ca64427297587d06be27d28c07a8838448b66063.
- PR #87: draft, open, unmerged; branch research/june-july-playthrough-readiness.
- PR #87 exact head inspected: 338ea6ff6eb08c3295f315944c7e047d402c988e.
- PR #87 is 161 commits ahead of main and zero behind.
- This successor branch was created from that exact PR #87 head so the existing research remains intact. PR #87 itself has not been modified by this foundation work.
- No merge or deployment was performed.

## 2. Calendar baseline

### Existing date-level research

The current datebook modules contain:
- May 23–31, 2011: 9 dates;
- June 1–30, 2011: 30 dates;
- July 1–31, 2011: 31 dates;
- August–September 2011: 61 dates;
- October–November 2011: 61 dates.

Total: **192 dates**, each represented in the existing 13-category calendar coverage matrix: **2,496 date/category rows**.

The current matrix therefore has complete classification coverage for its existing May 23–November 30 window. That does not mean the underlying activities are all researched or verified, and it does not cover the full playable calendar.

### Current 2,496-row classification matrix

| Classification | Rows | Share |
|---|---:|---:|
| Not researched | 1,433 | 57.4% |
| Indexed / unverified | 211 | 8.5% |
| Verified no entry (source-scoped) | 532 | 21.3% |
| Source conflict | 131 | 5.2% |
| Source cross-checked | 112 | 4.5% |
| Conditional entry | 66 | 2.6% |
| Save-dependent | 11 | 0.4% |
| **Total** | **2,496** | **100%** |

These are classifications, not gameplay completion percentages. In particular, the 532 verified-no-entry rows describe source-scoped absence for a category/date, not universal unavailability.

### Calendar gaps and adjacent coverage

- The datebook coverage matrix begins May 23. The old restriction against earlier retrospective dates is now superseded.
- Existing weather data contains 310 dated entries spanning April 11, 2011 through February 14, 2012. Weather coverage is not equivalent to a complete daily activity calendar.
- late-calendar.js contains compact monthly schedule data for August 2011 through March 2012. This is not yet a complete 13-category daily research matrix for those later periods.
- The full early-game period before May 23, December 2011, January–March 2012, and relevant epilogue/ending periods require explicit date-level coverage assessment. Do not infer that every date in these periods is empty or unavailable.
- Existing expansion facts and quest records include earlier dates, but they do not replace a complete daily calendar.

### Existing 13 calendar categories

Study activities; evening hangouts; phone invitations; special day-off invitations; invitation triggers; optional outings; missables; classroom/cooking; books; fusion forecasts; walkthrough/source references; shop stock/TV Shopping; and job shifts.

Preserve the distinction between these categories and ordinary Social Link availability.

## 3. Existing domain inventory

| Domain | Existing indexed foundation | Current readiness assessment |
|---|---|---|
| Calendar | 192 dates / 2,496 classified cells for May 23–Nov 30; later monthly schedule flags; 310 weather entries | Partial. Full playable calendar not covered. |
| Social Links | social-progression.js contains 20 source-backed rank-answer records, deadline/stat milestones and level bands; a separate save-specific research note exists | Partial. Not a complete all-ranks, all-branches progression database. |
| Quests | 69 quest records in daily-life.js | Indexed catalogue; completeness and every prerequisite/deadline need audit. |
| School / exams | 118 school-answer records and 5 exam-event records in daily-life.js | Indexed foundation; full-game completeness and answer verification need audit. |
| Weather | 310 dated weather entries, Apr 11 2011–Feb 14 2012 | Broad date coverage; source/version and missing-period audit still required. |
| Personas | 205-name search/index ambition; 90 detailed profiles and 115 summary-only records | Partial. Full 205 detailed profiles remain the target. |
| Natural skills | 183 skill definitions and 598 natural progression entries documented in the Persona specification | Partial. This is not a complete skill-card catalogue. |
| Fusion | 205 ingredient records; 6,160 normal two-Persona recipes across 88 in-scope results; 2 fixed special recipes | Partial. Current result scope is base levels 1–40. Triangle Spread and other advanced systems are not indexed. |
| Inheritance | 77 profiles cross-checked; 9 Ailment profiles provisional; 4 Support profiles disputed | Partial; preserve disagreements. |
| Skill cards | Source comparisons and conflicts documented in the Persona specification and SOURCES.md | Not indexed as a canonical card dataset; locations, ranks, donors and prices remain to be reconciled. |
| Worked fusion chains | A small number of source-backed route examples documented | Not indexed as a canonical chain dataset; not a guaranteed inheritance planner. |
| Dungeons / encounters | Existing Bathhouse floor index and encounter references | Partial. No complete full-game dungeon/enemy/boss/drop catalogue established by this audit. |
| Items / equipment / shops | Date-specific stock, rewards, quest items and source references distributed across current data | Partial. No complete normalized equipment/item/economy catalogue established by this audit. |
| Books | Date-specific acquisition and availability research across calendar files and source ledger | Partial. No verified complete standalone book catalogue established by this audit. |
| Jobs / optional activities | Date-specific job, invitation, outing, study, cooking and other activity records | Partial. Fishing, bug catching and other deferred systems still require research. |
| Completion / miscellaneous | Some costume, achievement, ending and New Game Plus source references | Not yet comprehensively inventoried or verified. |

### Important Persona scope notes

- The 90 detailed profiles are the completed historical level 1–40 milestone, not the full-game endpoint.
- The 115 remaining Persona records are summary-only ingredient/search records; do not present them as full profiles.
- The existing fusion recipe-count disagreement (241 versus 240), nine provisional Ailment inheritance profiles, four disputed Support profiles, and acquisition disagreements remain unresolved.
- Skill-card acquisition is not represented by the natural-skill catalogue. Missing skill-card records must not be inferred from missing natural skills.
- Triangle Spread and advanced fusion systems are now part of the full-game research target, but are not currently indexed as complete.

## 4. Source and confidence baseline

The repository already has an extensive SOURCES.md ledger and source IDs embedded in several data modules. Existing evidence includes P4G-specific walkthroughs, databases, guidebook-derived calendar material, and platform-labelled Vita, XBSX, PS4, and PC references.

The current evidence baseline is mixed:
- some claims are cross-checked;
- some are single-source or indexed-only;
- some depend on route, save, story progression, or platform;
- some remain in direct source conflict;
- some areas have not yet been researched.

Continue recording what each source supports, its platform/version, access limitations, date checked, and any conflicting claim. Search-result presence alone is not verification.

## 5. Current PR #87 verification blocker

The latest returned workflow for exact PR #87 head 338ea6ff6eb08c3295f315944c7e047d402c988e is run #1480 and failed **809/812** checks.

The three failing assertions are:
1. June 25 Tutor-shift audit wording: the assertion expects an older phrase, while the current data uses a different, more specific conditional explanation. Verify the actual date/category record and align the assertion to supported wording without weakening the condition.
2. July 17–31 evidence note: the assertion expects exact provenance wording. Compare the full SOURCES.md section and current assertion before deciding whether documentation or test wording is stale.
3. July story-blocked job shifts: inspect the July date/slot/job records and determine whether conditional slots are being treated as blocked, or whether the assertion is too broad. Do not change data or tests merely to force a pass.

The workflow run's earlier 808/809 result is not a pass for the latest head. The exact current head is not verified. The smoke suite has 812 checks; do not rerun it repeatedly while only documentation inventory is being prepared. Resolve the three failures with targeted reasoning, then run one exact-head comprehensive verification at the appropriate checkpoint.

## 6. Research coverage versus readiness

The current measurable calendar classification coverage is 2,496/2,496 rows for May 23–November 30. The full-game date denominator has not yet been established, so a full-game calendar completion percentage cannot responsibly be reported.

For domains without an authoritative expected catalogue count or complete universe, report indexed counts and unresolved work rather than inventing percentages. Do not claim that 69 quests, 183 skills, or 90 Persona profiles are complete catalogues simply because those are the current record counts.

No broad application integration is authorized by this baseline. Existing application modules should be mapped to the future canonical stores only after the research inventory and schemas are sufficiently stable.

## 7. Next research batches

1. Complete the file-by-file inventory of all existing data modules, source registries, application consumers, and duplicated fields.
2. Establish the full playable date universe and extend the calendar coverage matrix before filling individual entries.
3. Research pre-May 23 dates and the later/epilogue periods in coherent batches, preserving platform and source limitations.
4. Reconcile existing May–November calendar gaps and conflicts without restarting completed work.
5. Build complete Social Link, books, quests, and activity domain coverage.
6. Expand Persona profiles, skill cards, fusion systems, and inheritance research.
7. Build normalized dungeon/enemy/combat and item/equipment/economy catalogues.
8. Complete optional activities and completion reference.
9. Cross-reference all domains and produce final quantitative coverage and integration-readiness reports.

No merge, deployment, save migration, schema migration, or large application rewrite is part of this phase.

## 8. Branch movement reconciliation — 2026-12-02

After the initial baseline inspection at PR #87 head 338ea6ff6eb08c3295f315944c7e047d402c988e, the source branch advanced by six commits to 2ae3d8c364da6d37dbdf3c5443de6166e58dfb9b. The six-commit delta touched README.md, ROADMAP.md, SOURCES.md, AI_WORKING_README.md, one line in data/june-calendar.js, and one smoke assertion in tests/smoke.cjs. It did not modify data/calendar-coverage-audit.js or the month coverage matrix, so the 2,496-row classification totals above remain the inspected baseline. The later exact head had no returned pull_request workflow run or combined status in this check; do not treat it as verified. The 809/812 failure belongs to the earlier 338ea6f head and must not be reported as a failure on 2ae3d8c without a run.

The authoritative successor branch is research/full-game-research-foundation-2026-12-02-v2, created from PR #87 head 2ae3d8c364da6d37dbdf3c5443de6166e58dfb9b. Its current head and ahead/behind counts are intentionally not frozen in this report because each documentation commit advances the branch; recheck them live before continuing. The earlier branch research/full-game-research-foundation-2026-12-02 was created from the stale 338ea6f checkpoint; continue only on the v2 branch to retain the six newer PR #87 commits.

## 9. Initial external source reconnaissance — 2026-12-02

The first source-discovery pass identified a potential full-year calendar spine, an April walkthrough, a 69-quest supplementary reference, a 205-Persona catalogue, a fusion calculator advertising two- and three-Persona recipes plus 17 special fusions, a skill-card acquisition index, and dungeon-indexed Shadow references. These are research leads, not automatically verified records. See the new dated source map in SOURCES.md for the exact URLs and limitations.


The opened Golden calendar source's visible daily schedule begins April 11, 2011 and ends March 21, 2012. This gives a **candidate 346-date inclusive span** for the full calendar universe. It is not yet the final denominator: the source is guidebook-derived, explicitly flags possible date discrepancies, and does not list every date as an individual schedule row. Cross-check the range and date transitions against other P4G sources and in-game progression before generating the final per-date coverage matrix.

Notable scope implications:
- The Golden calendar source spans April 2011–March 2012 but explicitly warns about guidebook date discrepancies and state-dependent availability. It can help establish the date universe, but cannot alone prove every daily activity.
- Quest Compendium exposes calendar sections across April–March and reference pages for the requested optional systems. Individual pages still require field-by-field checks.
- Current Persona research is materially narrower than the full target: the local dataset has 90 detailed profiles, while independent P4G catalogues advertise all 205. VelvetCalc advertises 17 special fusions and triple fusion, compared with the current local two fixed special recipes and no indexed Triangle Spread. Treat these as strong gap indicators, not as permission to copy external data or accept its counts without reconciliation.
- The skill-card catalogue explicitly omits skills without cards. It must be researched as its own entity set, with natural skills linked where appropriate.
- The Mt. Wildwood Shadow index provides a dungeon/level/HP/weakness starting point. The opened LUDO enemy-data page exposes only a sample table; do not claim it alone provides a complete enemy dataset. The Steam guide acknowledges deriving most of its data from the wiki, so it is not automatically an independent corroborating source.

No external source discovered in this pass has been used to change canonical gameplay data or promote an existing verification status. The next step is to establish a source-to-field matrix and then research the early calendar/date universe before adding date records.
