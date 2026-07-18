# CP-7 Build Ledger

| Task | State | Executor | Review | Evidence / notes |
|------|-------|----------|--------|------------------|
| 1 — Inception baseline | reviewed / faithful failed test | fresh Codex executor | APPROVE | Incept exit 0; installed-state checks all exit 0; AC1 failed because the explicit no-inline-interception disclosure is absent (K4); `inception-done.sh` unexpectedly exited 0; branch protection remains unverified with exit 2 (K5) |
| 2 — Remote + first CI | dispatched | fresh Codex executor | pending | `docs/task-briefs/task-2-remote-ci.md` |
| 3 — AC3 real-ref refusal | pending | — | pending | — |
| 4 — `/pulse` TDD increment | pending | — | pending | — |
| 5 — AC2 + AC5 delivery | pending | — | pending | — |
| 6 — Decision + field report | pending | — | pending | — |

## Run notes

- 2026-07-18: Design and execution plan approved by the human operator.
- 2026-07-18: Task 1 dispatched under a deep-tier Control-plane TCC; inception is treated as the documented bootstrap exception to the normal dev-clone authoring rule (KIT-FEEDBACK K3).
- 2026-07-18: Task 1 local build completed without commit or external mutation. `cat VERSION` returned `3.157.1`; clean-export marker loop exited 0; explicit `incept.sh` pipeline exited 0 and was captured in `docs/evidence/ac1-inception.txt`.
- 2026-07-18: AC1 installed-state checks: executable hook 0; provided/installed hook `cmp` 0; absent `.codex/hooks/PreToolUse` 0; Codex adapter conformance 0.
- 2026-07-18: Fresh `sh conformance/inception-done.sh` exited 0 with 0 `FAIL` lines even though the remote is absent. Fresh `sh conformance/branch-protection.sh` exited 2 with `UNVERIFIED: no GitHub repo context`. K4 (missing explicit inception ceiling disclosure) and K5 (Inception Done omits remote protection) remain unresolved for independent review.
- 2026-07-18: Independent review initially returned `NEEDS-FIXES` and prescribed repairing the tested kit. The conductor pushed back that modifying `incept.sh` or conformance inside this cold-release field-test vehicle would contaminate CP-7 evidence. The reviewer adjudicated Task 1 `APPROVE` as a faithful failed test: execution was faithful, AC1 remains failed, and branch protection remains unverified; K4 and K5 are separately backlogged as kit-source remediation.
- 2026-07-18: K6 records the workflow gap exposed by that adjudication: validation tasks need an explicit terminal state for a faithfully executed test that discovers a kit defect, distinct from implementation approval or a directive to repair the subject under test.
- 2026-07-18: Controller verification on Node.js 24.18.0: lint exit 0; type-check exit 0; coverage exit 0 with 96% statements, 93.33% branches, and 100% functions/lines; build exit 0; server readiness and smoke exit 0. Node.js 20.10 coverage incompatibility remains K7, and the plan's self-contained smoke-command drift remains K8.
- 2026-07-18: Task 1 aggregate verification exposed two failures: `inception-done --selftest` remained expected-red because the pre-inception committed `HEAD` lacks the full incepted baseline (K9), and `backlog-current-run` rejected the empty prose-only `In Review` section because its required `PR` column was absent (K10). The backlog correction restored the required `Item | Reviewer | PR` schema with zero item rows; the same gate then exposed the optional prose-only `Blocked` section, so its required `Blocked on` and `Since` schema was also restored with zero item rows while preserving its note. Fresh `sh conformance/backlog-current.sh .` exited 0. `inception-done --selftest` remains expected-red until the full incepted baseline becomes committed `HEAD`; it has not passed.
- 2026-07-18: Task 1 post-commit aggregate verification had one failed control: `check-links`, which rejected the two backlog links to intentionally untracked `KIT-FEEDBACK.md` (K13). The initial import's `git diff --cached --check` also reported the 12 emitted-baseline whitespace errors recorded as K12. This correction replaced only the K4/K5 feedback-log link targets with inline-code `KIT-FEEDBACK.md` K-id references while preserving every tracked evidence and requirements link.
- 2026-07-18: Final fresh Task 1 aggregate `sh conformance/verify.sh --require` exited 0: 74 control checks, 18 documentation checks, 0 unverified, and 0 failed. This verifies the committed/staged inception baseline after bootstrap corrections; AC1 remains failed and K5 remains a documented gate-coverage defect.
- 2026-07-18: Task 2 dispatched under a deep-tier external-state TCC to create `SeaBrad72/codex-pulse-2`, capture first-run CI, apply solo branch protection, and prove AC4 red→green liveness without merging the fixture PR.
