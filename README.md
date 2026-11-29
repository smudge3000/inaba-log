# Inaba Log

An unofficial, spoiler-conscious Persona 4 Golden companion and personal playthrough journal.

**Live guide:** https://smudge3000.github.io/p0gger0n1/

Inaba Log combines a date-based daybook, daily planning, quests, classroom and exam answers, Social Link references, combat preparation, Persona research, fusion tools, and a local journey journal. It is designed to help players make informed choices without turning the experience into a plot-revealing linear walkthrough.

## Using the guide

- Open the [GitHub Pages site](https://smudge3000.github.io/p0gger0n1/).
- Set your current in-game date to match your save.
- Browse the Calendar without changing your saved date; use the explicit date action when you want to update it.
- Future details more than seven in-game days ahead are hidden by default. The Calendar includes an explicit reveal control for users who choose to see them; confirming an identity does not bypass this separate future-detail boundary.
- Treat Social Link schedules as candidates, not guarantees. Rank, weather, jobs, invitations, story progression, and dungeon completion can change availability.
- Detailed daybook coverage currently spans May 23–November 30, 2011 (192 dates). June and July include date-specific daytime and nighttime Arcana candidate lists from human-authored daily walkthroughs, with weekly estimates shown separately. Optional evening hangouts, fixed/group study activities, and invitation triggers/events are indexed separately, with cross-links where one conditional event appears in more than one section. These are source-supported route candidates, not guaranteed appearances or in-game-confirmed availability. Source conflicts and verification limits are documented in SOURCES.md. Selected-date timeline notes use generic event-category wording and Arcana labels.
- Your journal, plans, roster, and progress are stored locally in your browser. Export a JSON backup before changing devices or clearing browser data.

## Current playthrough and verification status

The latest user-confirmed in-game checkpoint is **May 23, 2011**. The user reports that the live site works and has tested it on mobile. June/July source research was accepted with documented limitations; August/September are source-reviewed but not represented as in-game-confirmed. See [AI_WORKING_README.md](AI_WORKING_README.md) for the operational handoff, user workflow preferences, and verification rules.

## Calendar expansion sequence

The May 23–November 30 daybook contains 192 date records. October/November have been source-reviewed, not in-game-confirmed. June/July acceptance was provided on 2026-11-29. The user cannot inspect future calendar pages for accuracy because viewing them risks spoilers. Do not ask them to review, screenshot, or validate calendar details. The assistant is responsible for source research and accuracy checks. Continue the rest of the year in pairs: **December–January**, then **February–March**, with a cumulative audit after each pair. Source cross-checking and in-game confirmation must be tracked separately; indexed does not mean confirmed.

## Data and spoiler policy

This is an unofficial fan project. Game facts are independently summarized and cross-referenced in SOURCES.md. Coverage counts describe indexed records, not full accuracy or in-game verification. Unknown and conditional details are labelled rather than guessed.

The app masks unconfirmed character and story-related identities across rendered pages. An identity is shown only after an explicit encounter confirmation, a manually tracked Social Link rank, a roster entry, or a Seen flag. Boss and later-area guidance has separate reached-area gates. The seven-day future-detail boundary remains independent and cannot be bypassed by confirming an identity. Never infer that a player has met someone from the calendar date alone. This is a display safeguard, not encryption: the public repository's source files and client-side data can still be inspected by someone deliberately examining the code.

## Persona research progress (2026-11-29)

The v0.7.9 release integrates the first full base-level 1–40 dataset: **90 Persona profiles**, **598 natural skill progression rows**, **183 skill definitions**, **6,160 normal two-Persona recipes**, **two fixed special recipes**, and a **205-entry ingredient index**. The profiles include five stats, seven affinities, inheritance categories, acquisition methods, Shuffle Time candidates, protagonist fusion-level gates, source provenance and spoiler metadata.

The Persona 1–40 dataset is integrated, but its acceptance gate is **still under focused acquisition/prerequisite audit**. The audit has classified 74 Shuffle Time pools as cross-checked, retained one source disagreement, and identified 15 no-pool records whose starting/fusion-only routes are expected. The two fixed special recipes also require explicit spread-unlock metadata. Null Social Link requirements and empty story/unlock arrays must not be treated as proof that no gate exists; the audit records explicit review statuses and source provenance.

Other unresolved research remains visible: 77 inheritance profiles are cross-checked, nine are provisional, four profile-level source disagreements are recorded, one skill-name terminology disagreement is documented, and one recipe-count disagreement is shown in the fusion UI. Skill-card locations and recipe-specific inherited-skill chains are not indexed yet; they remain deferred. The remaining 115 Personas are ingredient summaries only; the all-205 full compendium is a later milestone. Triangle Spread remains deferred.

All 90 profiles and all 205 ingredient identities remain behind encounter confirmation. The seven-day future-detail boundary is independent. PR #28 also contains the Daily-life Quick Reference and is merged into main as c7ecb57. Main remains v0.7.9 with a successful GitHub Pages deployment and a 386/386 main-branch smoke suite. The next feature priority is to finish and validate the Persona acquisition/prerequisite audit; fishing and bug-catching follow only after that acceptance gate is satisfied.

## Development

- Production hosting: GitHub Pages from main. GitHub Actions runs regression tests. The user deleted the Inaba Log Netlify project; do not use, recreate or depend on Netlify previews, deployments or workflows.
- App code and UI: index.html.
- Data: data/; offline cache: sw.js.
- Development status: ROADMAP.md.
- Source provenance: SOURCES.md.
- AI coding and handoff protocol: AI_WORKING_README.md.
- Regression suite: run node tests/smoke.cjs from the repository root. GitHub Actions also runs it on pull requests and feature-branch pushes.

Changes should be made on feature branches and submitted as pull requests targeting main. Preserve the existing local save key and JSON backup format. After every GitHub update, the assistant must provide a fresh, copy-ready continuation prompt for the next chat; this requirement is recorded in AI_WORKING_README.md.


## Latest published release (2026-11-29)

PR [#28](https://github.com/smudge3000/p0gger0n1/pull/28) merged into `main` as `c7ecb57c6ae07b2bb795a66068d30d25c6ada0ad`, publishing the Daily-life Quick Reference and the integrated Persona base-level 1–40 dataset. The Persona acquisition/prerequisite acceptance audit remains open; the integration should not be described as fully researched until that audit is complete. The published app is v0.7.9 with service-worker cache `inaba-web-v079-persona-1-40-complete-1`. Main-branch GitHub Actions smoke tests passed **386/386** (run 46297433734), and the GitHub Pages build/deployment succeeded (run 46297433487). No real-browser visual inspection is claimed.

PR [#32](https://github.com/smudge3000/p0gger0n1/pull/32) is open from `feat/persona-acquisition-prerequisite-audit`. It proposes v0.8.0 with explicit Persona acquisition/prerequisite statuses, special-fusion spread requirements, visible source disagreements and new regression tests. The latest implementation-head smoke run passed **393/393** (run 46301760729). It is not merged or live. Keep main at v0.7.9 until the user authorizes the PR merge and GitHub Pages deployment is verified.

## June/July source research follow-up (2026-11-29)

The June/July accuracy review has been extended to distinguish actual schedule gates from point bonuses and route-dependent invitations. New source checks confirm that the July 15 Strength-Arcana phone trigger has conflicting published rank conditions across club variants and walkthrough routes; no universal rank threshold is safe to encode. Matching-Arcana Personas improve relationship points but are not themselves an availability gate. The July 12 evening-weather disagreement remains unresolved. Calendar-matrix markers, daily walkthrough candidates, and weekly schedule estimates remain separate evidence types. No app code, calendar data, save format, version, or service-worker cache changed in this research-only follow-up. See SOURCES.md and AI_WORKING_README.md for the source-by-source findings and remaining checks.


The Social Links directory also records unlock/job requirements and usual weekly patterns. These remain advisory: job-shift completion, route choice, multi-contact unlock flags, and current-dungeon state are not all represented in the personal save, so a datebook candidate or weekly estimate must not be treated as a guaranteed available meeting.

## Latest update — v0.7.4 June/July availability-gate correction (2026-11-29)

The June/July source reconciliation now also corrects the Social Links directory's weekly status helper:

- School break is shown for Strength, Moon, and Hanged Man from July 26 through August 31, and for Sun from July 27 through August 31. This preserves the July 26 date-specific Sun opportunity before the break takes effect for that route.
- The July 18 public holiday is treated as a valid holiday exception for the Sunday/holiday-only Death link.
- Calendar slots marked conditional on dungeon-clear state are no longer labelled as simply possible today.
- The underlying datebook candidates remain source-attributed and conditional; these changes do not claim exact NPC appearances or rank-up guarantees.

App version: v0.7.4. Service-worker cache: inaba-web-v074-june-july-availability-gates-1. The local-storage key and save format are unchanged. June/July source research is complete to the extent possible from published references; the July 12 weather conflict, July 15 route-specific invitation threshold, early-June multi-contact activation timing, and save-dependent conditions remain explicitly provisional or unverified. The user must accept June/July before calendar expansion.

## Calendar source comparison policy (2026-11-29)

Neoseeker is the default route-oriented day-by-day walkthrough; Zoel's GameFAQs guide is a second opinion for chronological details and alternate availability. Keep their candidate lists distinct. Neither guide is universally authoritative, and a guide-listed candidate is not a guaranteed appearance. The Golden calendar remains supporting evidence for weather, fixed events and its separate guidebook-derived availability matrix; SAMURAI GAMERS is a compact supplementary cross-check. Investigate disagreements further only when they affect a deadline, missable, unlock, prerequisite or major planning decision. Otherwise document the difference and check in-game. In-game observation takes precedence. See SOURCES.md for the May review and source roles.


## August/September calendar expansion (2026-11-29)

The August and September 2011 daybooks now cover all 61 dates with three-period weather, day/night candidate lists, free-time restrictions, fixed events, route/quest conditions and per-date source notes. Neoseeker supplies the default route-oriented candidate lists; Zoel is a distinct chronological second opinion; the Golden calendar supports weather, fixed events and its separate availability matrix. Candidate lists are not guaranteed appearances. The August homework branch, summer schedule branch, festival book route, September dungeon-clear conditions, invitation differences and weather discrepancies remain explicitly conditional or disputed. Source review is not in-game confirmation. The latest confirmed playthrough checkpoint remains May 23, 2011.

Detailed datebook coverage now spans May 23–September 30, 2011. The next planned pair is October + November, but do not begin it until the user accepts August/September and explicitly authorizes continuing.

## Calendar accuracy workflow (2026-11-29)

The user must not be asked to inspect the datebook for accuracy because calendar details may spoil their playthrough. The assistant owns the accuracy process: research, source comparison, transcription checks, prerequisite/condition audits, implementation review, spoiler-surface testing, and regression tests.

**After every two-month pair, audit the complete datebook from May 23, 2011 through the end of the newly completed pair.** Recheck all earlier months for date alignment, day/night candidate lists and source attribution, weather, fixed events, unlocks and prerequisites, invitations, jobs/routes, dungeon-clear conditions, quests, deadlines, books/rewards, missables, optional interactions, time-slot restrictions, cross-month schedule transitions, and spoiler/future-detail gates. Correct demonstrable errors in the original month and add regression tests. Keep source disagreements visible when they are immaterial; investigate further when deadlines, missables, unlocks, prerequisites, or major planning decisions are affected. Never combine distinct source lists into a fabricated exhaustive schedule.

The user is not required to personally verify or approve factual calendar entries. Ask only for genuinely necessary in-game observations once the user naturally reaches the relevant point, and never reveal the identity or nature of an unconfirmed encounter in the question. The user's explicit authorization is required before starting each next month pair.

Current detailed coverage: May 23–September 30, 2011. Next pair: October + November, pending explicit user authorization. See AI_WORKING_README.md for the complete operational checklist and current repository handoff.


## Latest update: October + November (2026-11-29)

- Detailed daybook coverage now runs from **May 23 through November 30, 2011**, with 192 date records.
- Added 31 October dates and 30 November dates, including daytime/nighttime Arcana candidates, weather, fixed-event restrictions, invitations, quest checkpoints and missable reminders.
- Rechecked earlier months as part of the cumulative May–November audit.
- Corrected several quest records where the existing tracker had incorrect or overconfident dates, prerequisites or rewards. Source disagreements remain visible.
- The user does not inspect calendar pages for accuracy because they may contain spoilers. The assistant is responsible for research and accuracy checks.
- Every future two-month pair must trigger a full cumulative audit from May 23 through the newest month.
- The user also wants every repository update explained in plain language: what changed, why it matters, what they will notice, and what remains uncertain.
- Next pair: December + January, pending explicit user authorization.
- PR #26 has since been merged and published to GitHub Pages; see the publication record below. The current follow-up is PR #28, which proposes the Daily-life Quick Reference as v0.7.8. It is not merged or live.


## Latest repository update (2026-11-29)

PR [#26](https://github.com/smudge3000/p0gger0n1/pull/26) was merged into `main` as `8c3b630f7f7178dcace2d175a479175b1dd47f46`. It publishes the October/November daybook and cumulative May–November audit, and resets the next Persona research milestone to every Persona with base level 1–40 inclusive, ahead of fishing/bug-catching. The research specification, roadmap and AI handoff define the required profile, source, spoiler and fusion coverage. **The 1–40 data itself is not yet complete and is not claimed to be present.** GitHub Pages deployment run [46290962813](https://github.com/smudge3000/p0gger0n1/actions/runs/46290962813) completed successfully; the live page was not independently visually inspected in this session.


## Latest repository update — Daily-life Quick Reference (2026-11-29)

PR [#28](https://github.com/smudge3000/p0gger0n1/pull/28) is open on `feat/daily-life-quick-reference`. It proposes a new Daily Life Quick Reference screen that consolidates the current date's weather and time-slot status, verified no-slot checks, time-consuming activity reminders, cooking opportunities, the existing book radar, shopping links, errands by area, and upcoming deadline reminders. It reuses existing app data and preserves the seven-day future-detail boundary and rendered-output identity guard.

The branch app label is v0.7.8 with service-worker cache `inaba-web-v078-daily-life-quick-reference-1`. The production `main` branch remains v0.7.7 until PR #28 is explicitly authorized and merged. No save key, save schema, JSON backup format, stable ID, or personal progress data is changed. Full shop stock, TV-shopping offers, vending-machine rotations and all item prices remain incomplete. Persona base-level 1–40 research is next after this Quick Reference; fishing/bug-catching tracker work remains blocked until that Persona milestone is complete. The feature code/test head `658af112284cde7cb55885cb818e3e5459c4633a` passed **365/365** native Node smoke checks (GitHub Actions run [46292262405](https://github.com/smudge3000/p0gger0n1/actions/runs/46292262405)). Later handoff-only documentation syncs do not change application code; check the latest PR status before merge. No live deployment or real-browser visual inspection is claimed for this open PR.
