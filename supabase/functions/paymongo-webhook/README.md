# functions/paymongo-webhook

> **Status:** placeholder. Created on `feat/project-setup`; nothing has been initialized here yet.

## Purpose

The only code path that activates a Season Pass.

**SRS reference:** 7.3 steps 4-6

## What goes here

- Verify `Paymongo-Signature` HMAC-SHA256 over the raw body (live/test secret)
- Reject stale timestamps
- Insert event id into `payment_events` (unique) for idempotency
- Match amount/currency/plan to the pending row, then set `active` + `expires_at`
- Handle failed/expired/refunded events

## Rules

- Confirm event names against current PayMongo docs.
- Test with a forged request before launch.
