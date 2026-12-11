# content/ - Question bank

> **Status:** placeholder. Created on `feat/project-setup`; nothing has been initialized here yet.

## Purpose

Authored items and reference sheets, stored as reviewable files. This is the source of truth; `scripts/seed-content.ts` loads it into Supabase (`questions` + `question_keys`).

**SRS reference:** 6.5, 11.5

## What goes here

- `ce/`: Civil Engineering quest content
- `schema/`: JSON Schema that every item file is validated against in CI

## Rules

- All items original or openly licensed. No commercial review books, review-center handouts, or recalled board questions.
- Each item records topic, difficulty band, author, reviewer, review date.
- Corrections ship by re-seeding, without an app deploy.
