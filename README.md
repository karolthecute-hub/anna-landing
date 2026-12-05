# Creative Development Stand

Minimal React and Vite workspace for future design-led web projects. The initial project list is intentionally empty.

## Local development

Requires Node.js 22 or newer and pnpm/npm.

```bash
pnpm install
pnpm dev
```

Create an optimized static build and serve it locally:

```bash
pnpm build
pnpm start
```

The production server serves the Vite output from `dist`, uses Railway's `PORT`, binds to `0.0.0.0`, and falls back to `index.html` for SPA routes. `/health` returns a small health response.

## Adding a project

1. Create `src/projects/<slug>/ProjectPage.tsx` and put page-specific styling in a CSS Module next to it.
2. Add the project's title, description, status, last-updated date, and slug to `definitions` in `src/projects/catalog.ts`.
3. Keep the slug lowercase and URL-safe. The project is then available at `/projects/<slug>` and appears on the home page.
4. Keep heavy libraries local to the project and lazy-load assets where possible.

Each project page is loaded as a separate Vite chunk. The current list stays empty until a project is explicitly added.

## Railway

The app exposes `build` and `start` scripts in `package.json`. Use one existing Railway project and one frontend service. Build with `pnpm build` (or `npm run build`) and start with `pnpm start` (or `npm run start`). The server reads `PORT` and includes SPA route fallback.

No database, worker, third-party paid service, or always-on process is required. Free Railway services can sleep when idle, so the public URL may take longer to answer after a quiet period. Review the current plan and resource usage before publishing.

## Stack

- React + TypeScript + Vite
- React Router
- CSS Modules for project isolation
- Small Node.js static server for Railway production hosting
- GSAP and Three.js are intentionally deferred until a project needs them
