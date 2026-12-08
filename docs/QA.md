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

## P06-01 · Accessible interaction pass

Audited in headless Chromium at 1440 × 900, 768 × 1024 and 390 × 844, in both dark and light themes. Tested routes: `#home`, `#about`, `#projects`, `#project-detail/project-one`, `#skills`, `#experience`, `#achievements`, `#contact`, `#quick-view`, `#terminal`, `#command-palette`, `#settings`, `#boot`, `#review` and `#review/P06-01`.

| Check | Result |
| --- | --- |
| Labels | Every visible link, button, input and switch on every route has an accessible name. |
| Keyboard only | On all three sizes, Tab reaches each app's link, Enter opens it with focus inside the window, and Escape closes it and returns focus to the link. Tab stays inside open windows. Ctrl+K opens the palette with focus in its search. On tablet and phone, where there is no dock, Terminal is reached through the menu-bar search. |
| Focus visibility | Links, buttons and switches show the 2 px focus ring. Text fields show their caret, and the project and palette search boxes also change to an accent border. |
| Contrast | Text on window surfaces meets WCAG AA in both themes. Text over the wallpaper image (the hero and the desktop labels) can't be measured automatically; it was checked by eye and stays light on the dark scene. |
| Reduced motion | With the system setting on and nothing saved, no route has a running animation, fog, autoplaying video or WebGL canvas. The intro shows its static frame. |
| No WebGL | With every WebGL context refused, Skills and About keep their still image and show "3D unavailable" with Retry at 1440 and 390 px. No page errors. |
| Touch | On tablet and phone, every control is at least 44 px except the ones below, which sit inside larger targets. |

Fixed:
- In light theme, Skills' "View in 3D" button had near-white text on a white button (contrast 1.1 : 1). The 3D card is dark in both themes, so its button now keeps the dark style.
- On tablet and phone, the review card's "All tasks" link was 26 px tall. It is now 44 px.

Not fixed, by design:
- The Settings switches are 42 × 24 px, but each sits in a full-row label that toggles it.
- The terminal prompt is 26 px tall, but a tap anywhere in the terminal focuses it.

Not covered: screen readers, real touch devices, and Safari or Firefox.

Owner-supplied content still showing placeholders:
- **Identity:** name, professional title, tagline, availability and technical focus.
- **About:** about text, education, interests and development philosophy.
- **Links and files:** email, GitHub, LinkedIn and the résumé file are empty, so their actions stay hidden or disabled.
- **Projects:** three project names, descriptions, problem, solution, role, features and screenshots. Repository, demo and preview-video links are empty.
- **Skills:** the technology names and descriptions.
- **Journey:** education, experience, internship and milestone entries, with dates and organizations.
- **Achievements:** the achievement and certification entries.

## P06-02 · Static release build

`npm run build` passes strict TypeScript and the Vite build. Output in `dist/`:

| File | Size | Gzip |
| --- | --- | --- |
| `index.html` | 0.6 kB | 0.4 kB |
| Main script | 293 kB | 91 kB |
| Styles | 36 kB | 9 kB |
| 3D viewer script, loaded only when 3D starts | 616 kB | 161 kB |

The output also has the local fonts, art, icons, the GLB and the licence notices. Vite's size advisory refers to the 3D viewer script only.

Served `dist/` from `/portfolio/astraos/` with a plain static file server (no rewrites) in headless Chromium:

| Check | Result |
| --- | --- |
| Asset paths | `index.html` uses only relative paths (`./assets/…`, `./icons/…`). The source has no hard-coded external URL. |
| Deep link | A cold load of `/portfolio/astraos/#skills` opens Skills. "View in 3D" loads the viewer script and `models/astra-core.glb` from the subfolder and draws the model. |
| Every route | Home, About, Projects, project detail, Experience, Achievements, Contact, Quick View, Terminal, Command Palette, Settings, Startup and `#review/P06-02` each load cold. No broken image, every CSS background returns 200, the server logged no 404, and no request left the subfolder. Back works. |
| Outbound links | Checked on a temporary copy built with sample owner values (`example.com` addresses), which was then deleted. Email opens `mailto:`. GitHub, LinkedIn, project repository and demo links open in a new tab with `rel="noreferrer"`. The résumé downloads from the subfolder. Configured links trigger no request until clicked. |
| Release copy | With the current owner values, the site has no outbound link: the email, GitHub, LinkedIn, résumé, repository and demo actions are hidden or show "not linked yet". |

Fixed: the dock's GitHub shortcut, once a profile URL is set, now opens in a new tab like the Contact links instead of replacing the portfolio.

Before release, the owner supplies everything in the P06-01 inventory above. No content placeholders have been replaced yet. Publishing is a separate owner action. `README.md` documents a free GitHub Pages path and equivalent settings for Netlify, Cloudflare Pages and Vercel.
