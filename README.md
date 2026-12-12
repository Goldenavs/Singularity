# Singularity

**Reach your singularity.**

Singularity is a mobile-first, gamified licensure exam review platform — launching with the **Philippine Civil Engineering Licensure Exam (CELE)** and built to expand to other engineering boards (REE, ME, ECE).

It combines RPG boss-battle progression, chess-style Elo matchmaking, deterministic engineering math verification, and step-by-step calculator walkthroughs to turn daily review into measurable exam readiness.

## What's inside

- **5-Item Diagnostic** — start answering real CELE items immediately with no sign-up wall.
- **Concept Sprint & Deep Solving** — timed rapid-fire concept drills and multi-step calculation problems powered by a deterministic SymPy math engine.
- **Boss Battles & Daily Quests** — subject Raid Bosses, daily objectives, and a spaced-repetition Mistakes Inbox.
- **Elo & Projected Board Rating** — per-subject skill ratings, rank tiers (*Initiate* → *Singularity*), and a weighted board rating estimate against the 70% passing threshold.
- **Reviewer Vault** — searchable formula and calculator-technique sheets.

## Project layout

- `apps/web` — React + Vite + TypeScript PWA
- `apps/engine` — Python FastAPI + SymPy math & AI service
- `supabase/` — Postgres database, RLS, RPCs, and Edge Functions
- `packages/shared` — Shared TypeScript types and schemas
- `content/` — Authored question bank
- `docs/` — SRS and project reference documents

## Running locally

```powershell
pnpm install          # install JS workspace dependencies
pnpm dev              # start the web app
pnpm engine:dev       # start the Python math engine
pnpm test             # run web tests
pnpm engine:test      # run engine tests
```

---

*Singularity is independent study software. It is not affiliated with or endorsed by the Professional Regulation Commission (PRC), and projected ratings are practice estimates, not guarantees.*
