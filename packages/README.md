# packages/ - Shared workspace packages

> **Status:** placeholder. Created on `feat/project-setup`; nothing has been initialized here yet.

## Purpose

Internal libraries consumed by apps (pnpm workspaces).

## What goes here

- `shared/`: types, schemas, constants
- `config/`: lint/format/tsconfig presets

## Rules

- Packages never import from `apps/`.
