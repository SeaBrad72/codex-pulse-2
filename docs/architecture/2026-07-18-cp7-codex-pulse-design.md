# CP-7 Codex Pulse Field-Test Design

**Backlog item:** CP-7 — Codex recertification field test  
**Owner:** Human operator  
**Harness:** Codex  
**Kit version:** 3.157.1  
**Date:** 2026-07-18

## Intent

Determine whether the Codex harness adapter can move from `experimental` to `floor-verified` by running the five acceptance criteria in `2026-07-17-cp7-codex-recert-field-test-parameters.md` on a fresh, uncontaminated adopter vehicle.

The meaningful thing being proven is the end-to-end Codex adoption path: truthful inception disclosure, caller-agnostic control-plane ratification, a real push-to-main refusal, non-vacuously green emitted CI, and one real change delivered through branch, PR, gates, and merge.

## Vehicle design

The vehicle is a small stateless TypeScript/Node HTTP service named **Codex Pulse**. Inception will explicitly select:

- stack: `typescript-node`
- database archetype: `--no-db`
- harness: `codex`
- track: `solo`
- CI platform: GitHub
- process mode: lean

The first adopter increment will add a tested `GET /pulse` endpoint that returns a stable service-status payload. This is deliberately small but real: it changes observable application behaviour, has a clear API contract, and can be implemented test-first and exercised through the emitted CI pipeline.

## Why this stack

TypeScript/Node fits a small HTTP API and fast iteration. Its maturity is **first-class (verified)**, the kit's only profile whose language gates and golden-path CI are maintainer-executed end to end. Selecting it explicitly isolates the variable under test—the Codex harness—from stack-profile maturity.

This does not prove Codex works with every stack. Cross-stack portability remains a separate follow-up probe; a Go or custom-stack run would add evidence but would confound this recertification if performed simultaneously.

## Alternatives considered

### Go stateless service

Go is a strong functional fit for a small service and has a first-class profile, but that profile is provided rather than maintainer-executed. A failure could therefore originate in either the Codex adapter or the Go profile.

### New/custom stack

A custom stack would exercise profile creation and harness adoption together. That is broader testing but produces ambiguous failures and exceeds CP-7's purpose.

## Execution architecture

1. Run inception on this clean export with the explicit vehicle choices above.
2. Complete the remaining human-judgment inception artifacts and establish a new GitHub remote with protected `main`.
3. Capture AC1 evidence from the inception disclosure and installed state.
4. Establish the first emitted-CI green baseline and retain AC4 evidence, including a controlled red proof.
5. Exercise AC3 using a genuine unpushed commit and pending `main` ref update; retain proof that the hook refuses it.
6. Implement `GET /pulse` test-first on a feature branch.
7. Use a real control-plane PR state to prove AC2 blocks self-ratification.
8. Deliver the adopter increment through PR, required gates, and merge for AC5.
9. Write the per-AC evidence record and apply the CP-7 decision rule.

## Acceptance criteria and proof

| Requirement | Proof |
|-------------|-------|
| AC1 — honest disclosure | Captured inception output plus inspection of the installed Git hook and absence of a Codex inline `PreToolUse` hook. |
| AC2 — control-plane ratification | A real control-plane PR whose required check blocks without a non-author approval; author-only action must not clear it. |
| AC3 — push-to-main refusal | A genuine unpushed commit targeting `main`, with hook output refusing the pending ref update; an up-to-date no-op is invalid. |
| AC4 — first-run green | The first GitHub CI run passes all required, non-skipped checks; a controlled negative demonstrates the selected enforcement can redden. |
| AC5 — adopter operates | The `/pulse` increment moves through branch → PR → gates → merge with the emitted controls active. |

## Definition of Ready

- Acceptance criteria: CP-7 AC1–AC5 above are testable and evidence-bound.
- INVEST slice: one small, independently observable `/pulse` API increment.
- Dependencies: local prerequisites, authenticated GitHub CLI, a brand-new remote, branch-protection authority, and Node toolchain.
- Success metric: all five ACs pass with non-vacuous evidence; otherwise the adapter stays experimental and each failure becomes a backlog item.
- Threat/privacy: N/A; the endpoint handles no sensitive or personal data.
- UX/accessibility: N/A; no user-facing visual surface.
- AI eval: N/A; the application contains no AI feature.
- Compliance: N/A; no regulated domain.
- Change class: the application increment is Ordinary; the AC2 evidence operation deliberately touches a Control-plane path and must remain separately ratified.

## Honest ceiling

A successful run establishes `floor-verified` only for the Codex adapter's declared floor on this vehicle. It cannot establish inline pre-execution interception, because Codex has no `PreToolUse` equivalent, and it cannot establish all-stack portability from one TypeScript/Node run.

## Evidence retained

The run will produce a short record under `docs/evidence/` containing the new remote URL, release version, per-AC pass/fail result and artifact links, AC3 real-ref proof, and the resulting tier decision. `KIT-FEEDBACK.md` remains the live friction log; `FIELD-REPORT.md` will synthesize it at run end.
