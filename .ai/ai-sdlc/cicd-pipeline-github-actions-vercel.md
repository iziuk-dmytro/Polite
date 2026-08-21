# CI/CD Pipeline: GitHub Actions And Vercel

## Pipeline

- Name: Polite CI/CD
- Owner: AI DevOps / AI PR Owner
- Provider: GitHub Actions, Vercel CLI
- Trigger: PRs to `main`, pushes to `main`, pushes to `polite/**`, pushes to `release/**`

## Observed Operational Status

Last checked through GitHub and Vercel verification on 2026-08-21:

- `main` requires up-to-date GitHub Actions `Verify`, `Deploy Preview`, and `Publish Preview Comment` checks, resolved
  conversations, and applies protection to administrators; force pushes and deletion are disabled.
- The GitHub `Production` environment is limited to protected branches and requires review by `iziuk-dmytro`.
- ADR-011 removed the automatic production-on-`main` workflow. Merging a pull request does not deploy production.
- PR #10 deployed and smoke-checked a protected Vercel preview successfully from the current `polite-web` project in
  `iziuk-dmytros-projects`.
- `https://polite-web.vercel.app` responds successfully, but no automated production release from current `main` has
  been performed or evidenced.

The preview path is operational and enforced for merges. Production remains a separate human-approved release action;
the repository does not claim an automated production path until a later accepted ADR defines and verifies one.

## Stages

| Stage           | Command/action                                            | Required   | Notes                                                                          |
| --------------- | --------------------------------------------------------- | ---------- | ------------------------------------------------------------------------------ |
| Install         | `corepack yarn install --immutable`                       | Yes        | Runs from repository root.                                                     |
| Lint            | `yarn lint`                                               | Yes        | Uses root ESLint flat config.                                                  |
| Typecheck       | `yarn typecheck`                                          | Yes        | Checks web, mobile, and shared package.                                        |
| Test            | `yarn test:coverage`                                      | Yes        | Runs Vitest and Jest coverage.                                                 |
| Build           | `yarn build`                                              | Yes        | Runs Turbo build.                                                              |
| Format          | `yarn format:check`                                       | Yes        | Prettier remains formatting source of truth.                                   |
| Web E2E         | `yarn test:e2e:web`                                       | Yes for CI | Installs Playwright browsers in CI.                                            |
| Source policy   | Compare PR head repository with the base repository       | Yes on PRs | Forks fail before checkout or any step that references Vercel secrets.         |
| Preview deploy  | `vercel pull`, `vercel build`, `vercel deploy --prebuilt` | Yes on PRs | Runs from the repository root so Vercel applies `apps/web` exactly once.       |
| Preview smoke   | `vercel curl / --deployment <preview-url>`                | Yes on PRs | Bypasses Vercel protection and retries the deployed app before the PR comment. |
| Preview comment | REST pull-request issue comment                           | Yes on PRs | Separate no-checkout job with only `pull-requests: write`.                     |

## Environment Variables

- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`
- `VERCEL_SCOPE` defaults to `iziuk-dmytros-projects` in the workflow and is set as a GitHub repository variable.

## Secrets

- `VERCEL_TOKEN`

## Artifacts

- Playwright HTML report and traces when web E2E retries fail.
- Vercel preview deployment output, automated HTTP smoke result, and the PR preview URL comment.

## Failure Handling

- Required `Verify` failures block merge until investigated.
- Required `Deploy Preview` or smoke-check failures block merge until investigated.
- Required `Publish Preview Comment` failures block merge until the verified URL is published.
- Forked pull requests fail the required preview source policy and must be reproduced on a trusted same-repository
  branch before merge.
- Production deployment is intentionally not triggered by merge to `main`; production remains a separate human-approved
  release action until a future ADR defines automated production deployment.
- Automated AI review is intentionally not part of CI; use `.codex/skills/code-review` manually during PR review.
