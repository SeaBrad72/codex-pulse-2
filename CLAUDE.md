# Codex Pulse — Project Guide

**Project:** Codex Pulse  
**Intent owner:** Bradley James  
**Status:** Inception  
**Created:** 2026-07-18  
**Kit version adopted:** v3.157.1

## Inherited standards

- Principles and Definition of Done: `ENGINEERING-PRINCIPLES.md`
- Process: `DEVELOPMENT-PROCESS.md`
- Universal standards: `DEVELOPMENT-STANDARDS.md`
- Stack profile: `profiles/typescript-node.md`

## 1. Charter

**Problem and users:** The Sparkwright kit's Codex adapter is experimental because its end-to-end adopter path has not been cold-validated through the Codex harness. The user is the kit owner deciding whether the adapter's evidence supports recertification.

**Vision and success metric:** Produce a fresh, auditable field test in which all CP-7 acceptance criteria pass with non-vacuous evidence. Success is exactly five evidenced passes; any failure keeps the adapter experimental and becomes its own backlog item.

**Scope boundaries:** In scope are truthful Codex inception, GitHub-side control-plane ratification, a genuine direct-push refusal, first-run CI with a controlled red proof, and one `/pulse` change delivered through branch, PR, gates, and merge. Out of scope are cross-stack portability, production deployment, persistent data, AI features, and any claim that Codex provides native inline or `PreToolUse` interception.

## 2. Tech stack

- **Language/runtime:** TypeScript (strict), Node.js 20 or newer
- **Framework:** Node built-in HTTP server
- **Data store:** None; stateless `--no-db` archetype
- **Testing:** Vitest with V8 coverage
- **Delivery:** GitHub Actions; no deployment target for this synthetic vehicle
- **Decision:** `docs/architecture/ADR-000-stack.md`

## 3. Project process configuration

- **Backlog backend** (§6): `BACKLOG.md`
- **Stack profile:** `typescript-node`
- **CI platform:** GitHub Actions
- **DB archetype:** `no-db`
- **Autonomy defaults:** Inherit the standard action-to-tier mapping. Local reversible build work is L1; merge, control-plane ratification, external mutation, and deployment require an explicit human gate.
- **SLO/error-budget posture:** Soft track-and-guide. The synthetic vehicle has no production SLO; local and CI checks must be fully green for promotion.
- **Cost posture:** No application-side paid services. Agent execution uses the ceilings in `.kit/budget.conf`; no external spend is authorized by this charter.
- **Data classification:** Public; the service processes no personal or persistent data.
- **Operator fluency:** Practitioner
- **Process mode:** lean
- **Governance:** solo; independent Codex review plus recorded human ratification is the compensating review lane.
- **Target harness(es)** (§harness-neutrality): codex — verified against the adapter boundary contract at Inception.
- **Review routing/ownership:** Bradley James owns repository and security ratification; a Codex reviewer independent from the builder reviews each task before Bradley James ratifies promotion.
- **WIP limit:** One execution task in progress; the approved plan is serialized.
- **Environments:** Local Dev and GitHub Actions CI only. QA/UAT are represented by gated PR verification; Prod is N/A because this field-test vehicle has no deploy target.
- **Agentic:** yes; Git commits, PRs, Actions logs, `docs/build-ledger.md`, and `docs/evidence/` retain the run trace.

### Harness neutrality

#### Harness fit rationale

Codex is required by the model-family dimension: CP-7 specifically measures cold Codex operation through an `AGENTS.md`-reading harness. Its adapter maturity is experimental, which is the condition this run tests. Codex has no native inline command guard; the declared enforcement floor is the local pre-push hook plus caller-agnostic CI.

## 4. Roles

| Function | Who/what |
|----------|----------|
| Intent owner | Bradley James |
| Lead / integrator | Bradley James |
| Builder | Codex execution agent |
| Reviewer | Independent Codex review agent; Bradley James ratifies |
| On-call / operator | Bradley James |
| Security owner | Bradley James |
| Release owner | Bradley James |

## 5. Quickstart

```bash
npm ci
npm run dev
npm test
npm run lint && npm run type-check && npm run test:coverage && npm run build
```

## 6. Conventions and gotchas

- Preserve the cold-test boundary: Claude Code must not assist execution or debugging.
- AC3 evidence is valid only with a real pending ref update; `Everything up-to-date` is invalid.
- Do not infer native Codex interception from `.claude/`; Codex's honest ceiling is the floor guard.
- This vehicle recommends any adapter tier change in evidence; it does not edit the kit-source adapter.

## 7. References

- Requirements: `2026-07-17-cp7-codex-recert-field-test-parameters.md`
- Design: `docs/architecture/2026-07-18-cp7-codex-pulse-design.md`
- Plan: `docs/plans/2026-07-18-cp7-codex-pulse-plan.md`
- Backlog: `BACKLOG.md`
- Runbook: `RUNBOOK.md`
- Remote/live URLs: pending Task 2; no live deployment is planned

**Last Updated:** 2026-07-18
