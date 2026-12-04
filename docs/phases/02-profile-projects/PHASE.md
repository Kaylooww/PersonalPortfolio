# Phase 02 · Profile and project explorer

Build the first portfolio content windows one at a time.

Each task owns one review slot. Implement only the ID in the current prompt. Check its heading after its acceptance check passes, report the review link, then stop. The running review index reads these headings directly.

### [x] P02-01 · About Me and profile sculpture

Surface: `about`

Depends on: `P00-02`

Start in: `src/features/about/`, `src/content/portfolio.ts`, `src/features/Section.tsx`

Deliver: Build the introduction, education, interests, philosophy and résumé affordance. Reuse the local 3D viewer pattern for an original profile sculpture or avatar with a still alternative.

Verify: The supplied profile fields render, the visual has a static alternative and a configured résumé downloads. An absent résumé leaves no broken link.

Preview: `/#review/P02-01`

Copyable prompt

```text
Read AGENTS.md and docs/phases/02-profile-projects/PHASE.md. Implement only P02-01 (About Me and profile sculpture). Use its acceptance check, report the review URL and stop after this task.
```

### [ ] P02-02 · Project cards and featured list

Surface: `projects`

Depends on: `P00-01`

Start in: `src/features/projects/`, `src/content/portfolio.ts`, `src/features/Section.tsx`

Deliver: Render featured and all-project card lists from local records. Show media, title, description, tags and detail entry on each populated card.

Verify: A local sample record appears once in All, only featured records appear under Featured, and an empty list still has an intentional view.

Preview: `/#review/P02-02`

Copyable prompt

```text
Read AGENTS.md and docs/phases/02-profile-projects/PHASE.md. Implement only P02-02 (Project cards and featured list). Use its acceptance check, report the review URL and stop after this task.
```

### [ ] P02-03 · Project search and categories

Surface: `projects`

Depends on: `P02-02`

Start in: `src/features/projects/`

Deliver: Add local text search and category filters to the existing cards. Preserve a clear reset and meaningful zero-results state.

Verify: Combine a search term with a category, clear the filters and check that the original cards return.

Preview: `/#review/P02-03`

Copyable prompt

```text
Read AGENTS.md and docs/phases/02-profile-projects/PHASE.md. Implement only P02-03 (Project search and categories). Use its acceptance check, report the review URL and stop after this task.
```

### [ ] P02-04 · Project details and demonstrations

Surface: `project-detail`

Depends on: `P02-02`

Start in: `src/features/projects/`, `src/content/portfolio.ts`

Deliver: Open an individual project inside the Projects window. Show overview, role, problem and solution, features, stack, screenshot and video slots, plus configured links.

Verify: Two sample projects open their own details. Back restores the explorer. Missing media and URLs leave usable placeholders.

Preview: `/#review/P02-04`

Copyable prompt

```text
Read AGENTS.md and docs/phases/02-profile-projects/PHASE.md. Implement only P02-04 (Project details and demonstrations). Use its acceptance check, report the review URL and stop after this task.
```
