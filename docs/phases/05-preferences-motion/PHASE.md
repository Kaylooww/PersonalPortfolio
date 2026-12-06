# Phase 05 · Preferences, motion and responsive polish

Add the requested preferences and motion while keeping the static paths usable.

Each task owns one review slot. Implement only the ID in the current prompt. Check its heading after its acceptance check passes, report the review link, then stop. The running review index reads these headings directly.

### [x] P05-01 · Visitor preferences

Surface: `settings`

Depends on: `P00-01`

Start in: `src/features/settings/`, `src/App.tsx`, `src/styles/tokens.css`

Deliver: Implement dark/light appearance, dynamic wallpaper, ambient sound and reduced motion. Store validated preferences locally and default audio off.

Verify: All four controls survive refresh. System reduced motion is respected on first use; corrupt or unavailable storage still opens the portfolio.

Preview: `/#review/P05-01`

Copyable prompt

```text
Read AGENTS.md and docs/phases/05-preferences-motion/PHASE.md. Implement only P05-01 (Visitor preferences). Use its acceptance check, report the review URL and stop after this task.
```

### [x] P05-02 · Cinematic wallpaper and audio

Surface: `home`

Depends on: `P05-01`

Start in: `src/components/Desktop.tsx`, `src/features/environment/`, `public/art/`

Deliver: Add the local wallpaper loop or subtle procedural fog/water movement, bounded pointer parallax and optional ambient track. Keep the bundled still available.

Verify: Disable wallpaper motion, switch tabs and enable reduced motion. The still remains legible and sound starts only after a deliberate user gesture.

Preview: `/#review/P05-02`

Copyable prompt

```text
Read AGENTS.md and docs/phases/05-preferences-motion/PHASE.md. Implement only P05-02 (Cinematic wallpaper and audio). Use its acceptance check, report the review URL and stop after this task.
```

### [x] P05-03 · Window and project motion

Surface: `projects`

Depends on: `P01-02`, `P02-04`, `P05-01`

Start in: `src/components/PortfolioWindow.tsx`, `src/features/projects/`, `src/styles/windows.css`

Deliver: Add short window entrance/exit transitions and intentionally triggered project previews. Preserve the poster and immediate close path.

Verify: Keyboard focus and hover can preview eligible media. Leaving the card stops playback and reduced motion keeps static media.

Preview: `/#review/P05-03`

Copyable prompt

```text
Read AGENTS.md and docs/phases/05-preferences-motion/PHASE.md. Implement only P05-03 (Window and project motion). Use its acceptance check, report the review URL and stop after this task.
```

### [x] P05-04 · Tablet and phone refinement

Surface: `home`

Depends on: `P01-01`, `P01-02`

Start in: `src/styles/desktop.css`, `src/styles/windows.css`, `src/components/Desktop.tsx`

Deliver: Refine the tablet and phone launcher, bottom navigation, fullscreen content and touch targets using both Figma frames.

Verify: At 768 and 390 px every section opens, long text scrolls, controls remain reachable and the page has no horizontal overflow.

Preview: `/#review/P05-04`

Copyable prompt

```text
Read AGENTS.md and docs/phases/05-preferences-motion/PHASE.md. Implement only P05-04 (Tablet and phone refinement). Use its acceptance check, report the review URL and stop after this task.
```
