# Working on AstraOS

1. When Kyle names an ID, read its block in `docs/phases/*/PHASE.md`, `CONTEXT.md` and the relevant section of the linked context file. If he says “next task”, choose the first unchecked task in phase order whose listed dependencies are checked. A request for a named phase without an ID means its first eligible unchecked task. A request for several tasks or a whole phase explicitly permits that scope.
2. Implement one task per prompt by default. If an explicitly requested task has an unmet prerequisite, identify the prerequisite and stop before making dependent changes. Do not complete another task silently.
3. Begin with the task's **Start in** files. Create a named future feature folder when needed. Touch shared files only for integration required by this task. Keep the other windows, task URLs and visible placeholders working.
4. Replace only this task’s placeholder with its feature. For a section with several tasks, keep the other slots visible. Preserve the permanent `/#review/Pxx-yy` route so it opens the same working surface. Add local content in `src/content/`. Personal claims and external links come from the owner.
5. Treat `PHASE.md` headings as the single source of task status. Change only the requested heading from `[ ]` to `[x]` after its acceptance checks pass. Leave it unchecked if verification is incomplete. To add a task at the owner's request, follow the existing heading, Surface, Depends on, Deliver and Verify format.
6. Run the task's **Verify** procedure, `npm run check:tasks` and `npm run build`. Inspect the normal entry point and the review link. Report the ID, changed files, check results, preview route and any blocker. End the turn there.

## Placement and resource rules

Use the Figma frames in `.context/DESIGN.md`. The 3D implementation and static fallback are documented in `.context/MODEL.md`. Reuse approved local dependencies from `docs/UI_RESOURCE_DECISIONS.md`. Apply `RESOURCES.md` when a specific task genuinely requires another dependency. Use free versions that require no card, subscription, paid credit, API key or metered service.

This project is a local-data, static frontend. Publishing, connecting an external service or replacing personal placeholders requires an owner instruction or supplied values. Preserve user edits when resuming a task.
