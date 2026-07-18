# Codex Pulse — Runbook

**Project:** Codex Pulse  
**Last Updated:** 2026-07-18

## 1. Local setup

- Prerequisites: Node.js 24 LTS, npm, Git, jq, and POSIX shell.
- Install reproducibly: `npm ci`.
- Configuration: copy `.env.example` to the gitignored `.env`; `PORT` defaults to `3000`. Replace `APP_SECRET` locally and never commit it, although the current stateless endpoint does not consume it.
- Run: `npm run dev`; check liveness with `curl -fsS http://127.0.0.1:3000/healthz` and the service contract with `curl -fsS http://127.0.0.1:3000/pulse`.

## 2. Test and build

- Test: `npm test`; coverage: `npm run test:coverage` (80% minimum).
- Lint/type-check: `npm run lint && npm run type-check`.
- Build: `npm run build`.
- Smoke: with the service already running, `BASE_URL=http://127.0.0.1:3000 npm run smoke`; then verify the pulse contract with `curl -i http://127.0.0.1:3000/pulse`.
- Test data: synthetic constants only; raw production data is prohibited.
- Data handling: Public, stateless, and no retention or deletion path because no data is stored.

## 3. Environment variables

- `PORT` — local HTTP listener port; choose locally, default `3000`.
- `APP_SECRET` — scaffold placeholder retained to exercise secrets hygiene; set only in local/managed environment storage and never commit a value.

## 4. Delivery and deployment

- Delivery target: GitHub Actions on pull requests and `main`; the new remote and protection are established in Task 2.
- Promotion: local Dev → PR checks (QA/UAT evidence) → protected `main` after human GO.
- Trigger: pushes and PRs to `main` run the emitted workflow; required checks and review govern merge.
- Preview environments: N/A — no deployment target exists for this synthetic field test.
- Production target and steps: N/A — Codex Pulse is an evidence vehicle, not an externally deployed service.
- Smoke after merge: run `npm run smoke` locally and retain the trunk CI result.
- Network egress: N/A — the application makes no outbound network calls.
- Sandbox FS: N/A — the application writes no files; harness containment is platform-owned and outside the application.
- Scoped tokens: GitHub CLI credentials are operator-held for Tasks 2–5; application code receives none.
- Prod credentials: N/A — there is no production environment.
- Cost governance: N/A — the application calls no metered service; agent ceilings remain in `.kit/budget.conf`.
- Runaway kill-switch: orchestration observes `.kit/budget.conf` through `scripts/runaway-guard.sh step`.

#### Deploy-target fit rationale

No deploy platform is selected. The workload exists to validate local and GitHub control behavior, has no external users or production traffic, and would gain no evidence from hosting. GitHub Actions fits the CI evidence requirement, but is not an application deploy target.

#### Maturity acknowledged

No application topology maturity is claimed. GitHub Actions is the kit's emitted and exercised CI path; production deployment readiness is explicitly outside CP-7.

## 5. Rollback

- Before merge: close the PR or push a corrective commit.
- After merge: revert the merged PR on a new branch and deliver the revert through the same protected-branch workflow.
- Command template: `git revert <merge-sha>`; do not push directly to `main`.

## 6. Disaster recovery

- RPO: N/A; RTO: N/A — no persistent data or production service exists.
- Backups and restore drills: N/A for the stateless synthetic vehicle; Git/PR/Actions retain test evidence.

## 7. Accounts and credentials

- GitHub operator account — credentials remain in the operator's authenticated GitHub CLI/keychain context and are never committed.
- No application test accounts exist.

## 8. Monitoring and evidence

- Runtime checks: `/healthz` reports liveness; `/pulse` returns HTTP 200 and the exact JSON payload `{"status":"ok","service":"codex-pulse"}`. Both are local-only because this vehicle has no deployment target.
- Error tracking/alerts/SLO telemetry: N/A — there is no deployed service.
- Resilience/load/fault injection: N/A — no production deployment is claimed.
- Agent-ops: commits, PR authorship, Actions logs, `docs/build-ledger.md`, `docs/evidence/`, and the live `KIT-FEEDBACK.md` provide the immutable/auditable trace available to this vehicle.

## 9. Known issues and technical debt

- AC1's captured inception output omits the explicit no-inline-`PreToolUse` ceiling required by CP-7; see `KIT-FEEDBACK.md` K4.
- Remote identity, branch protection, and first-run CI are unresolved until Task 2.
- Cross-stack portability is untested by design.

## Cold resume

Read `CLAUDE.md`, the requirements, approved design and plan, `docs/build-ledger.md`, and `KIT-FEEDBACK.md`; then resume only the next serialized task.
