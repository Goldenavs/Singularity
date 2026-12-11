# apps/web/src - Application code

> **Status:** placeholder. Created on `feat/project-setup`; nothing has been initialized here yet.

## Purpose

Feature-first layout. Each SRS screen maps to one folder in `features/`.

## What goes here

- `main.tsx`: entry point
- `app/`: router, providers, layouts
- `features/`: one folder per screen/domain
- `components/`: reusable, feature-agnostic UI
- `lib/`: clients and utilities (supabase, env, analytics)
- `data/`: bundled static data (diagnostic items)
- `styles/`: tokens, fonts, globals
- `test/`: Vitest setup

## Rules

- Import direction: `app → features → components / lib → packages/shared`.
- A feature imports another feature only through its `index.ts`.
