# functions/create-checkout

> **Status:** placeholder. Created on `feat/project-setup`; nothing has been initialized here yet.

## Purpose

Creates a PayMongo Checkout Session.

**SRS reference:** 7.3 steps 1-2

## What goes here

- Accepts only a plan code from the client
- Server sets price, currency, metadata (user id, plan)
- Inserts `user_passes` row with status `pending` + checkout id

## Rules

- Requires an authenticated, non-anonymous user.
