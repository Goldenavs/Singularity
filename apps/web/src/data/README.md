# src/data - Bundled data

> **Status:** placeholder. Created on `feat/project-setup`; nothing has been initialized here yet.

## Purpose

Static data compiled into the client bundle.

**SRS reference:** FR-LND-02

## What goes here

- `diagnostic-items.ts`: the 5 diagnostic items, exported from `content/ce/diagnostic/` by a script

## Rules

- Only the diagnostic ships in the bundle (for <= 3 s first question). All other items come from the DB.
