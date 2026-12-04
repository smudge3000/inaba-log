# Persona Database Research Log — All 205 Personas

**Status:** Active research; documentation-only.  
**Target:** Every one of the 205 Persona 4 Golden Personas, at every base level. The former level-40 boundary is a historical first milestone, not a completion limit.  
**Canonical data status:** Unchanged. This document records research findings and coverage; it does not itself add profiles, skills, fusion rows or skill-card records to the application's data modules.

## 1. Starting inventory and scope

The existing repository foundation is retained:

- 205 Persona names are indexed in the fusion ingredient reference.
- 90 Personas have detailed profiles in the canonical Persona index.
- 115 Persona entries remain summary-only.
- The natural-skill catalogue contains 183 definitions and 598 progression rows.
- The fusion database contains 6,160 normal two-Persona recipes for 88 in-range results and two fixed special recipes.
- Higher-level normal-fusion result recipes, complete skill-card acquisition, inheritance edge cases and recipe-specific inherited-skill chains remain incomplete.
- The current profile/skill/fusion modules remain scoped to the original level-1–40 implementation foundation. They are not evidence that the full 205-Persona research target is complete.

The expanded work includes all 205 profiles, all natural skills and level-up progression, acquisition and prerequisites, all normal and fixed special recipes, skill-card details and acquisition, inheritance categories/restrictions/edge cases, worked inherited-skill chains, and a separately scoped review of remaining fusion mechanics.

## 2. Previously completed text-only batch carried forward

The prior research conversation completed the 11 profiles in the base-level 41–44 band. They are carried forward as completed and are not repeated in this batch:

| Base level | Persona | Status |
|---:|---|---|
| 41 | Alraune | Prior text-only batch complete |
| 41 | Hitokoto-Nushi | Prior text-only batch complete |
| 41 | Okuninushi | Prior text-only batch complete |
| 42 | Hanuman | Prior text-only batch complete |
| 42 | Leanan Sidhe | Prior text-only batch complete |
| 43 | Fuu-Ki | Prior text-only batch complete |
| 43 | Triglav | Prior text-only batch complete |
| 44 | Clotho | Prior text-only batch complete |
| 44 | Gabriel | Prior text-only batch complete |
| 44 | Kushinada-Hime | Prior text-only batch complete |
| 44 | Succubus | Prior text-only batch complete |

The handoff confirms that this batch covered 11 additional profiles. Their detailed field notes were not present in the current research transcript, so this log records their completion and identities without reconstructing or inventing the missing notes. Their detailed findings should be carried into the normalized research record from the original transcript when available.

## 3. New profile batch — base level 45

Two additional profiles have been researched. Both are normal-fusion eligible, both use Electric inheritance, and both appear in the Secret Laboratory and Heaven Shuffle Time pools in the consulted P4G-specific references. No direct North American Nintendo Switch capture was performed or claimed.

### 3.1 Hokuto Seikun

**Identity and profile**

| Field | Research finding |
|---|---|
| Arcana | Hierophant |
| Base level | 45 |
| Base stats | Strength 29; Magic 34; Endurance 31; Agility 26; Luck 22 |
| Affinities | Physical normal; Fire weak; Ice normal; Electricity repel; Wind normal; Light normal; Dark normal |
| Inheritance type | Electric |
| Acquisition | Normal fusion; Shuffle Time in Secret Laboratory and Heaven |
| Protagonist fusion-level gate | Level 45 minimum, as reported by the P4G fusion calculator |
| Persona-specific Social Link/story gate | None identified in the consulted profile and fusion sources; dungeon access remains a separate route condition |
| Fixed special fusion | No; listed as a normal two-Persona fusion result |

**Natural skill progression**

| Learned | Skill | Category / effect summary |
|---:|---|---|
| Innate (45) | Zionga | Electric; medium damage to one foe; 8 SP |
| Innate (45) | Elec Boost | Passive; strengthens Electric attacks by 25% |
| Innate (45) | Navas Nebula | Physical; medium damage to all foes with a chance of Exhaustion; 18% HP |
| 47 | Blade of Fury | Physical; medium damage to all foes, 2–4 hits; 18% HP |
| 48 | Resist Exhaust | Passive; reduces the chance of Exhaustion |
| 50 | Counterstrike | Passive; 15% chance to reflect Physical attacks |
| 51 | Ziodyne | Electric; heavy damage to one foe; 12 SP |

The existing 183-skill catalogue already contains Zionga, Elec Boost, Navas Nebula, Resist Exhaust, Counterstrike and Ziodyne. **Blade of Fury is a missing natural-skill definition** and must be added to the research backlog before any future data integration. The P4G skill reference describes it as medium Physical damage to all foes, 2–4 hits; the detailed skill table reports 18% HP cost, 35 base power, 5% critical rate and 90% accuracy.

**Inheritance notes**

The Persona's inheritance type is Electric. The natural-skill categories represented are Electric, Passive and Physical. The current skill catalogue's per-skill inheritance allow-lists include Electric for the six existing natural skills. Blade of Fury is not yet in that catalogue, so its exact per-skill inheritance flag remains unverified here. Do not infer its eligibility solely from its Physical category.

**Skill-card research**

| Natural skill | Card evidence in the registered P4G card catalogue |
|---|---|
| Zionga | ¥15,000; Shuffle Time Rank 3; Chagall donor: Unicorn (base level 29) |
| Elec Boost | ¥18,000; Shuffle Time Rank 3; Chagall donor: Oberon (base level 15) |
| Navas Nebula | ¥50,000; Shuffle Time Rank 6; Chagall donor: Pazuzu; donor-level notation differs by source and is retained as a verification note |
| Blade of Fury | ¥50,000; Shuffle Time Rank 6; Chagall donor: Hokuto Seikun at learned level 47 in the Megami Tensei Wiki card table |
| Resist Exhaust | Not found in the consulted card catalogue; this is not treated as proof that no card exists |
| Counterstrike | ¥40,000; Shuffle Time Rank 5; Chagall donor: Fuu-Ki (learned level 43) |
| Ziodyne | ¥50,000; Shuffle Time Rank 6; Chagall donor: Tam Lin (base level 53) |

The GameFAQs community card list uses the donor Persona's base level in its notation for several entries, while the Megami Tensei Wiki card table labels the Chagall column as a level and appears to report the skill's learned level. For example, the GameFAQs list gives Hokuto Seikun at base level 45, while the Wiki card table gives 47. Preserve this distinction rather than treating the two values as a direct contradiction. The Navas Nebula donor level still needs a targeted reconciliation.

**Fusion research**

- VelvetCalc reports 248 valid two-Persona recipes.
- Its easiest listed recipe is Pale Rider + Dis.
- The calculator provides the full recipe set interactively; the page's static profile output shows only the easiest 25. The complete 248-pair list has not yet been transcribed into this research log or the canonical fusion module.
- The normal-fusion result is not a fixed special recipe.

### 3.2 Thoth

**Identity and profile**

| Field | Research finding |
|---|---|
| Arcana | Emperor |
| Base level | 45 |
| Base stats | Strength 28; Magic 43; Endurance 23; Agility 21; Luck 27 |
| Affinities | Physical normal; Fire normal; Ice normal; Electricity null; Wind weak; Light repel; Dark weak |
| Inheritance type | Electric |
| Acquisition | Normal fusion; Shuffle Time in Secret Laboratory and Heaven |
| Protagonist fusion-level gate | Level 45 minimum, as reported by the P4G fusion calculator |
| Persona-specific Social Link/story gate | None identified in the consulted profile and fusion sources; dungeon access remains a separate route condition |
| Fixed special fusion | No; listed as a normal two-Persona fusion result |

**Natural skill progression**

| Learned | Skill | Category / effect summary |
|---:|---|---|
| Innate (45) | Mazionga | Electric; medium damage to all foes; 16 SP |
| Innate (45) | Mahama | Light; low chance of instant kill against all foes; 18 SP |
| Innate (45) | Megido | Almighty; medium damage to all foes; 15 SP |
| 47 | Mediarama | Recovery; moderately restores party HP; 12 SP |
| 48 | Growth 2 | Passive; gains half experience while inactive |
| 49 | Null Mute | Passive; prevents Silence |
| 51 | Ziodyne | Electric; heavy damage to one foe; 12 SP |

All seven skills are already represented in the current natural-skill catalogue. The P4G-specific MTWildwood and Megami Tensei Wiki gameplay entries agree on the Golden learn levels and progression.

**Inheritance notes**

The Persona's inheritance type is Electric. Its natural-skill categories are Electric, Light, Almighty, Recovery and Passive. The current skill catalogue's per-skill inheritance allow-lists include Electric for all seven. No new category exception was established in this batch.

**Skill-card research**

| Natural skill | Card evidence in the registered P4G card catalogue |
|---|---|
| Mazionga | ¥40,000; Shuffle Time Rank 5; Chagall donor: Dominion (learned level 42) |
| Mahama | ¥15,000; Shuffle Time Rank 3; Chagall donor: Virtue (base level 33) |
| Megido | ¥25,000; Shuffle Time Rank 4; Chagall donor: Thoth (base level 45) |
| Mediarama | ¥70,000; Shuffle Time Rank 6; Chagall donor: Undine (learned level 36) |
| Growth 2 | ¥40,000; Shuffle Time Rank 5; Chagall donor: Shiki-Ouji (learned level 59); the catalogue notes an additional Tanaka Sunday TV-shopping route |
| Null Mute | Not found in the consulted card catalogue; this is not treated as proof that no card exists |
| Ziodyne | ¥50,000; Shuffle Time Rank 6; Chagall donor: Tam Lin (base level 53) |

The GameFAQs community card list often records the donor's base level (for example, Dominion 38 and Undine 33), while the Megami Tensei Wiki table records the Chagall level associated with the skill (42 and 36 respectively). These values describe different level fields and must not be merged into a single donor-level value.

**Fusion research**

- VelvetCalc reports 108 valid two-Persona recipes.
- Its easiest listed recipe is Hanuman + Leanan Sidhe.
- The static profile output shows only the easiest 25; the complete 108-pair list has not yet been transcribed into this log or the canonical fusion module.
- The normal-fusion result is not a fixed special recipe.

## 4. Skill catalogue impact

This batch adds 14 natural progression rows across the two level-45 profiles. It identifies one new natural-skill definition missing from the current 183-skill catalogue: Blade of Fury. No existing skill definitions or progression rows were changed.

The skill-card catalogue remains a separate dataset gap. A natural skill being present on a Persona does not imply that it has a Skill Card. Conversely, a card table's omission is not independently treated as proof of nonexistence unless the source explicitly establishes completeness for that claim.

## 5. Fusion and inheritance mechanics — current findings and limits

The registered VelvetCalc P4G calculator documents the normal two-Persona rule: for different-Arcana ingredients, the fusion chart determines the result Arcana and the game averages the ingredients' base levels, adds one, then selects the lowest Persona of that Arcana at or above the result level. Same-Arcana fusion instead selects the strongest Persona below the averaged level. Some Personas are unavailable from normal fusion and require fixed special recipes; the strongest Persona of an Arcana can also be gated behind maxing its Social Link.

The two level-45 results in this batch are normal-fusion eligible and have 356 total two-Persona recipes between them (248 + 108). Those totals are source-reported recipe counts, not newly generated or independently enumerated rows. Full recipe extraction and formula-based validation remain open.

The broader fusion-mechanics workstream remains separately scoped. It must cover same-Arcana behavior, result-level rounding/banding, the complete Arcana chart, ingredient eligibility, special-fusion spreads and fixed ingredient sets, max-Social-Link locks, fusion forecast effects, triangle and larger spreads, and how inheritance interacts with each recipe. Do not mix these mechanics into the Persona profile count.

No recipe-specific inherited-skill chain was completed in this batch. Worked chains remain a separate required research task and must show every ingredient, intermediate result, inherited category, legal skill choice and source-backed rule. Do not claim a chain is valid merely because the final Persona can inherit the skill category.

## 6. Source and platform notes

Only the already-registered English-language source pool was used. The URLs below are individual pages within those existing registered sources, not new source additions:

- [MTWildwood — Hokuto Seikun P4G profile](https://persona.mtwildwood.net/personas/hokuto-seikun/)
- [MTWildwood — Thoth P4G profile](https://persona.mtwildwood.net/personas/thoth/)
- [Megami Tensei Wiki — P4G Persona list](https://megatenwiki.com/wiki/Personas_in_Persona_4_Golden)
- [Megami Tensei Wiki — Hokuto Seikun gameplay data](https://megatenwiki.com/wiki/Gameplay:Beidou_Xingjun)
- [Megami Tensei Wiki — Thoth gameplay data](https://megatenwiki.com/wiki/Gameplay:Thoth)
- [Megami Tensei Wiki — P4G skill-card catalogue](https://megatenwiki.com/wiki/Skill_Cards_in_Persona_4_Golden)
- [Megami Tensei Wiki — Blade of Fury skill data](https://megatenwiki.com/wiki/Blade_of_Fury)
- [Megami Tensei Wiki — P4G skill data](https://megatenwiki.com/wiki/Skills_in_Persona_4_Golden)
- [VelvetCalc — Hokuto Seikun recipes and profile](https://velvetcalc.com/p4g/persona/hokuto-seikun/)
- [VelvetCalc — Thoth recipes and profile](https://velvetcalc.com/p4g/persona/thoth/)
- [ArcanaFuse — P4 Golden Persona database](https://arcanafuse.com/p4-golden/personas/)
- [GameFAQs — Skill Card List](https://gamefaqs.gamespot.com/boards/641695-persona-4-golden/71090443)

The P4G-specific pages agree on the base stats, affinities and natural progression recorded above. Card donor-level notation is source-dependent as described in the individual entries. The GameFAQs card list is community-authored and is used as secondary corroboration only. No videos or creator playthroughs were used. No direct North American Switch verification is claimed.

## 7. Coverage after this batch

| Area | Current status |
|---|---|
| Persona names indexed | 205 / 205 |
| Existing detailed profiles in canonical data | 90 |
| Additional profile research carried forward from prior chat | 11 |
| New detailed profile research in this batch | 2 |
| Profile research covered to date | 103 / 205, counting the 11 prior text-only profiles |
| Profiles not yet researched | 102 |
| New natural progression rows researched in this batch | 14 |
| Missing natural-skill definitions identified | 1 (Blade of Fury) |
| New normal recipes counted in this batch | 356 source-reported pairs; full pair extraction still open |
| Skill-card catalogue | Partial; per-card acquisition is not yet normalized |
| Inheritance edge cases | Not complete |
| Worked inherited-skill chains | Not complete |
| Remaining fusion mechanics | Separate workstream; not complete |
| Application/data integration | Not authorized in this research log |

The 11 carried-forward profiles are counted as researched based on the prior handoff, but their field-level notes are not reproduced in this document because that transcript was not available in this pass. This does not increase the 90 detailed profile records currently present in the canonical data module.

## 8. Next batch

Continue in ascending base-level order with the three unresearched Persona profiles at base level 46. Do not repeat the 11 profiles in the level-41–44 batch or the two level-45 profiles documented above.
