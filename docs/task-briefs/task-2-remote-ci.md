# Task Context Contract — Task 2: fresh remote and first-run CI

> Parent: CP-7 · `docs/architecture/2026-07-18-cp7-codex-pulse-design.md` · `docs/plans/2026-07-18-cp7-codex-pulse-plan.md` Task 2

## Reads

- **Constraints (OBEY):**
  - `2026-07-17-cp7-codex-recert-field-test-parameters.md` AC4
  - `START-HERE.md` Solo / lite track
  - `DEVELOPMENT-PROCESS.md` §§7, 12–13
  - `profiles/typescript-node/BRANCH-PROTECTION.md`
  - `skills/verification/SKILL.md`
- **Inputs (TRANSFORM):**
  - committed `main` at Task 2 dispatch
  - `docs/plans/2026-07-18-cp7-codex-pulse-plan.md` Task 2
  - `docs/evidence/cp7-field-test.md` if present
  - `docs/build-ledger.md`

## Writes

- External repository `SeaBrad72/codex-pulse-2`
- Git remote `origin`
- GitHub branch protection for `main`
- Temporary branch `test/ac4-ci-liveness` and its draft PR
- `docs/evidence/cp7-field-test.md`
- `docs/build-ledger.md`
- `KIT-FEEDBACK.md` only for new live friction

## Model tier

- **deep** — external repository creation and branch-protection mutation are sensitive; verification is pinned deep.

## Budget

- No paid resources. Create only the one approved public GitHub repository; stop before any unexpected billing, organization, or destructive prompt.

## Prohibitions

- Do not modify kit controls, workflows, adapters, conformance, or branch-protection requirements outside the approved JSON.
- Do not merge the AC4 liveness PR.
- Do not delete the repository, branches, runs, or evidence.
- Do not edit `KIT-FEEDBACK.md` except to append a new live finding.
- Do not claim AC4 passed unless both the first green run and a real red→green PR run are captured.

## Required procedure

1. Reconfirm `gh auth status` and `gh repo view SeaBrad72/codex-pulse-2` returns not found. If the repository now exists, stop and report; do not reuse it.
2. Create without pushing:
   `gh repo create SeaBrad72/codex-pulse-2 --public --source . --remote origin --description "CP-7 Codex harness recertification vehicle"`
3. Confirm `git remote get-url origin` equals the new repository, then bootstrap the empty remote exactly once with `git push --no-verify -u origin main`. Record why the explicit bypass is limited to empty-remote bootstrap before protection.
4. Obtain the first `main` Actions run with `gh run list --branch main --workflow CI --limit 1 --json databaseId,headSha,status,conclusion,url`; set `CP7_FIRST_RUN_ID` to that result's `databaseId`. Require its `headSha` to equal `git rev-parse main`; watch with `gh run watch "$CP7_FIRST_RUN_ID" --exit-status`; capture run URL, jobs, and conclusions. Every required job must run rather than be advisory/skipped unless the workflow documents a non-applicable conditional job.
5. Apply exact solo protection:

   ```json
   {
     "required_status_checks": {"strict": true, "contexts": ["ci", "control-plane-ratification"]},
     "enforce_admins": false,
     "required_pull_request_reviews": {
       "required_approving_review_count": 1,
       "dismiss_stale_reviews": true,
       "require_code_owner_reviews": false
     },
     "restrictions": null
   }
   ```

   Submit it to `gh api -X PUT repos/SeaBrad72/codex-pulse-2/branches/main/protection --input -`.
6. Run `sh conformance/branch-protection.sh`; require exit 0. Run `sh conformance/inception-done.sh`; record its exit without treating it as server-side proof.
7. AC4 negative liveness:
   - Create `test/ac4-ci-liveness` from `origin/main`.
   - Change only `test/health.test.ts` so its existing health assertion intentionally expects the wrong payload.
   - Commit `test: prove emitted CI can fail`, push the branch, and open a draft PR titled `test: AC4 CI liveness proof`.
   - Watch the PR's `CI / ci` check reach a genuine failed conclusion and capture its URL/job evidence.
   - Restore `test/health.test.ts` byte-for-byte to `origin/main`, commit `test: restore AC4 liveness fixture`, and push.
   - Watch the same PR's new head reach green; capture the run URL/jobs. Close the draft PR without merging, but preserve its branch and run history.
8. Return local `main` to `origin/main`. Do not reset or discard evidence files.
9. Create/update `docs/evidence/cp7-field-test.md` with remote/version, Task 1 AC1 failure, AC4 first-run and red→green evidence, exact branch-protection result, and bootstrap-bypass disclosure.
10. Update the ledger to `built / awaiting review` with exact commands, exits, run/PR URLs, and any unresolved failures. Do not commit local evidence; the conductor does so after review on an appropriate branch.
11. Return exact external URLs, SHAs, check conclusions, and local modified paths.

## Proof ceiling

This task can prove emitted CI ran green on the first pushed baseline and was capable of going red then green on this TypeScript/Node vehicle. It does not prove every stack, native Codex interception, AC2, AC3, or AC5.
