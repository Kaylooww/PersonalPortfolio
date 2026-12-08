# Phase 06 · Verification and static release

Verify the portfolio and prepare a self-contained static build.

Each task owns one review slot. Implement only the ID in the current prompt. Check its heading after its acceptance check passes, report the review link, then stop. The running review index reads these headings directly.

### [x] P06-01 · Accessible interaction pass

Surface: `review-checks`

Depends on: `P04-01`, `P04-02`, `P04-03`, `P05-03`, `P05-04`

Start in: `src/components/`, `src/features/`, `src/styles/`, `docs/QA.md`

Deliver: Audit the completed journeys at the three reference sizes. Fix only reproducible focus, labeling, contrast, motion or touch defects; record the results.

Verify: Run keyboard-only, reduced-motion and no-WebGL cases. Record each tested route and any remaining owner-supplied content.

Preview: `/#review/P06-01`

Copyable prompt

```text
Read AGENTS.md and docs/phases/06-release/PHASE.md. Implement only P06-01 (Accessible interaction pass). Use its acceptance check, report the review URL and stop after this task.
```

### [ ] P06-02 · Static release build

Surface: `review-checks`

Depends on: `P06-01`, `P05-02`, `P01-03`

Start in: `vite.config.ts`, `README.md`, `docs/QA.md`

Deliver: Validate the production build, asset paths and placeholder inventory. Document a free static-host deployment path. Publishing is a separate owner action.

Verify: Serve dist under a subdirectory, deep-link to Skills, verify local assets and outbound links, and record remaining placeholders before release.

Preview: `/#review/P06-02`

Copyable prompt

```text
Read AGENTS.md and docs/phases/06-release/PHASE.md. Implement only P06-02 (Static release build). Use its acceptance check, report the review URL and stop after this task.
```
