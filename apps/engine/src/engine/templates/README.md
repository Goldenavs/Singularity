# engine/templates - Parametric problem generators

> **Status:** placeholder. Created on `feat/project-setup`; nothing has been initialized here yet.

## Purpose

Deterministic generators for CELE calculation archetypes. Launch target: 12-15 reviewed templates.

**SRS reference:** 6.1

## What goes here

- `base.py`: `Template` protocol: `generate(seed) -> Instance` (params, prompt, choices, answer, answer hash, LaTeX steps, calculator-technique steps per model)
- `registry.py`: `template_key` → template class
- `psad/`, `amsthc/`, `hge/`: one module per archetype (e.g. `simple_beam_shear.py`)

## Rules

- Same seed → same output, always.
- Three distractors from named error models, each >= 3% from the answer; tolerance +/-1%.
- One documented rounding rule per template; units always stated.
- Each template needs golden + 1,000-seed property tests and a licensed-CE sign-off (`verified_by`, `verified_at`) before release.
