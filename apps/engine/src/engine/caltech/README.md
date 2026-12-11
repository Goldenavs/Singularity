# engine/caltech - Calculator keystroke steps

> **Status:** placeholder. Created on `feat/project-setup`; nothing has been initialized here yet.

## Purpose

Builds exact keystroke walkthroughs per calculator model.

**SRS reference:** 6.1, RV-08

## What goes here

- Model enum (e.g. fx-991ES PLUS, fx-570ES PLUS, fx-991EX; final list pending PRC verification)
- Step builders used by templates

## Rules

- Missing model → return 'not available', never steps for the wrong calculator.
- User-facing name may change from 'CalTech' (trademark concern, SRS 11.2).
