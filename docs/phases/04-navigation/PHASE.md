# Phase 04 · Alternate navigation

Add each optional way to explore the same local content.

Each task owns one review slot. Implement only the ID in the current prompt. Check its heading after its acceptance check passes, report the review link, then stop. The running review index reads these headings directly.

### [x] P04-01 · Recruiter Quick View

Surface: `quick-view`

Depends on: `P02-02`, `P03-02`, `P03-03`, `P03-04`, `P03-01`, `P02-01`

Start in: `src/features/quick-view/`, `src/content/portfolio.ts`, `src/features/Section.tsx`

Deliver: Replace the Quick View outline with one scrollable introduction, profile, projects, skills, experience, achievements and contact, sourced from the same records.

Verify: A visitor can read every section without opening an app, follow a configured project link, and return to Desktop.

Preview: `/#review/P04-01`

Copyable prompt

```text
Read AGENTS.md and docs/phases/04-navigation/PHASE.md. Implement only P04-01 (Recruiter Quick View). Use its acceptance check, report the review URL and stop after this task.
```

### [x] P04-02 · Portfolio terminal

Surface: `terminal`

Depends on: `P00-01`

Start in: `src/features/terminal/`, `src/content/sections.ts`, `src/features/Section.tsx`

Deliver: Implement the local command allowlist in CONTEXT.md and connect commands to existing surfaces. Treat all input as plain text.

Verify: Test help, an unknown command, a navigation command, clear and exit. No user input is evaluated or sent to a server.

Preview: `/#review/P04-02`

Copyable prompt

```text
Read AGENTS.md and docs/phases/04-navigation/PHASE.md. Implement only P04-02 (Portfolio terminal). Use its acceptance check, report the review URL and stop after this task.
```

### [x] P04-03 · Keyboard command palette

Surface: `command-palette`

Depends on: `P02-02`

Start in: `src/features/command-palette/`, `src/App.tsx`, `src/features/Section.tsx`

Deliver: Build a local search overlay for apps, projects, résumé and contact. Register Ctrl/Cmd+K and wire arrows, Enter and Escape.

Verify: Keyboard alone can open, search, select and close. An unmatched query is readable and focus returns to its opener.

Preview: `/#review/P04-03`

Copyable prompt

```text
Read AGENTS.md and docs/phases/04-navigation/PHASE.md. Implement only P04-03 (Keyboard command palette). Use its acceptance check, report the review URL and stop after this task.
```
