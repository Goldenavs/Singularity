# docs/

> **Status:** placeholder. Created on `feat/project-setup`.

## Purpose

Project reference documents, mainly as **PDF** files: the SRS, design references, legal drafts, and similar.

## What goes here

- `SRS_v1.3.pdf` and later versions (keep the version in the file name and don't overwrite old versions)
- Design system / UI token references
- Legal drafts (privacy notice, terms, refund policy) once written
- `adr/`: Architecture Decision Records (short Markdown notes on *why* a decision was made)
- `contracts/`: cross-language contracts that two or more parts of the repo must follow exactly

## Repository map

```text
Singularity/
├─ .agents/rules/   AI coding-agent rules
├─ .github/         CI workflows and PR templates
├─ apps/
│  ├─ web/          React + Vite + TypeScript PWA (the client)
│  └─ engine/       Python FastAPI + SymPy math/AI service
├─ packages/
│  ├─ shared/       TS types, Zod schemas, display constants shared by apps
│  └─ config/       Shared tsconfig / ESLint / Prettier presets
├─ supabase/        Database schema, RLS, RPCs, Edge Functions, DB tests
├─ content/         Authored question bank (source of truth for items)
├─ docs/            This folder
└─ scripts/         Seed, import, and codegen helpers
```

## How the parts connect

- **Hot path (gameplay):** `apps/web` calls Supabase RPCs (`start_session`, `submit_answer`, `finish_session`). No Python service is involved.
- **Warm path:** `apps/engine` pre-generates parametric question instances into Postgres (service role), calibrates bots, and runs Snap & Solve (v1.1).
- **Payments:** `apps/web` sends only a plan code to the `supabase/functions/create-checkout` function. PayMongo calls `supabase/functions/paymongo-webhook`, which is the only thing that activates passes.
- **Content:** `content/` YAML is seeded into `questions` + `question_keys` by `scripts/`. Answers never ship in the client bundle.
- **Types:** `supabase/migrations` is the source of truth. Generated TS types go to `packages/shared`.

## Decisions so far

| Topic | Decision |
|---|---|
| JS package manager | pnpm workspaces |
| Python tooling | uv (+ ruff, mypy, pytest) |
| Payment webhooks | Supabase Edge Functions |
| Task runner | plain `pnpm -r` scripts (add Turborepo later only if needed) |
| Content format | YAML, one file per item |
| Frontend hosting | undecided (Cloudflare Pages or Vercel) |

## Branching

`main` (production) ← `develop` (integration) ← `feat/*`, `fix/*`, `chore/*`. Use Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`).
