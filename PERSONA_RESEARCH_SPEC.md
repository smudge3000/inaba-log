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
- Full skill-card acquisition catalogue, Shuffle Time sourcing and complete eight-slot optimization, unless verified as a later phase.
- Personal owned-only fusion routing until a current roster/compendium is supplied.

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
- Candidate inherited skills, clearly distinguished from guaranteed inheritance
- Source IDs, verification status and discrepancy notes

For normal fusion, retain the Arcana chart and level-selection rule as separate mechanics. Same-Arcana fusion uses its own level-selection behavior. Fixed special fusions bypass the normal Arcana chart and require their named ingredient set. Validate all recipe results against a P4G-specific calculator and an independent source where possible.

The Fusion Lab should show every valid recipe in the full reference view. It may highlight currently accessible/practical options, but must not silently omit other valid recipes. Recipe-specific candidate inherited-skill pools and multi-step inheritance chains are part of the acceptance target; they are not present in the current 6,160-recipe data and must not be implied by the general inheritance-category display.

## 6. Availability and spoiler metadata

Story availability and fusion eligibility are separate concepts. Each Persona/recipe should be able to record:
- Earliest known in-game date or story phase
- Dungeon / rescue / story prerequisite
- Protagonist level requirement
- Social Link Arcana and rank requirement
- Special unlock condition
- Spoiler tier
- Confidence / verification status

Suggested spoiler tiers:
- current: safe for the current progression window
- future: later-game acquisition or mechanics; hidden by default
- major: reveals a major story-related Persona, unlock or plot association; strongly gated

Do not use base level as a proxy for spoiler severity. A low-level Persona can still have a story-specific unlock. Future content must not leak into default search results, progression recommendations or previews. Explicit user reveal should be required.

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

The current main branch contains the published v0.7.9 Persona research foundation. The separate acquisition-audit feature branch proposes v0.8.0; it is not merged or live.

- personaData still contains 9 curated Persona recommendations used by existing build guidance; do not overwrite the user's roster or these editorial picks.
- data/persona-index.js contains 90 Golden Personas with base levels 1–40 inclusive. Each profile includes five stats, seven affinities, natural skills/learn levels, inheritance type/categories, acquisition methods, Shuffle Time pool status, protagonist fusion-level gate, explicit Social Link/story/unlock status, spoiler metadata and field-level provenance.
- Acquisition classification: 75 profiles have listed Shuffle Time pools; 15 do not. Those 15 are one starting Persona, two fixed special-fusion results, ten same-Arcana-only normal-fusion results, and two other normal-fusion-only results. Method counts overlap: 88 are normal-fusion eligible, two are fixed-special-only, and one is the starting Persona.
- No maximum-rank Social Link fusion gate applies to any in-scope base-level 1–40 result. Dungeon access, ingredient access, protagonist-level gates and special-spread availability remain separate conditions. Ten same-Arcana-only/no-pool profiles have a first-acquisition caveat because Triangle Spread is not indexed.
- data/persona-skills.js contains 183 distinct natural skill definitions with categories/elements, effects, targets and costs. These are not structured Skill Card records; card sources/ranks/Chagall extraction levels remain deferred.
- data/persona-fusion.js contains 6,160 normal two-Persona recipes across 88 normal-fusion results, two fixed special recipes and a 205-entry ingredient catalog. Out-of-range ingredient records are summary-only. Triangle Spread remains deferred.
- Inheritance status after the acquisition audit: 81 profiles cross-checked; nine Ailment profiles remain in source disagreement. Four previously disputed Support profiles are now cross-checked by two additional P4G-specific matrices, with the narrower alternate retained as a provenance note.
- Three Shuffle Time location conflicts remain explicit. Cross Spread is placed on July 20 by two P4G guides; the earliest Star/Pentagon Spread date remains disputed between July 10 and July 20.
- One level-32 passive skill-name terminology disagreement and one fusion recipe-count disagreement remain documented. Recipe-specific inherited-skill candidates and multi-step inheritance chains are not indexed.
- All 90 full profiles and all 205 ingredient identities remain hidden until explicit encounter confirmation. Count-only reveal does not bypass identity confirmation.
- Main baseline: v0.7.9 at 3739880e9645c2cbcaec81e757d013f4bbcf3143. PR #28 merged as c7ecb57c6ae07b2bb795a66068d30d25c6ada0ad. Main smoke run 46297433734 passed 386/386; GitHub Pages deployment run 46297433487 succeeded.
- The 1–40 foundation is published, but full acceptance remains open until recipe-specific inherited-skill candidates/chains are addressed or the scope is explicitly re-approved. Known source disagreements remain visible rather than silently treated as verified.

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
- Social Link, story, dungeon and special-fusion unlock conditions are explicitly classified as confirmed not applicable, route-dependent, disputed or not yet researched. Empty arrays/nulls alone are not evidence of absence.
- Every valid normal recipe and fixed special recipe producing an in-range result is indexed and validated, including required out-of-range ingredient records where applicable.
- Recipe-specific candidate inherited skills are represented and clearly distinguished from guaranteed inheritance, or the user explicitly approves a revised scope that defers them.
- All recipes are discoverable; practical options are highlighted rather than substituted for completeness.
- Unknown values are explicit and never defaulted to neutral.
- Future and major-spoiler records remain hidden by default.
- Profile pages and searchable index use the same canonical records.
- Existing roster/save data and current app functions remain compatible.
- Existing smoke tests pass, with additional tests for the new datasets and spoiler behavior.

## 15. Current acquisition-audit status (2026-11-29)

The 1–40 dataset is implemented and published as a foundation, but the acceptance criteria above are not yet fully met.

- Acquisition: 75 listed Shuffle Time pools; 15 no-pool routes classified as one starting Persona, two fixed special-fusion results, ten same-Arcana-only normal-fusion results and two other normal-fusion-only results. The ten same-Arcana-only/no-pool records have their first-acquisition caveat documented because Triangle Spread is outside scope.
- Social Link: no maximum-rank Social Link fusion gate applies to any in-scope profile. This does not imply that dungeon access, ingredients, protagonist level or special-fusion methods are unrestricted.
- Story and unlocks: Shuffle Time requires access to a listed dungeon; special fusion requires its spread method to be available. Two P4G guides place Cross Spread on July 20. Sources disagree on the earliest Star/Pentagon Spread date (July 10 versus July 20).
- Acquisition disagreements: three Shuffle Time location conflicts remain recorded by source rather than flattened.
- Inheritance: 81 profiles are cross-checked; nine Ailment profiles remain unresolved because P4G-specific sources provide conflicting eligible-category sets. Four Support-profile disagreements are now cross-checked against two additional P4G matrices; the alternate narrower source is retained.
- Skills: 183 natural skill definitions are indexed. A complete Skill Card acquisition catalogue is deferred and is not represented as present.
- Fusion: 6,160 normal two-Persona recipes and two fixed special recipes are indexed. Recipe-specific candidate inherited skills and multi-step inheritance chains are absent; this remains an open acceptance item. Out-of-range ingredient learnsets are summary-only.
- Known terminology/count disagreements: one level-32 passive skill label and one fusion target's 241-versus-240 recipe count remain visible.
- Triangle Spread remains outside the current implementation. Public source files are not encrypted; all identity protection is a rendered-interface safeguard.

The next feature after this acceptance gate is the fishing and bug-catching tracker. Do not begin that feature until the user-facing scope and remaining inheritance-chain requirement are resolved. Do not begin December–January calendar research without separate explicit authorization.

## 14. Explicit non-goals for this planning phase

This specification does not claim that the 205 Persona dataset or the 1–40 milestone has already been imported, verified or implemented. The current 90-entry base-level 1–40 index is a structured first pass with stats, affinities, 598 natural learnset rows, 183 skill definitions with effects/costs/targets/inheritance categories, source-cross-checked inheritance rules (with one provisional Ailment row), source-backed acquisition methods/locations/fusion-level gates, 6,160 normal fusion recipes across 88 in-range results, two fixed special recipes and a 205-entry ingredient catalog. Remaining acceptance work is focused on field-by-field source review, resolving or documenting acquisition discrepancies, checking the complete fusion matrix against live calculators and running the full spoiler/regression suite. This document update does not change the website UI, add unverified Persona recommendations, or modify the user's save data. Those are later tasks after research and schema review.
