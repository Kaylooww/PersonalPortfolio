# AstraOS milestones

Choose one task ID per prompt. Dependencies express what must already work. The editable status lives in each phase file. Open [Task review](http://localhost:5173/#review) to inspect current status and jump into any section.

## [Runnable starter](docs/phases/00-starter/PHASE.md)

| Task | Deliverable | Requires |
| --- | --- | --- |
| P00-01 | [Scaffold and section navigation](http://localhost:5173/#review/P00-01) | Starter |
| P00-02 | [Local 3D model and viewer](http://localhost:5173/#review/P00-02) | P00-01 |

## [Desktop and window behavior](docs/phases/01-desktop/PHASE.md)

| Task | Deliverable | Requires |
| --- | --- | --- |
| P01-01 | [Desktop identity and dock polish](http://localhost:5173/#review/P01-01) | P00-01 |
| P01-02 | [Window movement and restore](http://localhost:5173/#review/P01-02) | P00-01 |
| P01-03 | [Skippable startup sequence](http://localhost:5173/#review/P01-03) | P00-01 |

## [Profile and project explorer](docs/phases/02-profile-projects/PHASE.md)

| Task | Deliverable | Requires |
| --- | --- | --- |
| P02-01 | [About Me and profile sculpture](http://localhost:5173/#review/P02-01) | P00-02 |
| P02-02 | [Project cards and featured list](http://localhost:5173/#review/P02-02) | P00-01 |
| P02-03 | [Project search and categories](http://localhost:5173/#review/P02-03) | P02-02 |
| P02-04 | [Project details and demonstrations](http://localhost:5173/#review/P02-04) | P02-02 |

## [Skills, journey, recognition and contact](docs/phases/03-portfolio-windows/PHASE.md)

| Task | Deliverable | Requires |
| --- | --- | --- |
| P03-01 | [Selectable 3D skills orbit](http://localhost:5173/#review/P03-01) | P00-02 |
| P03-02 | [Experience and education timeline](http://localhost:5173/#review/P03-02) | P00-01 |
| P03-03 | [Achievements and certifications](http://localhost:5173/#review/P03-03) | P00-01 |
| P03-04 | [Contact actions and résumé](http://localhost:5173/#review/P03-04) | P00-01 |

## [Alternate navigation](docs/phases/04-navigation/PHASE.md)

| Task | Deliverable | Requires |
| --- | --- | --- |
| P04-01 | [Recruiter Quick View](http://localhost:5173/#review/P04-01) | P02-02, P03-02, P03-03, P03-04, P03-01, P02-01 |
| P04-02 | [Portfolio terminal](http://localhost:5173/#review/P04-02) | P00-01 |
| P04-03 | [Keyboard command palette](http://localhost:5173/#review/P04-03) | P02-02 |

## [Preferences, motion and responsive polish](docs/phases/05-preferences-motion/PHASE.md)

| Task | Deliverable | Requires |
| --- | --- | --- |
| P05-01 | [Visitor preferences](http://localhost:5173/#review/P05-01) | P00-01 |
| P05-02 | [Cinematic wallpaper and audio](http://localhost:5173/#review/P05-02) | P05-01 |
| P05-03 | [Window and project motion](http://localhost:5173/#review/P05-03) | P01-02, P02-04, P05-01 |
| P05-04 | [Tablet and phone refinement](http://localhost:5173/#review/P05-04) | P01-01, P01-02 |

## [Verification and static release](docs/phases/06-release/PHASE.md)

| Task | Deliverable | Requires |
| --- | --- | --- |
| P06-01 | [Accessible interaction pass](http://localhost:5173/#review/P06-01) | P04-01, P04-02, P04-03, P05-03, P05-04 |
| P06-02 | [Static release build](http://localhost:5173/#review/P06-02) | P06-01, P05-02, P01-03 |

