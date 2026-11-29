# Inaba Log — Persona Research Specification

**Status:** Approved research and implementation brief  
**Game scope:** Persona 4 Golden only  
**Progression guide start:** May 23, 2011  
**First complete Persona indexing milestone:** Base levels 1–40 inclusive  
**Database ambition:** All 205 Persona 4 Golden Personas  
**Fusion scope:** Normal two-Persona fusion and fixed special fusion  
**Spoiler policy:** Future content hidden by default

This document defines the agreed scope and data requirements. Section 11 records the current implementation and verification status; the all-205 Persona compendium remains a longer-term target.

## 1. Product goals

Inaba Log's Persona area has two connected purposes:

1. **Reference database:** searchable catalogue of every Persona in Persona 4 Golden, with detailed profiles.
2. **Progression companion:** practical, balanced recommendations that connect Persona profiles, skills, affinities, fusion recipes and the player's current story progress.

The catalogue ambition remains all 205 Golden Personas. The first complete Persona indexing milestone is every Persona with a compendium/fusion **base level from 1 through 40 inclusive**. This supersedes the earlier 22–30 starter slice. The daily-life guide begins on May 23. Do not add a retrospective May 1–22 daily walkthrough.

## 2. Player-specific progress and privacy

Do not store the user's current date, player level, difficulty, party composition, rescue status, inventory, roster, or encountered identities in this committed research specification. Personal progress belongs in the user's local save and should be consulted only when the user explicitly provides or tracks it. Do not infer a player's current state from the default reference date, expected route, level recommendations, or public walkthroughs.

Owned-only fusion and availability recommendations require the actual local roster/compendium and explicitly tracked progress. Until that information is available, present general research separately from personal eligibility and do not invent owned entries.

## 3. Scope boundaries

### Included
- Persona 4 Golden data only; do not mix in original Persona 4, Persona 4 Revival, Persona 5 or other games.
- All 205 Personas in the Golden compendium as the long-term catalogue target.
- Complete profile coverage for every Persona whose base level is 1–40 inclusive as the first Persona indexing milestone.
- Base level, Arcana, five base stats and seven affinity categories (Physical, Fire, Ice, Electric, Wind, Light, Dark).
- Initial skills and natural level-up skills.
- Skill descriptions, elements/categories, costs and inheritance eligibility where verifiable.
- Normal two-Persona fusion, including same-Arcana behavior and invalid pairings.
- Fixed special fusion recipes and their ingredient/unlock requirements.
- Availability, level gates, Social Link gates and spoiler classification.
- Balanced, contextual progression recommendations.
- Searchable catalogue plus individual detailed profiles.

### Deferred
- Triangle Spread / three-Persona fusion.
- Other advanced or New Game+ fusion systems.
- Full skill-card acquisition catalogue and recipe-specific inherited-skill chains; the current skill catalogue has no card-location fields and normal recipes are ingredient pairs only.
- Complete eight-slot inheritance optimization.
- Personal owned-only fusion routing until a current roster/compendium is supplied.

Shuffle Time routes are part of the 1–40 acquisition audit. A missing pool must be classified as a starting, fusion-only or unresolved source-disagreement case; an empty list alone is not evidence that no route exists.

Do not describe the first release as covering all fusion mechanics. It covers normal and fixed special fusion; Triangle Spread is explicitly deferred.

## 4. Persona profile schema

Each Persona record should support:

### Identity
- Stable internal ID
- Canonical English name
- Arcana
- Base level
- Normal-fusion eligibility / special-fusion-only status
- Spoiler tier

### Stats and affinities
- Strength, Magic, Endurance, Agility, Luck
- Physical, Fire, Ice, Electric, Wind, Light and Dark affinity
- Use explicit values such as weak, normal, resist, null, repel and drain, according to the source's terminology.
- Unknown or unverified values must remain unknown; never silently treat missing values as normal.

### Skills
- Initial skills
- Natural level-up skills and exact learn levels
- Skill category and element
- Effect, target, cost and other mechanical fields where sourced
- Unique-skill status, if applicable
- Skill-card availability/source, only when verified

### Inheritance
- Persona inheritance type
- Eligible skill categories
- Explicit exclusions and unique-skill restrictions
- Source and verification notes

Do not infer inheritance eligibility from an ingredient merely possessing a skill. A fusion recommendation must validate the receiving Persona's inheritance rules.

## 5. Fusion recipe schema

Each recipe should include:
- Result Persona ID
- Fusion type (normal or special)
- Ingredient Persona IDs
- Ingredient base levels
- Result base level and Arcana
- Level calculation / player-level restriction
- Social Link or other unlock requirements
- Whether the recipe is valid in Persona 4 Golden
- Whether ingredients are obtainable at the current story stage
- Candidate inherited skills, clearly distinguished from guaranteed inheritance (deferred in the current recipe matrix; do not imply the ingredient-pair list contains an inheritance plan)
- Source IDs, verification status and discrepancy notes

For normal fusion, retain the Arcana chart and level-selection rule as separate mechanics. Same-Arcana fusion uses its own level-selection behavior. Fixed special fusions bypass the normal Arcana chart and require their named ingredient set. Validate all recipe results against a P4G-specific calculator and an independent source where possible.

The Fusion Lab should show every valid recipe in the full reference view. It may highlight currently accessible/practical options, but must not silently omit other valid recipes.

## 6. Availability and spoiler metadata

Story availability and fusion eligibility are separate concepts. Each Persona/recipe should be able to record:
- Earliest known in-game date or story phase
- Dungeon / rescue / story prerequisite
- Protagonist level requirement
- Social Link Arcana and rank requirement, or an explicit review status explaining that no Persona-specific gate was found in consulted sources
- Story prerequisite, or an explicit route-dependent / not-found / unknown status
- Special unlock condition, including required fusion spread and any source disagreement
- Spoiler tier
- Confidence / verification status and source IDs for each prerequisite review

Suggested spoiler tiers:
- current: safe for the current progression window
- future: later-game acquisition or mechanics; hidden by default
- major: reveals a major story-related Persona, unlock or plot association; strongly gated

Do not use base level as a proxy for spoiler severity. A low-level Persona can still have a story-specific unlock. Future content must not leak into default search results, progression recommendations or previews. Explicit user reveal should be required.

A null Social Link requirement or empty story/unlock array must never be interpreted as proof that no requirement exists. Every profile must include a prerequisite-review status, source IDs and last-checked date. Use explicit values such as `no_persona_specific_gate_found_in_consulted_sources`, `route_dependent`, `required_spread_unlock`, `source_disagreement`, or `unknown`. Keep route-dependent dungeon/ingredient access separate from Persona-specific hard gates.

The existing app uses a seven-in-game-day spoiler boundary for calendar details. Preserve existing behavior and treat Persona spoiler controls as an additional data-level gate, not a replacement.

## 7. Recommendation methodology

Recommendations are editorial assessments, not official game rankings. Use five dimensions:
1. Offense: useful physical and elemental damage.
2. Defense: weaknesses, resistances and survivability.
3. Utility: healing, buffs, debuffs and status support.
4. Flexibility: usefulness across varied encounters.
5. Investment: player level, fusion availability, ingredient effort and cost.

Possible editorial roles: generalist, specialist, defensive, support, fusion material and situational.

Optimize for a balanced, practical roster and explain complementary roles without assuming a particular party composition, skill build, inventory, or player progress. Explain why a Persona is worth keeping, upgrading, fusing or using situationally. Never recommend a replacement based on level alone.

## 8. First complete indexing milestone: base levels 1–40

The first complete Persona indexing milestone covers **every Persona whose canonical Persona 4 Golden base level is 1–40 inclusive**. Base level means the compendium/fusion base level, not the trained level of a Persona in the player's roster. Fusion calculations use base levels. Keep this distinction visible in the UI and documentation.

Every in-range Persona must have a complete, source-traceable profile:
- Canonical English name, stable ID, Arcana, base level and normal/special fusion status.
- All five base stats and all seven affinities.
- Initial skills and the complete natural level-up skill progression, with exact learn levels.
- Skill definitions and mechanics (category/element, effect, target, cost and relevant restrictions) wherever verifiable.
- Inheritance type, eligible categories and explicit restrictions.
- Acquisition and availability details: fusion/access method, location or source where applicable, protagonist-level gates, Social Link/unlock requirements, story prerequisites and spoiler tier.
- Practical editorial role/recommendation, clearly separated from hard game facts and without assuming the user's current save.
- Field-level source provenance, verification status, last-checked information and explicit notes for unknowns or conflicts.

Fusion coverage is part of this milestone, not an optional claim: record normal-fusion eligibility and fixed special-fusion status for every in-range Persona, and build the complete valid normal/special recipe matrix for in-range results. Include any out-of-range ingredient records needed to explain those recipes, but do not imply those ingredient Personas have full profiles unless they independently meet the 1–40 range. Clearly distinguish all valid recipes from currently practical recipes. Triangle Spread remains deferred.

Work in auditable subphases: (A) establish the canonical in-range roster and expected count from independent P4G sources; (B) complete and verify Persona profiles, skills, affinities and inheritance; (C) complete acquisition/availability and spoiler metadata; (D) complete and validate the normal/special fusion recipe matrix; (E) integrate searchable profiles and recipe links into the app and add regression tests. Do not call the milestone complete until all subphases and acceptance criteria are met.

Recommendations must distinguish generally obtainable options from player-specific eligibility. Never infer current availability from a date, level, or expected story route; use only explicitly tracked progress.

## 9. Data architecture proposal

Keep data normalized and split by subject:
- personas: identity, Arcana, base level, stats and affinities
- skills: canonical skill definitions
- persona-skills: initial skills and natural level-up progression
- inheritance: inheritance categories and eligibility rules
- fusion-recipes: normal and fixed special recipes
- availability: story, level, Social Link and spoiler metadata
- recommendations: editorial roles, reasoning and progression windows
- sources: references and field-level provenance

Use stable IDs and references rather than duplicating skill or Persona names across datasets. Preserve the existing browser save key and roster schema. Do not migrate or overwrite visitor saves as part of adding reference data.

Every factual record should support:
- source_ids
- verification_status (unverified, single_source, cross_checked, in_game_checked, or equivalent)
- last_checked
- notes for conflicts, missing values and caveats

## 10. Source and verification standards

Prioritize P4G-specific sources:
- VelvetCalc P4G compendium and fusion calculator for broad catalogue/recipe coverage and documented mechanics.
- ArcanaFuse P4G Persona list, fusion chart and calculator for independent cross-checking of stats, affinities and normal fusion.
- Persona 4 Golden Wiki (mtwildwood) for fusion chart, special fusion and calculator cross-checks.
- Human-authored P4G guides for acquisition timing, practical context and edge cases.

Use at least two independent sources for high-impact mechanics or disputed data where feasible. Preserve disagreements instead of averaging or guessing. Record which fields each source supports. Check reuse/licensing terms before importing or adapting third-party datasets; prefer independently transcribed factual records and original descriptions. Do not copy guide prose or artwork.

## 11. Current repository baseline

The app retains its original curated Velvet Room recommendations and now includes a separate full research dataset for the base-level 1–40 milestone:

- personaData still contains 9 curated Persona recommendations used by existing build guidance; do not overwrite the user's roster or these editorial picks.
- data/persona-index.js contains all 90 Golden Personas with base levels 1–40 inclusive. Each profile includes five stats, seven affinities, starting/natural skills and learn levels, inheritance type/categories, acquisition methods, Shuffle Time pools, protagonist fusion-level gate, Social Link/story notes, spoiler metadata, editorial guidance and field-level provenance.
- data/persona-skills.js contains 183 distinct natural skill definitions with categories/elements, effects, targets, costs and inheritance compatibility. Skill-card locations are not indexed in this release.
- The current normal fusion recipe matrix stores ingredient pairs, not recipe-specific inherited-skill chains; that deeper planning layer remains deferred.
- data/persona-fusion.js contains 6,160 normal two-Persona recipes across 88 normal-fusion results, two fixed special recipes, and a 205-entry ingredient catalog. Out-of-range ingredient records are summary-only. Triangle Spread remains deferred.
- Source status is explicit: 77 inheritance profiles cross-checked, nine provisional due to the missing Ailment row in the main P4G chart, and four source disagreements documented. One skill-name terminology disagreement and one fusion recipe-count disagreement are also recorded.
- All 90 full profiles and all 205 ingredient identities remain hidden until explicit encounter confirmation. Count-only reveal does not bypass identity confirmation.
- Combined PR #28 was merged into main as c7ecb57c6ae07b2bb795a66068d30d25c6ada0ad. Main is v0.7.9; GitHub Pages deployment run 46297433487 succeeded and main smoke run 46297433734 passed 386/386.
- The 1–40 profiles, skill catalogue and fusion matrix are integrated and published in v0.7.9, but the acceptance gate is not yet considered fully satisfied. The focused acquisition/prerequisite audit is being added on a GitHub feature branch; main remains unchanged until an authorized merge.
- The current audit has identified 74 cross-checked Shuffle Time pools, one acquisition-source disagreement and 15 no-pool records whose starting/fusion-only routes are now classified. Two fixed special recipes require explicit spread-unlock metadata. PR #32 is open and the latest implementation-head smoke run passed 393/393 (run 46301760729); this branch is not live.
- Main-branch GitHub Actions passed 386/386 checks (run 46297433734), and GitHub Pages deployment run 46297433487 succeeded. The new branch must pass its own tests before PR review; no new deployment is claimed.
- Skill-card locations and recipe-specific inherited-skill chains remain deferred, not falsely represented as complete.

Do not overwrite the working curated recommendations or personal roster. Keep reference profiles, fusion ingredients and personal progress separate. Do not claim the all-205 compendium is complete.
 
## 12. Phased work plan

1. **Audit and schema:** reconcile current arrays, stable IDs, save fields and existing recipes; finalize a normalized, provenance-aware format without changing the local save schema.
2. **Canonical 1–40 roster:** identify every P4G Persona with base level 1–40 inclusive, cross-check the expected roster/count and record omissions or source conflicts.
3. **Complete profiles:** verify all five stats, seven affinities, starting skills, every natural level-up skill and learn level, skill mechanics, inheritance categories/restrictions and source confidence for every in-range Persona.
4. **Acquisition and spoiler metadata:** record fusion/access method, locations where relevant, level/Social Link/story gates, availability confidence and conservative spoiler tiers.
5. **Normal/special fusion matrix:** calculate and cross-check every valid normal recipe and fixed special recipe producing an in-range result; validate ingredients, restrictions, unlocks and inheritance. Triangle Spread remains deferred.
6. **Editorial recommendations:** explain practical roles and trade-offs without assuming the user's roster, inventory, route or progress.
7. **UI integration:** searchable index, full profiles, recipe links and practical/accessibility filters, preserving identity masking and all existing save behavior.
8. **Validation:** dataset integrity, exact skill-level checks, affinity/stat schema checks, fusion-rule tests, source/provenance completeness, spoiler-gating across every surface, existing smoke suite and offline asset/cache checks.
9. **Only after the full 1–40 milestone is accepted internally:** move to the next project priority, the fishing and bug-catching tracker. Do not begin fishing work while Persona 1–40 remains incomplete.

## 13. Acceptance criteria for the first release

- No non-Golden game data.
- All included names, levels, stats, affinities and skills have traceable provenance.
- Every Persona with P4G base level 1–40 inclusive is present, with the expected roster count independently cross-checked.
- Every in-range profile has complete, traceable stats, affinities, initial and natural skills/learn levels, inheritance, acquisition/availability and spoiler metadata; unknowns and conflicts remain explicit.
- Every profile explicitly reviews Social Link, story and additional unlock prerequisites. Empty arrays/nulls are permitted only when paired with a sourced status that distinguishes not-found, route-dependent, not-applicable and disputed cases.
- Shuffle Time coverage is explicitly classified: 74 pools cross-checked, one pool/source disagreement retained, and 15 no-pool profiles classified by their documented starting or fusion-only route.
- Fixed special-fusion records include their required spread and unlock status; exact unlock-date disagreements are not collapsed into a guessed date.
- Every valid normal recipe and fixed special recipe producing an in-range result is indexed and validated, including required out-of-range ingredient records where applicable.
- All recipes are discoverable; practical options are highlighted rather than substituted for completeness.
- Unknown values are explicit and never defaulted to neutral.
- Future and major-spoiler records remain hidden by default.
- Profile pages and searchable index use the same canonical records.
- Existing roster/save data and current app functions remain compatible.
- Existing smoke tests pass, with additional tests for the new datasets and spoiler behavior.

## 14. Explicit non-goals for this planning phase

This specification does not claim that the 205 Persona dataset or the 1–40 milestone has already been imported, verified or implemented. The current 90-entry base-level 1–40 index is a structured first pass with stats, affinities, 598 natural learnset rows, 183 skill definitions with effects/costs/targets/inheritance categories, source-cross-checked inheritance rules (with one provisional Ailment row), source-backed acquisition methods/locations/fusion-level gates, 6,160 normal fusion recipes across 88 in-range results, two fixed special recipes and a 205-entry ingredient catalog. Remaining acceptance work is focused on field-by-field source review, resolving or documenting acquisition discrepancies, checking the complete fusion matrix against live calculators and running the full spoiler/regression suite. This document update does not change the website UI, add unverified Persona recommendations, or modify the user's save data. Those are later tasks after research and schema review.
