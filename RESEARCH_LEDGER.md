## v0.8.30 Daily Plan and Rescue Tracker polish — 2026-12-05

- Continued from the actual research branch HEAD `44eb07a6325a8b733338158a0dba8077bbc6ab9f`, not the stale supplied handoff SHA.
- Rechecked the earlier browser QA failure #2673: its smoke job passed and browser job failed when the Calendar navigation control was outside the mobile viewport. The later deployed-preview browser QA #2677 passed, so #2673 is superseded rather than an outstanding code defect.
- Updated the dashboard rescue indicator to show confirmed rescues out of the six existing deadline records, using the same `rescueProgressFor` state as the full Rescue Tracker. The dashboard summary also shows total progress and the next remaining deadline.
- Fixed double escaping in `questItemDependencyHtml`: `dailyPlanDetailText` already returns safe formatted markup, so the Quest Journal now inserts that result without escaping its tags again.
- Promoted date-specific interaction/event entries to **Activities today**. School/cooking answer references remain visible there when indexed; secondary reminders, quest references, optional activities, source confidence and coverage details are expandable.
- Wrapped personal progress, notes, upcoming reminders and longer-term Social Link/level references in a collapsed section.
- Changed each Afternoon/Evening `Schedule source:` note into its own collapsed disclosure.
- Bumped the app label and service-worker cache to v0.8.30. No save schema, localStorage key, canonical game data, source classifications or player progress changed.
- Added smoke assertions for the six-rescue summary, quest markup, source disclosures, visible date-specific activities and collapsed Daily Plan sections.
- Published preview remains v0.8.29; production root remains v0.8.25. No deployment, promotion, merge or PR #87 change was made.
- Verification: pending final exact-head Actions result and browser/visual QA.

## Site usability implementation note — 2026-12-05

The existing UI now presents monthly date records in a compact seven-column grid and provides a mobile one-hand Combat dock for area and weakness filters. The May view remains a partial May 23–31 grid. The implementation reuses existing calendar records, combat data and filter state; it introduces no new game claims, sources or research classifications. No save schema/localStorage migration was made. The app/cache version is v0.8.29.

**Verification:** GitHub Actions #2652 passed 1116/1116 on implementation commit `5cf68373727f03f0540f26ec9d92177495c77012`; documentation checkpoint #2653 also passed 1116/1116 on exact docs commit `5d3a64e834a31426c964480710f1a5f116e5a06c`. November and December remain closed. v0.8.29 is published as a side-by-side preview at https://smudge3000.github.io/p0gger0n1/preview/v0.8.29/; the production root remains v0.8.25. Latest published main commit is `d13870332f83ce3dffcf8af1eaaf1507109de1af`; Pages deployment #146 [run 47562167458](https://github.com/smudge3000/p0gger0n1/actions/runs/47562167458) succeeded. Actions #2677 [run 47562168284](https://github.com/smudge3000/p0gger0n1/actions/runs/47562168284) passed desktop/mobile browser QA, save persistence and offline reload with 30 cached assets and zero uncaught browser errors. Screenshots: [browser QA artifact](https://github.com/smudge3000/p0gger0n1/actions/runs/47562168284/artifacts/15950950575). PR #87 was not changed.


## Daily Plan / Quest Journal usability follow-up — 2026-12-05

Implemented as a focused UI follow-up on top of the first quest implementation: the Quest Journal defaults to All and keeps locked/future/unaccepted requests discoverable; ordinary character and Persona names remain visible, with concealment reserved for identities explicitly tagged as major plot reveals; individual, persistent activity/Social Link checkboxes are available in usable Daily Plan periods; story-only/no-free-time dates are labelled; mobile wrapping is improved for tabs, checklists and inventory routes. Checklist state is additive and preserves existing localStorage/save data. The current 69 quest records and 76 dependency edges were reused without repeating the quest/item audit.

**Verification:** GitHub Actions passed the smoke suite **1099/1099**; no deployment was performed.

## Quest site implementation checkpoint — 2026-12-05

The user authorized Phase 2. The first implementation reuses the 69 quest records and the completed quest/item research rather than reopening the audit.

- `data/daily-life.js`: `questItemDependencies` now covers all 69 quest IDs. It records 76 linked item/acquisition edges and explicit no-retained-item classifications for quiz, dialogue and interaction-only requests. Separate material quantities remain separate edges (for example, quest hand-in versus optional Daidara unlock); uncertain quantities remain labelled unknown. Equipment purchases and exchange outputs are attached to their originating quest IDs.
- `index.html`: the existing Quest Journal displays availability, quest prerequisites, separate access gates, deadline evidence status, item quantities/routes, hand-in and reward context, sources and caveats. The Daily Plan shows structured item routes for accepted/collected requests. Inventory displays the quest-linked acquisition route view.
- `tests/smoke.cjs`: added regression assertions for all-69 relationship coverage, separate quantities, exchange order, deadline/access presentation and safe inventory rendering.
- `README.md` and `ROADMAP.md`: updated to record the authorized implementation phase and first integration.
- No new sources were added. Platform labels remain guide-reported and platform-unspecified where appropriate; this is not direct North American Switch verification. Seven-day spoiler protection remains in place.

Next: verify the matching GitHub Actions run against the exact latest branch head, fix any failing regression, and review the rendered journal, daily plan and inventory. Do not restart the research audit or create a duplicate item catalogue.



## Quest research handoff — 2026-12-05

The 69-quest review is reused, not restarted. The availability/prerequisite/deadline handoff now has a source-normalized Q23–69 summary in QUEST_RESEARCH_AUDIT.md, complementing the earlier Q1–22 targeted work. The item dependency crosswalk now includes the remaining item-bearing records and explicitly marks quiz/dialogue/task-only quests as no-item cases in ITEM_ACQUISITION_RESEARCH_AUDIT.md. RPG Site and GameRiv are already registered; no new source was discovered or added.

**Research disposition: READY FOR SITE IMPLEMENTATION WITH DOCUMENTED EVIDENCE LIMITS.** This means the site can now be designed to display the supported relationships and unresolved states without waiting for another broad research pass. It does not mean all claims are direct Switch verified or all conflicts are resolved.

Carry forward as visible limitations: Q25 date, Q41 date/prerequisite, Q47–52 dates/prerequisites/deadline semantics, Q54 conditions, Q55/Q56/Q58 prerequisites, Q57 reward wording, Q60 Guardian conditions/consumption, Q66 floor band, Q67 reward classification and Guardian reuse, Q68 date; item floor/drop/repeatability and shared-quantity uncertainty; and the absence of direct North American Switch capture. Treat guide silence as “not stated in consulted sources,” not proof of no condition or no deadline.

Next phase, only after user authorization: extend the existing Quest Journal, Daily Plan and Inventory with stable quest → prerequisite/access gate → required item/quantity → acquisition source/location → hand-in/reward/deadline relationships. Do not build a second quest or item catalogue. Show source/platform/confidence and unresolved claims; preserve the seven-day spoiler boundary. No new broad quest research pass is required before starting this implementation phase.
## Mandatory quest availability and site-visibility audit — 2026-12-05

- **Requirement:** all 69 quests must be checked for earliest supported acceptance date, giver/location, quest-ID prerequisites and other access conditions, completion requirements, deadline/acceptance window, and evidence uncertainty.
- **Current field inventory:** 69/69 have a date, giver/location and prerequisite-array slot in `data/daily-life.js`; 39 have one or more explicit quest-ID prerequisites; six have structured deadline dates; 43 have supplemental practical guidance. These counts do not mean the evidence is complete.
- **Important distinction:** first-listed dates are working earliest-opportunity dates, not universally verified earliest acceptance dates. Empty prerequisite/deadline fields do not prove absence. Several dates, prerequisites, deadline windows and conditions remain disputed.
- **Site:** the Quest Journal already displays dates, locations, objectives, rewards, explicit quest-ID prerequisites, structured deadline labels and available practical steps/source notes. The Daily Plan shows near-term request-board checks and active accepted/collected requests. Coverage is partial: non-quest access gates and uncertainty are often embedded in prose; only six structured deadline records and 43 supplemental practical records exist; explicit unknown/no-deadline states and complete acceptance windows are not represented consistently.
- **Next:** complete a claim-level 69-quest availability/prerequisite/deadline reconciliation using only already-registered sources, then document structured data relationships and remaining site presentation gaps. Do not restart the completed quest review, duplicate the item catalogue, or implement UI/canonical data during this research pass.
- **Detailed records:** [QUEST_RESEARCH_AUDIT.md](QUEST_RESEARCH_AUDIT.md), [ITEM_ACQUISITION_RESEARCH_AUDIT.md](ITEM_ACQUISITION_RESEARCH_AUDIT.md), [SOURCES.md](SOURCES.md).

## Item and acquisition research audit — 2026-12-05

- **Detailed audit:** [ITEM_ACQUISITION_RESEARCH_AUDIT.md](ITEM_ACQUISITION_RESEARCH_AUDIT.md).
- **Current status:** first quest-item dependency crosswalk batch documented for Q23–29, Q31, Q34, Q37–40, Q44, Q46–52, Q54, Q58–64 and Q66–67. This is partial evidence normalization, not a completed all-item audit.
- **Existing foundations:** 69 quest core records in `data/daily-life.js`; 43 supplemental `questPracticalGuidance` entries; enemy/floor references; embedded 10-row Inventory quick-reference; shop/datebook research in `SOURCES.md` and `FULL_GAME_RESEARCH_DATABASE.md`.
- **Important interpretation:** the 26 quests without supplemental guidance are not automatically missing; many have practical acquisition details in their core objective/note fields.
- **Cross-system findings:** Q31/Q34/Q47/Q66 use materials sold to Daidara to unlock equipment; Q47 must be handed in before Q51 is accepted; Q60/Q67 Guardian reuse remains unresolved; Q64 quiz-answer/reward wording and Q67 requested-item/reward fields need semantic separation.
- **New source-level reconciliation:** the registered Daidara page re-opened on Dec 5 and now confirms the Golden Hard Boots threshold of 5 Thick Hides (Persona 4 uses 10), plus quest-linked material thresholds/prices for Iai Katana, Type-98 Gunto, Divine Blouse, Invincible Mini, Triumph, Black Targe and Vidar's Boots. The registered Shiroku Pub page itemizes 34 exchange outputs; Animal Paw is available July 11 for 8 Magatsu Xandrite + 1 Mondo Stone. Q67 obtains Mondo Stone by trading a Samegawa Guardian to the Lady in White near the Shrine at night, then visits Shiroku Pub at night.
- **Open research gaps:** Q38 seedling count/yield; Guardian consumption/reuse/repeatability and Q15/Q60/Q67 combined catch count; Q60 weather/time source conflict; Q66 Jotun of Blood floor conflict (Heaven 8F vs 8–9F); Pub repeatability and availability for '?' rows; remaining item-bearing quest crosswalk rows. Guardian/River Guardian/Samegawa Guardian identity is now strongly supported as one fish alias.
- **No complete connected item/equipment catalogue exists.** Do not create a duplicate catalogue before reconciling embedded records and canonical ownership.
- **Next task:** finish the remaining item-bearing quest crosswalk from existing evidence, then reconcile registered Daidara/Shiroku and other shop evidence. No new source discovery for this item/equipment pass.
- **Change boundary:** research/documentation only. No canonical data, application/UI, tests, save structures, PRs, merges or deployment changed.

---

## Practical guide research readiness audit — 2026-12-05

- **Consolidated status:** [PRACTICAL_GUIDE_RESEARCH_READINESS.md](PRACTICAL_GUIDE_RESEARCH_READINESS.md).
- December 2011 remains formally CLOSED with documented limitations; this audit does not reopen its classifications or aggregates.
- All 69 quest IDs have core records and were reviewed against the current approved source pool. The 43 supplemental guidance records are not the full coverage denominator; 26 baseline-only records contain practical objective fields and should not automatically be labelled missing.
- Quest evidence remains not fully accepted where named reward, prerequisite, date, quantity, answer or floor claims conflict.
- Persona research has 226/226 profile-level records and 0/226 full acceptance. Reuse the completed shared-gap and individual-profile audits; reopen only named claims for qualifying new evidence.
- No other monthly workstream is currently open in the governing roadmap. April/May remain deferred.
- Current audited head: `d5bed701c43631418bbc13ab6a38fc7a2089f04a`; automatic Actions #2564 failed in its smoke-test step. Do not rerun during research phase or edit the protected documentation assertion.

---

## Persona Database material-evidence follow-up — 2026-12-04

- Re-opened the already-registered MTWildwood Tam Lin profile page. Its explicit Persona 4 Golden section now loads and directly lists Enduring Soul at level 59, after Evade Physical at level 58.
- This is a material update to section 80: the level-59 progression entry now has two registered profile-page witnesses (ArcanaFuse and MTWildwood). Do not continue calling this specific entry single-profile-source.
- MTWildwood labels its P4G dataset Steam-based. This is not North American Nintendo Switch capture. The registered VelvetCalc Tam Lin profile remains inaccessible in the recorded check.
- Other Tam Lin concerns and all shared acceptance blockers remain. This does not promote the profile or any of the 226 forms to full acceptance.
- No new sources, extraction, recipes, crosswalks or shared audit were performed. Documentation only.

## Persona Database final individual acceptance checkpoint — 2026-12-05

**Branch:** research/full-game-database-foundation  
**Verified pre-audit HEAD:** 5bb1ff98eba03c48929df9c940f16cb8d839f871  
**Actions:** #2509 passed on that exact HEAD (run 47468988801).

- The final review of research sections 57–78 against the all-226 specification is recorded in section 80 of PERSONA_DATABASE_RESEARCH.md.
- **226/226 individual forms have profile-level research records; 0/226 are fully accepted** under the current completion standard. This is an evidence/acceptance gap, not a missing roster.
- The final register names profile-specific level/skill/affinity/acquisition/fusion disagreements and distinguishes actual conflicts from page omissions and source-version differences.
- Shared blockers remain: no complete individual-skill inheritance exception list for standalone profiles; no exact floor/encounter/guaranteed route evidence for dungeon-listed profiles; incomplete first-acquisition semantics; no direct North American Switch capture; and the party statsm field remains uninterpreted.
- Named standalone exceptions include Yatsufusa; Tam Lin; Shiki-Ouji; Helel; Kingu; Jatayu; the 21 affinity-disagreement profiles listed in section 80; the affected Evade Physical/Evade Fire/Power Charge profiles; Abaddon, Nebiros, Yurlungur and Zaou-Gongen for Ailment inheritance; Hariti, Mother Harlot, Seth, Alilat and Tzitzimitl for acquisition disagreements; White Rider, Belial and Hachiman for formula/count disagreements; and Loki/Magatsu-Izanagi for incomplete triple-fusion detail.
- Party exceptions: all 21 forms retain uninterpreted statsm; the Fortune chain retains its stat disagreement and missing MTWildwood corroboration; Kamui retains the Ice null-versus-drain conflict.
- Tam Lin's broad “single-source” label is narrowed: the specific level-59 Enduring Soul entry is supported by the ArcanaFuse profile page but omitted from the MTWildwood progression table; the pinned JSON is not an independent gameplay witness.
- Growth-step vectors remain pinned structured-data values, not independently corroborated, but are supplemental and not counted as a required-field failure by themselves.
- No new sources were discovered; no extraction, recipe generation, crosswalk or section 79 work was repeated. Documentation only; no canonical data, app/UI, tests, save structures, PRs, merges or deployments changed.

**Next exact action:** wait for direct, reproducible North American Switch evidence for named disputes or explicit authorization to change the source policy. Otherwise preserve the documented unresolved status and do not repeat completed research.

---

## Persona Database research checkpoint — 2026-12-04

**Scope:** every applicable individual form through base level 100. The full target is **226 individual forms**: 205 standalone Golden records plus 21 party-member evolution forms. The pinned standalone roster reaches base level 93; there are no additional standalone records at levels 94–100 in that snapshot.

**Current profile-level coverage:** **205/205 standalone + 21/21 party forms = 226/226 individual forms** have profile-level research records. This is not final full-profile acceptance and does not mean the database is complete.

**Final shared-gap audit:** section 79 of PERSONA_DATABASE_RESEARCH.md has now investigated and dispositioned statsm, Kamui's Ice null-versus-drain conflict, the missing Golden Ailment inheritance row, individual-skill inheritance exceptions, dungeon/floor evidence, fusion-formula disagreements, skill-effect disagreements and platform limits.

**Remaining limitations:** statsm has no decoder in the pinned importer; Kamui Ice remains disputed; the Golden inheritance matrix does not provide an Ailment row or a P4G individual-skill exception list; exact floor evidence remains incomplete for higher-level Shuffle Time pools; White Rider/Belial/Hachiman fallback counts remain disputed; Evade Physical, Evade Fire and Power Charge effects remain disputed; and direct North American Switch verification is unavailable. No profile is promoted to fully complete.

**Next exact task:** do not repeat the shared gap audit. Reopen only a named unresolved claim if an already-approved source becomes newly accessible, a concrete contradiction is identified, or direct North American Switch evidence is supplied/authorized. Do not restart profile research or regenerate the 8,178 completed normal-fusion pairs. Do not modify canonical data, app/UI, tests, save structures, PRs or deployments.

---

---

# Research Ledger and Reuse Index

**Purpose:** Make completed research discoverable and reusable so future work does not repeat searches, profile extraction, recipe derivation, skill crosswalks or source comparisons without a concrete reason.

**Authority:** This file is an index and workflow control, not a replacement for detailed evidence. The linked research files remain the evidence authority. If a ledger summary conflicts with detailed, cited evidence, flag the discrepancy and reconcile the ledger from the evidence. Never overwrite detailed provenance with a summary.

## Permanent no-redundant-research rule

Research is performed once, recorded with source provenance, and reused. Before searching, inspect this ledger and the relevant existing evidence. Do not re-research an item merely because a new chat begins, a checkpoint is old, or the user supplies a new prompt. Do not repeat completed profile extraction, recipe derivation, skill crosswalks, source comparisons or other completed checks.

Reopen only when at least one of these applies:

1. The user explicitly asks for a recheck, refresh or independent audit.
2. A concrete contradiction, omission, arithmetic error, provenance defect or other material issue is identified.
3. A source has materially changed or become newly accessible and that change could affect a recorded conclusion.
4. The project scope, platform target, evidence standard or required output has changed.
5. A previously unresolved item is now actionable because relevant evidence or a prerequisite has become available.

When reopening, state the exact reason and limit the work to the affected claim, field, source or dependency. Preserve the earlier finding and record what changed; do not silently replace history or restart an entire batch.

## Required pre-search procedure

For every research task:

1. Read the current status and relevant category entry in this ledger.
2. Locate the existing detailed evidence using the file links and section references below.
3. Classify the requested information as already documented, partially documented, unresolved, or genuinely unresearched.
4. Reuse documented findings and citations directly. Search only for specific unresolved gaps or a qualifying recheck reason.
5. Record new evidence in the detailed research file first, including source, platform/version, access date or retrieval limitation, exact claim scope, disagreements and confidence.
6. Update this ledger only when status, counts, dependencies or the next research action materially change.

Do not search broadly for information already present. Do not discover new sources where the project source policy prohibits it. A source index or search-result snippet is not equivalent to a directly inspected page; preserve that distinction.

## Status definitions

| Status | Meaning | Default action |
|---|---|---|
| Not researched | No adequate research has been performed for the defined item | Research if in scope |
| In progress | Research is actively underway and evidence is incomplete | Continue from the recorded gap |
| Partially reviewed | Some fields or forms have evidence, but the completion checklist is not satisfied | Fill only missing checklist items |
| Completed | Required research checklist is supported or explicitly resolved under the project standard | Reuse; do not repeat |
| Verified | Completed evidence has passed the specified cross-check/verification standard | Reuse; do not repeat |
| Needs review | A named issue requires targeted investigation | Revisit only that issue |

“Completed” and “Verified” are not interchangeable. Record what was checked, against which sources, and for which fields. A verification date getting older does not by itself make research incomplete. Freshness review is separate and requires a concrete reason.

## Active research register

### Persona database — 205 standalone records + 21 party forms (current status)

- **Detailed evidence authority:** [PERSONA_DATABASE_RESEARCH.md](PERSONA_DATABASE_RESEARCH.md), plus the linked category-specific recipe, skill and fusion research files.
- **Research specification:** [PERSONA_RESEARCH_SPEC.md](PERSONA_RESEARCH_SPEC.md).
- **Scope:** 205 standalone Golden Persona records plus 21 individual party evolution forms (seven three-form chains), for 226 individual forms total. The 23 Arcana Rank-10 reward Personas are a subset of the 205 standalone records; the party forms are additional. Preserve grouped rows versus individual forms exactly as the detailed register defines them.
- **Current overall profile-level coverage:** 226/226 individual forms (205 standalone +21 party forms). This is not final acceptance.
- **Active batch:** no new Persona range remains to extract; the current work is targeted disposition of unresolved evidence only.
- **Current acceptance status:** no profile is promoted to fully complete; see section 79 of PERSONA_DATABASE_RESEARCH.md for the final shared-gap audit.
- **Roster correction:** Loki is included as a partial row. Do not revert to the superseded 57-row / 59-form count.
- **Existing work to reuse:** completed profile extraction, recipe derivation, skill crosswalks and source comparisons already recorded in the research log and linked research files. In particular, the existing 49–70 ArcanaFuse/VelvetCalc comparisons, recipe-list derivations, registered-roster crosswalks, source pool checks and inheritance-selection research are not fresh search tasks.
- **Known unresolved work:** raw party statsm semantics; Kamui Ice affinity; individual-skill inheritance exceptions and the missing Golden Ailment row; exact floor-level acquisition evidence where not supplied by approved sources; White Rider/Belial/Hachiman fallback counts; Evade Physical/Evade Fire/Power Charge effects; profile-specific source conflicts; and direct North American Switch verification. Reuse the final audit in section 79; do not repeat it without new evidence.
- **Completion rule:** no profile is complete until every required checklist item is supported or explicitly resolved under the project evidence standard. Category eligibility is not proof that an individual skill transfers.

### Monthly calendar research

- Month closure and date/category evidence remain governed by the detailed monthly research workflow and relevant month records.
- December 2011 is permanently CLOSED as of 2026-12-04, with documented limitations. Do not reopen it unless the user explicitly asks.
- Do not use this ledger to reopen any closed month or supersede formal closure records.

## Evidence recording template

For each material new or revisited finding, record:

- **Item / claim:**
- **Status:** not researched / in progress / partially reviewed / completed / verified / needs review
- **Existing evidence consulted:** exact file and section
- **New source evidence:** registered source ID or URL, page/section and claim supported
- **Platform/version and access limits:**
- **Disagreement or uncertainty:**
- **Reason for reopening (if applicable):**
- **Change to prior finding:**
- **Remaining gap / next action:**

## Continuation efficiency rule

A new chat should read the four core governing files and this ledger, then inspect only the relevant specification and evidence sections for the requested task. Do not dump or reread a large research log in full when section-level retrieval is sufficient. Search the repository's existing research notes first; use narrow section reads and targeted source checks. The user should not need to restate known project state or authorize reuse of already documented evidence.


**Historical-note warning:** The dated 49–70 entries below preserve research history and counts at the time they were written. Their old batch status and next-Persona instructions are superseded by the current 226-form checkpoint and the final audit in section 79. Do not follow historical next actions.

### Historical Persona 49–70 latest reconciliation — superseded 2026-12-05

- The corrected denominator is **58 roster rows / 60 individual forms**. Section 50 of PERSONA_DATABASE_RESEARCH.md reconciles the 17 standalone level-49–55 forms, the grouped three-form Fortune row, and 40 standalone level-56–70 forms (including Loki).
- The 23-entry Rank-10 reward crosswalk contributes only Loki to this band; Loki is part of the 205 standalone records. The seven party-member evolution chains contribute 21 additional individual forms; this band contains the three Fortune forms, which are 3/21 party forms. The 60-form batch remains 57 standalone +3 party forms.
- Current status remains **0 complete, 19 partially reviewed roster rows, 39 full row audits not started, 41 individual-form audits not started; overall coverage historical 113/226 (110/205 standalone + 3/21 party forms)**. Historical 57/59 and 18-partial counts in earlier research sections are superseded by sections 49–50.
- Reuse the 2,331 level-49–55 and 5,847 level-56–70 derived recipe pairs; do not regenerate them. Reuse the existing profile, natural-progression, card and source crosswalks.
- Targeted inheritance audit (section 51): the registered English P4G matrix is category-level only; it supplies no P4G-specific individual-skill exception list. Abaddon, Nebiros and Yurlungur remain unresolved because the matrix has no Ailment inheritance row. Do not equate category eligibility with individual transfer proof.
- Other named gaps remain: 12 skill definitions are index-only (now cross-checked against structured rows); Evade Physical has an unresolved ×3 / ×1.4 conflict; Tam Lin is single-source; Fortune form corroboration is limited and Sukuna-Hikona has a stat conflict; three recipe counts retain a formula disagreement; exact dungeon floor conditions are unverified; Loki's 22,838 triple-fusion candidates are algorithm-derived but not directly Switch-verified.
- Historical next action at this checkpoint: research the six level-86–93 standalone profiles and then audit the remaining party chains. This was completed in sections 76–78 and is superseded by the final shared-gap audit in section 79. Do not follow this historical instruction.


### Historical Persona 49–70 structured bulk cross-check — superseded 2026-12-05

- **New shared evidence:** section 52 of PERSONA_DATABASE_RESEARCH.md records a bulk extraction of all 57 standalone profiles from the already-registered Megaten Fusion Tool data repository, using upstream `master` head `0b207612f6cdcff092e62af16f5c355271a1d892`.
- **Extracted fields:** identity, level, Arcana, five stats, eight raw resistance positions (seven standard affinities plus Almighty), inheritance label, starting skills and natural learn levels. All 57 records exist. All 145 distinct natural skill names occur in the structured base skill database; 17 have Golden override rows.
- **Skill-card presence:** 124/145 natural skills have a row in the registered full P4G catalogue; 21 have no row. The Fusion Tool skill data has 121 Chagall donor names and three Shuffle-Time-only cases. The full 124-row price/rank/donor transcription is complete in section 52.4, and section 53 maps all 383 natural-skill occurrences across the 57 standalone profiles (354 card-listed / 29 no-card).
- **12 index-only skill definitions:** all 12 have structured effect/parameter rows. Evade Physical remains ×1.4 in Fusion Tool/VelvetCalc versus ×3 in MTWildwood; do not count Fusion Tool and VelvetCalc as independent because VelvetCalc says its fusion data is based on this project.
- **Fixed special recipes:** structured data matches the existing Yatsufusa, Tam Lin and Trumpeter ingredient sets. Do not regenerate the 8,178 existing normal-fusion pairs.
- **Newly reconciled:** the completed 124-card price/rank/donor table is joined to all 383 natural-skill occurrences across the 57 standalone profiles (354 card-listed, 29 no-card, zero unmapped); see section 53. This closes the per-profile card-presence mapping, not the entire acquisition checklist.
- **Still unresolved:** individual-skill inheritance exceptions; Abaddon/Nebiros/Yurlungur Ailment eligibility; exact dungeon floors/conditions; White Rider/Belial/Hachiman formula disagreements; Tam Lin single-source status; Fortune evolution-form independent evidence and Sukuna-Hikona stat conflict; direct North American Switch verification.
- **No completion promotion:** 58 roster rows / 60 forms; 0 complete; 19 partial rows; 39 full checklist audits still outstanding; 41 individual-form audits outstanding; overall coverage remains historical 113/226 (110/205 standalone + 3/21 party forms). Shared extraction is reusable evidence, not a substitute for the full per-form checklist.
- **Next action:** continue the 60-form profile checklist using the completed per-profile card mapping in section 53 and inheritance-category screen in section 54. Focus only on unresolved profile-specific prerequisites, independent corroboration and acquisition evidence that the registered source pool can actually establish. Do not restart card crosswalks, inheritance-category mapping, profile extraction, recipe derivation or natural-progression transcription. Do not begin levels 71–100 or UI work.


- **P4 versus Golden skill effects:** section 52.3.1 now records all 17 Golden overrides that apply to natural skills in this batch, with exact changed costs, ailment/instakill chances and accuracy. The other 128 natural skill names have no Golden override row in this dataset; do not treat that absence as proof of no version difference.


- **Per-profile inheritance screening:** section 54 applies the registered English P4G category matrix to all 383 natural-skill occurrences across 57 standalone profiles. 54 profiles are mapped (345 category-compatible, 18 category-incompatible); the 20 skill occurrences on Abaddon, Nebiros and Yurlungur remain unresolved because the English matrix has no Ailment inheritance row. This is a screening result, not an individual-skill exception list or transfer guarantee.


- **Full form coverage map:** section 55 now indexes evidence and named/shared blockers for all 60 forms (57 standalone plus three Fortune forms). It is a checklist triage map, not completion. Formal status remains 0 complete / 19 partially reviewed roster rows / 39 full row audits outstanding / 41 individual-form audits outstanding / 113 of 205 overall.


**Historical-note warning:** The dated 49–70 entries below preserve research history and counts at the time they were written. Their old batch status and next-persona instructions are superseded by the current 226-form checkpoint and section 79. Do not follow those historical next actions.


## Persona 4 Golden quest research — full-list audit (2026-12-05)

- **Detailed evidence authority:** [QUEST_RESEARCH_AUDIT.md](QUEST_RESEARCH_AUDIT.md), with canonical quest records in `data/daily-life.js` and source provenance in `SOURCES.md`.
- **Scope:** all 69 Golden quest IDs (1–69). The roster already exists; do not rebuild it.
- **Status:** original registered-source review complete; user-authorized expanded written-source pass is now active. Three targeted supplements now add evidence for Q21, Q22, Q35, Q37/Q47, Q40, Q41, Q47/Q51, Q52, Q54, Q55, Q57 and Q60, plus new Q61–Q69 January route/date claims from AstraVoy. Full evidence acceptance remains open because material reward, prerequisite, date, floor and item-route disagreements remain.
- **Reusable findings:** Q7–15 Fox quest lifecycle; Q47 must be completed and handed in before Q51 is accepted; Q30/Q35/Q36/Q43/Q52 conservative November 16 target; Q53 does not inherit Q52's cutoff without evidence; Q60/Q61/Q66/Q67 have multi-stage acquisition and hand-in requirements.
- **Newly surfaced discrepancies:** Q21 reward (Antibiotic Gel vs Heal Jelly), Q22 feeding count, Q35/Q40/Q41 reward wording, Q54 feeding duration, Q60 fishing conditions, Q67 intermediate weapon versus quest reward, and Q68 date. Full list and source claims are in the audit.
- **Source policy:** user-authorized expansion to new English-language written sources for quest research only. Videos and Japanese-language/Japanese-guidebook-derived claims remain excluded. Preserve actual platform labels and do not claim direct North American Switch capture.
- **Next action:** continue only targeted new-source checks for unresolved quest claims. Do not repeat completed comparisons or change canonical data/UI/tests/save structures during this research-only phase.


### Fourth quest-source pass — 2026-12-05

- Inspected Final Weapon's English 69-quest guide (Payne Grist, 2023-01-18; platform/build unstated). Detailed claim reconciliation is appended to SOURCES.md and QUEST_RESEARCH_AUDIT.md.
- New comparison strengthens Q42 as Q55's prerequisite and Assault Signal as one Q57 reward claim; it also repeats AstraVoy's Q41 Aug 9/Q34 and Q51 Oct 9/#11 claims. Q51 #11 is treated as a likely numbering error; Golden Q24 remains the stronger working prerequisite.
- Q47 Oct 12 and Q52 Q36 gain further support. Q41 date/prerequisite, Q47/Q51 floors and dates, Q52 date, Q55 prerequisite, Q57 reward and Q60 weather remain explicitly conflicted.
- Q61–Q69 now have a second full-list comparison for their routes, dates and prerequisites. Q62/Q63 floor bands, Q68 date and Q69 answer wording remain source-specific.
- **Disposition:** all 69 quest IDs have now been reviewed; the priority claims received targeted comparison. Evidence reconciliation for this source pass is complete, but the audit is not direct-Switch verified and the named conflicts remain open. No canonical quest data, UI, tests or save structures changed.


### December 2011 targeted evidence follow-up — 2026-12-05

- At the user's explicit request, a narrow follow-up reused the already-registered Neoseeker FAQ/Walkthrough v1.20 for its December date sections. No new website or source ID was added.
- The indexed-only excerpt adds day/night candidate-list comparisons for December 8–22 and source-specific date mentions for Q56 (December 8) and Q60–64 (December 12). The page remains inaccessible directly; platform/build and December contributor attribution are not established.
- The candidate comparison is not exhaustive and does not justify changing formal date/category statuses. The quest-date mentions are not explicit earliest-availability claims and conflict with other existing route dates; retain them as unresolved source-specific evidence.
- **December status precedence:** the December 4 closure record remains in force (formal research and player-facing content-readiness gates passed with documented limitations). This user-requested evidence follow-up does not silently reopen the formal closure, alter classifications or authorize UI/content implementation. Manual device/accessibility QA remains outstanding as a separate follow-up.
- **Next:** continue only claim-specific evidence work against existing registered sources where a concrete gap remains. Do not restart the 69-quest comparison, convert candidate omissions to no-entry, or change canonical data/UI/tests/save structures.


### December quest-date claim follow-up — 2026-12-05

- Rechecked only the named Neoseeker FAQ date claims against already-registered, directly inspected quest guides.
- Q56: Neoseeker's indexed December 8 “available today” mention conflicts with RPG Site, Final Weapon and a Vita-labelled GameFAQs walkthrough, all of which place it on November 22.
- Q60–64: Neoseeker's indexed December 12 “available today” mention conflicts with RPG Site and Final Weapon, both of which place all five on January 10.
- Keep the Neoseeker excerpts as source-specific outliers; do not convert them to first-availability dates or alter canonical records. Platform labels and direct-access limitations remain visible.
- December 4 formal closure remains unchanged. No classifications, aggregates, canonical data, UI, tests, save structures, PRs, merges or deployments changed.


### December 17 / 21 candidate-list cross-check — 2026-12-05

- Checked only the two previously identified Neoseeker night-list mismatches against the already-registered `megaten-golden-calendar` source.
- December 17 night: Neoseeker's indexed-only Tower/Fortune list is partially corroborated by the directly inspected calendar, which lists Tower/Fortune/Hanged Man.
- December 21 night: Neoseeker's indexed-only Devil/Fortune/Chariot list exactly matches the calendar's night-availability entries.
- The calendar is Japanese-guidebook-derived and explicitly warns about date and conditional-availability discrepancies. Neoseeker remains indexed-only and inaccessible directly. Neither source is direct North American Switch evidence.
- This adds positive support for the two Neoseeker lists but does not reconcile them against the existing candidate arrays, establish exhaustiveness, or justify changing candidates/classifications or treating omissions as no-entry.
- December 4 formal closure remains unchanged. No canonical data, central aggregates, UI, tests or save structures changed.


### Quest availability and item-acquisition follow-up — 2026-12-05

- Reused the existing 69-quest review and the already-registered RPG Site and GameRiv guides; no new sources were discovered or added.
- Added a targeted Q1–6 availability/giver/item-floor reconciliation and clarified that Q7–15 availability is sequential after the preceding Fox request, not a single May 6 acceptance date for all nine.
- Added the Q1–15 item dependency crosswalk: fixed TV-world pickup, early dungeon drops, character/shop item handoffs, multi-evening task, stat-gated dialogue, wallet pickups, and the two-stage Guardian fishing/rod route.
- Q4–6 enemy floors remain source-disputed (GameRiv 6–7F; RPG Site around 7F; existing core notes 5–7F). No canonical values changed.
- Reuse the recorded Q7–15 chain; next item batch should continue only the remaining item-bearing quests, with priority on the records listed in ITEM_ACQUISITION_RESEARCH_AUDIT.md section 9.5.
- Research/documentation only. No canonical data, application code, UI, tests, save structures, PRs, merges or deployments changed.


### Q16–22 quest availability and item crosswalk — 2026-12-05

- Added source-scoped availability/giver/prerequisite notes for Q16–22 using only registered RPG Site and GameRiv guides.
- Recorded Q19's scooter/Okina access gate separately from quest-ID prerequisites, and Q20–22's sequential chain despite their shared June 3 date.
- Added the Fitting Board, Suspicious Pole, Peach Seed, tissue-distribution and fish-feeding dependency edges.
- Kept Q16–17 floor discrepancies, Q21 reward mismatch and Q21–22 feeding-count disagreement unresolved.
- Guardian/fish reuse and consumption remain unproven across Q15/Q20–22/Q60/Q67. No combined mandatory catch total is claimed.
- Continue from the remaining item-bearing records in ITEM_ACQUISITION_RESEARCH_AUDIT.md section 9.5; no new source discovery or implementation work.


### Rescue Tracker implementation — 2026-12-05

- Reused the already-indexed rescue deadlines: June 4, July 9, August 12, October 5, November 20 and December 24.
- Preserved December 22 as a conservative recommended dungeon-clear target for the December 24 absolute deadline, not a second hard deadline.
- Other rescues have no earlier fixed recommended date recorded in the current milestone evidence; the UI advises clearing before the deadline without inventing a date.
- Added an additive, date-keyed `rescueProgress` save field for preparation, dungeon exploration, final-objective and rescue-confirmation state. The legacy `state.rescued` flag remains compatible with the first indexed rescue.
- No missed/failed status is modelled. Future dungeon/objective detail remains behind the seven-day boundary while deadline dates remain visible.
- This is a UI/save-compatibility implementation, not new rescue research or a claim of direct Switch verification. No deployment was performed.


**Final verification:** GitHub Actions #2641 passed **1110/1110** on the exact final branch HEAD `b9e9f10ee4c0de8094ba44073fd8d91a620f1a39`. The implementation commit also passed as Actions #2640. No deployment was performed.


## v0.8.29 deployed preview QA — 2026-12-05

- Side-by-side preview: https://smudge3000.github.io/p0gger0n1/preview/v0.8.29/; production root stays v0.8.25.
- Published main commit: `d13870332f83ce3dffcf8af1eaaf1507109de1af`; Pages deployment #146 [run 47562167458](https://github.com/smudge3000/p0gger0n1/actions/runs/47562167458) succeeded.
- Browser QA: Actions #2677 [run 47562168284](https://github.com/smudge3000/p0gger0n1/actions/runs/47562168284) passed desktop/mobile navigation and page checks, date and Rescue Tracker save persistence, 30-asset service-worker cache, offline reload and zero uncaught browser errors.
- Screenshot artifact: https://github.com/smudge3000/p0gger0n1/actions/runs/47562168284/artifacts/15950950575.
- Visual note: Calendar still stacks its datebook index and full daily timeline beneath the compact month grid. Consider collapsible secondary sections in a future usability pass.
- PR #87 remains untouched; the research branch remains separate from main.


## v0.8.30 presentation and preview QA — 2026-12-05

**Authorization and scope:** The user explicitly authorized the requested application/UI and browser-test changes for this pass. This is a presentation and QA update, not new gameplay research.

- Calendar presentation now prioritizes the supported May 23–31 month grid and omits the misleading earlier-May date index from the visible view. Existing date/source records were not rewritten.
- The top mini rescue count is derived from the same six indexed rescue milestones as the full Rescue Tracker. No missed/failed state was introduced.
- Quest Journal item/acquisition descriptions are rendered as formatted text rather than raw HTML strings.
- Daily Plan highlights actual indexed date-specific activities, filters placeholder “Daily notes” rows from activity highlights, and collapses empty fallback daybook text.
- Suggested checks, optional Afternoon/Evening candidate lists, schedule-source provenance, datebook references and longer-range progress sections are collapsed by default. Their content remains accessible through disclosures.
- v0.8.30 version labels and the candidate service-worker cache are synchronized.

**Verification:** Actions #2710 [run 47565401565](https://github.com/smudge3000/p0gger0n1/actions/runs/47565401565) passed on code/test HEAD `15ddaae6d815f32af9052f79ea28c6ab1c25b1cd`: smoke **1126/1126**, preview integrity **24 scripts / 30 offline assets**, and desktop/mobile browser QA passed. Browser coverage included real navigation clicks, Calendar, Combat, Daily Plan activity and disclosure behaviour on mobile/desktop, Quest Journal, Inventory, Rescue Tracker, save persistence, service-worker cache and offline reload. Screenshot artifact: [run 47565401565](https://github.com/smudge3000/p0gger0n1/actions/runs/47565401565/artifacts/15951936914).

**Limitations and boundaries:** Automated responsive-browser screenshots were visually reviewed. Physical-device/touch, keyboard-only and screen-reader QA remain outstanding. No source discovery, canonical game-data edits, save-schema changes, PR edits, merge or deployment occurred. The v0.8.30 candidate folder is on the research branch only; published preview remains v0.8.29 and production root remains v0.8.25. PR #87 remains untouched.


**Final documentation-head verification:** Actions #2711 [run 47565617655](https://github.com/smudge3000/p0gger0n1/actions/runs/47565617655) also passed on the exact documentation HEAD `9b67d83e78b3189e4f0ad99b01e634ef147c6d19`: smoke **1126/1126**, preview integrity **24 scripts / 30 offline assets**, and desktop/mobile browser QA both succeeded. No application code changed in that documentation-only commit.


**Latest exact-head verification:** GitHub Actions #2712 [run 47565749224](https://github.com/smudge3000/p0gger0n1/actions/runs/47565749224) passed on candidate/docs HEAD `96b34cf7fad5dba425a0ae9379743e3637c0c1a9`: smoke **1126/1126**, preview integrity **24 scripts / 30 offline assets**, and desktop/mobile browser QA succeeded. The run includes the final mobile activity and collapsed-candidate checks.


### v0.8.30 side-by-side preview publication — 2026-12-05

- Published the isolated candidate from research HEAD `239c8f31682db028e2385549331c058718058890` to `main` as commit `235d8b80cdb2b483f3f631b8f3b9240b2a4ab697`.
- Only 30 candidate files plus `.nojekyll` were added under `preview/v0.8.30/`; no root application files were changed.
- GitHub Pages deployment #147 (run `47566848977`) completed successfully. Preview URL: https://smudge3000.github.io/p0gger0n1/preview/v0.8.30/
- Production root remains v0.8.25; root service-worker cache remains v0.8.25. PR #87 remains open/draft/untouched; no merge of the research branch.
- Candidate QA remains Actions #2713 (run `47565923065`) on exact HEAD `239c8f31682db028e2385549331c058718058890`: smoke 1126/1126, preview integrity 24 scripts / 30 offline assets, desktop and mobile browser QA passed.
- Main publication push Actions #2714 (run `47566850425`) was still in progress at the time of this note. Its result must be checked before claiming main-push smoke verification.
- Next implementation direction is information hierarchy and practical interaction: next recommended action, deadlines, prerequisites/blockers, activity slots, check-off, planning views and progress visualizations. Avoid a wholesale visual redesign or decorative duplicate dashboards.
- Physical-device/touch, keyboard-only and screen-reader QA remain outstanding, including focus visibility/order, touch targets, contrast and reduced-motion checks.

 
## v0.8.30 player-informed usability review — first implementation pass (2026-12-05)

- Baseline: published side-by-side preview `https://smudge3000.github.io/p0gger0n1/preview/v0.8.30/`; research candidate baseline HEAD `239c8f31682db028e2385549331c058718058890`; Actions #2713 passed 1,126/1,126 with desktop/mobile browser QA. Publication push Actions #2714 also passed.
- Review finding: next-action and deadline data existed, but the Today overview gave the rescue card first and the briefing used a flatter list. The Daily Plan hid its primary candidate checklists behind collapsed disclosures and showed checked counts without a visual/accessible denominator. Mobile bottom navigation did not offer a direct Plan destination.
- Implemented on the research branch: next-action-first overview with reason and direct action; visible secondary urgent reminders; progressively disclosed non-urgent suggestions; accessible rescue progress meter; expanded current-day activity checklists with per-slot progress meters; expanded current-date suggested checks; direct mobile Plan navigation with accessible selected state; reduced-motion support.
- Preserved: all existing date-keyed activity and rescue progress, localStorage key, save schema, six rescue deadlines, December 22 recommendation versus December 24 absolute deadline, seven-day detail boundary, source/provenance disclosures, optional-event metadata-only rules, canonical gameplay data, platform/source uncertainty and spoiler safeguards.
- No new source discovery, canonical research/data edits, PR #87 changes, merge, production-root changes or deployment.
- **Verification:** research candidate HEAD `0737fbc072be06fbb3b61766cfd50792a331cfb5`; Actions #2734 [run 47567656089](https://github.com/smudge3000/p0gger0n1/actions/runs/47567656089) passed **1,135/1,135** smoke checks and preview asset parity. Desktop/mobile browser QA passed with zero browser errors, 30 cached assets and a successful offline reload. Continue by checking exact-head GitHub Actions and desktop/mobile browser QA; then assess upcoming deadline/action grouping and manually review keyboard focus/order, screen-reader names/status announcements, touch targets, muted-text contrast and reduced-motion behaviour.

 
- Added a next-seven-in-game-days reminder sheet to Today and Plan using existing `deadlineRows()` evidence. It shows only entries already within the existing seven-day boundary and links to the full Missables page; farther details remain hidden.
- Added item/date/slot-specific `aria-label` values to Daily Plan activity checkboxes. Existing checked state and date-keyed storage remain unchanged.
- Browser QA now checks next-action prominence, near-term deadline visibility, expanded checklists, accessible progress meters, activity-specific checkbox names, mobile Plan quick navigation and selected state, reduced-motion behaviour, and existing save/offline behaviour.
- Browser QA screenshots: desktop/mobile Calendar, Combat and Daily Plan. Visual inspection confirms the deadline sheet and checklists are visible without displacing the primary daily planning flow. Automated QA does not claim manual assistive-technology or physical-device testing.
- Research branch candidate preview index is synchronized with root for parity testing. The published main-branch v0.8.30 preview remains unchanged; production root remains v0.8.25. PR #87 remains draft/open/unmerged and untouched. No merge or deployment.
