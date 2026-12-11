# supabase/ - Database and server logic

> **Status:** placeholder. Created on `feat/project-setup`; nothing has been initialized here yet.

## Purpose

Postgres schema, Row Level Security, RPCs (the game server), pg_cron jobs, and Edge Functions. Region: Singapore.

**SRS reference:** 8.4, 10

## What goes here

- `config.toml`: created later by `supabase init`
- `migrations/`: source of truth for the schema
- `functions/`: Deno Edge Functions (payments)
- `tests/`: pgTAP tests
- `seed.sql`: dev-only fixtures

## Rules

- Elo, XP, coins, inventory, boss damage, and passes are written only by RPCs or service role.
- Day/week boundaries use PHT: `(now() AT TIME ZONE 'Asia/Manila')::date`.
