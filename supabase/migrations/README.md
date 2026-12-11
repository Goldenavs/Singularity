# supabase/migrations - Schema migrations

> **Status:** placeholder. Created on `feat/project-setup`; nothing has been initialized here yet.

## Purpose

Timestamped SQL migrations, applied in order.

**SRS reference:** 10

## What goes here

- Planned order: extensions → taxonomy → content (`questions`, `question_keys`, `caltech_steps`, `question_instances`, flags) → profiles/stats → play (`play_sessions`, `attempts`) → ledgers → commerce → RLS → RPCs → cron
- File names: `<timestamp>_<description>.sql` (use `supabase migration new <name>`)

## Rules

- Never edit an applied migration; add a new one.
- `question_keys` has no client SELECT policy.
- The Supabase CLI may warn that it is skipping this README; that is harmless.
