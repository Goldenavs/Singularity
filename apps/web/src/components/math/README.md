# components/math - Math rendering

> **Status:** placeholder. Created on `feat/project-setup`; nothing has been initialized here yet.

## Purpose

KaTeX wrappers.

**SRS reference:** FR-ARN-06, 9.9

## What goes here

- `MathBlock` / `MathInline`: lazy-loaded KaTeX, overflow scroll inside the formula only

## Rules

- Keep KaTeX MathML output for accessibility.
- Diagnostic is the only route that loads KaTeX eagerly.
