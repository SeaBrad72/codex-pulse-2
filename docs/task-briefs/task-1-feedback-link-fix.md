# Task Context Contract — Task 1 live-feedback link correction

> Parent: CP-7 · post-commit aggregate finding K13

## Reads

- **Constraints (OBEY):** `conformance/check-links.sh`; user's instruction to commit `KIT-FEEDBACK.md` with the final field report.
- **Inputs (TRANSFORM):** two K4/K5 backlog links to the intentionally untracked `KIT-FEEDBACK.md`, plus `docs/build-ledger.md`.

## Writes

- `BACKLOG.md`
- `docs/build-ledger.md`

## Model tier

- **fast** — Ordinary documentation link correction.

## Prohibitions

- Do not commit `KIT-FEEDBACK.md` or alter its contents.
- Do not change backlog item meaning, state, other links, evidence, code, kit controls, design, or plan.
- Do not commit, push, or mutate external state.

## Required result

1. Replace only the two clickable `KIT-FEEDBACK.md` targets in K4/K5 with inline-code references naming `KIT-FEEDBACK.md` and the respective K-id; keep all tracked evidence/requirements links clickable.
2. Run `sh conformance/check-links.sh`; require exit 0.
3. Record the post-commit aggregate result (one failed control: check-links), K12, K13, and this correction in the ledger.
4. Run `git diff --check -- BACKLOG.md docs/build-ledger.md`; require exit 0.
