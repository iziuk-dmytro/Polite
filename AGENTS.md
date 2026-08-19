# Polite Repository Instructions

## Current Stack

- Yarn 4 monorepo with Turbo.
- Web: Next.js 16, React 19, TypeScript strict mode, Tailwind CSS 4, and `next-intl`.
- Mobile: Expo SDK 56, React Native 0.85, and TypeScript strict mode.
- Shared domain types and pure helpers: `packages/shared`.
- Static phrase content: `packages/data`.
- Tests: Vitest, Jest/Expo, Playwright, and Maestro.

Do not assume a dependency exists because an instruction mentions it. Verify `package.json`, code, and configuration.

## Context And Navigation

Until ADR-004 is superseded, start with its required Project Cartographer workflow:

1. Invoke the global `project-cartographer` skill.
2. Read `.ai/project-map/INDEX.md` and `.ai/project-map/modules.yaml` as required by ADR-004.
3. Use their relevant entries to navigate to the affected Polite modules.
4. Use `yarn knowledge:search -- "<question>"` for cross-document policy or decision retrieval.
5. Read relevant accepted ADRs from `.ai/ai-sdlc/adr/README.md` and then verify behavior in source/configuration.

The project map is a navigation aid, not authority. Mark or fix stale entries when source/configuration disagrees with
the map. ADR-004 remains active during the Graphify evaluation. The installed global skill currently describes ClubAxis;
treat its non-Polite paths or assumptions as a documented conflict, never apply them to Polite, and report the mismatch.
This safeguard does not waive ADR-004's required invocation, map reads, or incremental update workflow.

After implementation, inspect `git diff --name-only` and `git status --short`, then check all five map files. Update only
affected sections of `modules.yaml`, `INDEX.md`, `routes.md`, `data-flow.md`, and `decisions.md`. Append
`.ai/project-map/update-log.md` last.

Graphify is under evaluation only. Do not install it into the project or replace ADR-004 until a proposed superseding
ADR is accepted by the human approver.

## AI SDLC

Use `.ai/ai-sdlc/README.md` for non-trivial product, engineering, QA, security, DevOps, or release work.

- Small, low-risk changes may use the lightweight path.
- New products, segments, pricing, monetization, or major roadmap items must use
  `.ai/ai-sdlc/discovery-validation.md` before build work.
- Market research is evidence for a hypothesis, not proof of demand. Direct user behavior and a payment/pilot signal are
  required before calling a new product idea validated.
- Use `.ai/ai-sdlc/coverage-matrix.md`, `workflow.md`, `quality-gates.md`, and relevant role playbooks to right-size the
  work.
- Create an ADR when `.ai/ai-sdlc/adr.md` triggers. Only Accepted ADRs constrain implementation.
- Require human approval for product strategy, pricing, sensitive data, auth, payments, major architecture,
  production infrastructure, security exceptions, and production deployment.

## External Actions And Delivery States

Keep these states separate:

1. Local-ready: scoped changes and proportional verification are complete.
2. PR-ready: branch, commit, push, and PR content are prepared.
3. Merge-ready: review, checks, QA, approvals, and release evidence pass.
4. Released: an explicitly authorized merge/deploy completed and was verified.

Do not commit, push, create/update a PR, merge, publish, or deploy unless the user explicitly authorized that external
action in the current task. Never infer production approval from approval to edit code. Current production protection
must be verified in GitHub/Vercel before any release; documentation alone is not enforcement.

For a new implementation task, use a dedicated branch from the current authoritative `main` with the `polite/` prefix.
Preserve unrelated and user-owned changes. Do not create worktrees unless requested.

Before preparing a commit, use the global `draft-commit-message` skill. Commit messages use Conventional Commits without
a scope, a summary of at most 50 characters, and an optional concise body with lines at most 100 characters.

## Architecture

Both apps use Feature-Sliced Design aliases and public APIs.

| Layer      | May import from                            |
| ---------- | ------------------------------------------ |
| `app`      | pages, widgets, features, entities, shared |
| `pages`    | widgets, features, entities, shared        |
| `widgets`  | features, entities, shared                 |
| `features` | entities, shared                           |
| `entities` | shared                                     |
| `shared`   | shared only                                |

- Import sliced layers from the slice root, for example `@widgets/phrase-browser`.
- Import shared code through a segment public API, for example `@shared/ui`.
- Do not bypass `index.ts`, cross-import sibling slices, or import a higher layer.
- Reusable API contracts, domain models, validation, and pure cross-platform helpers belong in `packages/shared/src`.
- `apps/web/src/shared` and `apps/mobile/src/shared` contain platform-specific UI, localization, and runtime adapters.
- Preserve 64-bit identifiers as strings.

## Implementation Rules

- TypeScript is strict. Do not add `any`; validate `unknown` values at boundaries.
- Follow the root `eslint.config.mjs` and `.prettierrc`; do not duplicate their complete rule lists here.
- Use kebab-case filenames and public barrels.
- Keep user-facing UI copy in the platform's `src/shared/core/i18n/translations/{uk,en}.json` files.
- Keep web styling in the existing Tailwind/shared UI approach and mobile styling in React Native `StyleSheet` sidecars.
  MUI is not part of the current stack.
- Keep cross-platform logic out of platform components.
- Centralize mock data; if it stands in for future API/store data, prefix it with `MOCK_` and attach one ticketed TODO at
  the source.
- Add dependencies only after checking whether the current stack can solve the problem and documenting material
  security, size, maintenance, and licensing impact.
- Do not revert unrelated changes.

## Verification

Use the narrowest checks that cover the change, then broaden for cross-cutting or release work:

```bash
corepack yarn install --immutable
yarn lint
yarn typecheck
yarn test:coverage
yarn build
yarn format:check
```

Add web E2E (`yarn test:e2e:web`) or mobile E2E (`yarn test:e2e:mobile`) when the affected user journey requires it.
Report commands that were skipped, why they were skipped, and residual risk.
