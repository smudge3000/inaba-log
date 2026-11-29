# AI Working README

> **Mandatory session-start instructions for AI assistants and automated coding agents working on Inaba Log.**
>
> Read this file in full at the beginning of every repository editing session, before proposing or making changes. Then inspect the current repository state and the specific files relevant to the task. This document is a durable checklist, not a substitute for inspecting the code.

## 1. Project identity and source of truth

- Project: **Inaba Log**, an unofficial, spoiler-conscious Persona 4 Golden companion.
- Repository: https://github.com/smudge3000/p0gger0n1
- Live site: https://smudge3000.github.io/p0gger0n1/
- Default branch: `main`.
- Hosting: **GitHub Pages only**.
- Do not use Netlify, Netlify previews, or introduce a separate preview-hosting service.
- The current repository contents, Git history, tests, and documented source files are authoritative. Conversation summaries and old handoff prompts are context only and may be stale.
- The root `README.md` is currently only a minimal project placeholder. This file is the assistant's working protocol; it does not replace the public project README, `ROADMAP.md`, `SOURCES.md`, or subject-specific specifications.

## 2. Mandatory workflow before every edit

1. Read this entire `AI_WORKING_README.md`.
2. Inspect the latest `main` branch and relevant repository tree/files. Confirm the current branch head and recent commits where possible.
3. Read relevant documentation before editing:
   - `ROADMAP.md` for project status and priorities.
   - `SOURCES.md` for provenance, uncertainty, and source caveats.
   - `PERSONA_RESEARCH_SPEC.md` before Persona, skill, fusion, or Persona progression work.
   - Relevant data modules, app code, service worker, and tests.
4. Inspect the existing implementation and save/data structures. Do not assume prior descriptions fully describe current code.
5. State the proposed scope and files to change before substantial edits. Do not silently expand scope.
6. Work from a branch created from the latest `main`. Keep changes focused and reviewable.
7. Run appropriate tests and syntax checks. Inspect the full diff for regressions, accidental data changes, spoiler leakage, and unrelated formatting churn.
8. Open a pull request targeting `main`, with a useful summary and test results.
9. The user's normal preference is to merge completed, verified updates into `main`, not leave them as draft PRs. Merge when the change is ready; do not merge a failing or unreviewed change.
10. Verify the merge commit and GitHub Pages workflow/deployment status. Only claim the live site was visually inspected if it was actually opened and checked in a real browser/device.
11. After every completed update, provide a fresh continuation prompt/handoff for a new chat. Include branch, PR, merge commit, version/cache changes, changed files, tests, deployment state, limitations, and next steps.

Never claim a test, browser check, deployment, or merge succeeded unless the relevant result was actually observed. Clearly distinguish automated/mock tests from real browser/device verification.

## 3. Absolute spoiler protection

**The user does not want story spoilers in chat or in the product. Protect the user's playthrough knowledge, not merely the biggest plot twists.**

### Character and encounter protection (strict default)

- Do not openly mention, name, describe, identify, or discuss any character, person, group, or story-related entity unless the user has explicitly confirmed that they have already met or encountered them in their own playthrough.
- Treat every unconfirmed character as a spoiler by default, even if a public guide lists them, they appear in a calendar, their appearance seems minor, or the information is commonly known.
- Never assume the user has met someone based on the in-game date, level, dungeon progress, a guide's recommended route, or expected game progression.
- If an entry includes an unconfirmed character or story-related detail, do not display it. Omit it or keep it behind a genuinely safe, explicit gate.
- Do not reveal a character's name in a spoiler warning, tooltip, notification, search result, autocomplete suggestion, calendar preview, recommendation, citation summary, or example. Use neutral wording such as **"Hidden content"** or **"Unconfirmed encounter."**
- Do not ask whether the user has met someone by naming them. Ask only when the confirmation is necessary for a feature the user requested, and phrase the question without exposing the identity.
- The user should never have to read detailed research notes or skip a message to avoid discovering whether it contains spoilers.

### Story and progression protection

- Never reveal future story developments, character revelations, plot twists, future dungeons/bosses/events, endings, outcomes, or story associations.
- This applies to code comments that are surfaced in explanations, source notes, documentation, examples, UI text, previews, and user-facing research summaries.
- The current authorized calendar scope is **May 23–31, 2011 only**. Do not expand the calendar range without explicit permission.
- Do not casually mention future dates or content in user-facing explanations.
- Public reference datasets may contain information that is not safe to display. Separate internal reference data from safe-to-show content.
- Spoiler gates must be conservative and applied to every surface, including default search, filters, autocomplete, cards, tooltips, notifications, and previews. Hiding a section alone is not sufficient if its contents leak elsewhere.
- If safe eligibility cannot be established, omit the entry instead of guessing.
- Do not weaken spoiler controls to improve database completeness or convenience.
- When in doubt, leave it out. The user's confirmed playthrough knowledge is the authority.

## 4. Current authorized work and playthrough context

- Current calendar work is limited to the day/night calendar for May 23–31, 2011.
- The user has authorized planning and indexing both daytime and nighttime activities, important interactions, and relevant conditions for this range.
- Keep the distinction between general game availability and eligibility in the user's personal save.
- Do not assume the user's exact inventory, roster, jobs, Social Link ranks, attributes, dungeon conditions, or optional event history.
- Personal progress is not public default data.
- Use the user's current playthrough information only when it is relevant and safe. Never expose unconfirmed characters in the process.

## 5. Existing repository architecture

Inspect the current tree before relying on this list. Known important files include:

- `index.html`: primary app and UI.
- `lite.html`: lightweight/static guide.
- `manifest.webmanifest`: install metadata.
- `sw.js`: offline/service-worker cache.
- `ROADMAP.md`: release history and planned work.
- `SOURCES.md`: source provenance and caveats.
- `PERSONA_RESEARCH_SPEC.md`: approved Persona database scope.
- `app/coverage.js`: indexed-content coverage.
- `app/strategist.js`: briefing, planner, and preparation logic.
- `data/daily-life.js`: daily-life reference data.
- `data/bathhouse.js`: dungeon reference data.
- `data/expansion.js`: expanded reference datasets.
- `data/late-calendar.js`: later calendar records.
- `data/may-calendar.js`: May calendar records.
- `data/persona-index.js`: Persona reference data.
- `tests/smoke.cjs`: mocked-DOM regression tests.

Do not assume this list is exhaustive or that paths and responsibilities have not changed. Inspect the actual current tree.

## 6. Existing functionality and compatibility requirements

Preserve existing behavior unless the user explicitly authorizes a change.

Known functionality includes:
- Calendar navigation, afternoon/evening plans, date-specific task completion, daily briefing, preparation checklist, planner suggestions, activity radar, weather, timeline, nearby-date previews, month navigation, date preview/confirmation, and conditional/missable reminders.
- Calendar availability states such as `available`, `conditional`, `unavailable`, and `unverified`. Missing data does not prove an activity is unavailable.
- Classroom, exam, cooking, weather, books, quests, Social Link directory, rank-choice cards, dungeon/combat reference, Persona roster/build/fusion/level tools, strategist, and coverage dashboard.
- Local journey journal and date-specific plans.
- Offline support through `sw.js`.

Data quality principles:
- Distinguish unknown, unverified, conditional, and unavailable.
- Weekly availability estimates are not exact daily NPC schedules.
- Do not overload a calendar slot with too many activities.
- Do not infer neutral affinities from blank values.
- Do not infer unrecorded skills, inventory, or save progress.
- Coverage counts measure indexed records, not factual accuracy.
- Recommendations are advisory unless supported as guaranteed game behavior.

## 7. Persona research requirements

Before any Persona, fusion, skill, or progression-guide work, read `PERSONA_RESEARCH_SPEC.md` in full.

That specification governs:
- Persona 4 Golden only, with a long-term target of all 205 Personas.
- Normal two-Persona fusion and fixed special fusion in the initial scope; Triangle Spread is deferred.
- Searchable profiles, stats, affinities, skills, inheritance, availability, source provenance, and verification.
- Initial research slice around base levels 22–30, including required lower-level ingredients.
- Balanced recommendations, with practical availability separated from catalogue completeness.
- No claims that the full database exists until it has actually been collected and verified.
- Unknown values remain unknown; never invent affinity, skill, recipe, or inheritance data.
- Check licensing and do not copy guide prose or artwork.

## 8. Research and source standards

- Prefer Persona 4 Golden-specific sources and independently cross-check important facts.
- Use real human-authored sources where appropriate. Record the exact source, relevant section, access/check date, verification status, and disagreements in `SOURCES.md`.
- Do not treat a single guide as definitive when it states caveats or conflicts with another source.
- Separate source-supported candidates from in-game-confirmed events.
- Summarize facts in original concise wording. Do not copy guide prose or artwork.
- Check reuse/licensing terms before importing third-party datasets.
- Source research itself can contain spoilers. Do not expose unsafe source details to the user, even when documenting provenance. Keep public source notes factual and non-revealing wherever possible.

## 9. Save data, offline behavior, and privacy

- Preserve the existing local-storage key, save schema, stable IDs, and JSON backup/restore compatibility.
- Do not perform a save migration unless explicitly scoped, justified, and tested.
- Do not overwrite, reset, or silently transform visitor progress.
- Import currently replaces rather than merges; preserve this behavior and its clear user warning unless explicitly changed.
- There is no cloud or cross-device save sync. Do not imply otherwise.
- Do not put the user's private save, personal roster, or progress into public defaults, fixtures, or committed data.
- Update the service-worker cache deliberately when changing cached assets/data. Test offline behavior and cache invalidation where possible.
- Keep user backup files private and out of Git.

## 10. Testing and quality control

Choose checks appropriate to the change, and report exactly what was run.

At minimum, consider:
- JavaScript syntax checks for changed modules and inline scripts.
- `node tests/smoke.cjs` when available and applicable.
- Targeted assertions for new data, date boundaries, conditions, and spoiler gates.
- Regression checks for navigation, rendering, persistence, import/export, and offline caching when relevant.
- Full diff review and accidental-spoiler scan.
- GitHub Actions / Pages deployment status after merge.
- Real desktop and mobile browser checks when available.

A mocked-DOM or simulated test is not a real browser/device test. A successful Pages workflow is not proof that the rendered site was visually inspected.

## 11. GitHub workflow and release discipline

- Use GitHub branches and pull requests targeting `main`.
- Branch from the latest `main`, not a stale local snapshot or an old PR branch.
- Keep PRs focused and document changed files, behavior, tests, limitations, and any data/source caveats.
- The user's normal workflow is to merge completed changes into `main` once ready.
- Do not deploy through Netlify or create Netlify artifacts.
- Update `ROADMAP.md`, `SOURCES.md`, and the service-worker cache version when the change requires it.
- Keep version labels and cache keys consistent.
- Do not rewrite history or force-push shared branches without explicit authorization.

## 12. Communication and handoff expectations

- Be friendly, direct, and manageable in scope.
- Do not address the user by name.
- Avoid em dashes.
- Do not overwhelm the user with detailed research that could contain spoilers.
- Explain uncertainty and limitations honestly.
- Before substantial work, outline the intended scope and wait if approval is needed.
- After every completed update, create a new continuation prompt that the user can paste into a new chat. Preserve the master project instructions and add the latest repository state, completed work, tests, deployment status, and next steps.
- If the user asks for a prompt, make it self-contained and repository-aware. Remind the next assistant to read this file before edits.

## 13. First action in every new editing session

Before changing anything, confirm:
- [ ] This file has been read in full.
- [ ] The latest `main` branch and relevant files have been inspected.
- [ ] The task is within the user's authorized scope.
- [ ] No unconfirmed character/story information will be exposed.
- [ ] Existing save compatibility and offline behavior are understood.
- [ ] The planned branch, files, and tests are clear.

**If any of these checks cannot be completed, say so before proceeding.**
