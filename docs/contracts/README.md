# docs/contracts/ - Cross-language contracts

> **Status:** placeholder. Created on `feat/project-setup`; nothing has been initialized here yet.

## Purpose

Specifications that more than one runtime must implement identically (Python engine, Postgres RPCs, TypeScript client).

**SRS reference:** 8.4, 6.2, 6.4

## What goes here

- `answer-hash.md`: how submitted answers are normalized and hashed. Implemented in `apps/engine/src/engine/core/hashing.py` and the `submit_answer` RPC, and tested against `packages/shared/fixtures/`
- Calculator model enum, Snap & Solve extraction JSON shape, etc.

## Rules

- Any change to a contract must update every implementation and the shared fixtures in the same PR.
