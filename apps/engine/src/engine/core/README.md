# engine/core - Shared math utilities

> **Status:** placeholder. Created on `feat/project-setup`; nothing has been initialized here yet.

## Purpose

Building blocks used by templates and Snap & Solve.

## What goes here

- `distractors.py`: named error models (unit slip, wrong formula, dropped factor)
- `rounding.py`, `units.py`: rounding policy and unit consistency
- `hashing.py`: answer normalization + hash (must match `docs/contracts/` and the `submit_answer` RPC)
- `safe_parse.py`: whitelisted `parse_expr`
