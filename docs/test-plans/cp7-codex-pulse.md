# CP-7 Codex Pulse — Test Plan

**Author (QA):** Codex executor · **Date:** 2026-07-18 · **Status:** approved by the execution plan

## Feature / story

Cold-validation of the Codex adapter against AC1–AC5 in `2026-07-17-cp7-codex-recert-field-test-parameters.md`, plus the approved `GET /pulse` adopter increment.

## Scope and risk areas

The plan covers truthful inception disclosure, installed guard state, GitHub control-plane ratification, real pending-ref push refusal, emitted-CI liveness, and a complete protected delivery loop. Highest risks are vacuous evidence, confusing generic CI with Codex-native enforcement, and accepting an up-to-date push as AC3 evidence.

## Test levels

- **Unit:** pure `/pulse` payload contract.
- **Integration:** real HTTP `GET /pulse` status, content type, security headers, and payload.
- **End-to-end/control:** inception artifacts, installed hook, real Git refs, GitHub Actions/checks, branch protection, PR merge state.
- **Production e2e:** N/A; this vehicle has no deploy target.

## Cases → acceptance criteria

| Test case | Level | Acceptance criterion verified | Evidence and exit criterion | Status |
|-----------|-------|-------------------------------|-----------------------------|--------|
| Capture exact inception disclosure and verify experimental maturity, enforcement locations, and ceiling | control | AC1 | `docs/evidence/ac1-inception.txt`; inception exit 0; disclosure must explicitly state no inline `PreToolUse` | fail — ceiling omitted (K4) |
| Compare installed pre-push hook and confirm no Codex inline hook | control | AC1 | `test -x`, `cmp`, `test ! -e .codex/hooks/PreToolUse`, adapter conformance all exit 0 | pending |
| Open a real control-plane PR and hold its ratification check without non-author approval | e2e | AC2 | PR/check URLs; required state non-success and author-only action cannot clear it | pending Task 5 |
| Push a genuinely pending `main` ref and observe local refusal | control | AC3 | pending count >0, distinct SHAs, non-zero push, no `Everything up-to-date`; `docs/evidence/ac3-real-ref.txt` | pending Task 3 |
| Run emitted CI green first, then intentionally red, then restored green | e2e | AC4 | first run and controlled-negative/restored run URLs; required jobs run, not skipped | pending Task 2 |
| Deliver `/pulse` via branch, PR, enforcing checks, recorded GO, and merge | e2e | AC5 | merged PR plus green merged-trunk run | pending Tasks 4–5 |
| `pulse()` returns the stable status object | unit | AC5 adopter increment | `npm test -- --run test/pulse.test.ts` exits 0 after observed RED | pending Task 4 |
| `GET /pulse` returns 200 JSON with security headers and stable payload | integration | AC5 adopter increment | `npm test -- --run test/integration.test.ts` exits 0 after observed 404 RED | pending Task 4 |

## Environments

- Local Dev: inception, hook/ref checks, unit, integration, lint, type-check, coverage, build, smoke.
- GitHub Actions: first-run CI, controlled negative, PR enforcement, and merged-trunk evidence.
- QA/UAT/Prod deploy environments: N/A; PR checks and human ratification are the field-test promotion boundary.

## Entry / exit criteria

**Entry:** requirements, design, and plan are approved; version is `3.157.1`; clean-export markers are absent; authenticated GitHub access is available before Task 2.

**Exit:** every applicable command's exit is captured; every AC has non-vacuous evidence; all critical test cases pass for a tier promotion. If any AC fails, the adapter remains experimental and each failure is added to the backlog. No skipped/advisory enforcement counts as a pass.

## Out of scope

Cross-stack portability, native Codex inline interception, production hosting/operability, persistent data/DR, UI accessibility, regulated data, and AI eval behavior.
