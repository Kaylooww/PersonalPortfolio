# Phase 00 · Runnable starter

Open the reference desktop, inspect unfinished work and rotate the actual model.

Each task owns one review slot. Implement only the ID in the current prompt. Check its heading after its acceptance check passes, report the review link, then stop. The running review index reads these headings directly.

### [x] P00-01 · Scaffold and section navigation

Surface: `home`

Depends on: none

Start in: `src/App.tsx`, `src/components/PortfolioWindow.tsx`, `src/features/Section.tsx`

Deliver: Use the supplied desktop, modal preview shell, section registry and task review index as the working baseline.

Verify: The six shortcuts open distinct sections. Escape returns home and the review index reaches every task.

Preview: `/#review/P00-01`

Copyable prompt

```text
Read AGENTS.md and docs/phases/00-starter/PHASE.md. Inspect the supplied baseline for P00-01 (Scaffold and section navigation). Use its acceptance check, report the review URL and stop after this task.
```

### [x] P00-02 · Local 3D model and viewer

Surface: `skills`

Depends on: `P00-01`

Start in: `public/models/astra-core.glb`, `src/features/skills/`, `tools/make-core.py`

Deliver: Inspect the original three-mesh Astra Core. Drag, rotate with the buttons, or reset the camera. A local still covers reduced motion, small screens and failed WebGL.

Verify: Open Skills, rotate the mesh, reset the view and reload with WebGL disabled to see the poster.

Preview: `/#review/P00-02`

Copyable prompt

```text
Read AGENTS.md and docs/phases/00-starter/PHASE.md. Inspect the supplied baseline for P00-02 (Local 3D model and viewer). Use its acceptance check, report the review URL and stop after this task.
```
