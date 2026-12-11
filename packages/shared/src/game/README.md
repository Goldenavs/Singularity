# shared/src/game - Game display constants

> **Status:** placeholder. Created on `feat/project-setup`; nothing has been initialized here yet.

## Purpose

Display-only mirrors of game rules.

**SRS reference:** 4.2, 4.4

## What goes here

- Rank tiers and thresholds (Initiate → Singularity)
- PHT date helpers
- Calculator model union

## Rules

- Authoritative values live in the `game_config` table and RPCs. Never use these to compute rewards client-side.
