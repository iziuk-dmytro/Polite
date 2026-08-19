# Architectural Decisions

Last verified: 2026-08-19

## Static Phrase Packs For MVP

Phrase packs live in `packages/data/*.json` and are imported at build time through the phrase entity. This keeps the first version offline-friendly and simple.

## Polite Clear Is A Validation Concept

Polite Clear (`Зрозумій лист`) is the recommended E1 hypothesis for further discovery, not a validated product.
The isolated `/clear` route is a mobile-first, fictional-data concept used to make source-linked explanations, critical
fields, checklist steps, reminder previews, and neutral reply previews concrete during interviews. It has no document
upload, OCR, AI, backend, payment, persistence, real reminder, or submission capability, and it is not linked from the
main phrase-browser journey.

The next eligible step is E2 behavior research under `.ai/product-discovery`, not a broad production build. Pricing,
distribution, sensitive-document handling, and product-direction decisions remain hypotheses that require evidence and
human approval.

## FSD In The Web App

The web app now uses FSD layers under `apps/web/src`. Route files stay in `src/app`, composed UI lives in `src/widgets`, phrase domain access lives in `src/entities`, and reusable app utilities live in `src/shared`.

## FSD-Style Mobile App

The Expo mobile app mirrors the web phrase browser under `apps/mobile/src` with app, widgets, entities, and shared
layers. Mobile imports use the same FSD-style aliases through TypeScript and Babel config, while Metro watches
`packages/` for shared data and types.

## Public APIs And Aliases

Cross-layer imports use `@widgets`, `@entities`, and `@shared` aliases. Shared package internals are exposed through barrels in `packages/shared/src`.

## Root Shared Ownership

Reusable endpoint contracts, operation names, endpoint paths, request/response DTOs, API error shapes, generated or
handwritten API types, domain models, field validation rules, and pure utilities shared by web and mobile belong in
`packages/shared/src` and are exposed through public barrels. App-local `apps/web/src/shared` and
`apps/mobile/src/shared` code may adapt these exports for browser, React, Next.js, Expo, or native behavior, but should
not duplicate cross-platform contracts or helpers.

## UI Copy Ownership

User-facing UI copy is centralized in `apps/web/src/shared/core/i18n/translations/*.json` and accessed through the
`@shared/core/i18n` public API. Mobile UI copy is centralized under
`apps/mobile/src/shared/core/i18n/translations/*.json` and accessed through the mobile `@shared/core/i18n` public API.
Phrase pack domain content remains in `packages/data` rather than UI localization files.

## next-intl For Interface Localization

The web app uses `next-intl` for request-scoped interface localization. `apps/web/next.config.mjs` wires the plugin to
`apps/web/src/shared/core/i18n/request.ts`, which reads a `locale` cookie and loads local `uk` or `en` messages. Routes
remain prefix-free for the MVP; the toolbar updates the cookie and reloads the current route.

## Platform Actions

The web app uses guarded browser helper facades for Web Speech and Clipboard APIs. The mobile app uses Expo-native
`expo-speech` and `expo-clipboard` wrappers in `apps/mobile/src/shared/lib/native` for the same phrase card actions.

## Yarn 4 Tooling And Test Automation

Polite uses Yarn 4 with `nodeLinker: node-modules` as the package-manager baseline. ADR-009 supersedes ADR-001 for the
previous npm workspace tooling direction while preserving the monorepo shape. Web/shared tests use Vitest, Expo/RN tests
use Jest with `jest-expo`, web E2E uses Playwright, and native mobile E2E uses Maestro with EAS Workflow definitions.
Vitest and Jest enforce 100% covered-source thresholds; E2E remains pass/fail journey coverage.

## GitHub Actions, Vercel, And Release Branches

Polite uses GitHub Actions as the CI/CD orchestrator. Root CI runs Yarn install, lint, typecheck, coverage, build, format
check, and web E2E. Vercel preview deploys run from `release/a.b.c.d` branches, production deploys run from `main`, and
the web Vercel project disables automatic Git deploys so Actions owns deployment. Release automation stores the release
version only in `version.json` and creates `release/a.b.c.d` branches.

This describes the intended architecture, not a verified production gate. Read-only inspection on 2026-08-19 found
`main` and the GitHub Production environment unprotected, while the production workflow triggered on every push to
`main`. The latest observed production run (`27108973173`) failed during Vercel project-settings retrieval. Production
CD is policy-blocked and unverified until a human-approved infrastructure change enforces review/checks and a deployment
is successfully verified; current GitHub settings do not technically prevent an unsafe push-triggered attempt.

## Manual AI Code Review

AI code review is a manual PR gate using the repo-tracked `.codex/skills/code-review` skill and PR checklist. CI does
not call an AI API; adding automated AI review requires new billing, secrets, security/privacy, and approval review.

## Fresh Dependency Baseline

Direct dependencies track latest stable releases where the surrounding ecosystem supports them. The current baseline is
Node.js 22.22.1+ and Yarn 4.12.0+ so Next.js 16, Expo SDK 56, React Native 0.85, the latest ESLint 9 compatible line,
Tailwind CSS 4, and TypeScript 6 can be used without downgrading to older toolchains. ESLint 10 is held
until the Next.js React lint plugin stack supports its rule context API. Transitive audit fixes must not force major
downgrades of Next.js or Expo.

## Strict Monorepo JS/TS Tooling

JS/TS linting is enforced from the repo root with `eslint.config.mjs` rather than app-local lint commands. The strict
baseline covers FSD layer boundaries, public API import depth, import ordering, kebab-case filenames, unused imports,
promise safety, TypeScript safety, and naming rules across `apps/web`, `apps/mobile`, and `packages/shared`. Prettier
stays separate from ESLint and is checked with `yarn format:check`.

## Future Python API Backend

Polite stays a mixed-language monorepo. Future backend work is expected to add `apps/api` as a Python FastAPI/Pydantic
service, with OpenAPI as the contract boundary for web and mobile clients. The current JS/TS tooling must not assume a
Node.js backend app.

## React 19 Component Typing

Reusable components are const arrow functions checked with `satisfies React.FC`. Their concrete return type stays `React.ReactElement` to remain compatible with Next.js 15 generated route checks.

## AI SDLC Managed Team Operating Model

Non-trivial AI-assisted work now uses `.ai/ai-sdlc` as the project operating model. `AGENTS.md` points future agents to
check the coverage matrix, right-size the workflow, simulate the needed fullstack roles, use the required artifacts and
templates, pass relevant quality gates, and require human approval for production, sensitive data, auth, payments,
security exceptions, and major architecture decisions.

New product, segment, pricing, and monetization work also uses `.ai/ai-sdlc/discovery-validation.md`: E0-E4 evidence,
recent behavior and alternatives, distribution access, willingness-to-pay, disconfirming evidence, and predeclared
pass/ambiguous/fail experiment thresholds constrain substantial implementation. Decisions use
`Continue`/`Revise`/`Pause`/`Stop`. Templates are scaffolding, not evidence that a gate passed.

## AI Fullstack Team Completeness

Polite verifies managed fullstack team completeness through `.ai/ai-sdlc/completeness-audit.md`. A team is considered
complete only when every important lifecycle responsibility has an owner, input, output, quality gate, and operational
evidence. The current verdict is a documented baseline with critical operational gaps, including unvalidated paid-product
demand, unprotected/unverified production delivery, missing mobile release operations, and incomplete content and
linguistic governance.

## AI Pull Request Lifecycle

Pull request lifecycle is an explicit AI SDLC responsibility owned by the AI PR Owner and AI PR Reviewer when the user
authorizes those external actions for the current task. A local-ready result can become PR-ready without being pushed;
PR creation/update, review, merge, publish, and deploy remain distinct evidence states. When authorized, severity-ranked
findings must be resolved, approved, or recorded as residual risk before merge readiness.

## ADR Operating Policy And Decision Records

Architecture decisions are governed by `.ai/ai-sdlc/adr.md` and stored in `.ai/ai-sdlc/adr/`. Accepted ADRs are the
authoritative decision memory for architecture, platform, AI, security, production, and governance choices; the project
map summarizes only navigation-relevant decisions.

ADR-004 remains the active decision for Project Cartographer. ADR-011 is Proposed and non-governing: it specifies a
12-task A/B pilot for local, code-only Graphify structural navigation with token, recall, freshness, safety, and parser
acceptance criteria. It neither adopts Graphify nor replaces the curated map. A separate accepted superseding ADR would
be required after a passing pilot.

## RAG-Ready Project Knowledge Strategy

Polite uses `.ai/ai-sdlc/rag-strategy.md` as the policy for AI context retrieval, source priority, stale-context handling,
citations, indexing, prompt-injection controls, and retrieval evaluation.

## Local Project Knowledge Retrieval

Polite has local automated project-knowledge retrieval under `.ai/tools/project-knowledge` and
`.ai/project-knowledge`. Version 2 expands the allowlist to product discovery, mobile source/config, GitHub workflow
configuration, and relevant root tooling. It derives ADR authority from each record's actual `Status:`, so only Accepted
records are governing and Proposed or historical records cannot masquerade as accepted.

The search path checks index version, exact allowlisted file set, and source mtimes; stale or missing search indexes are
rebuilt only in memory for that query. Evaluation requires and tests a fresh persisted index, failing with an instruction
to run `yarn knowledge:index` otherwise. External embeddings, vector databases, product RAG, and LLM-generated answers
remain unimplemented and require a new ADR, security/privacy review, evals, rollback, and human approval.

## Branch-Per-Task Workflow

Every new task starts on a new dedicated branch. Project work branches should use the `polite/` prefix by default, for
example `polite/ai-sdlc-fullstack-team`, and start from `main` unless the user requests another base or the task depends
on unmerged current branch context. Existing branches are reused only for clear continuations, fixes, or follow-ups for
the same task or PR. If the task boundary is unclear, ask before branching, committing, or pushing. Git worktrees should
not be created unless the user explicitly asks for a worktree.

## Commit Message Drafting Skill

Commit messages should always be drafted through the global `draft-commit-message` skill. The workflow must inspect git
state, classify in-scope and out-of-scope changes, and produce a Conventional Commit message that follows project rules.

## External Action Authority

Local completion does not authorize commit, push, pull-request creation/update, merge, publish, or deploy. Each external
action must be explicitly authorized for the current task. Handoffs report the truthful delivery state: local-ready,
PR-ready, merge-ready, or released.
