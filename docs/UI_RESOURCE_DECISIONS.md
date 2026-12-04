# Resource decisions for AstraOS

Reviewed the supplied `RESOURCES.md`, the existing Figma desktop, applications and developer handoff on December 4, 2026. The visual foundation is the portfolio's own Figma design, implemented with plain CSS, local fonts and native HTML controls.

## Chosen library for the model

**Three.js** loads the actual local GLB through GLTFLoader. OrbitControls provides pointer interaction and the viewer adds keyboard-operable rotation buttons. A single isolated model is a good fit for a direct Three.js module, imported when the Skills viewer is activated. The same geometry can later support the technology orbit. CSS handles the desktop and light transitions. [Model loader](https://threejs.org/docs/pages/GLTFLoader.html) · [Orbit controls](https://threejs.org/docs/pages/OrbitControls.html) · [MIT license](https://github.com/mrdoob/three.js/blob/dev/LICENSE)

The alternatives below were scored for this specific starter. Columns follow the catalog weights of 25%, 20%, 20%, 15%, 10% and 10%. Accessibility includes the required HTML controls and still fallback in each option.

| Option | UX fit | Reuse | Access | Simplicity | Cost/license | Maintenance | Weighted / 5 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Direct Three.js + native controls | 5 | 5 | 4 | 4 | 5 | 5 | 4.65 |
| React Three Fiber + Three.js | 5 | 4 | 4 | 3 | 5 | 4 | 4.20 |
| Native WebGL + hand-built GLB loader | 3 | 2 | 4 | 2 | 5 | 2 | 2.95 |

Fiber is an MIT-licensed React renderer and becomes more valuable as a scene gains many independently managed React objects. A raw WebGL solution would put loading, material handling, camera interaction and cleanup into application code. Drei and component registries add no necessary feature in this starter. [React Three Fiber](https://github.com/pmndrs/react-three-fiber)

## Implementation and licenses

The selected packages were installed locally and their shipped license texts inspected. The runtime makes same-origin asset requests only. Installing the packages, running the starter, rotating the model and building static files require no account, payment card, subscription, premium component, cloud credit or hosted API. No hosting service is provisioned.

| Exact direct package(s) in the starter | Role | Shipped license |
| --- | --- | --- |
| `three@0.181.2` including GLTFLoader, OrbitControls and RoomEnvironment | Local model rendering, interaction and lighting | MIT |
| `react@19.3.1`, `react-dom@19.3.1` | Desktop, panels and state | MIT |
| `lucide-react@0.468.0` | Window, dock and utility glyphs | ISC with upstream icon notices preserved |
| `@fontsource/inter`, `@fontsource/space-grotesk`, `@fontsource/jetbrains-mono`, each 5.3.0 | Local fonts matching the design | SIL OFL 1.1 |
| `vite@7.3.8`, `@vitejs/plugin-react@5.2.0`, `typescript@5.9.3` | Local development and build | MIT, MIT and Apache 2.0 respectively |
| `@types/react@19.3.3`, `@types/react-dom@19.3.0`, `@types/three@0.181.0` | Type declarations, build time | MIT |

Redistributed notices are in `public/licenses/`. The exact dependency graph is in `package-lock.json`. All artwork comes from the owner's Figma design or the original project model. The standard browser dialog, CSS and focus styles supply the UI primitives. [React license](https://github.com/facebook/react/blob/main/LICENSE) · [Vite license](https://github.com/vitejs/vite/blob/main/LICENSE) · [TypeScript license](https://github.com/microsoft/TypeScript/blob/main/LICENSE.txt) · [Lucide licenses](https://lucide.dev/license) · [Fontsource](https://fontsource.org/)

## Catalog screening

Each featured URL was requested. “Reference” describes open pages reviewed for fit. No third-party gallery asset, snippet or template was copied.

| Resource | Decision | Reason for this project |
| --- | --- | --- |
| [21st.dev](https://21st.dev/) | Not suited | The Figma file already defines the shell and cards. |
| [Designeer](https://designeer.xyz/) | Unverified — excluded | The discovery page could not be opened. |
| [React Bits](https://reactbits.dev/) | Free reference only | Creative motion examples exist. The starter needs ordinary CSS and a real model loader. |
| [Magic UI](https://magicui.design/) | Not suited | A marketing block system would duplicate existing content and styling. |
| [Uiverse](https://uiverse.io/) | Not suited | The native controls and Figma glyphs cover the requested interface. |
| [Hairline UI](https://hairlineui.com/) | Not suited | Its component registry and templates add a second visual foundation. |
| [Jiro](https://jiro.build/) | Not suited | The owner supplied the design brief and a complete design direction. |
| [Design Spells](https://designspells.com/) | Free reference only | Interaction examples are relevant to later motion tasks. No code adopted. |
| [Refero Styles](https://styles.refero.design/) | Not suited | The Figma file already provides the tokens and typography. |
| [Mobbin](https://mobbin.com/) | Not suited | The visitor flow is already defined and verified in Figma. |
| [mesh3d.gallery](https://mesh3d.gallery/) | Free reference only | A WebGL inspiration gallery. The actual model was created locally. |
| [CollectUI](https://collectui.com/) | Not suited | Isolated interface examples add little to the approved layout. |
| [ThreeUI](https://threeui.com/browse?sort=recent) | Not suited | Its effects registry adds no required capability beyond Three.js for this single asset. |
| [Awwwards](https://www.awwwards.com/) | Unverified — excluded | The homepage was inaccessible during this review. |

Recheck the license of any newly proposed asset during the task that needs it. Preserve the project's zero-cost rule and local-asset model.
