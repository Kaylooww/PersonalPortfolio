# Phase 03 · Skills, journey, recognition and contact

Complete each remaining portfolio section independently.

Each task owns one review slot. Implement only the ID in the current prompt. Check its heading after its acceptance check passes, report the review link, then stop. The running review index reads these headings directly.

### [ ] P03-01 · Selectable 3D skills orbit

Surface: `skills`

Depends on: `P00-02`

Start in: `src/features/skills/`, `src/content/portfolio.ts`

Deliver: Extend the supplied GLB viewer with selectable technology nodes and category filtering. Keep the real Astra Core as the center. Add equivalent HTML category and item controls.

Verify: Selecting via pointer or keyboard reveals the same name and description. The list remains usable with reduced motion, small screens or unavailable WebGL.

Preview: `/#review/P03-01`

Copyable prompt

```text
Read AGENTS.md and docs/phases/03-portfolio-windows/PHASE.md. Implement only P03-01 (Selectable 3D skills orbit). Use its acceptance check, report the review URL and stop after this task.
```

### [ ] P03-02 · Experience and education timeline

Surface: `experience`

Depends on: `P00-01`

Start in: `src/features/experience/`, `src/content/portfolio.ts`, `src/features/Section.tsx`

Deliver: Build My Journey with dated education, work, internship and milestone entries and expandable details.

Verify: Items follow the chosen date order and expand independently with keyboard or pointer. An empty timeline fabricates no experience.

Preview: `/#review/P03-02`

Copyable prompt

```text
Read AGENTS.md and docs/phases/03-portfolio-windows/PHASE.md. Implement only P03-02 (Experience and education timeline). Use its acceptance check, report the review URL and stop after this task.
```

### [ ] P03-03 · Achievements and certifications

Surface: `achievements`

Depends on: `P00-01`

Start in: `src/features/achievements/`, `src/content/portfolio.ts`, `src/features/Section.tsx`

Deliver: Render achievement and certification cards with date, organization, description and optional certificate image.

Verify: Verify one record with media, one without and an empty collection. Certificate controls are labeled.

Preview: `/#review/P03-03`

Copyable prompt

```text
Read AGENTS.md and docs/phases/03-portfolio-windows/PHASE.md. Implement only P03-03 (Achievements and certifications). Use its acceptance check, report the review URL and stop after this task.
```

### [ ] P03-04 · Contact actions and résumé

Surface: `contact`

Depends on: `P00-01`

Start in: `src/features/contact/`, `src/content/portfolio.ts`, `src/features/Section.tsx`

Deliver: Connect valid email, clipboard, mailto, GitHub, LinkedIn and local résumé values to browser actions. Use only configured destinations.

Verify: Copy confirms after success, denial exposes selectable text, email opens a composer and missing links stay inactive or hidden.

Preview: `/#review/P03-04`

Copyable prompt

```text
Read AGENTS.md and docs/phases/03-portfolio-windows/PHASE.md. Implement only P03-04 (Contact actions and résumé). Use its acceptance check, report the review URL and stop after this task.
```
