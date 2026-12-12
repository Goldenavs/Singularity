# apps/web - Singularity PWA

> **Status:** placeholder. Created on `feat/project-setup`; nothing has been initialized here yet.

## Purpose

The installable, mobile-first client. React + Vite + TypeScript (strict), Tailwind (CSS-variable tokens), Framer Motion, KaTeX, TanStack Query, Supabase JS, vite-plugin-pwa.

**SRS reference:** 5, 8, 9, 11.1

## What goes here

- `index.html`: inline pre-paint theme script (sets `data-theme`), two `theme-color` metas
- `vite.config.ts`, `tailwind.config.ts`, `playwright.config.ts` (375 px + 1024 px projects)
- `public/`: static assets; `e2e/`: Playwright tests; `src/`: application code

## Rules

- Gameplay state changes go through Supabase RPCs only; the client never computes Elo, XP, coins, or correctness.
- Landing route JS <= 180 KB gzip; lazy-load arena, KaTeX, and share card.
- Only `VITE_`-prefixed env vars reach the browser. Never put service keys here.
