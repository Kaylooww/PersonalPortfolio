# Design reference

Use the owner's Figma file as the visual authority. Preserve generous space around the hero, one shared cinematic environment, the lavender metal shortcuts and the compact glass dock.

| Reference | Target |
| --- | --- |
| [Desktop](https://www.figma.com/design/9Rqp0lLx6MXEG1pJWN3Mpt/AstraOS?node-id=6-4068) | 1440 × 900. Left shortcut rail, centered introduction with two actions, three right widgets, bottom dock. |
| [Desktop applications](https://www.figma.com/design/9Rqp0lLx6MXEG1pJWN3Mpt/AstraOS?node-id=2-4) | About Me, Projects, Skills, My Journey, Achievements and Contact. Shared application chrome. |
| [Astra Core reference](https://www.figma.com/design/9Rqp0lLx6MXEG1pJWN3Mpt/AstraOS?node-id=5-485) | Glass cube at the center of a shallow technology orbit. Replaceable personal skill data. |
| [Quick View](https://www.figma.com/design/9Rqp0lLx6MXEG1pJWN3Mpt/AstraOS?node-id=5-1130) | Recruiter-friendly single scroll and a visible return action. |
| [Tablet](https://www.figma.com/design/9Rqp0lLx6MXEG1pJWN3Mpt/AstraOS?node-id=7-1655) | 768 × 1024. Hero, centered launcher and bottom navigation. |
| [Mobile](https://www.figma.com/design/9Rqp0lLx6MXEG1pJWN3Mpt/AstraOS?node-id=7-2) | 390 × 844. Compact launcher, fullscreen content, static-first 3D and touch controls. |
| [Motion studies](https://www.figma.com/design/9Rqp0lLx6MXEG1pJWN3Mpt/AstraOS?node-id=2-7) | Boot, wallpaper, sculpture, skills orbit, project preview. Use local licensed exports or original procedural media when implementing the relevant task. |

## Tokens

| Role | Value |
| --- | --- |
| Background / secondary | `#080A10` / `#10131C` |
| Window / border | `#171A26` / `#2C3040` |
| Accent / secondary accent | `#B8ADFF` / `#8585D8` |
| Text / secondary text | `#F5F5FA` / `#A4A8BC` |
| Headings / interface / system | Space Grotesk / Inter / JetBrains Mono, bundled through Fontsource |
| Focus | Visible 2 px ring against glass and solid surfaces |

## Shipped artwork

`public/art/lacuna-dawn.webp` is a standalone export of the editable design's Lacuna environment. The six SVGs under `public/icons/` come from its individual shortcut glyphs. All UI text, controls, windows and layout are live HTML. The Skills GLB and its still were created for this starter. Neither reference videos nor time-limited download URLs are runtime dependencies.

## Interaction targets

Explore My Space opens Projects; Quick View opens the conventional layout. A shortcut or dock item opens its section. The final window manager adds desktop drag, maximize, minimize and restore. Phone views keep a single fullscreen panel. Ambient audio starts disabled. Support focus recovery, keyboard equivalents, system reduced motion and still media.
