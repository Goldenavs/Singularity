# Content & Math Engine Rules

- **Originality (SRS 6.5, 11.2):** All questions and explanations must be original or openly licensed. Never copy from commercial review books, review-center handouts, or recalled PRC board questions.
- **NSCP references:** Paraphrased summaries with clause numbers and edition only — never reproduce copyrighted tables without written permission.
- **Parametric templates (SRS 6.1):**
  - Deterministic given a `seed`.
  - Exact answer computed via SymPy, with one documented rounding policy and explicit units.
  - Three distractors from named error models, each differing by at least 3% from the exact answer (tolerance is +/-1%).
  - Calculator keystroke steps stored per calculator model; show "not available for your model yet" instead of wrong keystrokes.
  - Every template requires golden tests, 1,000-seed property sweeps, and licensed civil engineer sign-off (`verified_by`, `verified_at`) before release.
- **Honest labeling:** "Zero hallucination" applies only to the deterministic parametric engine. Snap & Solve is labeled "calculation-verified" with a user confirmation step.
- **Disclaimers:** Projected ratings and pass copy must state "not affiliated with PRC" and "practice estimate, not a guarantee."
