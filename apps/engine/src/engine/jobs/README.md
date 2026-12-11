# engine/jobs - Scheduled jobs

> **Status:** placeholder. Created on `feat/project-setup`; nothing has been initialized here yet.

## Purpose

Background work triggered by cron or the API.

**SRS reference:** 6.2

## What goes here

- `refill_pool.py`: keeps a pool of pre-generated `question_instances` per template (seed, params, prompt, choices, answer hash)
