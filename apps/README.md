# apps/ - Deployable applications

> **Status:** placeholder. Created on `feat/project-setup`; nothing has been initialized here yet.

## Purpose

Each subfolder is an independently deployable app.

## What goes here

- `web/`: React + Vite + TypeScript PWA (client)
- `engine/`: FastAPI + SymPy service (math, bots, Snap & Solve)

## Rules

- Apps may import from `packages/*`, never from each other.
