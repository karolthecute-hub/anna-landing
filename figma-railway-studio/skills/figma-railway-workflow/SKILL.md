---
name: figma-railway-workflow
description: Use when turning a Figma design into an interactive web experience, planning creative direction or motion, or publishing an approved project to the existing Railway stand.
---

# Figma to Railway workflow

Use the connected Figma app for design context and the existing Railway app or authenticated Railway CLI for deployment. If one of those integrations is unavailable in the current task, say so plainly and use only a verified alternative. Never invent access or endpoints.

## 1. Analyze the design

- Start from the user's Figma URL, selected frame, or named file. Review relevant pages and frames, hierarchy, components, variants, Auto Layout, constraints, typography, color styles, spacing, images, and variables.
- Before calling Figma `get_design_context`, follow the installed Figma design-to-code skill. Create a Figma session once the file key is known, following the Figma tool instructions.
- Identify which parts are best implemented with semantic HTML/CSS, SVG, Canvas, WebGL, or Three.js. Note responsive behavior and any missing states or assets.
- Preserve the original art direction. Propose improvements only when they support the design's meaning and usability.

## 2. Propose creative directions

For every new Figma-driven project, present 2–3 clearly distinct implementation concepts before full coding. For each, outline:

- Visual composition and first-screen treatment.
- Intro, hero, scroll, section-transition, hover, and microinteraction motion.
- Interaction model and responsive behavior.
- Technical approach and required libraries.
- Benefits, performance implications, and constraints.

Use current references from reputable design or motion sources when they help explain a technique. Adapt techniques; do not copy a reference. A lightweight demonstrator may be prepared when it helps the user compare concepts. Wait for the user's direction approval before full implementation unless the user explicitly asks to skip this step.

## 3. Plan the implementation

- Use the existing Creative Development Stand architecture: React, Vite, TypeScript, React Router, CSS Modules, project catalog at `src/projects/catalog.ts`, and one project page under `src/projects/<slug>/ProjectPage.tsx`.
- Give each project an independent route, components, assets, and CSS Module. Lazy-load project routes and heavy graphics. Keep global CSS limited to the stand reset and shared tokens.
- Add GSAP, Motion, Three.js/WebGL, Lottie, or Lenis only when the approved concept needs it. Prefer CSS for simple motion. Keep large libraries out of the shared bundle where possible.
- Make motion coherent and purposeful; account for timing, easing, stagger, scroll, interaction, and exit states. Support `prefers-reduced-motion` and avoid motion that blocks access to content.
- Keep semantic HTML, keyboard access, responsive behavior across desktop/tablet/mobile, and performance in scope. Do not invent non-working functionality.

## 4. Implement and review locally

- Work in the existing local repository and preserve previously approved project routes. Do not replace or remove existing published projects without explicit approval.
- Build the accurate responsive structure first, then implement the approved interactions and motion.
- Run the local app and inspect it in a browser. Compare the implementation with the Figma source at relevant viewport sizes: composition, type, spacing, colors, imagery, interaction, motion, and overflow.
- Fix issues and show the user the local result. State only checks that were actually performed. A concept or local-preview approval is not permission to deploy.

## 5. Publish only after explicit approval

Deploy only after the user clearly asks to publish, for example “Публикуй на Railway”, “Можно выкладывать”, or “Утверждаю, деплой”.

- Before changing infrastructure, inspect the current Railway project, service, environment, plan, and resource usage. Reuse the existing project and single frontend service `anna-landing` in `staging`.
- Do not connect GitHub, create a Railway project or service, add a database/worker, upgrade the plan, or create paid resources unless the user explicitly changes these constraints.
- Prefer a lightweight production build and the existing static Node server. Preserve the `/health` endpoint and Railway healthcheck. Use serverless/idle sleep when supported by the active plan.
- Keep credentials out of source, client bundles, screenshots, and logs. Do not print or copy tokens. Never include secret values in plugin files.
- After approval, build once, deploy the reviewed source to the existing service, wait for the deployment to succeed, and verify the public home page, health endpoint, and at least one nested project URL.
- Report the public URL, deployment outcome, actual checks, repository status (local Git; no GitHub), and any plan/credit limits. Stop and report a concrete blocker if deployment or healthcheck fails.
