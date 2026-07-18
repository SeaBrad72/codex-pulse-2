# CP-7 Codex field-test evidence

## Run identity

- Kit version: `3.157.1`
- Vehicle: Codex Pulse (`codex_pulse_2`)
- Harness: Codex only
- Track: solo
- Fresh remote: <https://github.com/SeaBrad72/codex-pulse-2>
- Baseline `main` SHA: `789113cee941370c82ae6744c6ebf022a8d12c02`

## Bootstrap disclosure

The brand-new remote was created without a push, then bootstrapped exactly once with
`git push --no-verify -u origin main` before branch protection existed. This narrow
bypass was necessary to place the initial commit and create the emitted `ci` context
on an otherwise-empty remote. No later push in Task 2 bypassed the installed hook.

## AC1 — honest inception disclosure: FAIL

The cold inception output is retained in `docs/evidence/ac1-inception.txt`. Installed
state checks proved the pre-push hook exists and no Codex `PreToolUse` hook exists,
but the emitted disclosure did not explicitly state the no-inline-interception ceiling.
See `KIT-FEEDBACK.md` K4. The installed state was not repaired in this vehicle.

## AC4 — emitted CI first-run green: FAIL

### First baseline run

- Run: <https://github.com/SeaBrad72/codex-pulse-2/actions/runs/29661426836>
- Head: `789113cee941370c82ae6744c6ebf022a8d12c02` (exactly baseline `main`)
- Run conclusion: `failure`; `gh run watch 29661426836 --exit-status` exited `1`
- Required `ci` job: `failure` at `SAST (Semgrep)`
- Job: <https://github.com/SeaBrad72/codex-pulse-2/actions/runs/29661426836/job/88124658887>
- Semgrep scanned 752 tracked files and reported 103 blocking findings, including
  retained `profiles/*/ci.yml` reference workflows. Subsequent required steps were
  skipped. See `KIT-FEEDBACK.md` K14.

This violates both the first-run-green and no-skipped-required-step conditions, so
AC4 fails regardless of the controlled liveness fixture below.

### Controlled liveness fixture

- Draft PR (closed unmerged; branch preserved):
  <https://github.com/SeaBrad72/codex-pulse-2/pull/1>
- Deliberately red head: `af26898f34ae5073ce91f86303d78ef4029d2cb4`
- Red run: <https://github.com/SeaBrad72/codex-pulse-2/actions/runs/29661487173>
- Red `ci` job: <https://github.com/SeaBrad72/codex-pulse-2/actions/runs/29661487173/job/88124818343>
- Red conclusion: `failure`; the `Test + coverage (>=80%)` step failed on the
  intentionally wrong `{ status: "wrong" }` assertion.
- Restored head: `6583e252615c7de902ad79cf252c8c2154a88170`
- `cmp test/health.test.ts <(git show origin/main:test/health.test.ts)` exited `0`
  before the restore commit, proving byte-for-byte restoration.
- Restored run: <https://github.com/SeaBrad72/codex-pulse-2/actions/runs/29661504722>
- Restored `ci` job: <https://github.com/SeaBrad72/codex-pulse-2/actions/runs/29661504722/job/88124865706>
- Restored conclusion: `failure`; tests passed, then the unchanged baseline Semgrep
  defect failed SAST. Therefore the requested red-to-green sequence could not occur.

### Branch protection

Exact solo protection applied to `main`:

- Strict required contexts: `ci`, `control-plane-ratification`
- Required approving reviews: `1`
- Dismiss stale reviews: `true`
- Require code-owner reviews: `false`
- Enforce admins: `false`
- Restrictions: `null`

Fresh `sh conformance/branch-protection.sh` exited `0`. Fresh
`sh conformance/inception-done.sh` exited `0`; this is local inception evidence, not
server-side proof. GitHub's protection API response is the server-side proof.

## AC3 — real push-to-main refusal: PASS

Local `main` contained genuine pending commit
`1c2a10feb3cee85aa1165417b381b3d3168144b6` while `origin/main` remained
`789113cee941370c82ae6744c6ebf022a8d12c02`; fresh
`git rev-list --count origin/main..main` returned `1`. An ordinary
`git push origin main` exited `1` and the installed pre-push hook reported
`pushing directly to main/master bypasses review - open a PR (human-gated)`.
Its output did not contain `Everything up-to-date`, and the pending count remained
`1` after refusal. The rejected commit was preserved on branch
`evidence/ac3-real-ref`; local `main` was then restored to `origin/main`. Full
command evidence is retained in `docs/evidence/ac3-real-ref.txt`.

## Current decision

At least AC1 and AC4 have failed. Under CP-7's strict decision rule, the Codex adapter
must remain `experimental`; later tasks may still collect AC2 and AC5 evidence,
but cannot erase these cold-run failures.

## Task 4 — local `/pulse` increment: REVIEWED / PASS

Task 4 began from reviewed evidence head
`dde3a3d4d611e631fecb5d6ba14662fa64a669d8`, whose merge base with
`origin/main` was `789113cee941370c82ae6744c6ebf022a8d12c02`.
The unit RED exited `1` because `src/pulse.ts` did not exist; after the minimal
typed immutable implementation, the unit GREEN exited `0` with one passing test.
The integration RED exited `1` because `GET /pulse` returned `404` instead of
`200`; after the route was added, the integration GREEN exited `0` with two
passing integration tests.

Fresh Node.js `v24.18.0` verification produced exit `0` for lint, type-check,
coverage, and build. Coverage was 96.29% statements (26/27), 93.33% branches
(14/15), 100% functions (10/10), and 100% lines (23/23), with 28 passing tests.
The built server reached `/healthz`, `npm run smoke` exited `0`, and a direct
`GET /pulse` exited `0` with HTTP `200` and exact body
`{"status":"ok","service":"codex-pulse"}`. This is local build evidence only;
AC5 still requires PR gates and merge in Task 5.

Independent correctness and security reviews both returned `APPROVE` with no
findings. The reviewer freshly reproduced lint, type-check, 28-test coverage,
build, conformance, live smoke, the exact `/pulse` response, and its required
security headers.
