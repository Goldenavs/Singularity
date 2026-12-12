# Project Rules

## Stack & structure
- **Monorepo:** pnpm workspaces (`apps/web`, `packages/shared`) + Python `uv` (`apps/engine`) + `supabase/`.
- **Web (`apps/web`):** React 19, Vite, TypeScript 6 (strict), Tailwind v4, React Router, TanStack Query, Framer Motion, KaTeX.
- **Engine (`apps/engine`):** FastAPI, SymPy, Pydantic v2, pytest, ruff. Off the gameplay hot path (pool refills, bot calibration, Snap & Solve only).
- **Backend (`supabase/`):** Postgres, Auth (anonymous + email OTP + Google OAuth), RLS, RPCs, pg_cron, Edge Functions (PayMongo).
- **Course-agnostic:** Routes use `:questSlug` (`/quests/:questSlug/...`). Never hard-code `ce` in shared logic.
- **Keep folders lean:** Create feature folders under `apps/web/src/features/` on-demand when building them.

## Common commands
- `pnpm dev` — start web dev server
- `pnpm typecheck` / `pnpm lint` / `pnpm format:check` / `pnpm test` / `pnpm build`
- `pnpm engine:dev` / `pnpm engine:test` / `uv --directory apps/engine run ruff check`

## Workflow
- Branching: `main` ← `develop` ← `feat/*`, `fix/*`, `chore/*`.
- Use Conventional Commits (`feat:`, `fix:`, `chore:`, `ci:`, `docs:`).
- Do not auto-commit changes unless explicitly asked; verify checks pass and provide a copy-pastable commit command.
