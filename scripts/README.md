# scripts/ - Repo automation

> **Status:** placeholder. Created on `feat/project-setup`; nothing has been initialized here yet.

## Purpose

One-off and repeatable helper scripts run from the repo root.

## What goes here

- `seed-content.ts`: validates `content/` YAML and upserts into `questions` + `question_keys` (service role)
- `export-diagnostic.ts`: copies the 5 diagnostic items into `apps/web/src/data/`
- `gen-types`: wrapper for `supabase gen types typescript`

## Rules

- Scripts that use the service-role key must never be imported by `apps/web`.
