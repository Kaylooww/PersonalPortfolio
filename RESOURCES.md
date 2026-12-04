# Design & Development Resource Catalog

> Research-backed reference guide for coding agents working on projects created from this template. **Review all 14 featured websites once at the start of a substantial new project's UI design; only deep-dive and install what fits the actual project.**

**Researched:** 2026-11-20  
**Scope:** The user's 14 requested websites, plus retained libraries from the earlier resource file.  
**Important:** Site availability, free tiers, permissions, pricing, APIs, licenses, and MCP features change. Recheck the current official documentation and the *specific* resource page before adoption.

> **STRICT FREE-ONLY POLICY — ₱0 / $0 budget.** Agents must only use verified free/community/open-source versions and free-to-access inspiration. **No payments, Pro features, purchases, paid API credits, billing setup, payment cards, chargeable overages, or trials that can auto-charge.** A site with both free and paid content is eligible **only for its verified free items**. If the item cannot be confirmed free with acceptable terms and no charge risk, exclude it and choose a free alternative.

## How to Use This Catalog

1. **Inspect the project first:** stack, existing components, user flows, brand/style, design files, accessibility, device targets, performance budget, and whether it is frontend-only.
2. **Initial discovery:** for a new substantial UI project, visit all 14 featured URLs and mark each `Free candidate`, `Free reference only`, `Not suited`, `Unverified — excluded`, or `Paid — excluded` in `docs/UI_RESOURCE_DECISIONS.md`.
3. **Shortlist by task:** choose up to three relevant candidates from the table below. Research actual examples, documentation and license terms. Do not blindly copy whole pages.
4. **Compare with the no-new-library option:** existing project primitives and CSS are always a valid candidate.
5. **Choose one primary design foundation,** then add only targeted, visually consistent pieces or inspiration. Record decisions and verification results.

### What the Labels Mean

- **CODE:** offers component implementations or source that *may* be usable in the project after verification.
- **INSPIRATION:** screenshots, patterns, design references or prompts; not automatically a source-code provider.
- **DISCOVERY:** directory pointing to other resources; evaluate the final linked provider independently.
- **3D CODE / 3D INSPIRATION:** specialized interactive-graphics providers or galleries.
- **Free / premium:** refers to an offering, not a blanket license for everything on a site. **Only use the verified free offering**; mark paid items `Paid — excluded` and check individual licenses.

## Free-Only Eligibility Checklist (Must Pass Before Selection)

A resource is eligible **only if all of these are true**:

1. The **exact** component, asset, example code, feature, download, or API tier is free for the intended use; **do not infer this from the homepage**.
2. Its license permits the proposed usage and all required attribution can be fulfilled.
3. No payment method, billing profile, subscription, paid credits, or auto-charging trial is needed.
4. The proposed workflow cannot create paid overages (including API, tokens, storage, bandwidth, hosting, or build minutes); stay within enforceable zero-cost limits.
5. Any accounts or integrations required remain completely free, with no paid-only MCP/agent integration assumed.

**Otherwise: REJECT.** Continue with existing code, free community components, local libraries, or an original implementation. Publicly accessible screenshots may serve as inspiration but do not give permission to copy proprietary assets or code.

## 14-Site Research Catalog

| Website | Type | Best-fit use in a project | Agent guidance / caution |
| --- | --- | --- | --- |
| **[21st.dev](https://21st.dev/)** | CODE + DISCOVERY | Distinctive React/TypeScript/Tailwind components, app screens, AI-chat UI, navigation, heroes | Strong shortlist for creative or polished app sections. Community authors vary; inspect exact source, dependencies, accessibility, licenses, and free copy/install limits. Agent workflows/MCP may be available; access limits depend on plan. |
| **[Designeer](https://designeer.xyz/)** | DISCOVERY + INSPIRATION | Finding curated UI libraries, tools, portfolios and styles before implementation | A directory, **not a library to install**. Follow relevant listings to their original source and validate there. |
| **[React Bits](https://reactbits.dev/)** | CODE | Animated typography, interactive backgrounds, micro-interactions, creative transitions | Choose for deliberate motion in React. Free library has copyable source and JS/TS + CSS/Tailwind variants; paid **React Bits Pro** is separate. Protect accessibility and performance. |
| **[Magic UI](https://magicui.design/)** | CODE | Polished landing pages, hero effects, animated cards, subtle dashboard accents | Good React/TypeScript/Tailwind/Motion companion to shadcn/ui. Free open-source components exist; Pro blocks/templates are separate and may be paid. Avoid over-animating routine screens. |
| **[Uiverse](https://uiverse.io/)** | CODE | Small CSS/Tailwind/React UI elements: buttons, switches, inputs, loading states | Community-contributed elements are available under MIT according to its site; audit code quality, contrast, keyboard behavior, selector collisions and visual consistency before use. |
| **[Hairline UI](https://hairlineui.com/)** | CODE + TEMPLATES | Refined, minimal React inputs, dialogs, micro-interactions, AI chat, and motion-rich form elements | Free component registry is MIT; landing-page templates may have separate paid licenses. Good for minimal, tactile UI. Check each component's dependencies and styling against existing shadcn/ui setup. |
| **[Jiro](https://jiro.build/)** | INSPIRATION + PROMPTS / TEMPLATES | Structured page-section concepts and AI-builder prompts for marketing sites, storefronts, portfolios | Useful to derive layouts, page descriptions, or fresh concepts. Free vs premium content differs. **A prompt/reference is not automatically implementation code or permission to clone a design.** |
| **[Design Spells](https://designspells.com/)** | INSPIRATION | Delightful micro-interactions, onboarding details, transitions, easter eggs and button states | Study *why* a behavior helps users and reimplement an original version using appropriate tools. Treat examples as demonstrations rather than reusable source code. |
| **[Refero Styles](https://styles.refero.design/)** | INSPIRATION + DESIGN SPEC | Choosing visual direction, colors, typography, spacing and a possible `DESIGN.md` starting point | Valuable at project kickoff to establish a coherent style. Use as a reference and adapt to the project's own identity; do not duplicate another brand's exact design system/assets. Beta and access conditions may change. |
| **[Mobbin](https://mobbin.com/)** | UX INSPIRATION + FLOWS | Real-world web/mobile screens, onboarding, authentication, checkout, settings and multi-step user journeys | Prefer when UX flow matters more than visual effects. Free access is limited; deeper search and **Mobbin MCP** can require a paid plan. Not a drop-in React component source. |
| **[mesh3d.gallery](https://mesh3d.gallery/)** | 3D INSPIRATION | Researching WebGL/Three.js compositions, immersive interactions and 3D portfolios | A gallery of projects, **not a generic free 3D-asset or source-code library**. Follow examples for ideas, then implement with licensed assets/tools. Skip for ordinary dashboards. |
| **[CollectUI](https://collectui.com/)** | INSPIRATION | Quick ideas for forms, cards, navigation, empty states and isolated screen layouts | Use for visual brainstorming; may not reveal complete working flows, responsive behavior or source. Verify real UX behavior before adoption. |
| **[ThreeUI](https://threeui.com/browse?sort=recent)** | 3D CODE + EFFECTS | Three.js/WebGL shaders, interactive heroes, 3D elements, motion and creative portfolio scenes | Free **Community** code exists under an MIT-licensed GitHub edition; Pro items have separate access/licensing. Verify each item's tier, framework/renderer fit, GPU cost, fallbacks and sources. |
| **[Awwwards](https://www.awwwards.com/)** | INSPIRATION | Award-winning website compositions, editorial layouts, portfolio concepts, creative navigation and art direction | Inspiration/benchmark for ambitious marketing and experiential pages, **not a reusable component registry**. Do not let visual novelty undermine accessibility or product usability. |

**Research note:** The Awwwards homepage could not be fetched directly during this review; its role was corroborated using independent descriptions. Agents should mark any future failed access as unverified instead of inventing observations.

## Recommended Research Order by Project Type

These are **starting shortlists**, not fixed prescriptions. Use the table above to evaluate every site during kickoff, then focus on what solves the current design problem.

| Project / screen | Research first | Typical implementation strategy | Usually unnecessary |
| --- | --- | --- | --- |
| **Productivity dashboard / admin app** | Mobbin → Refero Styles → Hairline UI → 21st.dev | Existing design system or shadcn/ui, restrained interactions, good empty/loading states | Heavy 3D, intrusive cursor effects, multiple animation engines |
| **SaaS app with AI chat** | Mobbin → 21st.dev → Hairline UI → Designeer | Clear chat composer, tool statuses, permissions, responsive shell; check integration with actual AI stack | Decorative hero effects inside high-frequency workflows |
| **Marketing site / product landing page** | Jiro → Awwwards → Magic UI → React Bits → 21st.dev | Select one style direction, then implement focused sections with consistent branding | Copying several unrelated template styles |
| **Minimalist personal web app** | Refero Styles → Hairline UI → Mobbin → Design Spells | Lightweight composition, good spacing, subtle feedback, clear hierarchy | High-cost visual effects for every control |
| **E-commerce storefront / ebook library** | Mobbin → Jiro → 21st.dev → Magic UI | Strong catalog, search, product detail, checkout and library flows | 3D scenes when they do not aid product exploration |
| **Creative portfolio / immersive experience** | Awwwards → mesh3d.gallery → ThreeUI → React Bits | Distinct art direction, selective WebGL/Three.js, lazy loading and fallbacks | Full 3D renderer without a clear creative objective |
| **Form-heavy business system** | Mobbin → Hairline UI → Uiverse → 21st.dev | Accessible inputs, tables, filters, modals; consider Ant Design as primary foundation | Motion-heavy control libraries that reduce clarity |
| **Micro-interaction polish** | Design Spells → React Bits → Magic UI → Uiverse | CSS first; Motion only where transitions/gestures merit it | Animation on every hover, constant expensive loops |
| **Interactive 3D feature** | mesh3d.gallery → ThreeUI → 21st.dev | Three.js + React Three Fiber in React (as appropriate), then Drei only if helpful | GPU effects without mobile, reduced-motion and fallback paths |

## Selection Rubric: How Agents Determine the Best Fit

Before implementing a **major new component, design foundation or dependency**, score each candidate **0–5** on these criteria. The project-specific requirements are more important than the score.

| Criterion | Weight | What to examine |
| --- | ---: | --- |
| Functional / UX fit | 25% | Does it solve the real user flow rather than just look attractive? |
| Stack compatibility / reuse | 20% | Framework, React version, styling approach, dependency reuse and maintainability |
| Accessibility / usability | 20% | Keyboard, focus, semantics, contrast, touch, responsive and reduced motion |
| Performance / simplicity | 15% | Bundle cost, render work, GPU load, complexity, loading and fallback states |
| License / cost | 10% | Verified item-level usage rights, required credit, free tier and budget |
| Maintenance / support | 10% | Docs, source clarity, activity, maturity and ease of modifying |

**Weighted score (out of 5):** `sum((criterion_score / 5) * weight_percent) / 20`  
Equivalent: sum `criterion_score × (weight_percent / 100)`.

### Hard Rejection / Approval Gates

Reject or defer a candidate **regardless of score** if:

- It needs **any payment**, payment method, billing activation, chargeable trial, premium/Pro-only access, paid API credits, or usage that could incur overage fees. **No approval route exists under the free-only policy.**
- The intended source or asset cannot be legally used, its license/attribution is unresolved, **or the exact free tier cannot be verified**.
- It requires incompatible frameworks, a migration, or disruptive redesign without authorization.
- A high-frequency/product-critical interaction cannot be made sufficiently usable, accessible or responsive.
- It adds unnecessary performance risk (especially WebGL / continuous animations) without clear user value.
- The actual provider/source/docs are unavailable and implementation would rely on guessed API details.

If cost, billing, or free-tier eligibility is unknown, mark the item **Unverified — excluded** and do not use it. Never silently invent a score or treat unknown as free.

## Existing Libraries Kept from the Original Catalog

These **implementation libraries** are different from the 14 featured discovery websites. They remain available as project-dependent options:

| Library | Role and correct use |
| --- | --- |
| [shadcn/ui](https://ui.shadcn.com/) | Default candidate for customizable React application primitives (dialogs, forms, menus, tables). Do not install if the existing project already has a satisfactory foundation. Preserve the project's configured underlying primitives. |
| [Ant Design](https://ant.design/) | Alternative main component system for dense enterprise workflows. Choose deliberately at project level, not as a competing mix-in with shadcn/ui. |
| [Motion](https://motion.dev/) | Preferred React animation library for purposeful layout/enter/exit/gesture transitions. Prefer CSS for simple work. |
| [Anime.js](https://animejs.com/) | Specialized timeline/SVG animation; use where existing CSS/Motion does not suffice. Do not duplicate animation engines without a reason. |
| [shadcn/ui Charts](https://ui.shadcn.com/charts) | Standard app charts using its Recharts-based patterns when compatible. |
| [Bklit](https://bklit.com/) | Optional polished chart inspiration/components; verify live offering, compatibility and licensing before using. |
| [TradingView Lightweight Charts](https://tradingview.github.io/lightweight-charts/) | Financial chart rendering, not a source of trading signals or market data; check attribution/license. |
| [Three.js](https://threejs.org/) | Base WebGL/3D engine for interactive scenes and model loading; not needed in normal forms/dashboards. |
| [React Three Fiber](https://r3f.docs.pmnd.rs/) | React renderer for Three.js; not a separate competing 3D engine. |
| [Drei](https://drei.docs.pmnd.rs/) | Optional React Three Fiber helpers when they meaningfully reduce work. |
| [Rive](https://rive.app/) | Optional interactive vector/state-machine motion. **Only consider features explicitly included in the free tier, with no payment card or billable usage, and obtain approval before using Rive at all.** Otherwise use CSS/SVG/Motion. |
| [Lucide](https://lucide.dev/) | Default candidate for a consistent icon system; reuse current icons where present. |
| [Prompt Motion](https://prompt-motion.com/) | Inspiration for motion/video prompts only; does not itself guarantee a video-generation service or free production rights. |

### Default Implementation Rules

- **Primary component system:** keep the existing one; for a new React/Tailwind product, consider shadcn/ui; for a complex enterprise product, consider Ant Design **instead**, not both by default.
- **Accent components:** add a narrowly selected piece from Hairline UI, 21st.dev, Magic UI, React Bits, or Uiverse only when it improves the specific screen.
- **Visual identity:** reference Refero Styles, Mobbin, Jiro, Awwwards or Designeer while building an original design system; keep one consistent palette, spacing scale and typography.
- **Motion:** CSS by default; Motion for purposeful React interactions; specialized tools only when necessary. Respect `prefers-reduced-motion`.
- **3D:** avoid by default. For React, usually use Three.js through React Three Fiber, with Drei only if needed; use ThreeUI for relevant source and mesh3d.gallery for inspiration.
- **Charts:** use one sensible approach per feature and clearly label simulated/mock data.
- **Never assume a website can be installed:** inspiration galleries and directories are references, not dependencies.

## Workflow for an AI Agent

### Phase A — Discover (first major UI task only)

1. Read project instructions and inspect the actual codebase.
2. Visit all 14 sites in this catalog if network access permits; briefly record each site's relevance and availability.
3. Identify the top 2–3 resources appropriate for the project's primary UI type and its current feature.
4. Draft a simple style direction: layout, typography, color, component foundation, motion intensity, responsive approach.
5. Save a concise rationale in `docs/UI_RESOURCE_DECISIONS.md`.

### Phase B — Select (per major feature)

1. Define interaction and acceptance criteria.
2. Compare using existing code with up to three relevant external candidates.
3. Check item-level license, actual dependencies, pricing, accessibility and performance.
4. Apply the weighted rubric and hard gates.
5. Document **Chosen / Free alternatives / Why / Source URLs / Free-tier proof / License / No-billing confirmation**. Paid-only and unverified options are excluded, not pending approval.

### Phase C — Implement and Verify

1. Integrate only the chosen source or technique; adapt to design tokens and the project's established structure.
2. Keep accessible, mobile/touch and reduced-motion behavior intact.
3. Test relevant user paths, responsive views, empty/loading/error states and runtime performance.
4. Run the project's available lint/type/build/test commands. Note failures honestly.
5. Update the decision log if the selected approach changes.

## Suggested Component Organization (Only When It Fits the Stack)

```text
src/
└── components/
    ├── ui/            # Existing core primitives / shadcn components
    ├── layout/        # App shell, header, navigation
    ├── features/      # Domain-specific, composed components
    ├── effects/       # Purposeful animations and micro-interactions
    ├── charts/        # Reusable chart wrappers
    ├── three/         # 3D scenes and rendering helpers, only if needed
    └── custom/        # Adapted third-party source with documented provenance
```

This is an example, not a mandate to reorganize an existing project.

## Research Sources and Verification Links

The classifications above are informed by official/public descriptions checked on **2026-11-20**. For items with tier/license distinctions, start with these pages before making installation decisions:

- [21st homepage](https://21st.dev/) · [plans](https://21st.dev/plans) · [MCP](https://21st.dev/mcp)
- [React Bits free library](https://reactbits.dev/) · [free vs Pro](https://pro.reactbits.dev/compare/react-bits-pro-vs-free-react-bits)
- [Magic UI](https://magicui.design/) · [component docs](https://magicui.design/docs/components)
- [Uiverse](https://uiverse.io/)
- [Hairline UI](https://hairlineui.com/ui) · [license](https://hairlineui.com/license) · [agent/MCP guidance](https://hairlineui.com/ui/mcp)
- [Jiro](https://jiro.build/) · [components](https://jiro.build/components)
- [Designeer](https://designeer.xyz/)
- [Design Spells](https://designspells.com/)
- [Refero Styles](https://styles.refero.design/)
- [Mobbin](https://mobbin.com/) · [MCP](https://mobbin.com/mcp) · [plans](https://mobbin.com/pricing)
- [mesh3d gallery](https://mesh3d.gallery/) · [about](https://mesh3d.gallery/about)
- [CollectUI](https://collectui.com/)
- [ThreeUI](https://threeui.com/browse?sort=recent) · [Community GitHub / license](https://github.com/MengTo/threeui)
- [Awwwards](https://www.awwwards.com/) — homepage timed out during this review; confirm availability independently.

## Final Agent Checklist

- [ ] The project and user needs were inspected before picking tools.
- [ ] All 14 websites were screened once for the new project's major UI design (or access limitations documented).
- [ ] Inspiration, code, and implementation libraries were distinguished.
- [ ] Existing components and a no-new-dependency approach were considered.
- [ ] A relevant shortlist was compared, with item-level docs/licenses verified.
- [ ] **Zero payment was made or authorized.** No payment method, paid subscription, paid credits, billable overages, or auto-charging trial was used. All selected resources were individually confirmed free and appropriately licensed.
- [ ] Accessibility, mobile responsiveness, performance and fallbacks were considered.
- [ ] Decisions were recorded in `docs/UI_RESOURCE_DECISIONS.md`.
- [ ] Build/type/lint/tests were run when available and outcomes reported.
