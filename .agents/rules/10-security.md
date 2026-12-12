# Security & Server Authority Rules

- **Server is authoritative (SRS 8.4):** Elo, XP, Study Coins, inventory, boss damage, and Season Passes are written only by Postgres RPCs or service-role Edge Functions. Never compute or grant rewards client-side.
- **Answer secrecy (RV-04):** `question_keys` and `question_instances` answer hashes have no client `SELECT` policy. Never send `correct_answer` or `solution_md` to the client before `submit_answer`.
- **Timing:** Elapsed time is measured server-side from `served_at` to `answered_at`. Client timestamps are advisory only.
- **PHT boundaries:** All daily/weekly resets use Philippine Time: `(now() AT TIME ZONE 'Asia/Manila')::date`.
- **Payments (SRS 7.3):** Client sends only a plan code to `create-checkout`. Only the verified `paymongo-webhook` Edge Function (HMAC-SHA256 over raw body + idempotent `payment_events`) may activate `user_passes`.
- **No unsafe execution:** Never use `eval()` or raw `sympy.sympify()` on untrusted input. Use whitelisted `parse_expr` inside an isolated process with timeouts.
- **Secrets:** Only `VITE_*` variables may reach `apps/web`. Service-role keys and API secrets live in server environments only.
