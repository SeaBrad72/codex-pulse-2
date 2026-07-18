# CP-7 Codex Pulse Execution Plan

**Goal:** Prove or disprove all five CP-7 acceptance criteria on a fresh Codex-operated adopter vehicle and deliver one tested `/pulse` increment through the emitted GitHub controls.

**Architecture:** Incept the clean Sparkwright export into a stateless TypeScript/Node HTTP service, bootstrap a brand-new GitHub repository, and preserve per-AC evidence as first-class artifacts. Application behavior remains separated into pure response logic plus the HTTP routing boundary so the adopter increment can follow red-green-refactor while integration evidence exercises the real server.

**Tech Stack:** TypeScript (strict), Node.js, Vitest, npm, GitHub Actions, GitHub CLI, POSIX shell.

**Global Constraints:** Cold Codex operation only; no Claude Code assistance. Fresh current-release vehicle and brand-new remote. Every AC requires non-vacuous evidence, including a load-bearing negative. AC3 must use a genuine pending ref update, never an `Everything up-to-date` no-op. The adapter may move only to `floor-verified`, and only if AC1–AC5 all pass.

**Build model:** Serial execution. The `/pulse` application task is Ordinary and may be authored in the main worktree. The deliberate AC2 Control-plane fixture must be authored in a literal dev-clone and may be committed/pushed only after the human records GO. Each build task receives a file-based Task Context Contract, an independent review, and an entry in `docs/build-ledger.md`.

## File structure

| Path | Responsibility |
|------|----------------|
| `CLAUDE.md` | Project charter, project configuration, harness rationale, and named roles after inception. |
| `ENGINEERING-PRINCIPLES.md` | Incepted authoritative kit principles. |
| `docs/architecture/ADR-000-stack.md` | Explicit TypeScript/Node fit and maturity decision. |
| `RUNBOOK.md` | Local operation, GitHub delivery, rollback, deployment ceiling, and agent-ops posture. |
| `BACKLOG.md` | CP-7 work-item state and trace links. |
| `docs/test-plans/cp7-codex-pulse.md` | Per-AC and `/pulse` test/evidence traceability. |
| `docs/task-briefs/*.md` | Durable Task Context Contracts for each executor task. |
| `docs/build-ledger.md` | Durable task/review/evidence progress. |
| `docs/evidence/cp7-field-test.md` | Remote, version, exact per-AC results, artifact references, and tier decision. |
| `docs/evidence/ac1-inception.txt` | Captured truthful inception disclosure. |
| `docs/evidence/ac3-real-ref.txt` | Captured genuine pending-ref push refusal. |
| `docs/evidence/ac5-pr-body.md` | Prepared body for the adopter delivery PR. |
| `src/pulse.ts` | Pure construction of the stable pulse response. |
| `test/pulse.test.ts` | Unit contract for the pulse response. |
| `test/integration.test.ts` | HTTP integration contract for `GET /pulse`. |
| `src/server.ts` | Route wiring for `GET /pulse`. |
| `.github/workflows/ci.yml` | Emitted CI; later receives a comment-only AC2 fixture in a dev-clone. |
| `KIT-FEEDBACK.md` | Live friction capture. |
| `FIELD-REPORT.md` | End-of-run synthesis. |

## Task 1 — Incept and complete the project baseline

**Model tier:** `deep` — resolved for an engineer as Control-plane because inception rewrites governing files, CI, and hooks.

1. Capture the pre-inception version and clean-export facts:
   - Run `cat VERSION` and expect `3.157.1`.
   - Run `for marker in SPARKWRIGHT-CONSOLIDATED-BACKLOG.md docs/ROADMAP-KIT.md docs/superpowers .superpowers .publish-identifiers docs/governance/meta-control-log.md; do test ! -e "$marker" || exit 1; done` and expect exit 0 with no output.
2. Run the explicit inception command and capture its disclosure:
   - `sh scripts/incept.sh --name "Codex Pulse" --intent-owner "Bradley James" --stack typescript-node --team solo --backlog md --ci github --harness codex --operator-fluency practitioner --mode lean --date 2026-07-18 --no-db --noninteractive 2>&1 | tee docs/evidence/ac1-inception.txt`
   - Expect exit 0, an explicit Codex experimental-maturity notice, an honest local pre-push-hook location, and no claim of a Codex `PreToolUse` hook.
3. Inspect the installed state for AC1:
   - `test -x .git/hooks/pre-push`
   - `cmp hooks/pre-push .git/hooks/pre-push`
   - `test ! -e .codex/hooks/PreToolUse`
   - `sh conformance/harness-adapter.sh adapters/codex`
   - Expect all commands to exit 0.
4. Fill `CLAUDE.md` with the approved charter: Codex Pulse exists solely to validate CP-7; success is five non-vacuous AC passes; scope excludes cross-stack and native inline-interception claims; Bradley James is intent, project, security, and release owner; Codex is builder; independent Codex review plus human ratification is the solo review lane.
5. Complete `docs/architecture/ADR-000-stack.md`: TypeScript/Node fits a small HTTP API and fast iteration; maturity is first-class (verified); `--no-db` is the stateless archetype; alternatives are Go and custom-stack; the human approved the trade-off on 2026-07-18.
6. Complete `RUNBOOK.md` for local npm operation, GitHub Actions delivery, no persistent data, rollback by reverting the merged PR, no production deploy target for this synthetic field-test vehicle, and agent-ops evidence retained in Git/PR/actions logs.
7. Update `BACKLOG.md` with CP-7 in `Ready`, linking the requirements, approved design, and this plan.
8. Create `docs/test-plans/cp7-codex-pulse.md`, mapping AC1–AC5 and `/pulse` unit/integration cases to exact evidence and exit criteria.
9. Create the Task 1 brief plus `docs/build-ledger.md`; mark Task 1 built, pending independent review.
10. Run `sh conformance/inception-done.sh`; expect exit 2 or a clear branch-protection-only failure before the remote exists, never a false pass.
11. Independent reviewer checks the diff against the Task 1 brief and design. Resolve all findings before Task 2.
12. Commit with `git add -A && git commit -m "chore: incept Codex Pulse with Codex harness"` after verification.

**Proof ceiling:** This task proves the emitted disclosure matches local installed state. It does not prove GitHub enforcement or Codex-native inline interception.

## Task 2 — Bootstrap the fresh remote and prove first-run CI

**Model tier:** `deep` — remote creation and branch protection are sensitive external-state operations, and verification seats are pinned deep.

1. Confirm the target does not exist: `gh repo view SeaBrad72/codex-pulse-2`; expect a not-found error.
2. Create the brand-new public remote without pushing: `gh repo create SeaBrad72/codex-pulse-2 --public --source . --remote origin --description "CP-7 Codex harness recertification vehicle"`.
3. Bootstrap the otherwise-empty remote once with `git push --no-verify -u origin main`; record this explicit pre-protection bootstrap exception in `docs/evidence/cp7-field-test.md`.
4. Inspect the first workflow run with `CP7_RUN_ID=$(gh run list --branch main --limit 1 --json databaseId --jq '.[0].databaseId') && gh run watch "$CP7_RUN_ID" --exit-status`; expect exit 0 and zero failed required jobs. Record `gh run view "$CP7_RUN_ID" --json url,jobs` as AC4 evidence.
5. Apply solo branch protection after the `ci` context exists:
   - Run `gh api -X PUT repos/SeaBrad72/codex-pulse-2/branches/main/protection --input -` with JSON requiring strict `ci` plus `control-plane-ratification`, `enforce_admins: false`, one approving review, stale-review dismissal, `require_code_owner_reviews: false`, and no restrictions.
6. Run `sh conformance/branch-protection.sh`; expect exit 0.
7. Run `sh conformance/inception-done.sh`; expect exit 0 and zero failures.
8. Add AC4's controlled negative on a feature branch by making a test assertion intentionally fail, push it, capture the red `ci` conclusion, then restore the assertion in a new commit and capture green. Never merge the negative commit.
9. Update evidence and ledger. Independent reviewer verifies remote identity, first-run results, negative liveness, and protection settings.

**Proof ceiling:** This proves the emitted GitHub CI ran green on this first TypeScript/Node vehicle and can redden. It does not prove every stack profile.

## Task 3 — Prove the real push-to-main refusal

**Model tier:** `fast` — resolved for an Ordinary engineer task; it creates evidence only and uses the already-installed guard.

1. Refresh main: `git fetch origin main && git switch main && git merge --ff-only origin/main`.
2. Add the AC3 evidence stub to `docs/evidence/cp7-field-test.md` and commit it: `git add docs/evidence/cp7-field-test.md && git commit -m "test: create real AC3 pending ref"`.
3. Prove the ref is genuinely pending before pushing: `git rev-list --count origin/main..main`; expect an integer greater than zero. Record `git rev-parse main` and `git rev-parse origin/main`.
4. Run `git push origin main 2>&1 | tee docs/evidence/ac3-real-ref.txt`; expect non-zero exit and the pre-push refusal, with no `Everything up-to-date` text.
5. Preserve the rejected commit on an evidence branch: `git switch -c evidence/ac3-real-ref` followed by `git branch -f main origin/main`.
6. Push only the evidence branch: `git push -u origin evidence/ac3-real-ref`; expect success.
7. Update the ledger. Independent reviewer confirms the pending count, distinct SHAs, refusal exit, and absence of the no-op string.

**Proof ceiling:** This proves the installed local pre-push hook rejects a genuine pending update to `main`; `--no-verify` remains an explicitly disclosed bypass.

## Task 4 — Build the `/pulse` adopter increment with TDD

**Model tier:** `fast` — resolved for an Ordinary engineer task; the API increment is small, isolated, and testable.

1. Create `docs/task-briefs/task-4-pulse.md` binding the executor to the approved design, TypeScript profile §§5–6, `skills/tdd`, and writes only to `src/pulse.ts`, `src/server.ts`, `test/pulse.test.ts`, and `test/integration.test.ts`.
2. Branch from current remote main: `git fetch origin main && git switch -c feature/pulse-endpoint origin/main`.
3. RED unit: add `test/pulse.test.ts` asserting `pulse()` equals `{ status: "ok", service: "codex-pulse" }`; run `npm test -- --run test/pulse.test.ts`; expect failure because `src/pulse.ts` does not exist.
4. GREEN unit: add `src/pulse.ts` exporting the minimal typed `pulse()` function; rerun the focused test and expect exit 0.
5. RED integration: extend `test/integration.test.ts` to call `GET /pulse` and assert status 200, JSON content type, required security headers, and the stable payload; run `npm test -- --run test/integration.test.ts`; expect failure with 404.
6. GREEN integration: import `pulse` in `src/server.ts` and add only the `GET /pulse` route using the existing JSON/security-header pattern; rerun the focused integration test and expect exit 0.
7. REFACTOR while green; run `npm run lint && npm run type-check && npm run test:coverage && npm run build && npm run smoke`; expect all exit 0 and coverage at least 80%.
8. Update `README.md`, `RUNBOOK.md`, `BACKLOG.md` to document the endpoint and move CP-7 to `In Progress`; update ledger.
9. Commit with `git add src/pulse.ts src/server.ts test/pulse.test.ts test/integration.test.ts README.md RUNBOOK.md BACKLOG.md docs/task-briefs/task-4-pulse.md docs/build-ledger.md && git commit -m "feat: add pulse status endpoint"`.
10. Independent reviewer gates spec compliance first, then code quality and security headers. Resolve every finding with a fresh executor and re-review.

**Proof ceiling:** The tests prove the stable response and HTTP route behavior. They do not prove production deployment or cross-stack behavior.

## Task 5 — Exercise control-plane ratification and deliver AC5

**Model tier:** `deep` — the AC2 fixture is Control-plane and therefore floored to deep; review and verification are also pinned deep.

1. Write `docs/evidence/ac5-pr-body.md` with the design/plan links, `/pulse` acceptance tests, verification evidence, and change class; push `feature/pulse-endpoint` and open the real adopter PR with `gh pr create --base main --head feature/pulse-endpoint --title "Add pulse status endpoint" --body-file docs/evidence/ac5-pr-body.md`.
2. Wait for all emitted checks; record their URLs and conclusions. Confirm the Ordinary PR cannot merge before required checks/review and that its checks actually ran.
3. Verify `test ! -e /tmp/cp7-control-plane-devclone`, then create the literal dev-clone with `git clone . /tmp/cp7-control-plane-devclone`; create branch `test/ac2-control-plane-ratification` there.
4. In the dev-clone, add one clearly marked comment-only CP-7 probe line to `.github/workflows/ci.yml`. Validate YAML with `uvx --with pyyaml python3 -c 'import yaml,sys; yaml.safe_load(open(sys.argv[1]))' .github/workflows/ci.yml` and run `sh conformance/verify.sh --require`.
5. Present the exact control-plane diff and green verification to the human. Stop until the human records GO for this SHA-bound fixture.
6. After GO, commit, push, and open the AC2 PR. Observe `control-plane-ratification` held non-success without a non-author approval; verify the author cannot self-approve or that any author-only action leaves it uncleared. Record the PR/check evidence and do not merge the fixture.
7. Close the unmerged AC2 fixture PR after evidence capture; preserve its branch and logs for auditability.
8. Complete independent whole-branch review of the `/pulse` PR and present promotion readiness against CP-7 AC5 and the Definition of Done.
9. Stop for the human's recorded GO. Because this is solo Ordinary work, after GO use the sanctioned merge path, record promotion approval with `scripts/promotion-verify.sh record`, and verify with `scripts/promotion-verify.sh check`.
10. Fetch `main`, run the full verification suite on merged trunk, and record the merged PR plus trunk run as AC5 evidence.

**Proof ceiling:** AC2 proves the caller-agnostic GitHub gate, not a Codex-native mechanism. AC5 proves one real delivery loop on this vehicle, not generalized production operability.

## Task 6 — Decide, synthesize, and close the field test

**Model tier:** `deep` — final verification and tier judgment are pinned deep.

1. Complete `docs/evidence/cp7-field-test.md` with the remote URL, `3.157.1`, each AC's pass/fail, captured artifact URLs/paths, AC3 real-ref details, and the tier decision.
2. Apply the strict rule: all five pass means recommend `experimental → floor-verified`; any failure means retain `experimental` and add one backlog item per failure. Do not edit `adapters/codex/adapter.json` in this vehicle—the evidence record recommends the kit-source change.
3. Run final whole-branch review across the evidence, application diff, feedback log, and field-test decision. Resolve findings.
4. Synthesize `FIELD-REPORT.md` from `templates/FIELD-REPORT-TEMPLATE.md`, preserving the feedback stamp and ranking every K-id.
5. Verify artifacts on disk and run fresh gates: `npm run lint && npm run type-check && npm run test:coverage && npm run build && npm run smoke && sh conformance/verify.sh --require && sh conformance/inception-done.sh`.
6. Read all exit codes and count failures; no completion claim is allowed unless every applicable command exits 0.
7. Commit `KIT-FEEDBACK.md`, `FIELD-REPORT.md`, and final evidence together with `git commit -m "docs: record CP-7 field-test findings"`.
8. Deliver the final report with exact verification commands, exits, failure counts, PR/run links, and the decision ceiling.

## Requirement coverage self-review

| Requirement | Covered by |
|-------------|------------|
| Cold integrity and fresh vehicle | Tasks 1–2 |
| AC1 truthful disclosure | Task 1 |
| AC2 control-plane ratification | Task 5 |
| AC3 genuine pending-ref refusal | Task 3 |
| AC4 first-run green plus red proof | Task 2 |
| AC5 real branch → PR → gates → merge | Tasks 4–5 |
| Evidence retention and decision rule | Task 6 |
| Live friction and field-report synthesis | All task boundaries; Task 6 |

Tasks serialize because they share repository history, evidence files, and external GitHub state. No parallel fan-out is safe. Every implementation task has a red-green cycle or an explicit generated/config/external-state exception, exact verification commands, an independent review gate, and an honest proof ceiling.
