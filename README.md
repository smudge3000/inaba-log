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
- Detailed daybook coverage currently spans May 23–July 31, 2011. June and July now include date-specific daytime and nighttime Arcana candidate lists from human-authored daily walkthroughs, with the usual weekly schedule shown separately. Optional evening hangouts, study activities and invitations remain separately indexed. These are research-supported route candidates, not guaranteed appearances; source conflicts and verification limits are documented in SOURCES.md. Selected-date timeline notes use generic event-category wording and Arcana labels.
- Your journal, plans, roster, and progress are stored locally in your browser. Export a JSON backup before changing devices or clearing browser data.

## Data and spoiler policy

This is an unofficial fan project. Game facts are independently summarized and cross-referenced in SOURCES.md. Coverage counts describe indexed records, not full accuracy or in-game verification. Unknown and conditional details are labelled rather than guessed.

The app masks unconfirmed character and story-related identities across rendered pages. An identity is shown only after an explicit encounter confirmation, a manually tracked Social Link rank, a roster entry, or a Seen flag. Boss and later-area guidance has separate reached-area gates. The seven-day future-detail boundary remains independent and cannot be bypassed by confirming an identity. Never infer that a player has met someone from the calendar date alone. This is a display safeguard, not encryption: the public repository's source files and client-side data can still be inspected by someone deliberately examining the code.

## Development

- Production hosting: GitHub Pages from main. Do not use Netlify. A pre-existing Netlify GitHub App integration may still post automatic preview checks until the repository owner disconnects it; do not open or rely on those previews.
- App code and UI: index.html.
- Data: data/; offline cache: sw.js.
- Development status: ROADMAP.md.
- Source provenance: SOURCES.md.
- AI coding and handoff protocol: AI_WORKING_README.md.
- Regression suite: run node tests/smoke.cjs from the repository root. GitHub Actions also runs it on pull requests and feature-branch pushes.

Changes should be made on feature branches and submitted as pull requests targeting main. Preserve the existing local save key and JSON backup format. After every GitHub update, the assistant must provide a fresh, copy-ready continuation prompt for the next chat; this requirement is recorded in AI_WORKING_README.md.
