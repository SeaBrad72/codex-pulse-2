# Codex Pulse — Backlog

**Created:** 2026-07-18 · **Backend:** repository Markdown · **Last Updated:** 2026-07-18

## Ready

| Item | Intent | Acceptance criteria | Size | Risk | Type | Owner | Links |
|------|--------|---------------------|------|------|------|-------|-------|

None.

## In Progress

| Item | Intent | Acceptance criteria | Size | Risk | Type | Owner | Links |
|------|--------|---------------------|------|------|------|-------|-------|
| CP-7 Codex recertification field test | Decide whether the Codex adapter has earned `floor-verified` evidence. | AC1–AC5 each have non-vacuous artifacts; one `/pulse` change traverses branch → PR → gates → merge; the strict tier rule is applied. | S | high | field test | Bradley James / Codex | [requirements](2026-07-17-cp7-codex-recert-field-test-parameters.md), [design](docs/architecture/2026-07-18-cp7-codex-pulse-design.md), [plan](docs/plans/2026-07-18-cp7-codex-pulse-plan.md), [field evidence](docs/evidence/cp7-field-test.md) |

## In Review

| Item | Reviewer | PR |
|------|----------|----|

## Released

None.

## Done

None.

## Blocked

| Item | Blocked on | Since | Event-retro link |
|------|------------|-------|------------------|

None. AC1 currently has an unresolved disclosure finding (K4), but the full field test may continue and must apply the strict final decision rule.

## Unrefined

| Item | Intent | Acceptance criteria | Size | Risk | Type | Owner | Links |
|------|--------|---------------------|------|------|------|-------|-------|
| K4 Codex inception ceiling disclosure | Make Codex inception explicitly disclose that inline `PreToolUse` interception is unavailable and enforcement is limited to CI plus the installed local pre-push hook. | The emitted Codex inception disclosure names the experimental status, absence of inline `PreToolUse` interception, installed pre-push hook, and CI enforcement; a regression check proves every statement is emitted truthfully. | S | high | bug | Kit maintainer | `KIT-FEEDBACK.md` K4, [AC1 evidence](docs/evidence/ac1-inception.txt), [CP-7 requirements](2026-07-17-cp7-codex-recert-field-test-parameters.md) |
| K5 Inception Done remote-protection gate | Prevent Inception Done from passing before the configured remote and protected `main` are verified. | `conformance/inception-done.sh` invokes or equivalently enforces branch-protection verification; it returns nonzero or unverified without GitHub context and passes only when required `main` protection is confirmed; tests cover both outcomes. | S | high | bug | Kit maintainer | `KIT-FEEDBACK.md` K5, [Task 1 plan](docs/plans/2026-07-18-cp7-codex-pulse-plan.md), [branch-protection gate](conformance/branch-protection.sh) |

- Cross-stack Codex portability probe — follow-up only; outside CP-7.
