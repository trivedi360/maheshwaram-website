# Hotel Maheshwaram Palace — Website App

This directory contains the existing Next.js 16 App Router starter. Its current entry points are `src/app/page.tsx`, `src/app/layout.tsx`, and `src/app/globals.css`. Use the existing React, TypeScript, Tailwind CSS with Turbopack, and ESLint configuration. See the [project README](../README.md) and [frontend architecture](../project-docs/requirements.md#11-frontend-architecture) before starting an approved implementation task.

## Local setup and checks

Run commands from `website-code/`. The current dependency set was checked locally on Node.js 24.19.0.

| Command | Purpose |
|---|---|
| `npm ci` | Install the locked dependencies when setting up a working copy that needs them. |
| `npm run dev` | Start the local development server, normally at `http://localhost:3000`. |
| `npm run lint` | Run the existing ESLint configuration. |
| `npm exec -- tsc --noEmit --incremental false` | Check TypeScript after Next.js has generated its route types during development or build. |
| `npm run build` | Verify the production build locally. |
| `npm run start` | Smoke-test the built app locally. |

Use only approved web-ready copies under `public/assets/`. See the [asset register](../project-assets/asset-register.md) for the approval process. Nikosta handles all hosting, production credentials, deployment, and release.
