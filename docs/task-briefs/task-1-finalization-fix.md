# Task Context Contract — Task 1 finalization correction

> Parent: CP-7 · Task 1 controller verification before initial commit

## Reads

- **Constraints (OBEY):** `START-HERE.md` §§3–7; `profiles/typescript-node.md` §1; inception warning in `docs/evidence/ac1-inception.txt`.
- **Inputs (TRANSFORM):** root `CODEOWNERS` real owner mappings, `.github/CODEOWNERS` placeholders, `RUNBOOK.md`, `KIT-FEEDBACK.md` K7–K8, and `docs/build-ledger.md`.

## Writes

- `.github/CODEOWNERS`
- `RUNBOOK.md`
- `docs/build-ledger.md`

## Model tier

- **deep** — `.github/CODEOWNERS` is Control-plane and the model-tier floor applies; this remains part of the documented inception bootstrap exception K3.

## Prohibitions

- Do not change captured evidence, kit scripts/conformance, package manifests/lockfiles, application code, design, plan, or feedback findings.
- Do not commit, push, or mutate external state.

## Required result

1. Replace all `.github/CODEOWNERS` placeholder teams with the real owner handles already declared in root `CODEOWNERS`: `@SeaBrad72 @ISBrad72`.
2. State Node.js 24 LTS—not Node 20+—as the local runbook prerequisite, matching the selected profile and K7 evidence. Do not repair the emitted package engine in this cold vehicle.
3. Append the controller verification results to the ledger: Node 24.18.0 lint/type/coverage/build all exit 0; coverage 96% statements, 93.33% branches, 100% functions/lines; server readiness and smoke exit 0; Node 20.10 coverage incompatibility K7 and plan smoke drift K8 remain findings.
4. Run `git diff --check -- .github/CODEOWNERS RUNBOOK.md docs/build-ledger.md` and report the exit.
