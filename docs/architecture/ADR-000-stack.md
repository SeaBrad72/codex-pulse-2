# ADR-000: TypeScript/Node stack for Codex Pulse

**Status:** Accepted  
**Date:** 2026-07-18  
**Deciders:** Bradley James (intent owner), Codex (proposer)

## Context

CP-7 tests the Codex harness adapter, not stack-profile creation. The vehicle needs a small observable HTTP change, fast feedback, strict types, and emitted CI that has already been exercised end to end. It has no persistence requirement.

## Decision

Use strict TypeScript on Node.js with the kit's `profiles/typescript-node.md` profile and the stateless `--no-db` archetype. Use the built-in HTTP server and Vitest scaffold emitted by inception.

## Fit rationale

The workload is a small I/O-oriented HTTP API, and TypeScript/Node supports fast API iteration with a short test/build loop. The absence of state makes `--no-db` fit the data dimension and keeps the field test focused on Codex and the enforcement machinery.

## Maturity acknowledged

The TypeScript/Node profile is **first-class (verified)**: its language gates and golden-path CI are maintainer-executed end to end. Bradley James explicitly approved this fit-versus-maturity trade-off on 2026-07-18. This maturity isolates the experimental Codex adapter as the principal variable; it does not prove cross-stack portability.

## Alternatives considered

1. **Go stateless service** — strong fit and simple deployment, but its first-class profile is provided rather than maintainer-executed, making a failure harder to attribute.
2. **Custom stack** — would test extensibility, but would combine profile creation with harness recertification and confound the result.

## Consequences

- `profiles/typescript-node.md` is the effective concrete quality bar.
- The service is fast to build and test, with strict typing and an exercised CI reference.
- No database, migrations, BIA, backup, or restore drill applies.
- The result is evidence for one verified stack only.

## Follow-up

- Establish a green empty-project GitHub Actions baseline in Task 2.
- Run Go or custom-stack portability as a separate probe if broader evidence is desired.
