# src/features - Feature modules

> **Status:** placeholder. Created on `feat/project-setup`; nothing has been initialized here yet.

## Purpose

One folder per screen or domain. Each folder uses the same internal layout.

## What goes here

- `components/`: UI for this feature only
- `hooks/`: feature hooks
- `api.ts`: TanStack Query hooks wrapping `lib/rpc.ts`
- `types.ts`, `routes.tsx` (lazy route elements), `index.ts` (public surface)

## Rules

- Priority tags follow SRS 3.3: M = launch, S = v1.1, C = backlog.
