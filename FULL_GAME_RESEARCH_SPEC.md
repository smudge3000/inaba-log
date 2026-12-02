# Inaba Log — Full-Game Research Specification

**Status:** Approved research scope; research and verification are in progress, not complete.  
**Checkpoint:** 2026-12-02  
**Target game:** Persona 4 Golden, North American Nintendo Switch release  
**Primary purpose:** Build a reusable, provenance-aware reference database before broad application integration.

## 1. Objective and superseded scope

Research the entire playable game and its reference systems, organize the findings into canonical reusable datasets, cross-reference them, preserve uncertainty, and publish a measurable coverage/readiness audit.

This specification supersedes earlier project restrictions that:
- began calendar coverage on May 23, 2011;
- excluded retrospective calendar research before May 23;
- deferred December–January calendar research;
- treated the level 1–40 Persona slice as the eventual Persona-profile scope;
- deferred Triangle Spread and other advanced fusion systems from the research target.

Those items remain accurate descriptions of earlier implementation milestones, not current limits on the research programme. The historical May 23–November 30 work must be preserved and extended, not restarted.

The user's personal save state is separate from general game research. Do not infer the current in-game date, level, ranks, choices, or completed activities from old conversation snapshots or research documents.

## 2. Platform and evidence boundary

- North American Nintendo Switch P4G is the target compatibility baseline.
- Vita, PS4, Xbox Series X, PC/Steam, Japanese guidebook-derived calendars, and other P4G sources may be supplementary evidence.
- Every source record must identify its platform/version or state that the platform is unknown.
- A source labelled for another platform is not direct Switch verification.
- Preserve date, naming, mechanic, route, and availability disagreements.
- Do not import or copy guide prose, artwork, or unlicensed datasets. Independently summarize factual findings and check reuse terms.

## 3. Research domains

### A. Full playable calendar and daily life

Research all playable dates, including early dates before May 23 and later/epilogue periods. For every relevant date, investigate school status, weather, time slots, story restrictions, locations, Social Link opportunities, character schedules, phone and other invitations, jobs, books, quests, shopping, TV shopping, household activities, outdoor activities, optional activities, dungeon restrictions, one-time rewards, deadlines, and missables.

Keep the existing 13 calendar categories distinct unless a documented schema improvement is justified. A category with no entry is not automatically unavailable. Every date/category cell must retain a classification and evidence note.

### B. Social Links and relationships

Cover all links, schedules, rank prerequisites, dialogue prompts and alternatives, point values, affinity, rank-up conditions, invitations, hangouts, phone calls, special events, deadlines, branches, mutually exclusive outcomes, reversals, and reconciliation. Separate general mechanics from save-dependent player progress.

### C. Books, quests, school, and exams

Build complete catalogues for books and quests, including acquisition, deadlines, prerequisites, required quantities, sources, rewards, repeatability, and version differences. Research classroom and exam answers, school events, schedules, and attribute requirements/gains.

### D. Personas, skills, and fusion

Target detailed, source-traceable profiles for the complete 205-Persona Golden catalogue. Expand beyond the existing 90 detailed level 1–40 profiles and 115 summary-only ingredient records. Cover stats, affinities, skills, learn levels, inheritance, acquisition, Shuffle Time, fusion restrictions, normal fusion, fixed special fusion, Triangle Spread, other advanced fusion systems, skill cards, and worked inherited-skill routes. Preserve the existing 241-versus-240 recipe-count disagreement and all unresolved inheritance/acquisition conflicts until resolved by evidence.

### E. Dungeons, enemies, bosses, and combat

Build full-game dungeon and encounter reference coverage: structure, floors, enemy identities, weaknesses, resistances, immunities, skills, behaviours, drops, materials, chests, bosses, special encounters, rewards, and restrictions. Generic combat reference may be available independently of story-revealing progression information.

### F. Items, equipment, shops, and economy

Research weapons, armour, accessories, consumables, materials, drops, chest contents, shop inventories, stock changes, crafting/customization, selling, TV shopping, special items, and one-time rewards. Link equipment requirements to material sources where evidence supports it.

### G. Jobs and optional systems

Cover part-time jobs, schedules, requirements, rewards, attribute gains, special job events, fishing, bug catching, gardening, cooking, shrine activities, scooter outings, movies, and other optional systems. These are now in scope; earlier deferrals are superseded.

### H. Completion and miscellaneous systems

Research costumes, achievements/trophies, endings and their requirements, New Game Plus, hidden mechanics, one-time events, and other useful completionist references where reliable evidence exists.

## 4. Canonical record requirements

Use stable IDs and references rather than repeating the same facts in calendar files, UI modules, and domain summaries.

Each record should carry the fields appropriate to its domain:
- stable ID and canonical name;
- domain/category and aliases;
- date/date range, where relevant;
- prerequisites, conditions, and dependencies;
- linked record IDs;
- source references and field-level provenance;
- verification status and confidence;
- platform/version applicability;
- last-checked date;
- conflict, limitation, and uncertainty notes;
- spoiler classification and surface restrictions, where relevant.

Keep these concepts separate:
1. research coverage (whether the subject has been investigated);
2. verification status (how strongly its claims are supported);
3. gameplay conditions (conditional, save-dependent, route-dependent);
4. spoiler policy (when information may be shown);
5. application integration (whether the UI consumes the record).

Do not treat any one of these as a substitute for another.

## 5. Verification classifications

Preserve the current calendar classifications and their semantics:
- not_researched;
- indexed_unverified;
- verified_no_entry;
- source_conflict;
- source_cross_checked;
- conditional_entry;
- save_dependent.

Domain-specific records may retain more detailed verification labels where already established, such as single-source, cross-checked, provisional, or in-game checked. Do not silently translate between classification systems or promote a search-index excerpt to verified evidence.

A verified no-entry finding must state the scope of the reviewed source(s). It is not a universal proof that an activity cannot exist. An empty array, missing field, or guide omission is not evidence of absence.

## 6. Data architecture approach

Do not create one file per topic by default, and do not force unrelated records into one enormous file. First map the current architecture and choose the smallest maintainable set of canonical stores.

Existing source-backed foundations to preserve include:
- daily-life.js: quest, school-answer, exam, and weather reference data;
- month-specific calendar files and late-calendar.js: datebook and schedule data;
- calendar-coverage-audit.js: per-date/per-category evidence classifications;
- social-progression.js: Social Link answers, deadline/stat milestones, and level pacing;
- persona-index.js: detailed Persona profiles;
- persona-skills.js: natural skill definitions and inheritance rules;
- persona-fusion.js: ingredient index, normal recipes, special recipes, and fusion metadata;
- bathhouse.js and related encounter references: existing dungeon/floor material;
- expansion.js: existing cross-date facts and activity reference material;
- SOURCES.md: central source registry and provenance narrative.

These are an inventory, not a final schema mandate. During the audit, map each existing field to a canonical domain, identify duplication, and recommend only necessary consolidation. Do not perform a broad data migration or application rewrite as a prerequisite for research.

## 7. Research sequence

1. Audit repository, branches, open PRs, existing data, source ledger, and tests.
2. Build a complete full-game domain/date coverage map, including all earlier and later calendar periods.
3. Complete the full calendar and date-specific availability research in coherent date/category batches.
4. Reconcile Social Link progression and all interaction types.
5. Complete books, quests, school, exams, invitations, jobs, and time-sensitive activities.
6. Complete item, equipment, shop, and economy references.
7. Expand Persona profiles, skills, cards, fusion systems, and inherited-skill routes.
8. Complete dungeon, enemy, boss, combat, and drop references.
9. Complete outdoor/optional activities and miscellaneous completion systems.
10. Cross-reference domains, validate source links and dependencies, and preserve unresolved conflicts.
11. Produce a final quantitative coverage, confidence, and integration-readiness audit.

For each batch: inspect existing records first; research only gaps or insufficiently supported claims; add sources at the time of research; update canonical data; validate IDs, schemas, and links; update coverage counts; and record blockers. Do not repeat completed research just to reorganize it.

## 8. Spoiler and privacy safeguards

Researching future content is allowed. Progress reports and user-facing summaries must not disclose future story events, revelations, or date-specific discoveries. Use neutral progress descriptions.

Preserve the existing maximum seven-day-ahead Daily Plan boundary. Do not leak protected future details through default views, search, summaries, accessible labels, source links, or unguarded reference links. Generic Persona, enemy, skill, weakness, fusion, and equipment reference data may remain visible as permitted by the existing policy.

Keep personal save state out of canonical game data. Never infer save progress from an old snapshot. No save-schema, localStorage, backup/restore, or personal-progress migration is authorized by this research scope.

## 9. Efficient validation

During research:
- validate schemas, required fields, stable IDs, duplicate records, date ranges, source references, and cross-domain links;
- use targeted tests for the affected data;
- do not rerun the full smoke suite after documentation-only edits unless the workflow requires it or the change warrants it.

During integration:
- run targeted tests after each coherent integration batch;
- run relevant application tests when application code changes.

At the end:
- run one comprehensive data validation;
- run the full required smoke suite on the exact final head;
- verify GitHub Actions and branch consistency.

Fewer redundant test runs must not mean weaker verification. Never remove or weaken tests to manufacture a pass.

## 10. Integration readiness

Before broad integration, provide:
- canonical dataset-to-application mapping;
- existing modules that can consume each dataset;
- duplicated/obsolete records proposed for retirement;
- missing application capabilities;
- spoiler-gating requirements;
- staged integration plan;
- test plan and acceptance criteria.

A researched record is not automatically verified; a verified record is not automatically integrated. Prefer small, reversible integration batches that preserve existing application behaviour and visitor saves.

## 11. Completion criteria

The research foundation is ready for broad integration only when:
- every requested domain has an explicit inventory and measurable coverage denominator where one can be established;
- every playable calendar period has been investigated or explicitly marked not researched;
- all important records have traceable sources and platform labels;
- conflicts and save-dependent conditions remain explicit;
- all canonical IDs and cross-references validate;
- research, verification, spoiler, and integration statuses are reported separately;
- unknowns and unavailable evidence are visible rather than fabricated;
- the application integration plan is staged and does not require a large rewrite;
- exact tests and their scope are documented.

Do not claim 100% completeness unless the coverage audit demonstrates it.
