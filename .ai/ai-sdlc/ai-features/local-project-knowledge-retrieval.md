# AI Feature Specification: Local Project Knowledge Retrieval

## Metadata

- Feature: Local project knowledge retrieval.
- Owner: AI Architect.
- Model/provider: Local TF-IDF vectors with cosine similarity; no external AI provider.
- Risk level: Medium.
- Human approval required: Covered by user request on 2026-06-04 for local non-production retrieval.

## Use Case

AI agents and maintainers need a repeatable way to retrieve relevant project context from Polite documentation, ADRs,
project-map files, source files, package config, and phrase data before answering or implementing.

## User Value

- Faster task orientation.
- More consistent source grounding.
- Easier ADR and policy discovery.
- Lower chance of stale or hallucinated context.
- Evaluation baseline for future RAG changes.

## Data Sources

- `AGENTS.md`.
- `.ai/ai-sdlc/**/*.md`.
- `.ai/project-map/**/*.md`.
- `.ai/project-map/modules.yaml`.
- `.ai/project-knowledge/README.md`.
- `.ai/project-knowledge/eval-cases.json`.
- `.ai/product-discovery/**/*.md`.
- Relevant root, GitHub Actions, and app package/config files.
- `apps/mobile` source, localization, tests, and runtime/release configuration.
- `apps/web/src`.
- `packages/shared/src`.
- `packages/data`.

## Privacy Classification

- Current indexed corpus: internal project documentation, source, config, and static phrase data.
- Sensitive data: not expected.
- Generated index: local derived artifact, gitignored.

## Prompt Or Retrieval Strategy

The retrieval strategy is local and deterministic:

- Allowlist approved corpus paths.
- Deny secrets, environment files, dependency/cache/build output, generated indexes, lockfiles, keys, certificates, and logs.
- Scan file content for strong secret-like signals before indexing.
- Chunk markdown by headings and other files by line ranges.
- Store source metadata and authority levels.
- Derive ADR authority from each record's actual `Status:` rather than its filename.
- Build local TF-IDF vectors.
- Rank query matches by cosine similarity.
- Before reuse, validate index shape and finite weights, version, exact corpus file set, timestamp sanity, and whether any
  source is newer than `generatedAt`.

No generation prompt is used. Search results are context for an AI or human, not authoritative answers by themselves.

## Evaluation

- Eval dataset: `.ai/project-knowledge/eval-cases.json`.
- Quality metrics: expected-path recall in top 8 results plus declared authority-level checks for ADR-status cases.
- Safety tests: secret-like content refusal during index build; malformed persisted-index fail/rebuild behavior; generated
  index ignored by git.
- Regression evals: `yarn knowledge:evaluate`.
- Persisted-index rule: evaluation fails if the generated index is missing or stale; it cannot silently evaluate a fresh
  in-memory substitute.

## Failure Modes

- Retrieval misses relevant sources because TF-IDF is lexical.
- Search returns generic templates above more specific policy docs.
- Source content could change without a detectable timestamp change; important decisions still require source review.
- Secret scanner can produce false positives or miss unknown secret formats.
- Users may treat retrieval output as final truth instead of context.

## Human Fallback

Humans and AI agents can still read source files directly with the project-map workflow. Accepted ADRs, `AGENTS.md`, and
source files remain higher authority than search results.

## Cost And Latency Limits

- Provider cost: zero.
- Network calls: none.
- Expected latency: index/search should run locally within seconds for current repository size.

## Monitoring

- Local command output reports file and chunk counts.
- Evaluation reports pass/fail case status.
- Search warns and rebuilds in memory when the persisted index is stale; evaluation requires a fresh persisted index.
- Generated index metadata includes generation timestamp, corpus file list, version, and retrieval model.

## Rollback Or Disable Path

Remove Yarn knowledge scripts, `.ai/tools/project-knowledge`, `.ai/project-knowledge`, and the generated index.

## Approval

- Approver: User request in this thread.
- Status: Accepted for local repository tooling.
