# Add pulse status endpoint

## Traceability

- Requirements: [`2026-07-17-cp7-codex-recert-field-test-parameters.md`](https://github.com/SeaBrad72/codex-pulse-2/blob/feature/pulse-endpoint/2026-07-17-cp7-codex-recert-field-test-parameters.md)
- Approved design: [`docs/architecture/2026-07-18-cp7-codex-pulse-design.md`](https://github.com/SeaBrad72/codex-pulse-2/blob/feature/pulse-endpoint/docs/architecture/2026-07-18-cp7-codex-pulse-design.md)
- Approved plan: [`docs/plans/2026-07-18-cp7-codex-pulse-plan.md`](https://github.com/SeaBrad72/codex-pulse-2/blob/feature/pulse-endpoint/docs/plans/2026-07-18-cp7-codex-pulse-plan.md)
- Test plan: [`docs/test-plans/cp7-codex-pulse.md`](https://github.com/SeaBrad72/codex-pulse-2/blob/feature/pulse-endpoint/docs/test-plans/cp7-codex-pulse.md)

## Contract

`GET /pulse` returns HTTP `200`, a JSON content type, the service's required security headers, and the stable payload:

```json
{"status":"ok","service":"codex-pulse"}
```

## Evidence

- Unit TDD: missing `src/pulse.ts` produced RED exit `1`; the minimal immutable response implementation produced GREEN exit `0` with 1/1 focused test passing.
- Integration TDD: the unwired route produced RED exit `1` with HTTP `404`; the minimal route wiring produced GREEN exit `0` with 2/2 focused integration tests passing.
- Fresh Node.js `v24.18.0` verification: lint `0`, type-check `0`, coverage `0`, build `0`, smoke `0`.
- Coverage: 28/28 tests; 96.29% statements (26/27), 93.33% branches (14/15), 100% functions (10/10), and 100% lines (23/23).
- Independent correctness review: `APPROVE`.
- Independent security review: `APPROVE`.

## Governance and field-test state

- Change class: **Ordinary**. The separate AC2 comment-only Control-plane probe is not part of this PR.
- AC1 is already **FAIL** because inception omitted an explicit disclosure of the Codex no-inline-interception ceiling.
- AC4 is already **FAIL** because the first emitted CI run failed at Semgrep on the unchanged baseline; its later required steps were skipped.
- These known failures are retained without repair. The adapter therefore remains `experimental` under CP-7's strict decision rule.
- This PR is evidence toward AC5, but AC5 cannot pass unless every emitted required gate is green and this PR is merged. Opening the PR is not an AC5 pass.

## Human gates

- UAT remains `awaiting human verdict` for the demonstrated HTTP status, headers, and stable payload.
- Merge requires an explicit recorded human GO; it must not be inferred from this PR's existence.
