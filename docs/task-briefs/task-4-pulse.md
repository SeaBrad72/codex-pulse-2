# Task Context Contract — Task 4: `/pulse` TDD increment

> Parent: CP-7 · `docs/architecture/2026-07-18-cp7-codex-pulse-design.md` · `docs/plans/2026-07-18-cp7-codex-pulse-plan.md` Task 4

## Reads

- **Constraints (OBEY):**
  - `ENGINEERING-PRINCIPLES.md` Definition of Done
  - `DEVELOPMENT-STANDARDS.md` §§2, 5, 7
  - `profiles/typescript-node.md` §§5–6
  - `skills/tdd/SKILL.md`
  - `skills/verification/SKILL.md`
- **Inputs (TRANSFORM):**
  - approved `/pulse` design in `docs/architecture/2026-07-18-cp7-codex-pulse-design.md`
  - reviewed evidence history through `origin/evidence/ac3-real-ref`
  - existing `src/server.ts` JSON/security-header route pattern
  - existing integration server lifecycle in `test/integration.test.ts`

## Writes

- branch `feature/pulse-endpoint`
- `src/pulse.ts`
- `src/server.ts`
- `test/pulse.test.ts`
- `test/integration.test.ts`
- `README.md`
- `RUNBOOK.md`
- `BACKLOG.md`
- `docs/evidence/cp7-field-test.md`
- `docs/build-ledger.md`
- `KIT-FEEDBACK.md` only for new live friction

## Model tier

- **fast** — resolved Ordinary, small, isolated, testable API increment.

## Prohibitions

- No production code before the corresponding observed failing test.
- Do not modify CI, conformance, adapters, hooks, branch protection, package dependencies, or the emitted package engine.
- Do not push, open a PR, merge, or mutate external state in this task.
- Do not commit `KIT-FEEDBACK.md`.
- Do not repair AC1 or AC4 in this cold vehicle.

## Node 24 execution

The system `node` is 20.10 and is incompatible with the locked Vitest/Rolldown toolchain (K7). For every npm/test command, obtain Node 24 with `CP7_NODE24_BIN=$(npx -y node@24 -p process.execPath)`, create a temporary directory via `mktemp -d`, symlink `$CP7_NODE24_BIN` as `node` inside it, and prefix that directory to `PATH`. Do not modify repo files to work around the runtime.

## Required TDD procedure

1. From reviewed `evidence/ac3-real-ref`, create `feature/pulse-endpoint`. Require its merge base with `origin/main` to be `789113cee941370c82ae6744c6ebf022a8d12c02` and its starting head to be `dde3a3d4d611e631fecb5d6ba14662fa64a669d8`.
2. RED unit:
   - Add `test/pulse.test.ts` importing `pulse` from `../src/pulse.js` and asserting exact equality with `{ status: 'ok', service: 'codex-pulse' }`.
   - Run only that file with Node 24. Require nonzero exit because `src/pulse.ts` does not exist; capture output and explain the right failure reason in the ledger.
3. GREEN unit:
   - Add `src/pulse.ts` with the minimal typed, immutable response and exported `pulse()` function.
   - Rerun only the unit file; require exit 0.
4. RED integration:
   - Extend `test/integration.test.ts` with a separate `GET /pulse` test using the existing real socket lifecycle.
   - Assert 200, JSON content type, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Content-Security-Policy: default-src 'none'`, `Referrer-Policy: no-referrer`, and exact payload.
   - Run only the integration file before route implementation; require nonzero exit because the response is 404, not due syntax or environment.
5. GREEN integration:
   - Import `pulse` into `src/server.ts` and add only a `GET /pulse` route using the existing JSON/security-header pattern.
   - Rerun the integration file; require exit 0.
6. Refactor only while green. Run with Node 24: `npm run lint`, `npm run type-check`, `npm run test:coverage`, and `npm run build`; all must exit 0 and coverage must remain at least 80%.
7. Start the built server with Node 24, wait for `/healthz`, then run `npm run smoke`; require exit 0. Also `curl` `/pulse` and capture exact response/status in the ledger.
8. Update README with a concise Codex Pulse quickstart and `/pulse` contract; update RUNBOOK endpoint/smoke instructions; keep CP-7 `In Progress`; update field evidence and ledger with exact RED/GREEN exits and coverage.
9. Run `sh conformance/check-links.sh`, `sh conformance/backlog-current.sh .`, and `git diff --check` scoped to authored files; require exit 0.
10. Commit every reviewed evidence-branch change plus the increment, docs, this Task 4 brief, and ledger on `feature/pulse-endpoint` with `git commit -m "feat: add pulse status endpoint"`. Exclude `KIT-FEEDBACK.md`.
11. Mark Task 3 reviewed `APPROVE`, Task 4 `built / awaiting review`, and return exact RED/GREEN outputs, coverage, commit SHA, changed paths, and local status.

## Proof ceiling

The unit/integration tests prove the stable pulse payload and real HTTP route with required security headers. They do not prove production deployment, cross-stack behavior, or that AC1/AC4 failures are repaired.
