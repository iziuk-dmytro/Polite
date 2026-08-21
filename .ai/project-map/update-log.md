## 2026-06-04

Changed files:

- .ai/project-map/INDEX.md
- .ai/project-map/modules.yaml
- .ai/project-map/routes.md
- .ai/project-map/data-flow.md
- .ai/project-map/decisions.md
- .ai/project-map/update-log.md

Updated map files:

- INDEX.md -> initial map
- modules.yaml -> initial module inventory
- routes.md -> initial route inventory
- data-flow.md -> initial phrase browser flow
- decisions.md -> initial architecture decisions

Notes:

- Full bootstrap because `.ai/project-map/INDEX.md` did not exist.

## 2026-06-04

Changed files:

- apps/web/src/app/page.tsx
- apps/web/src/app/layout.tsx
- apps/web/src/widgets/phrase-browser/\*\*
- apps/web/src/entities/phrase/\*\*
- apps/web/src/shared/\*\*
- packages/shared/src/\*\*
- apps/web/tsconfig.json
- apps/web/next.config.mjs
- apps/web/eslint.config.mjs
- apps/web/tailwind.config.js
- apps/web/postcss.config.mjs
- apps/web/package.json
- package.json
- turbo.json
- .gitignore

Updated map files:

- INDEX.md -> FSD architecture snapshot and lookup table
- modules.yaml -> new app/widget/entity/shared/config modules
- routes.md -> moved route files under `apps/web/src/app`
- data-flow.md -> phrase entity/widget/shared helper flow
- decisions.md -> FSD, public API, i18n, and React 19 typing decisions

Notes:

- Incremental update after adapting the MVP implementation toward `AGENTS.md` conventions.
- Verification passed with `npm run lint`, `npm run build`, and targeted Prettier check.

## 2026-06-04

Changed files:

- AGENTS.md
- .ai/ai-sdlc/\*\*
- .ai/project-map/INDEX.md
- .ai/project-map/modules.yaml
- .ai/project-map/data-flow.md
- .ai/project-map/decisions.md
- .ai/project-map/update-log.md

Updated map files:

- INDEX.md -> AI SDLC operating model lookup and main-flow note
- modules.yaml -> new ai-sdlc-operating-model entry
- data-flow.md -> AI SDLC delivery flow
- decisions.md -> managed AI fullstack team operating decision

Notes:

- Added project-level AI SDLC process, role playbooks, QA strategy, release guidance, security/risk guidance, and reusable templates.
- routes.md checked; no route changes required.

## 2026-06-04

Changed files:

- AGENTS.md
- .ai/project-map/decisions.md
- .ai/project-map/update-log.md

Updated map files:

- decisions.md -> Polite branch prefix and no-worktree convention

Notes:

- Added project convention to create normal work branches from `main` with the `polite/` prefix by default.
- Confirmed git worktrees should only be created on explicit user request.

## 2026-06-04

Changed files:

- AGENTS.md
- .ai/ai-sdlc/\*\*
- .ai/project-map/INDEX.md
- .ai/project-map/modules.yaml
- .ai/project-map/data-flow.md
- .ai/project-map/decisions.md
- .ai/project-map/update-log.md

Updated map files:

- INDEX.md -> expanded AI SDLC lookup table and main-flow coverage
- modules.yaml -> expanded ai-sdlc-operating-model key files and public API
- data-flow.md -> coverage matrix and artifact flow in AI SDLC delivery
- decisions.md -> comprehensive AI SDLC artifact and template convention

Notes:

- Expanded AI SDLC from a lightweight skeleton into a comprehensive managed fullstack team operating system.
- Added coverage matrix, product/business docs, business analysis docs, architecture docs, engineering docs, AI development policy, governance, responsibility matrix, expanded QA, DevOps, security/risk playbooks, and broad artifact templates.
- routes.md checked; no route changes required.

## 2026-06-04

Changed files:

- AGENTS.md
- .ai/ai-sdlc/governance.md
- .ai/project-map/modules.yaml
- .ai/project-map/decisions.md
- .ai/project-map/update-log.md

Updated map files:

- modules.yaml -> ai-sdlc-operating-model public API includes commit message drafting convention
- decisions.md -> commit messages use the global draft-commit-message skill

Notes:

- Added project convention to always use `draft-commit-message` before drafting commit messages or preparing commits.
- routes.md, INDEX.md, and data-flow.md checked; no updates required for this convention-only change.

## 2026-06-04

Changed files:

- AGENTS.md
- .ai/ai-sdlc/README.md
- .ai/ai-sdlc/coverage-matrix.md
- .ai/ai-sdlc/workflow.md
- .ai/ai-sdlc/architecture.md
- .ai/ai-sdlc/adr.md
- .ai/ai-sdlc/adr/\*\*
- .ai/ai-sdlc/rag-strategy.md
- .ai/ai-sdlc/ai-development-policy.md
- .ai/ai-sdlc/governance.md
- .ai/ai-sdlc/quality-gates.md
- .ai/ai-sdlc/responsibility-matrix.md
- .ai/ai-sdlc/roles.md
- .ai/ai-sdlc/security-risk.md
- .ai/ai-sdlc/templates/rag-strategy.md
- .ai/project-map/INDEX.md
- .ai/project-map/modules.yaml
- .ai/project-map/data-flow.md
- .ai/project-map/decisions.md
- .ai/project-map/update-log.md

Updated map files:

- INDEX.md -> ADR and RAG lookup entries plus AI SDLC main-flow decision retrieval
- modules.yaml -> ai-sdlc-operating-model key files and public API for ADR/RAG
- data-flow.md -> AI SDLC delivery flow includes ADR records and RAG/source-priority policy
- decisions.md -> ADR operating policy and RAG-ready project knowledge strategy

Notes:

- Added full ADR operating policy, ADR index, seven baseline accepted ADRs, RAG/project knowledge strategy, and a RAG strategy template.
- Wired ADR/RAG responsibilities into AI SDLC README, coverage, workflow, quality gates, AI policy, governance, roles, responsibility matrix, architecture, and security/risk docs.
- routes.md checked; no route changes required.

## 2026-06-04

Changed files:

- AGENTS.md
- .ai/ai-sdlc/README.md
- .ai/project-map/INDEX.md
- .ai/project-map/modules.yaml
- .ai/project-map/decisions.md
- .ai/project-map/update-log.md

Updated map files:

- INDEX.md -> known decision for automatic post-task push policy
- modules.yaml -> ai-sdlc-operating-model public API includes post-task push policy
- decisions.md -> post-task push convention

Notes:

- Added future instruction that completed and verified tasks should be committed and pushed automatically.
- If readiness, scope, verification, safety, approval, or repository state is uncertain, agents must ask before pushing.
- routes.md and data-flow.md checked; no route or data-flow changes required.

## 2026-06-04

Changed files:

- package.json
- .gitignore
- .ai/tools/project-knowledge/\*\*
- .ai/project-knowledge/README.md
- .ai/project-knowledge/eval-cases.json
- .ai/ai-sdlc/README.md
- .ai/ai-sdlc/coverage-matrix.md
- .ai/ai-sdlc/architecture.md
- .ai/ai-sdlc/rag-strategy.md
- .ai/ai-sdlc/adr.md
- .ai/ai-sdlc/adr/README.md
- .ai/ai-sdlc/adr/adr-008-local-project-knowledge-retrieval.md
- .ai/ai-sdlc/ai-features/local-project-knowledge-retrieval.md
- .ai/ai-sdlc/evaluations/local-project-knowledge-retrieval.md
- .ai/ai-sdlc/security/local-project-knowledge-retrieval-threat-model.md
- .ai/ai-sdlc/security/local-project-knowledge-retrieval-review.md
- .ai/project-map/INDEX.md
- .ai/project-map/modules.yaml
- .ai/project-map/data-flow.md
- .ai/project-map/decisions.md
- .ai/project-map/update-log.md

Updated map files:

- INDEX.md -> local project-knowledge retrieval lookup and known decision
- modules.yaml -> project-knowledge-retrieval module plus npm knowledge scripts
- data-flow.md -> local retrieval indexing/search/eval flow
- decisions.md -> local project knowledge retrieval decision

Notes:

- Implemented local project-knowledge retrieval with Node built-ins, allowlisted corpus, denylist, secret-signal scan,
  markdown/line chunking, TF-IDF vectors, cosine search, generated gitignored index, search CLI, and eval CLI.
- Added ADR-008, AI feature spec, evaluation plan, threat model, and security review.
- Verified local retrieval with `npm run knowledge:index`, `npm run knowledge:search`, and `npm run knowledge:evaluate`
  passing 6/6 seed cases.
- routes.md checked; no route changes required.

## 2026-06-04

Changed files:

- .ai/ai-sdlc/completeness-audit.md
- .ai/ai-sdlc/templates/team-completeness-audit.md
- .ai/project-knowledge/eval-cases.json
- .ai/ai-sdlc/README.md
- .ai/ai-sdlc/coverage-matrix.md
- .ai/ai-sdlc/governance.md
- .ai/project-map/INDEX.md
- .ai/project-map/modules.yaml
- .ai/project-map/decisions.md
- .ai/project-map/update-log.md

Updated map files:

- INDEX.md -> AI team completeness lookup and known decision
- modules.yaml -> ai-sdlc-operating-model key files and public API include completeness audit
- decisions.md -> fullstack team completeness verdict

Notes:

- Audited managed AI fullstack team completeness against owner/input/output/gate/evidence, RACI, artifacts, gates,
  Definition of Done, feature simulation, and red flags.
- Verdict: substantially complete operational baseline with no obvious ownerless lifecycle responsibility.
- Added reusable `team-completeness-audit.md` template for future audits.
- Added a project-knowledge retrieval eval case for the completeness audit.
- routes.md and data-flow.md checked; no route or flow changes required.

## 2026-06-04

Changed files:

- AGENTS.md
- .ai/ai-sdlc/README.md
- .ai/ai-sdlc/governance.md
- .ai/project-knowledge/eval-cases.json
- .ai/project-map/INDEX.md
- .ai/project-map/modules.yaml
- .ai/project-map/data-flow.md
- .ai/project-map/decisions.md
- .ai/project-map/update-log.md

Updated map files:

- INDEX.md -> branch-per-task known decision
- modules.yaml -> ai-sdlc-operating-model public API includes branch-per-task policy
- data-flow.md -> AI SDLC delivery flow includes dedicated task branch
- decisions.md -> branch-per-task workflow convention

Notes:

- Documented that every new task starts on a new dedicated `polite/` branch.
- Existing branches are reused only for clear continuations, fixes, or follow-ups for the same task or PR.
- If task boundaries are unclear, agents must ask before branching, committing, or pushing.
- Added a project-knowledge retrieval eval case for the task branch policy.
- routes.md checked; no route changes required.

## 2026-06-04

Changed files:

- .ai/ai-sdlc/README.md
- .ai/ai-sdlc/coverage-matrix.md
- .ai/ai-sdlc/workflow.md
- .ai/ai-sdlc/ai-development-policy.md
- .ai/ai-sdlc/engineering.md
- .ai/ai-sdlc/roles.md
- .ai/ai-sdlc/responsibility-matrix.md
- .ai/ai-sdlc/quality-gates.md
- .ai/ai-sdlc/governance.md
- .ai/ai-sdlc/completeness-audit.md
- .ai/ai-sdlc/templates/pr-checklist.md
- .ai/ai-sdlc/templates/team-completeness-audit.md
- AGENTS.md
- .ai/project-knowledge/eval-cases.json
- .ai/project-map/INDEX.md
- .ai/project-map/modules.yaml
- .ai/project-map/data-flow.md
- .ai/project-map/decisions.md
- .ai/project-map/update-log.md

Updated map files:

- INDEX.md -> PR review lookup and known decision
- modules.yaml -> ai-sdlc-operating-model public API includes PR reviewer/gate; project-knowledge-retrieval checked
- data-flow.md -> AI SDLC delivery flow includes pull request review after automated verification
- decisions.md -> pull request review role decision

Notes:

- Added AI PR Reviewer as the explicit owner for pull request/code review.
- Added Pull Request Review Stage/Gate after automated verification and before manual QA/final handoff.
- Updated RACI, PR checklist, governance, and completeness audit coverage.
- Added a project-knowledge retrieval eval case for the PR review role/gate.
- routes.md checked; no route changes required.

## 2026-06-04

Changed files:

- AGENTS.md
- .ai/ai-sdlc/README.md
- .ai/ai-sdlc/coverage-matrix.md
- .ai/ai-sdlc/workflow.md
- .ai/ai-sdlc/ai-development-policy.md
- .ai/ai-sdlc/engineering.md
- .ai/ai-sdlc/roles.md
- .ai/ai-sdlc/responsibility-matrix.md
- .ai/ai-sdlc/quality-gates.md
- .ai/ai-sdlc/governance.md
- .ai/ai-sdlc/completeness-audit.md
- .ai/ai-sdlc/templates/pr-checklist.md
- .ai/ai-sdlc/templates/team-completeness-audit.md
- .ai/project-knowledge/eval-cases.json
- .ai/project-map/INDEX.md
- .ai/project-map/modules.yaml
- .ai/project-map/data-flow.md
- .ai/project-map/decisions.md
- .ai/project-map/update-log.md

Updated map files:

- INDEX.md -> pull request lifecycle lookup and known decision
- modules.yaml -> ai-sdlc-operating-model public API includes PR owner/reviewer lifecycle gates
- data-flow.md -> AI SDLC delivery flow includes PR create, review, and merge
- decisions.md -> pull request lifecycle decision

Notes:

- Added AI PR Owner as the explicit owner for pull request creation/update and merge.
- Split pull request lifecycle into creation, review, and merge workflow stages/gates.
- Updated RACI, governance, PR checklist, completeness audit, and retrieval evals for PR create/review/merge.
- routes.md checked; no route changes required.

## 2026-06-04

Changed files:

- apps/web/next.config.mjs
- apps/web/package.json
- apps/web/src/app/layout.tsx
- apps/web/src/shared/core/i18n/\*\*
- apps/web/src/shared/ui/\*\*
- apps/web/src/widgets/phrase-browser/ui/phrase-toolbar.tsx
- package-lock.json

Updated map files:

- INDEX.md -> next-intl stack note, localization lookup, and locale-switching flow
- modules.yaml -> shared-i18n, shared-ui, web-config affected files and public API
- routes.md -> cookie-based localization routing note
- data-flow.md -> next-intl request/provider/cookie flow
- decisions.md -> next-intl interface localization decision

Notes:

- Incremental update after adding next-intl-backed Ukrainian/English interface localization.
- Verification passed with `npm run lint`, `npm run build`, and browser smoke checks on `/`.

## 2026-06-04

Changed files:

- .gitignore
- package-lock.json
- apps/mobile/\*\*
- .ai/project-map/INDEX.md
- .ai/project-map/modules.yaml
- .ai/project-map/routes.md
- .ai/project-map/data-flow.md
- .ai/project-map/decisions.md
- .ai/project-map/update-log.md

Updated map files:

- INDEX.md -> mobile app snapshot, lookup table, main flow, and known decision
- modules.yaml -> mobile app, widget, entity, i18n, UI, native helper, and config modules
- routes.md -> Expo root entry and no-navigation note
- data-flow.md -> shared phrase data feeding web and mobile plus platform action split
- decisions.md -> FSD-style mobile app, UI copy ownership, and platform actions

Notes:

- Added an Expo RN client that mirrors the current web phrase browser: pack switching, search, large text, phrase cards,
  expected replies, fallback phrase, copy, and speech actions.
- Mobile reuses `packages/data` phrase JSON and `packages/shared` phrase types; Expo Clipboard/Speech wrappers stay
  app-specific under `apps/mobile/src/shared/lib/native`.
- No ADR created; this fills the existing mobile workspace direction from ADR-001 and static data constraints from
  ADR-003 without introducing a new backend, persistence model, or production platform decision.

## 2026-06-04

Changed files:

- .nvmrc
- package.json
- package-lock.json
- apps/web/package.json
- apps/web/eslint.config.mjs
- apps/web/next-env.d.ts
- apps/web/next.config.mjs
- apps/web/postcss.config.mjs
- apps/web/src/app/styles/globals.css
- apps/web/tailwind.config.js
- apps/web/tsconfig.json
- apps/mobile/package.json
- apps/mobile/tsconfig.json
- .ai/project-map/INDEX.md
- .ai/project-map/modules.yaml
- .ai/project-map/decisions.md
- .ai/project-map/update-log.md

Updated map files:

- INDEX.md -> latest dependency stack and Node/npm baseline
- modules.yaml -> web-config includes `.nvmrc`
- decisions.md -> fresh dependency baseline convention

Notes:

- Rebased RN work onto `origin/main` after interface localization landed.
- Updated direct web, mobile, and root toolchain dependencies to current stable compatible versions and migrated Tailwind
  to the v4 PostCSS plugin/import entrypoint.
- Kept ESLint on the latest compatible 9.x line because the Next.js 16 React lint plugin stack fails under ESLint 10.
- Migrated Next 16 config for top-level typed routes, explicit Turbopack root, and generated typed-route declarations.
- Audit still reports upstream moderate advisories in Next/PostCSS and Expo/xcode/uuid where npm only proposes force
  downgrades to older major versions.

## 2026-06-04

Changed files:

- apps/mobile/src/app/app.tsx
- apps/mobile/src/shared/core/i18n/\*\*
- apps/mobile/src/widgets/phrase-browser/ui/phrase-toolbar.tsx
- apps/mobile/src/widgets/phrase-browser/ui/phrase-toolbar.styles.ts
- .ai/project-map/INDEX.md
- .ai/project-map/modules.yaml
- .ai/project-map/decisions.md
- .ai/project-map/update-log.md

Updated map files:

- INDEX.md -> mobile localization lookup, flow, and known decision
- modules.yaml -> mobile-shared-i18n provider, locale files, and public API
- decisions.md -> mobile UI copy ownership uses all local translation files

Notes:

- PR review found that mobile lacked the web app's `uk`/`en` interface localization after rebasing onto localized
  `main`.
- Added a mobile translation provider, locale model, Ukrainian translation file, corrected English copy, and language
  controls in the RN toolbar.

## 2026-06-04

Changed files:

- eslint.config.mjs
- package.json
- package-lock.json
- apps/web/package.json
- apps/mobile/package.json
- packages/shared/tsconfig.json
- .gitignore
- apps/web/.prettierrc
- apps/web/eslint.config.mjs
- `apps/web/src/**/*`
- `apps/mobile/src/**/*`
- packages/shared/src/lib/clipboard.ts
- packages/data/\*.json
- packages/shared/tokens.json

Updated map files:

- INDEX.md -> strict monorepo JS/TS tooling and future Python API posture
- modules.yaml -> web-config, mobile-config, and shared-package tooling entries
- decisions.md -> strict monorepo tooling and future FastAPI backend direction
- update-log.md -> this entry

Notes:

- Root ESLint now enforces strict FSD, import, naming, promise-safety, and TypeScript rules across web, mobile, and shared code.
- Added explicit typecheck and format check scripts; Vitest and backend skeleton remain deferred.
- routes.md and data-flow.md checked; no route or runtime data-flow changes required.

## 2026-06-04

Changed files:

- AGENTS.md
- .ai/ai-sdlc/engineering.md
- .ai/project-map/INDEX.md
- .ai/project-map/decisions.md
- .ai/project-map/modules.yaml
- .ai/project-map/update-log.md

Updated map files:

- INDEX.md -> root shared ownership known decision
- modules.yaml -> AI SDLC operating model public API includes root shared ownership policy
- decisions.md -> root shared ownership decision

Notes:

- Added a rule that future endpoint contracts, API types, models, field validations, and cross-platform utilities belong
  in `packages/shared/src`.
- Clarified that `apps/web/src/shared` and `apps/mobile/src/shared` should only adapt platform-specific UI, framework,
  browser, native, or i18n behavior rather than duplicating shared contracts or helpers.
- No ADR created; this refines the existing shared package ownership policy without adding a new service, integration, or
  production architecture decision.

## 2026-06-08

Changed files:

- package.json
- yarn.lock
- .yarnrc.yml
- .gitignore
- vitest.config.ts
- vitest.setup.ts
- playwright.config.ts
- package-lock.json
- apps/web/package.json
- apps/web/src/\*_/_.test.tsx
- apps/web/src/\*_/_.test.ts
- apps/web/src/widgets/phrase-browser/ui/phrase-browser.tsx
- apps/mobile/package.json
- apps/mobile/app.json
- apps/mobile/babel.config.js
- apps/mobile/eas.json
- apps/mobile/jest.config.js
- apps/mobile/jest.setup.ts
- apps/mobile/.eas/workflows/\*.yml
- apps/mobile/.maestro/\*.yml
- apps/mobile/src/\*_/_.test.tsx
- apps/mobile/src/\*_/_.test.ts
- apps/mobile/src/shared/ui/button/button.tsx
- apps/mobile/src/widgets/phrase-browser/\*_/_.tsx
- apps/mobile/src/widgets/phrase-browser/model/filter-phrases.ts
- packages/shared/src/lib/filter-phrases.ts
- packages/shared/src/lib/\*.test.ts
- .ai/ai-sdlc/\*_/_.md
- .ai/project-knowledge/README.md
- .ai/tools/project-knowledge/search.mjs

Updated map files:

- INDEX.md -> Yarn 4, 100% unit/component coverage, Playwright, Maestro/EAS, shared filtering
- modules.yaml -> web-config, mobile-config, shared-package, shared-browser-lib, phrase-browser widgets, AI SDLC, project-knowledge retrieval
- decisions.md -> ADR-009 package-manager and test automation decision
- data-flow.md -> Yarn project-knowledge command reference
- update-log.md -> this entry

Notes:

- Migrated npm lockfile to Yarn 4 with `nodeLinker: node-modules`.
- Extracted phrase filtering into `packages/shared/src/lib/filter-phrases.ts` for web/mobile reuse.
- Added Vitest web/shared coverage, Jest Expo/RN coverage, Playwright web E2E, and Maestro/EAS native E2E assets.
- ADR-009 supersedes the npm package-manager portion of ADR-001.

## 2026-06-08

Changed files:

- package.json
- apps/web/package.json
- yarn.lock
- .gitattributes
- .github/workflows/\*.yml
- .github/pull_request_template.md
- .husky/\*
- .codex/skills/code-review/\*
- scripts/create-release.mjs
- scripts/setup-merge-driver.mjs
- version.json
- apps/web/vercel.json
- .ai/ai-sdlc/adr/adr-010-github-actions-vercel-release-review.md
- .ai/ai-sdlc/cicd-pipeline-github-actions-vercel.md
- .ai/ai-sdlc/\*.md

Updated map files:

- INDEX.md -> CI/CD stack, lookup table, flow, and known decisions
- modules.yaml -> web-config public API, new delivery-tooling module, AI SDLC key files
- decisions.md -> GitHub Actions/Vercel release branches and manual AI review
- update-log.md -> this entry

Notes:

- Added GitHub Actions root CI, Vercel preview deploys from `release/a.b.c.d`, and production deploys from `main`.
- Added Husky hooks, Yarn lockfile merge-driver setup, release automation backed by `version.json`, and a repo-tracked
  manual `code-review` skill.
- CI intentionally does not call an AI API; review remains a free manual PR gate.

## 2026-06-08

Changed files:

- .github/workflows/vercel-preview.yml
- .github/workflows/vercel-production.yml
- .github/pull_request_template.md
- .ai/ai-sdlc/cicd-pipeline-github-actions-vercel.md
- .ai/ai-sdlc/devops-release.md
- .ai/ai-sdlc/adr/README.md
- .ai/ai-sdlc/adr/adr-010-github-actions-vercel-release-review.md
- .ai/ai-sdlc/adr/adr-011-pr-preview-vercel-deploys.md
- .ai/project-map/INDEX.md
- .ai/project-map/modules.yaml
- .ai/project-map/decisions.md
- .ai/project-map/update-log.md

Updated map files:

- INDEX.md -> CI/CD stack, lookup table, main flow, and known decision now describe PR preview deploys.
- modules.yaml -> delivery-tooling now exposes PR preview deploy with PR comments and no production workflow key file.
- decisions.md -> GitHub Actions/Vercel decision now records PR preview deployment and no automatic production deploy on merge.
- update-log.md -> this entry

Notes:

- Incremental update after replacing main-branch production deployment with pull request Vercel previews.
- ADR-011 supersedes the ADR-010 release-preview and production-on-main triggers while keeping release versioning and
  manual AI review unchanged.
- Follow-up in the same branch added explicit Vercel scope handling for GitHub Actions preview deploys with the
  `iziuks-projects` account slug.

## 2026-08-19

Changed files:

- AGENTS.md
- `.ai/ai-sdlc/{README,ai-development-policy,cicd-pipeline-github-actions-vercel,completeness-audit,coverage-matrix,devops-release,discovery-validation,governance,product-business,quality-gates,rag-strategy,responsibility-matrix,roles,workflow}.md`
- `.ai/ai-sdlc/{adr,ai-features,evaluations,security,templates}/` affected records and templates
- `.github/workflows/vercel-preview.yml`
- `.github/workflows/vercel-production.yml`
- `.ai/product-discovery/*.md`
- `.ai/project-knowledge/{README.md,eval-cases.json}`
- `.ai/tools/project-knowledge/{shared,search,evaluate}.mjs`
- `apps/web/src/app/clear/*`
- `apps/web/src/widgets/clear-demo/**/*`
- `apps/web/src/shared/core/i18n/translations/{en,uk}.json`

Updated map files:

- INDEX.md -> Polite Clear route, applied discovery, evidence gates, delivery authority, retrieval v2, proposed Graphify
  pilot, and observed production status
- modules.yaml -> web-app/shared-i18n/AI SDLC/delivery/retrieval modules plus new clear-demo and product-discovery
  modules
- routes.md -> isolated `/clear` validation route
- data-flow.md -> Polite Clear concept, evidence-gated delivery, retrieval freshness, and corrected shared/mobile facts
- decisions.md -> validation status, operational-evidence verdict, external-action authority, proposed Graphify pilot,
  retrieval v2, and PR-preview delivery policy
- update-log.md -> this entry

Notes:

- Partial incremental update based on the current branch diff and affected source only; no full-project rescan.
- Polite Clear remains E1 and `/clear` is a fictional learning prototype, not product, payment, safety, or retention
  validation.
- ADR-004 remains active. The Graphify proposal defines only a bounded A/B pilot.
- Corrected prior drift: web/mobile filtering uses `packages/shared/src/lib/filter-phrases.ts`, and mobile UI copy has
  both `en.json` and `uk.json`.
- Refreshed shared web UI route usage because `/clear` consumes the shared `Select` component.
- Aligned the active ADR-004 navigation flow, centralized `MOCK_CLEAR_NOTICE`, discovery decision vocabulary, and
  evidence-maturity summaries with the verified implementation and governance rules.
- Added persisted-index shape validation regression coverage to the retrieval module map.
- Added `/clear` to delivery-tooling route coverage because the root CI/build and Vercel workflow include that route.
- Updated lint-staged to skip warning noise for intentionally ESLint-ignored JavaScript files, allowing retrieval-tool
  changes to pass the commit hook without bypassing verification.
- Vercel keeps `apps/web` as the project Root Directory, so Actions runs Vercel CLI from the repository root to avoid
  resolving `apps/web/apps/web`.
- Preview deployment evidence is published only after `vercel curl` bypasses Vercel Authentication and the deployed
  application returns a successful HTTP response.

## 2026-08-21

Changed files:

- `.github/workflows/vercel-preview.yml`
- `.github/workflows/vercel-production.yml`
- `.github/pull_request_template.md`
- `.codex/skills/code-review/references/polite-review-rules.md`
- `.ai/ai-sdlc/{adr.md,completeness-audit.md,coverage-matrix.md,cicd-pipeline-github-actions-vercel.md,devops-release.md}`
- `.ai/ai-sdlc/adr/{README.md,adr-010-github-actions-vercel-release-review.md,adr-011-pr-preview-vercel-deploys.md,adr-012-pilot-graphify-code-navigation.md}`
- `.ai/ai-sdlc/evaluations/local-project-knowledge-retrieval.md`
- `.ai/project-knowledge/{eval-cases.json,index.json}`
- `.ai/project-map/{INDEX.md,modules.yaml,data-flow.md,decisions.md,update-log.md}`

Updated map files:

- INDEX.md -> current protected PR-preview delivery and ADR numbering
- modules.yaml -> required preview check, deleted production workflow, accepted ADR-011, and proposed ADR-012
- data-flow.md -> enforced merge checks and separate human-approved production action
- decisions.md -> verified branch/environment controls and current release boundary
- update-log.md -> this entry

Notes:

- Merged the accepted PR-preview deployment decision from `main` without rewriting the startup branch history.
- Renumbered the non-governing Graphify proposal to ADR-012; ADR-004 remains active.
- Kept ADR-010 accepted for release versioning and manual AI review while ADR-011 amends only deployment triggers.
- Protected `main` now requires up-to-date `Verify`, `Deploy Preview`, and `Publish Preview Comment` checks plus
  resolved conversations.
- Both required check contexts are bound to the GitHub Actions app rather than matching by name alone.
- The `Production` environment requires review and protected branches; no repository workflow deploys production
  automatically.
- Updated the Vercel scope fallback for the transferred `iziuk-dmytros-projects` account and removed an unused workflow
  permission.
- Made the required preview job fail forked PRs before checkout or Vercel secret references, so a skipped job cannot
  satisfy the merge gate.
- Aligned the repo-local manual review checklist with ADR-011.
- Isolated PR-comment publication in a no-checkout job with only `pull-requests: write`; the deploy job keeps
  `contents: read` and Vercel secrets remain step-scoped.
