# AstraOS context

## Goal

A visitor arrives at a calm planetary desktop and explores a developer portfolio through lightweight app windows. Quick View presents the same content as a conventional scrolling portfolio. The single page has one active foreground panel in this starter. React and TypeScript manage the shell, Vite builds static files, and Three.js displays a real model inside Skills.

## Visitor paths

| Surface | Intended behavior |
| --- | --- |
| Boot and desktop | Brief skippable logo and horizon. Only the desktop shell ships as the normal entry in Phase 00. Use `#boot` to inspect the pending intro. |
| About Me | Editable introduction, education, interests, philosophy, sculpture and local résumé. |
| Projects | Featured and all projects, local filtering, cards, same-window details, screenshots, videos and configured repository/demo links. |
| Skills | Astra Core GLB, future technology orbit and category selection. Frontend, Backend, Databases, Design and Development Tools share an accessible list alternative. |
| My Journey | Chronological education, work, internships and milestones. |
| Achievements | Achievement or certification name, organization, date, description and optional certificate image. |
| Contact | Email copy, mailto, GitHub, LinkedIn and local résumé. Show success only after a browser action succeeds. |
| Quick View | Introduction and all six content sections in one scannable layout, plus a return to the desktop. |
| Terminal | Local navigation commands: `help`, `about`, `projects`, `skills`, `experience`, `achievements`, `contact`, `resume`, `clear`, `exit`. |
| Command Palette | Ctrl/Cmd+K, local project and application search, arrow navigation, Enter and Escape. |
| Settings | Dark/light appearance, dynamic wallpaper, ambient audio off initially, and reduced motion. Persist validated preferences locally when P05-01 is implemented. |

## Content and state

Keep identity in `src/content/portfolio.ts`; add typed local collections as their tasks land. Every feature should work with an empty collection. Use brackets such as `[YOUR NAME]` and `[PROJECT NAME]` until Kyle supplies real details. An empty URL disables or hides its action. The starter GitHub dock shortcut leads to Contact until a profile URL is set.

Use hash navigation for shareable sections, browser Back/Forward and static subdirectory hosting. Visitor preferences are the only planned persistent browser state. Task progress belongs in version-controlled phase files and the review index reads it directly.

## Boundaries

The deliverable is a frontend-only single-page portfolio. All models, fonts, posters, media and résumé files are local static assets. Keep the six portfolio applications and four supporting surfaces in the design. The runtime requires no account, authentication, database, backend, external API, or subscription. Future phase work should preserve the working 3D preview and poster.

[Desktop](https://www.figma.com/design/9Rqp0lLx6MXEG1pJWN3Mpt/AstraOS?node-id=6-4068) · [Quick View](https://www.figma.com/design/9Rqp0lLx6MXEG1pJWN3Mpt/AstraOS?node-id=5-1130) · [Desktop and mobile handoff](https://www.figma.com/design/9Rqp0lLx6MXEG1pJWN3Mpt/AstraOS?node-id=13-10001)
