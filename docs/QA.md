# Starter verification

The shipped baseline passed the following checks in Chromium with software WebGL. Desktop viewports used 1440 × 900, tablet 768 × 1024 and phone 390 × 844. These results cover Phase 00. Each later task has its own acceptance check in its phase file.

| Check | Result |
| --- | --- |
| Installation and build | Clean `npm ci`, strict TypeScript and the Vite production build passed. |
| Task contracts | Seven phase files and 22 unique task IDs. All dependencies resolve, are acyclic and have matching review routes. Two tasks are complete. |
| Navigation | All six desktop shortcuts open their named windows. Escape dismisses each and restores focus to the opener. Quick View, project details and browser Back work. |
| Task review | Every one of the 22 task links opens its corresponding surface and a card showing its ID and acceptance check. Each returns to the review index. |
| 3D asset | Valid GLB 2.0, 144,036 bytes, three meshes and 1,972 triangles. The browser loaded it, visibly rotated it and returned to the same resting image on reset. |
| Accessible alternatives | Reduced motion, phone and tablet begin with the local poster. Manual 3D activation works at both smaller sizes. With WebGL disabled, the still stays visible. A failed GLB request recovered on retry after the asset became available. |
| Responsive display | Tablet and phone windows fill the viewport. The launcher fits at both sizes with no horizontal document overflow. |
| Static operation | The built app ran from a subdirectory, deep links survived, and normal tested routes produced no unexpected page or asset errors or external runtime requests. |
| Assets | The wallpaper and six shortcut glyphs come from the supplied Figma design. The poster was rendered from the actual GLB. The resource catalog matches the supplied file byte for byte. |

Vite reports a size advisory for the optional 3D chunk (about 159 kB gzip in this build). The desktop's initial load requests neither this chunk nor the GLB. The viewer draws on interaction and resize.

## Repeat after a task

Run `npm run check:tasks` and `npm run build`. Use `npm run preview` to exercise the normal entry point and the specific `/#review/Pxx-yy` route. Check the neighboring placeholders, keyboard return path and the task's device or motion requirements. Record deviations beside the matching task before marking it complete.
