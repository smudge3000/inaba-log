# Inaba Log — Persona Research Specification

**Status:** Approved research and implementation brief  
**Game scope:** Persona 4 Golden only  
**Progression guide start:** May 23, 2011  
**Initial Persona guide range:** Base levels 22–30  
**Database ambition:** All 205 Persona 4 Golden Personas  
**Fusion scope:** Normal two-Persona fusion and fixed special fusion  
**Spoiler policy:** Future content hidden by default

This document defines the agreed scope and data requirements. It is a planning artifact, not a claim that the complete database has already been collected or verified.

## 1. Product goals

Inaba Log's Persona area has two connected purposes:

1. **Reference database:** searchable catalogue of every Persona in Persona 4 Golden, with detailed profiles.
2. **Progression companion:** practical, balanced recommendations that connect Persona profiles, skills, affinities, fusion recipes and the player's current story progress.

The catalogue is comprehensive; the first progression release is deliberately narrower. The daily-life guide begins on May 23. Do not add a retrospective May 1–22 daily walkthrough.

## 2. Player-specific progress and privacy

Do not store the user's current date, player level, difficulty, party composition, rescue status, inventory, roster, or encountered identities in this committed research specification. Personal progress belongs in the user's local save and should be consulted only when the user explicitly provides or tracks it. Do not infer a player's current state from the default reference date, expected route, level recommendations, or public walkthroughs.

Owned-only fusion and availability recommendations require the actual local roster/compendium and explicitly tracked progress. Until that information is available, present general research separately from personal eligibility and do not invent owned entries.

## 3. Scope boundaries

### Included
- Persona 4 Golden data only; do not mix in original Persona 4, Persona 4 Revival, Persona 5 or other games.
- All 205 Personas in the Golden compendium.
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

The Fusion Lab should show every valid recipe in the full reference view. It may highlight currently accessible/practical options, but must not silently omit other valid recipes.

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

## 8. Initial research slice: base levels 22–30

The first populated research batch should contain:
- Every Persona whose base level is 22–30.
- Any lower-level Personas needed as normal-fusion ingredients for those targets.
- Every relevant fixed special fusion that produces a target in the range, including all required ingredients and unlocks.
- Full profile fields for every included Persona.
- All valid normal recipes for each target, not just the easiest recipe.
- Inheritance validation for suggested builds.

Base level is not the same as the trained level of an owned Persona. Fusion calculations use base levels. Keep this distinction visible in the UI and documentation.

Initial recommendations must distinguish generally obtainable options from player-specific eligibility. Never infer current availability from a date, level, or expected story route; use only explicitly tracked progress.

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

The existing app already has a small curated Velvet Room feature, not a complete compendium:
- personaData currently contains 9 curated Persona entries.
- The current fusion recipe map is a limited starter set.
- skillProfiles and skillCategories support a small set of build/inheritance coaching.
- The existing Persona UI has Roster, Builds, Fusion and Levels tabs.
- app/coverage.js already reports Persona compendium, fusion and skills/inheritance as partial coverage.
- The existing coverage test expects 17 content areas; preserve that count unless the test and UI are intentionally updated together.

Do not overwrite these working features. Extend them incrementally after the research data has been verified. Do not claim the existing index contains all 205 Personas.

## 12. Phased work plan

1. Audit and schema: reconcile current arrays, IDs, save fields and existing recipes; finalize normalized data format.
2. Canonical index: verify the 205 Persona names, Arcana and base levels.
3. Level 22–30 data pack: verify stats, affinities, skills and inheritance, plus lower-level fusion ingredients.
4. Fusion dataset: build all valid normal recipes and fixed special recipes; test results and restrictions.
5. Availability/spoiler metadata: map story gates and future/major spoiler tiers.
6. Editorial progression guide: balanced recommendations for levels 22–30 and the May 23 playthrough context.
7. UI integration: searchable index, individual profiles, all-recipe view and practical/accessibility filters.
8. Validation: dataset integrity tests, fusion-rule test cases, spoiler-gating tests, existing smoke suite, offline cache check and real mobile/desktop review.

## 13. Acceptance criteria for the first release

- No non-Golden game data.
- All included names, levels, stats, affinities and skills have traceable provenance.
- All level 22–30 targets are present, plus required lower-level ingredients.
- Normal recipes calculate correctly and special recipes match their fixed ingredient sets.
- All recipes are discoverable; practical options are highlighted rather than substituted for completeness.
- Unknown values are explicit and never defaulted to neutral.
- Future and major-spoiler records remain hidden by default.
- Profile pages and searchable index use the same canonical records.
- Existing roster/save data and current app functions remain compatible.
- Existing smoke tests pass, with additional tests for the new datasets and spoiler behavior.

## 14. Explicit non-goals for this planning phase

This specification does not claim that the 205 Persona dataset has been imported, verified or implemented. It does not change the website UI, add unverified Persona recommendations, or modify the user's save data. Those are later tasks after research and schema review.
