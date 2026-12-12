# apps/engine - Math and AI service

> **Status:** placeholder. Created on `feat/project-setup`; nothing has been initialized here yet.

## Purpose

Python FastAPI + SymPy + Pydantic service, managed with **uv**. It is **off the gameplay hot path**: it pre-generates question instances into Postgres, calibrates bots, and runs Snap & Solve.

**SRS reference:** 6, 8.1, 8.2

## What goes here

- `pyproject.toml` (uv, ruff, mypy, pytest config), `Dockerfile` (Singapore region host)
- `src/engine/`: package code
- `tests/`: golden, property, and contract tests

## Rules

- Always-on host; avoid free tiers that sleep.
- Uses the Supabase service role; never exposed to the browser.
- No `eval` / raw `sympify`; use `parse_expr` with a whitelist in an isolated process.
