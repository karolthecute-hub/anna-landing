# Creative Development Stand

## Project rules

- Keep one React/Vite/TypeScript frontend and one Railway service. Do not add a database, worker, polling loop, second service, or new Railway project for a design project.
- Projects are registered in `src/projects/catalog.ts`; each project page lives in `src/projects/<slug>/ProjectPage.tsx`. Keep project styles in that project's CSS Module and lazy-load each page.
- Keep the stand shell and project code independent. Avoid global project selectors; global CSS belongs only to the stand reset and design tokens.
- Keep GSAP, Three.js, and other large libraries out of the shared bundle until a specific approved project needs them. Respect `prefers-reduced-motion`.
- Use Figma as the design source when the user supplies a file. Before reading design context, follow the available Figma design-to-code skill. Do not implement a future design before the user approves one of the proposed concepts.

## Two-stage workflow

1. Make changes locally, run the app, check the browser and production build, and show the result for review.
2. Do not run a Railway deployment until the user separately gives a clear production instruction such as “Публикуй на Railway” or “Можно выкладывать”. A local preview approval alone is not deployment approval.

Before production work, inspect the existing Railway project, service, environment, resource usage, and plan. Reuse the existing project/service. Do not upgrade plans, create paid resources, or add a service. Stop if the available plan or service limits could cause charges beyond the user's stated free-plan budget.

## Secrets and changes

- Never place tokens, credentials, or secret values in source or logs.
- Do not delete published projects or replace approved project routes without explicit approval.
- Group related approved changes into one deployment and report the exact target before publishing.
