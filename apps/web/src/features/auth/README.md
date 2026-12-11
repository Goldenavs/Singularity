# features/auth - Authentication and guest claim (`/auth`, `/auth/callback`)

> **Status:** placeholder. Created on `feat/project-setup`; nothing has been initialized here yet.

## Purpose

Priority **M**. See the SRS for the full requirement list.

**SRS reference:** FR-LND-03..07, 8.3

## What goes here

- Anonymous sign-in on first visit
- In-page 6-digit email OTP (preferred), Google OAuth (hidden in in-app browsers), magic link fallback
- In-app browser banner
- `claim_guest_progress` RPC call on email conflict
