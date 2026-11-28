# Inaba Log — development roadmap

Unofficial, spoiler-conscious Persona 4 Golden companion. One responsive codebase for desktop and mobile. Prioritize usability, accurate game data, and preservation of the user's existing local saves.

## v0.4 — Daily companion (first increment)
- [x] Previous/next in-game day navigation, bounded to supported dates
- [x] Afternoon and evening plans saved per date
- [x] Time slot completion tracker
- [x] Combat search compatibility fix
- [x] Preserve existing local storage key and JSON backup format
- [x] JavaScript syntax and mocked-DOM smoke tests: planner, date isolation, persistence, combat/global search
- [ ] Real desktop browser and iPhone verification (local browser navigation blocked in test environment)
- [ ] Extend daily calendar beyond June with verified weather and availability
- [ ] Classroom/exam and social link dialogue answers, verified for Golden
- [ ] Daily missable reminders and conditional activity recommendations

## v0.4.1 — Readiness and reverse fusion starter
- [x] Bathhouse level readiness with advisory range
- [x] Reverse lookup for six early-game targets (19 normal-fusion recipes)
- [x] Roster ingredient matching, owned-only filter, favorite warnings, player-level gate
- [x] Links to Golden-specific full fusion reference
- [ ] Broader encounter readiness and full recipe data, including special and triangle fusion
- [ ] Classroom, exam and social-link answer finder

## v0.4.2 — Persona progression guide
- [x] Curated role-based recommendations for all ten level brackets (32 picks)
- [x] Default to player level bracket; older brackets accessible; future brackets opt-in
- [x] Ownership, favorite, level and selected fusion-unlock checks
- [x] Connect supported targets to reverse fusion; external recipes for others
- [ ] Verify all links and actual browser rendering on desktop and mobile
- [ ] Complete in-app recipe coverage and skill-level milestones
- [ ] Classroom/exam answer database remains next major data milestone

## v0.4.3 — Skill coach
- [x] Six early-game Persona profiles with natural skill milestones and suggested additions
- [x] Inheritance category checker for 67 skills; explain skill-card alternatives
- [x] Manually record actual skills per roster member and identify potential donors
- [ ] Verify in browser and on phone
- [ ] Complete skill source database, skill-card locations and recipe-specific inheritance chains
- [ ] Classroom, exam and social link answers remain upcoming

## v0.4.4 — Complete quest journal
- [x] All 69 Golden quest IDs, dates, locations, concise objectives and rewards
- [x] Follow-up prerequisites, manually tracked unlock conditions, selected deadlines and status filters
- [x] Daily quest radar and searchable material/enemy names
- [x] Preserve existing quest status IDs and local storage key
- [ ] Verify dates and edge cases in game; browser/device smoke test; update static Lite guide

## v0.5 — Combat, quests and reference data
- [ ] Verify existing enemy affinities and bosses against Golden-specific sources
- [ ] Complete dungeon/floor enemy lists; full affinities and material drops
- [ ] Filter by dungeon, floor, element, and enemy name
- [ ] Boss checklists, party composition and HP/SP guides
- [ ] Quest prerequisites, rewards, deadlines; book tracker; social link schedule

## v0.6 — Velvet Room
- [ ] Persona database with levels, affinities, skills and inheritance
- [ ] Fusion calculator (test Golden-specific formulas and special recipes)
- [ ] Build recommendations and favorite Persona tracking
- [ ] Margaret's requests tracker, gated by progress

## v0.7–0.8 — Personalization and sync
- [ ] Customizable dashboard; smarter daily planner
- [ ] Multiple playthrough profiles and explicit migration/backup
- [ ] Optional authenticated cross-device synchronization with offline conflict handling
- [ ] Progress-aware spoiler filters (no future story reveals by default)

## v0.9–1.0 — Design and quality
- [ ] P4G-inspired original visual identity, elemental icons and accessible colors
- [ ] Mobile-first combat interface, responsive tables and dark mode
- [ ] Keyboard, screen reader, contrast, touch and offline tests
- [ ] Document sources, coverage limits and changelog

## Development workflow
Use feature branches and pull requests. Keep production on main. Verify Netlify deploy status after merging; test on a phone and desktop. Preserve local saves and offer export before migrations. Keep repository and visitor access settings private unless the owner requests otherwise. Avoid claiming full game-data coverage until verified.
