# engine/snap - Snap & Solve (v1.1)

> **Status:** placeholder. Created on `feat/project-setup`; nothing has been initialized here yet.

## Purpose

Photo → strict JSON extraction → user confirm → deterministic solve.

**SRS reference:** 6.4

## What goes here

- Extraction client (multimodal model, strict JSON schema)
- Sandboxed solver (5 s timeout, memory limit, no network)
- Result cache by problem hash

## Rules

- Charge credits only on success.
- Delete images within 24 h.
- Label results 'calculation-verified'.
