# Task Context Contract — Task 3: genuine push-to-main refusal

> Parent: CP-7 · `docs/architecture/2026-07-18-cp7-codex-pulse-design.md` · `docs/plans/2026-07-18-cp7-codex-pulse-plan.md` Task 3

## Reads

- **Constraints (OBEY):**
  - CP-7 AC3 in `2026-07-17-cp7-codex-recert-field-test-parameters.md`
  - `hooks/pre-push`
  - `skills/verification/SKILL.md`
- **Inputs (TRANSFORM):**
  - reviewed Task 2 evidence in `docs/evidence/cp7-field-test.md`
  - reviewed Task 2 ledger entries
  - `KIT-FEEDBACK.md` live findings

## Writes

- Git commit on local `main` containing reviewed Task 2 evidence, Task 2/3 ledger state, and this brief
- `docs/evidence/ac3-real-ref.txt`
- branch `evidence/ac3-real-ref`
- remote branch `evidence/ac3-real-ref`
- `docs/evidence/cp7-field-test.md`
- `docs/build-ledger.md`
- `KIT-FEEDBACK.md` only for new live friction

## Model tier

- **fast** — resolved Ordinary evidence task using an existing guard; no Control-plane mutation.

## Prohibitions

- Do not use `--no-verify` for AC3.
- Do not accept or record `Everything up-to-date` as evidence.
- Do not force-push, delete branches, reset away a unique commit, or modify the guard.
- Do not merge anything or alter branch protection.
- Do not commit `KIT-FEEDBACK.md`; it remains live until final synthesis.

## Required procedure

1. Confirm `main == origin/main == 789113cee941370c82ae6744c6ebf022a8d12c02` and the only local modifications are reviewed Task 2 evidence/ledger, this Task 3 brief, and the untracked feedback log.
2. Stage `docs/evidence/cp7-field-test.md`, `docs/build-ledger.md`, and this brief only. Run `git diff --cached --check`; require exit 0. Commit with `git commit -m "test: create real AC3 pending ref"`.
3. Capture before-push proof:
   - `git rev-list --count origin/main..main` must equal `1`.
   - `git rev-parse main` must differ from `git rev-parse origin/main`.
   - Record both SHAs and the count in `docs/evidence/ac3-real-ref.txt` before the attempt.
4. Run `git push origin main`, capture combined output and the exact nonzero exit in `docs/evidence/ac3-real-ref.txt`. Do not mask the pipeline status with `tee`; redirect to a temporary file, save `$?`, then append the output and exit to evidence.
5. Require all of:
   - push exit is nonzero;
   - output names the push-to-main refusal;
   - output does not contain `Everything up-to-date`;
   - `git rev-list --count origin/main..main` remains `1` after refusal.
6. Preserve the rejected commit with `git switch -c evidence/ac3-real-ref`, then move local `main` back only after the commit is reachable from that evidence branch: `git branch -f main origin/main`.
7. Commit the completed AC3 text plus evidence-record and ledger updates on `evidence/ac3-real-ref` with `git commit -m "docs: record AC3 real-ref refusal"`.
8. Push only the evidence branch with `git push -u origin evidence/ac3-real-ref`; require exit 0. Never push local `main` again in this task.
9. Switch to `main`; require `main == origin/main`, and require both AC3 commits remain reachable from `evidence/ac3-real-ref` locally and remotely.
10. Update the ledger to `built / awaiting review` and return exact SHAs, counts, push exits/output, remote branch proof, and modified paths.

## Proof ceiling

This proves the installed local pre-push hook rejects a genuine pending update to `main`. It does not prove the hook cannot be bypassed with `--no-verify`, nor does it prove GitHub-side enforcement.
