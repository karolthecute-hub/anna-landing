# Creative Development Stand

## Project rules

- Keep one React/Vite/TypeScript frontend and one Railway service. Do not add a database, worker, polling loop, second service, or new Railway project for a design project.
- Projects are registered in `src/projects/catalog.ts`; each project page lives in `src/projects/<slug>/ProjectPage.tsx`. Keep project styles in that project's CSS Module and lazy-load each page.
- Keep the stand shell and project code independent. Avoid global project selectors; global CSS belongs only to the stand reset and design tokens.
- Keep GSAP, Three.js, and other large libraries out of the shared bundle until a specific approved project needs them. Respect `prefers-reduced-motion`.
- Use Figma as the design source when the user supplies a file. Before reading design context, follow the available Figma design-to-code skill. Do not implement a future design before the user approves one of the proposed concepts.

## Creative development standards

- Treat a Figma file as the visual source of truth. Inspect its pages, frames, components, variants, Auto Layout, constraints, typography, color styles, spacing, and available assets before planning implementation. Preserve the author's direction while identifying purposeful ways to strengthen the experience.
- For a new Figma-driven project, present 2–3 meaningfully different creative directions before full implementation. Describe the composition, first-screen treatment, motion and scroll behavior, interaction ideas, technical approach, benefits, and constraints. Use current public references when helpful; adapt techniques rather than copying a site.
- Wait for the user's chosen direction before full implementation unless the user explicitly asks to skip concept approval and implement immediately. Do not add effects only for decoration.
- Build the accurate responsive layout first, then add approved interactions and motion. Design motion as a coherent sequence across intro, hero, scroll, transitions, hover, and microinteractions; specify timing/easing/stagger where useful. Prefer CSS for simple motion, and load GSAP, Motion, Three.js/WebGL, Lottie, or Lenis only when the design needs them.
- Keep each project's components, assets, and CSS isolated. Prefer CSS Modules and scoped project roots; do not allow project styles to leak into the stand or other projects. Lazy-load project routes and heavy graphics.
- Maintain semantic HTML, keyboard access, responsive behavior across desktop/tablet/mobile, good loading performance, and `prefers-reduced-motion` support. Do not fabricate interactions that have no working behavior.
- During visual QA, compare the implementation against the Figma source at relevant viewport sizes. Check composition, spacing, type, colors, interactions, motion, and console/runtime errors. State only checks that were actually performed.

## Figma-to-Railway workflow

1. Analyze the Figma design, current project architecture, and technical constraints.
2. Share creative directions and any useful references; wait for approval of the direction.
3. Plan the route, isolated project structure, assets, interactions, and animation approach.
4. Implement locally, run the app, and visually inspect it in a browser. Fix issues and show the result for review.
5. Wait for explicit approval before a production deployment. A concept approval or local preview approval is not deployment approval.
6. After explicit deployment approval, use the existing Railway project/service, build once, deploy, and verify the public URL and project routes.

## Repository and hosting constraints

- Do not connect GitHub; keep source history in the local Git repository unless the user changes this preference.
- Keep one Railway project and one frontend service. Reuse them for all design projects. Do not add databases, workers, polling loops, or paid resources without a clear need and approval.
- Prefer a small static production build served by the existing lightweight server. Use Railway health checks and idle sleep when supported by the active plan.
- Before infrastructure changes, inspect the current plan, resource usage, project, and service. Do not upgrade or take actions that may incur unapproved charges. Report plan-credit or availability limits clearly.
- Never expose tokens, credentials, or secret values in source, client bundles, screenshots, or logs.

## Two-stage workflow

1. Make changes locally, run the app, check the browser and production build, and show the result for review.
2. Do not run a Railway deployment until the user separately gives a clear production instruction such as “Публикуй на Railway” or “Можно выкладывать”. A local preview approval alone is not deployment approval.

Before production work, inspect the existing Railway project, service, environment, resource usage, and plan. Reuse the existing project/service. Do not upgrade plans, create paid resources, or add a service. Stop if the available plan or service limits could cause charges beyond the user's stated free-plan budget.

## Secrets and changes

- Never place tokens, credentials, or secret values in source or logs.
- Do not delete published projects or replace approved project routes without explicit approval.
- Group related approved changes into one deployment and report the exact target before publishing.
