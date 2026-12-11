# src/styles - Global styles

> **Status:** placeholder. Created on `feat/project-setup`; nothing has been initialized here yet.

## Purpose

Design tokens and typography.

**SRS reference:** 9.2, 9.3, 9.7, 9.8

## What goes here

- `tokens.css`: dark (default) and light CSS variables from SRS 9.8
- `fonts.css`: Fontsource imports for Orbitron, Chakra Petch, IBM Plex Sans, JetBrains Mono (Latin subset) + fallbacks
- `globals.css`: base styles, focus ring, reduced motion

## Rules

- Critical fonts <= 150 KB WOFF2; preload Chakra Petch 600 + IBM Plex Sans 400.
