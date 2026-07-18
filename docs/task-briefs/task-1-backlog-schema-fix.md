# Task Context Contract — Task 1 backlog schema correction

> Parent: CP-7 · aggregate verification finding K10

## Reads

- **Constraints (OBEY):** `conformance/backlog-current.sh`; `templates/BACKLOG-TEMPLATE.md`; `DEVELOPMENT-PROCESS.md` §6.
- **Inputs (TRANSFORM):** `BACKLOG.md` empty state sections and `docs/build-ledger.md`.

## Writes

- `BACKLOG.md`
- `docs/build-ledger.md`

## Model tier

- **fast** — Ordinary documentation/schema correction.

## Prohibitions

- Do not change item content or state, kit conformance, evidence, feedback, code, design, or plan.
- Do not commit, push, or mutate external state.

## Required result

1. Make the empty `In Review` state conform to the required table schema, including a `PR` column and zero item rows. Preserve CP-7 in `In Progress` and K4/K5 in `Unrefined` byte-for-byte.
2. Run `sh conformance/backlog-current.sh .`; require exit 0.
3. Record K9, K10, the aggregate's two failures, and the backlog correction result in the ledger. State that `inception-done --selftest` remains expected-red until the full incepted baseline becomes committed `HEAD`; do not call it passed.
4. Run `git diff --check -- BACKLOG.md docs/build-ledger.md`; require exit 0.
