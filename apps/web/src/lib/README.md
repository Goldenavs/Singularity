# src/lib - Clients and utilities

> **Status:** placeholder. Created on `feat/project-setup`; nothing has been initialized here yet.

## Purpose

Framework-agnostic helpers and singletons.

## What goes here

- `supabase.ts`: single Supabase client
- `rpc.ts`: typed wrappers for every RPC
- `env.ts`: Zod-validated `import.meta.env`
- `analytics.ts`: funnel events (SRS 11.4)
- `monitoring.ts`: Sentry init
- `inAppBrowser.ts`: FBAN/FBAV/Instagram/TikTok/Line detection
- `time.ts`: PHT display helpers (server remains authoritative)
