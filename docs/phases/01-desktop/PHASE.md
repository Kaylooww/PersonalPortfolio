# Phase 01 · Desktop and window behavior

Turn the inspection shell into the desktop and boot flow shown in Figma.

Each task owns one review slot. Implement only the ID in the current prompt. Check its heading after its acceptance check passes, report the review link, then stop. The running review index reads these headings directly.

### [ ] P01-01 · Desktop identity and dock polish

Surface: `home`

Depends on: `P00-01`

Start in: `src/components/Desktop.tsx`, `src/styles/desktop.css`, `src/content/portfolio.ts`

Deliver: Refine the hero, three right-side widgets, shortcuts, dock hover labels and active indicator against the desktop frame. Keep identity data editable.

Verify: At 1440 px the six shortcuts, three widgets and compact dock align with the reference. Mouse and keyboard can open the same windows.

Preview: `/#review/P01-01`

Copyable prompt

```text
Read AGENTS.md and docs/phases/01-desktop/PHASE.md. Implement only P01-01 (Desktop identity and dock polish). Use its acceptance check, report the review URL and stop after this task.
```

### [ ] P01-02 · Window movement and restore

Surface: `projects`

Depends on: `P00-01`

Start in: `src/components/PortfolioWindow.tsx`, `src/styles/windows.css`

Deliver: Add desktop title-bar drag, bounded placement, minimize, maximize and restore to the existing shared window. Preserve the focused opener.

Verify: Drag to all edges, maximize, restore and reopen a minimized window from its shortcut. On a phone the window stays fullscreen.

Preview: `/#review/P01-02`

Copyable prompt

```text
Read AGENTS.md and docs/phases/01-desktop/PHASE.md. Implement only P01-02 (Window movement and restore). Use its acceptance check, report the review URL and stop after this task.
```

### [ ] P01-03 · Skippable startup sequence

Surface: `boot`

Depends on: `P00-01`

Start in: `src/App.tsx`, `src/features/boot/`, `src/styles/desktop.css`

Deliver: Replace the boot slot with the short logo, horizon and progress sequence. Show it once per session with an immediately available Skip action.

Verify: A first visit reaches the desktop automatically. Skip responds immediately. Returning in the same session and reduced motion bypass the intro.

Preview: `/#review/P01-03`

Copyable prompt

```text
Read AGENTS.md and docs/phases/01-desktop/PHASE.md. Implement only P01-03 (Skippable startup sequence). Use its acceptance check, report the review URL and stop after this task.
```
