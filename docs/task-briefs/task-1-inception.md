# Task Context Contract — Task 1: incept and complete the project baseline

> Parent: CP-7 · `docs/architecture/2026-07-18-cp7-codex-pulse-design.md` · `docs/plans/2026-07-18-cp7-codex-pulse-plan.md` Task 1

## Reads

- **Constraints (OBEY):**
  - `ENGINEERING-PRINCIPLES.md` after inception; `CLAUDE.md` before inception
  - `START-HERE.md` §§0–7 and Inception Done
  - `DEVELOPMENT-PROCESS.md` §§3, 7, 12–13
  - `DEVELOPMENT-STANDARDS.md` §§1–2, 7, 14
  - `profiles/typescript-node.md`
  - `skills/verification/SKILL.md`
- **Inputs (TRANSFORM):**
  - `2026-07-17-cp7-codex-recert-field-test-parameters.md`
  - `docs/architecture/2026-07-18-cp7-codex-pulse-design.md`
  - `docs/plans/2026-07-18-cp7-codex-pulse-plan.md` Task 1
  - `templates/TEST-PLAN-TEMPLATE.md`

## Writes

- Inception-generated project files written by `scripts/incept.sh`
- `CLAUDE.md`
- `docs/architecture/ADR-000-stack.md`
- `RUNBOOK.md`
- `BACKLOG.md`
- `docs/test-plans/cp7-codex-pulse.md`
- `docs/evidence/ac1-inception.txt`
- `docs/build-ledger.md`
- `KIT-FEEDBACK.md` only if new friction occurs

## Model tier

- **deep** — `sh scripts/model-tier.sh resolve --role engineer --requested fast --change-class control-plane` resolves `deep`; inception rewrites governing and CI surfaces.

## Budget

- No explicit token or spend ceiling was set by the owner. Stop on any destructive-action ambiguity or external-state mutation; Task 1 is local only.

## Prohibitions

- Do not create or mutate a GitHub remote.
- Do not push, open a PR, or configure branch protection.
- Do not claim AC2–AC5 passed.
- Do not add dependencies or implement `/pulse`.
- Do not edit the approved design or plan.
- Do not commit; the conductor commits only after independent review and fresh verification.

## Required procedure and done evidence

1. Follow Task 1 in the approved plan exactly, using the explicit `incept.sh` command there.
2. Capture the complete disclosure at `docs/evidence/ac1-inception.txt` without masking its exit status.
3. Complete the project charter, ADR-000, RUNBOOK, BACKLOG, and test plan without placeholders.
4. Run the AC1 installed-state checks and `sh conformance/inception-done.sh` fresh.
5. An inception-done failure is expected only for the not-yet-created remote/branch protection; report the exact exit and failures rather than treating it as success.
6. Update `docs/build-ledger.md` to `built / awaiting review`, including commands and exits.
7. Return a concise report with changed paths, exact command exits, and unresolved failures.
