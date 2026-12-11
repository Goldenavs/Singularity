# supabase/functions - Edge Functions

> **Status:** placeholder. Created on `feat/project-setup`; nothing has been initialized here yet.

## Purpose

Deno functions for work that needs secrets and runs outside RPCs, chiefly PayMongo payments.

**SRS reference:** 7.3

## What goes here

- `create-checkout/`
- `paymongo-webhook/`
- `_shared/`: helpers imported by functions

## Rules

- Secrets via `supabase secrets set`, never committed.
