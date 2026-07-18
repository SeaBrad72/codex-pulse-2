# Task Context Contract — Task 1 bookkeeping correction

> Parent: CP-7 · Task 1 controller verification after independent review

## Reads

- **Constraints (OBEY):** `DEVELOPMENT-PROCESS.md` §6 work-item states and required fields; `skills/build/SKILL.md` durable-ledger rule.
- **Inputs (TRANSFORM):** `BACKLOG.md`, `docs/build-ledger.md`, `KIT-FEEDBACK.md` K4–K6, and the Task 1 reviewer adjudication reported by the conductor.

## Writes

- `BACKLOG.md`
- `docs/build-ledger.md`

## Model tier

- **fast** — Ordinary documentation bookkeeping with no governing or security-surface mutation.

## Prohibitions

- Do not change test evidence, kit scripts, conformance, application code, design, plan, or feedback findings.
- Do not commit, push, or mutate external state.

## Required result

1. Move CP-7 from `Ready` to `In Progress` without losing any field or link.
2. File K4 and K5 as two separate backlog work items with intent, acceptance criteria, size, risk, type, owner, and trace links. They are kit-source remediation discovered by this vehicle, not fixes to apply here.
3. Mark Task 1 `reviewed / faithful failed test` with reviewer `APPROVE`; retain AC1 failure and branch-protection unverified facts.
4. Record the reviewer pushback/adjudication and K6 in the ledger run notes.
5. Run `git diff --check -- BACKLOG.md docs/build-ledger.md` and report the exit.
