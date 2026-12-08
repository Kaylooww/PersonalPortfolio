# AstraOS

A single-page developer portfolio starter based on your AstraOS Figma design. Open the desktop, inspect the six portfolio sections, or rotate the original lavender **Astra Core** in Skills. Personal details stay as editable placeholders.

## Run locally

Use Node 22.12+ or a newer supported LTS release. Run these commands from the extracted `AstraOS` folder.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. These links assume its default port.

| Open | What you can check |
| --- | --- |
| [Desktop](http://localhost:5173/) | Figma wallpaper, six shortcuts, three widgets, dock and local clock |
| [Skills](http://localhost:5173/#skills) | A real GLB with pointer rotation, keyboard-accessible buttons and a still fallback |
| [Task review](http://localhost:5173/#review) | Every task, its completion status and a link to its section |

The project has 7 phase files and 22 tasks. Each task has a review link of the form `/#review/Pxx-yy`.

## Give your agent one task

```text
Read AGENTS.md and docs/phases/01-desktop/PHASE.md. Implement only P01-01. Use its acceptance check, report its review URL and stop.
```

Open `/#review/P01-01` to review the result. Pick the next ID yourself. To select a different task, use the copyable prompt under that task in its `PHASE.md`. [Phase index](MILESTONES.md)

## Project map

```text
AstraOS/
├── AGENTS.md                    One-task execution contract
├── CONTEXT.md                   Product behavior and constraints
├── MILESTONES.md                Task order, dependencies and file links
├── RESOURCES.md                 Your original resource catalog
├── .context/
│   ├── DESIGN.md                Figma frames, tokens and breakpoints
│   └── MODEL.md                 GLB source, viewer and fallback behavior
├── docs/
│   ├── phases/                  One PHASE.md in each numbered folder
│   ├── UI_RESOURCE_DECISIONS.md Catalog review and chosen libraries
│   └── QA.md                    Checks for the starter and future reviews
├── public/
│   ├── art/                     Figma wallpaper and a rendered model poster
│   ├── icons/                   Figma shortcut art and AstraOS mark
│   ├── models/astra-core.glb    Self-contained 3D model
│   └── licenses/                Third-party notices for distributed assets
├── src/
│   ├── components/              Desktop, shared window and task review UI
│   ├── content/                 Local profile, section names and task index
│   ├── features/
│   │   ├── Section.tsx         Section placeholders and replacement point
│   │   └── skills/             3D preview, loader and controls
│   ├── styles/                  Tokens, desktop, responsive and window styles
│   ├── App.tsx                  In-page routes
│   └── main.tsx                 React entry and local fonts
└── tools/                       Task validation and reproducible GLB generation
```

Feature folders named under future tasks are created when their task starts. All unfinished sections are reachable from the starter through `Section.tsx` and task review.

## Build and inspect

```sh
npm run check:tasks
npm run build
npm run preview
```

`npm run build` writes a self-contained site to `dist/`. It makes no requests to other sites: fonts, art, the 3D model and the scripts are all bundled. Asset paths are relative (`base: './'` in `vite.config.ts`), so the same `dist/` works at a domain root or in any subfolder, for example `https://<user>.github.io/<repo>/`. Addresses use `#` routes, so a deep link such as `/#skills` needs no server rewrite rule.

## Before release

Replace the bracketed placeholders in `src/content/` with your own details (see the inventory in `docs/QA.md`). Set `email`, `github`, `linkedIn` and `resume` in `src/content/portfolio.ts`, and each project's `repository` and `demo`. Empty values hide their buttons. Place the résumé and any project images or videos under `public/`.

## Free hosting: GitHub Pages

Publishing is your decision; nothing in this repository publishes on its own. GitHub Pages is free for public repositories and needs no card.

1. In the repository on GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Add the workflow below as `.github/workflows/pages.yml` and push it to `main`. Each push to `main` then builds and publishes `dist/`.

```yaml
name: Pages
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: github-pages
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
      - uses: actions/deploy-pages@v4
```

Other free static hosts work the same way: Netlify, Cloudflare Pages and Vercel all accept `npm run build` as the build command and `dist` as the output folder.

[Editable Figma desktop](https://www.figma.com/design/9Rqp0lLx6MXEG1pJWN3Mpt/AstraOS?node-id=2-3) · [Figma handoff](https://www.figma.com/design/9Rqp0lLx6MXEG1pJWN3Mpt/AstraOS?node-id=13-10001)
