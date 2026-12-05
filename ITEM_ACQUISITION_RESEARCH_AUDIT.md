# Item and Acquisition Research Audit — 2026-12-05

## Plain-English result

The repository already contains useful item instructions, especially inside the 69 quest records. It does **not** contain a complete, connected item and equipment reference.

This is therefore a mixed gap:

- **Research gap:** some acquisition details, quantities, exact floors, repeatability, shop stock and source disagreements remain unresolved.
- **Data-integration gap:** useful facts are scattered across quest text, supplemental guidance, enemy references, shop notes and the main HTML file. There is no single canonical item/acquisition relationship model.
- **UI gap:** some existing practical facts are shown in the Quest Journal, but the small Inventory checklist is not a searchable item catalogue. This is not a reason to redesign the UI before the research and data model are ready.

This audit is a repository inventory and evidence-reuse pass. It does not claim that every item route has been independently reverified on North American Nintendo Switch.

## Scope and restrictions

- Target: North American Nintendo Switch Persona 4 Golden.
- Reuse the current quest research and the English-language sources already registered in `SOURCES.md`.
- Do not discover additional sources for this item/equipment pass. The expanded source permission for the 69-quest audit is not a general permission to expand every source pool.
- Preserve each source's stated platform/build. No direct Switch capture is claimed.
- Do not infer missing stock, item availability, enemy drops or guaranteed routes from omissions.
- Research/documentation only. No canonical gameplay data, application code, UI, tests, save structures, PRs, merges or deployments changed.
- April and May remain deferred; closed monthly records remain closed.

## 1. Existing repository inventory

### Quest records

`data/daily-life.js` contains all **69 core quest records**. The records include quest ID, title, first-listed date, giver/location, objective, reward, prerequisite IDs, optional area gates, deadline field and/or practical notes where applicable.

The objective field already carries many item routes, including enemy and dungeon/floor references, requested quantities, exchanges and shop unlocks. Some records have additional practical notes that distinguish acceptance, acquisition, retention and hand-in.

### Supplemental practical quest guidance

The same file contains **43 `questPracticalGuidance` entries**. The remaining 26 quests are not automatically missing: their core objective and note fields often already contain the practical route. A supplemental-entry count is not a completeness denominator.

The Quest Journal renders supplemental steps and caveats when present. Accepted quest detail is also used by the Daily Plan. This is an existing presentation path, not proof that every item dependency is structured or cross-linked.

### General item checklist

`index.html` contains a ten-row quick-reference list covering Goho-M, SP items, Revival Bead, Medicine, ailment cures, Chest Keys, Thick Hide, Peach Seed, fish/bugs/stickers and gems.

This is a preparation checklist, not a full item catalogue. It does not consistently identify exact item IDs, quantities, acquisition sources, shop prices, dates, prerequisites, exchange chains or every quest/equipment use.

### Enemy and dungeon references

Enemy/floor information is embedded in the application and existing dungeon reference data. Some entries mention quest-relevant drops, but the repository does not expose a complete item-to-enemy-to-floor acquisition index. Enemy encounter floors, chest contents, Shuffle Time Persona floors and item-drop floors must remain separate concepts.

### Shops, books and embedded records

`FULL_GAME_RESEARCH_DATABASE.md` already warns that books, jobs and item references partly live inside `index.html`, and that the existing 32-book, 6-job and 10-item structures must be audited before migration. Its ownership map explicitly says to identify embedded item/equipment/shop records before creating a normalized catalogue.

Existing source notes cover portions of Shiroku Store/Pub, Yomenaido, Croco Fur, Tanaka's Amazing Commodities and Daidara. These are not equivalent to a complete dated inventory.

The registered Daidara Metalworks reference was recorded as unavailable/offline when checked on 2026-12-03. Its absence cannot be used to infer missing stock or to complete an item-by-item equipment inventory.

### Structural conclusion

The repository tree has no dedicated, complete item/equipment/acquisition catalogue module. The current facts are distributed across:

- `data/daily-life.js` quest records and practical guidance
- `index.html` embedded quick-reference and application records
- enemy/dungeon references
- datebook and shop follow-up research
- `QUEST_RESEARCH_AUDIT.md`, `FULL_GAME_RESEARCH_DATABASE.md` and `SOURCES.md`

Do not create a second item database until the existing embedded records and canonical ownership are reconciled.

## 2. Existing quest-to-item chains worth preserving

These are examples of already documented practical chains, not a claim that the whole 69-quest item audit is complete.

| Quest / chain | Existing practical route | Important unresolved detail |
|---|---|---|
| Q31 — Cleaning Club request | Six Golden Cloth from Phantom Mage in Yukiko's Castle unlock Iai Katana at Daidara; buy it and trade it to the Practice Building apprentice for Cleaning Mop. Cleaning Uniform is a separate Croco Fur purchase with Okina/job conditions. Hand in both items. | Cleaning Uniform availability differs across registered platform-labelled guides. The shopkeeper's dialogue is not proof of purchasable stock. |
| Q34 — Hard Boots | Collect Thick Hides from Dancing Hand; sell them to Daidara to unlock Hard Boots; buy and deliver them to the Avid Reader. | Quantity conflict: RPG Site/GameRiv say five; hXcHector says ten. Floor/source details also differ. |
| Q37 — Gentleman's Tux | Obtain the Tux from a rare Golden chest in Yukiko's Castle and show it in Okina. | Some secondary guides mention a Daidara purchase route; the chest route is better supported in the current evidence. |
| Q38 — Corn harvest | Requires Q32; buy Barrier Corn Seedlings, plant them at home, then harvest one Tetracorn and one Makaracorn and deliver both to Daidara. | Seedling growth time is guide-reported (about eight days, or seven with Home Gardening read); do not turn this into a guaranteed Switch timer. |
| Q47 — Invincible Mini | Collect eight Power Rocks in Power Castle, sell all eight to Daidara to unlock Invincible Mini, buy it and show it to the Okina giver. | Critical Q47/Q51 drop-state lock; floor bands and final reward label remain source-specific. |
| Q51 — Fine Coal | After Q24, obtain Fine Coal from Power Castle and return it to the North Shopping District giver. | RPG Site reports that accepting Q51 blocks Q47's Power Rock drops until Q51 is handed in. Finish Q47 before accepting Q51. Floor bands differ. |
| Q54 — Pet request | Buy three Steak Skewers from Souzai Daigaku; feed the dog on separate days; return to the giver after the wait stage. | Three-visit/consecutive-day wording and the reported Rank 5 Understanding gate need to retain their source provenance. |
| Q60 — Samegawa Guardian | Use an Inaba Jewel Beetle as bait at Samegawa River, catch the Guardian and show it to Daidara. | Weather/time reports conflict or are omitted by some guides. Date claims also conflict. |
| Q61 — Pet request continuation | Collect five different fish and feed the cat across five separate days. | Keep this five-day collection route separate from Q60's Guardian hand-in and from other Guardian exchanges. |
| Q66 — Animal Slippers | Sell eight Bloody Hides to Daidara to unlock Vidar's Boots; buy the boots; trade them to the Practice Building apprentice for Animal Slippers; hand in the slippers. | The requested item, shop unlock, purchase, apprentice exchange and quest reward (Fighter Armor) are separate stages. |
| Q67 — Animal Paw | Trade a Samegawa Guardian at Shiroku Pub for a Mondo Stone; use the Mondo Stone with eight Magatsu Xandrites in the Pub exchange to obtain Animal Paw; hand in Animal Paw. | Animal Paw is the requested/hand-in item; Magical Armor is the quest reward. The core reward field currently says “Magical Armor + Animal Paw”, so the field semantics need reconciliation. |

### Other important item findings

- Q46 requires three Proof of Passion. The audit explicitly warns that they can be sold accidentally; exact floor claims differ.
- Q62 requires one Orichalcum and Q63 requires three Golden Chains. Their floor-level evidence is not identical across registered guides.
- Q57's reward label differs: Assault Signal x3 versus Fire Signal x3. Do not treat the names as interchangeable.
- Q21's reward label differs: Antibiotic Gel versus Heal Jelly.
- Q22's fish-feeding count and Guardian equivalence differ across guides.
- Q33's Silver Lump, Q39's Eternal Lamp, Q44's Culurium, Q48's Crystal Ball, Q49's Training Shell, Q50's High-Speed Gear and Q58–59's later-dungeon materials already have core acquisition instructions, but some floor bands or prerequisites remain disputed.
- Q15 and Q60/Q67 demonstrate why bait, fish, exchange item, quest hand-in and final reward must be separate records/stages.

## 3. Concrete data-consistency issues identified

These are repository-level inconsistencies to investigate before any canonical data change.

1. **Q64 guidance appears to conflate an answer with a reward.** The core quest record describes a quiz answer (“Uruguay”) and lists three Soul Food as the reward. Its supplemental guidance describes a “Uruguay / Soul Food x3 item set” to collect. These fields contradict one another; do not implement the supplemental wording as an item-acquisition requirement without resolving the source.
2. **Q67 reward field mixes the hand-in item and reward.** The core record currently lists “Magical Armor + Animal Paw”; the practical guidance says Animal Paw is the exchange/hand-in item and Magical Armor is the quest reward. The data model should distinguish requested item from final reward.
3. **Q60 and Q67 both reference a Samegawa Guardian for different actions.** The records describe a Daidara hand-in for Q60 and a Pub exchange for Q67. The cross-quest audit must establish whether these require separate fish, whether the item is repeatably obtainable, and what acquisition count the player should plan for. Do not assume one fish satisfies both.
4. **Q47/Q51 is a state-dependent acquisition conflict.** The order is not a cosmetic note: accepting Q51 can change the Power Castle drop needed for Q47. The item dependency must retain the ordering constraint.
5. **Q34 quantity and Q47/Q51 floor claims remain source-scoped.** A single numeric quantity or floor range must not overwrite the recorded disagreement.

## 4. Equipment and shop research status

### Daidara Metalworks

The existing evidence establishes the important mechanic that selling specific materials can unlock equipment. Quest chains Q31, Q34, Q47 and Q66 provide practical examples.

**Not yet established as a complete reference:** every weapon/armor item, its material requirements, quantities, unlock trigger, purchase price, stock state and any special route. The registered Daidara page was inaccessible in the last recorded check. Do not invent a full inventory from the quest examples.

### Shiroku Pub and Store

Existing source notes record Pub exchange items, jewel requirements and stock dates, including a six-exchange April 18 audit. Q67 adds a later Guardian-to-Mondo-Stone-to-Animal-Paw exchange route.

**Not yet established as a complete reference:** a reconciled full exchange catalogue, every input/output quantity, earliest reliable access, prices/stock, and whether item acquisition is repeatable in all relevant routes. Preserve the April 19 bug-trade versus April 20 jewel-exchange distinction in the existing notes.

### Croco Fur and other shops

Croco Fur has dated item additions and platform/source conflicts. Souzai Daigaku is already relevant to Q54. Tanaka's offers are recorded in date-specific follow-ups, but item-level conflicts and omitted entries remain. Ordinary shop stock cannot be inferred from incomplete date indexes.

**Not yet established as a complete reference:** a single reconciled stock-and-price history across all shops and all relevant dates.

## 5. Gap classification

| Area | Current status | Gap type |
|---|---|---|
| Core quest-required item names and many quantities | Present in 69 quest records | Mostly covered; claim conflicts remain |
| Quest item acquisition routes | Present for many quests in core objectives and 43 supplemental guidance entries | Partially researched |
| Quest item to enemy/floor cross-reference | Embedded in text and enemy records; not comprehensively linked | Research + data integration |
| Multi-step exchange chains | Several detailed examples exist (Q31, Q47, Q66, Q67) | Partially researched + data integration |
| Daidara equipment catalogue | Material-unlock mechanic and selected quest examples exist; full inventory source was inaccessible in last check | Research gap |
| Shiroku Pub exchange catalogue | Selected exchanges and quest-specific routes exist | Research/reconciliation gap |
| Croco Fur, Souzai and other shop inventories | Selected dates/items exist; no complete reconciled catalogue | Research gap |
| Item identity and aliases | Some names appear in source-specific conflicting forms | Research/data-normalization gap |
| Item use/dependency links across quests and equipment | Facts are scattered in prose and core quest fields | Data-integration gap |
| Inventory quick-reference page | Ten broad checklist rows, not a searchable item catalogue | Presentation gap only after data model is ready |

## 6. Next bounded research batch

Continue with a **quest item dependency crosswalk**, reusing the existing 69 records and `QUEST_RESEARCH_AUDIT.md`.

For each quest-linked item, record:

- canonical item name and source-specific aliases
- role: requested item, intermediate exchange item, material, purchase, bait, or final reward
- quantity required
- source: enemy, floor, chest, shop, gardening, fishing, event, exchange or other
- source-specific floor/date/platform claim
- prerequisites and state-dependent restrictions
- whether the item is consumed, sold to unlock stock, traded, handed in or retained
- other quests/equipment that use the same item
- repeatability and total quantity still requiring evidence
- source IDs and unresolved conflicts

Start with the cross-system chains Q31, Q34, Q37–38, Q47/Q51, Q54, Q60–61 and Q66–67, then reconcile the remaining item-bearing quests. This is a bounded crosswalk of existing evidence, not a restart of all 69 quest research.

After that, audit the registered Daidara and Shiroku shop evidence for complete equipment/exchange dependencies. If a required registered page remains inaccessible, record the exact limitation and do not replace it with newly discovered sources under this pass's source policy.

## 7. Implementation boundary

Do not create a canonical item catalogue, change quest data, alter application code or redesign Inventory/Quest Journal yet.

Once the crosswalk establishes which facts are already represented and which are genuinely missing, propose the smallest data-model integration. Only after the user explicitly authorizes the implementation phase should canonical item records, cross-links and player-facing lookup UI be built.

**Decision rule:** if the fact is absent from research, it is a research gap. If the fact exists only as prose and needs a stable relationship to other records, it is a data-integration gap. If the structured fact already exists but the player cannot reach it through the site, it is a UI/presentation gap.

## Repository checkpoint

- Branch: `research/full-game-database-foundation`
- Audited HEAD before this document: `4bc4068b2192310c873dc4a66984f4af542f7017`
- Exact-head automatic Actions #2568 failed in the smoke-test step. Research phase does not authorize rerunning or repairing tests; retain the result as a known failure.
- This audit is documentation-only. No canonical data, application code, UI, tests, save structures, PRs, merge or deployment changed.
