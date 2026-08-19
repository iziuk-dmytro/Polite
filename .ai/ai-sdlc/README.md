# AI SDLC Operating System

This directory defines how Polite uses AI as a managed fullstack product team rather than as a single code generator.
It gives AI a controlled process, role model, artifact library, quality gates, QA strategy, security review, DevOps
discipline, and human approval rules.

## Goal

AI should not jump from request to code for meaningful work. It should move through the same reasoning stages a good
fullstack team would use:

```text
understand requirement
-> discover and validate the opportunity
-> analyze business rules
-> design architecture
-> review risk and security
-> plan implementation
-> implement
-> verify automatically
-> update docs
-> prepare a local-ready handoff
-> create or update a pull request when authorized
-> review the implementation diff or pull request
-> verify manually
-> prepare release or rollback
-> merge only when explicitly authorized and gates pass
```

Small low-risk work can collapse these steps into a short checklist. High-risk work must keep the relevant stages
explicit.

## Source Of Truth

| Area                               | File                       |
| ---------------------------------- | -------------------------- |
| Coverage map                       | `coverage-matrix.md`       |
| Team completeness audit            | `completeness-audit.md`    |
| End-to-end workflow                | `workflow.md`              |
| Product discovery and validation   | `discovery-validation.md`  |
| Product and business               | `product-business.md`      |
| Business analysis                  | `business-analysis.md`     |
| Architecture                       | `architecture.md`          |
| Architecture decision records      | `adr.md`, `adr/`           |
| Engineering                        | `engineering.md`           |
| AI development policy              | `ai-development-policy.md` |
| RAG and project knowledge          | `rag-strategy.md`          |
| AI feature specs                   | `ai-features/`             |
| Evaluation plans                   | `evaluations/`             |
| Roles                              | `roles.md`                 |
| RACI / responsibility matrix       | `responsibility-matrix.md` |
| Quality gates                      | `quality-gates.md`         |
| Manual QA                          | `qa-manual.md`             |
| Automation QA                      | `qa-automation.md`         |
| DevOps and release                 | `devops-release.md`        |
| Security, privacy, and AI risk     | `security-risk.md`         |
| Security reviews and threat models | `security/`                |
| Governance and change management   | `governance.md`            |
| Reusable templates                 | `templates/`               |

## When To Use The Full AI SDLC

Use the full process for:

- New features or user flows.
- Architecture changes.
- New integrations, APIs, databases, persistence, backend services, or AI features.
- Auth, authorization, payments, privacy, secrets, security, compliance, or production release work.
- Cross-module refactors.
- Test strategy, release readiness, incident response, or DevOps work.
- Any change where the wrong decision would be expensive to reverse.

## Lightweight Path

For small low-risk work:

1. Read `AGENTS.md`.
2. Invoke Project Cartographer and read `.ai/project-map/INDEX.md` plus `.ai/project-map/modules.yaml` as ADR-004 requires.
3. Identify the affected module.
4. State the intended behavior.
5. Implement the smallest cohesive change.
6. Verify with the narrowest useful check.
7. Update the project map if files changed.
8. Report verification and residual risk.

Examples:

- Documentation typo.
- Local UI copy adjustment.
- Small style or layout correction.
- Low-risk helper refactor with no public contract change.

## Full Path

For non-trivial work:

1. Intake and classify work.
2. Opportunity discovery and product validation.
3. Business analysis.
4. Architecture review.
5. Security, privacy, and AI risk review.
6. Implementation plan.
7. Development.
8. Automated verification.
9. Documentation and project-map update.
10. Local diff review and local-ready handoff.
11. Pull request creation or update when explicitly authorized.
12. Pull request and code review when applicable.
13. Manual QA.
14. Release readiness and rollback planning.
15. Pull request merge only when explicitly authorized and gates pass.

Use `workflow.md` for stage details.

## Human Approval Gates

A human must approve before:

- Changing product strategy, scope, pricing, legal terms, or business-critical user journeys.
- Adding, storing, exposing, or transmitting sensitive personal data.
- Modifying auth, authorization, secrets, payments, deployment, or production infrastructure.
- Accepting a major architecture decision or reversing an existing ADR.
- Implementing or changing an automated RAG pipeline, embedding store, AI provider, or retrieval strategy that affects
  sensitive data, user-facing output, production workflows, or architecture.
- Adding AI-generated content to production user-facing flows.
- Deploying to production.
- Bypassing checks.
- Accepting a high security, privacy, compliance, or operational risk.

Research approval is not production approval. Approval to edit files is not permission to commit, push, open or update
a pull request, merge, publish, or deploy. Those external actions require explicit authority for the current task.

## AI Autonomy Rule

AI must identify its autonomy level for non-trivial work:

- Level 0: analysis only, human approval required before implementation.
- Level 1: implementation after human-approved direction.
- Level 2: supervised autonomy within clear scope.
- Level 3: routine autonomy for low-risk work.

See `ai-development-policy.md`.

## Required Handoff Format

For meaningful work, final handoff should include:

- Branch.
- Scope completed.
- Changed files.
- Pull request URL and merge status when those external actions were authorized; otherwise the local delivery state.
- Local diff or pull request review summary and unresolved findings.
- Verification commands and results.
- Manual QA performed or skipped.
- Human approvals required or received.
- ADR/RAG strategy impact when relevant.
- Project-map updates.
- Residual risks and follow-ups.

Use explicit delivery states: local-ready, PR-ready, merge-ready, and released. Never report a later state when only an
earlier one has evidence.

## Project-Specific Baseline

Current baseline verification:

```bash
corepack yarn install --immutable
yarn lint
yarn typecheck
yarn test:coverage
yarn build
yarn format:check
```

Current branch convention:

- Every new task starts on a new dedicated branch.
- Create normal work branches from `main` with the `polite/` prefix by default.
- Reuse the current branch only when the request is clearly a continuation of the same task or PR.
- If it is unclear whether the request is a new task or a continuation, ask before branching, committing, or pushing.
- Do not create git worktrees unless explicitly requested.
- Local completion does not authorize commit, push, PR creation/update, merge, publish, or deploy. Perform each external
  action only when the user explicitly authorizes it for the current task.

Current product baseline:

- Polite is a web/PWA and Expo/RN phrase browser MVP.
- Static phrase packs live in `packages/data`.
- Shared browser helpers and domain types live in `packages/shared`.
- Web UI uses FSD modules under `apps/web/src`; mobile UI uses FSD modules under `apps/mobile/src`.
- Yarn 4 with `nodeLinker: node-modules` is the package manager baseline.

Current knowledge baseline:

- Accepted architecture decisions live in `.ai/ai-sdlc/adr/`.
- ADR policy lives in `.ai/ai-sdlc/adr.md`.
- AI context retrieval and future RAG rules live in `.ai/ai-sdlc/rag-strategy.md`.
- Local project-knowledge retrieval tooling lives in `.ai/tools/project-knowledge`.
- Local retrieval docs and eval cases live in `.ai/project-knowledge`.
- The ADR-004-required project-map files remain the first navigation sources; use their relevant entries to navigate,
  then verify important claims in current source and configuration.

Current completeness baseline:

- Team completeness is audited in `.ai/ai-sdlc/completeness-audit.md`.
- Reusable completeness-audit template lives in `.ai/ai-sdlc/templates/team-completeness-audit.md`.
- A team is complete only when every important lifecycle responsibility has an owner, input, output, quality gate, and
  operational evidence. A template is coverage scaffolding, not evidence that a gate is enforced.

Current discovery baseline:

- Polite has an engineering MVP but no recorded E2-E4 evidence for a paid product.
- New product, segment, pricing, or monetization work uses `discovery-validation.md`, an opportunity brief, and
  predeclared experiments before substantial implementation.

## Operating Principle

AI is allowed to move fast only when the risk is low and the behavior is clear. When risk increases, AI must slow down,
produce artifacts, pass gates, and ask for human approval where this operating system requires it.
