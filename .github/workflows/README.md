# .github/workflows/ - CI

> **Status:** placeholder. Created on `feat/project-setup`; nothing has been initialized here yet.

## Purpose

GitHub Actions workflows.

## What goes here

- `ci.yml`: on PRs to `develop`/`main`: lint, typecheck, Vitest, Playwright (375 px), pytest + ruff, `supabase test db` (pgTAP), content schema validation
- Later: deploy workflows per environment

## Rules

- This README is ignored by GitHub Actions; only `.yml` files run.
