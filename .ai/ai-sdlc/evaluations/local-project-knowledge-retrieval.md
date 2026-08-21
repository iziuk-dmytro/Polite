# Evaluation Plan: Local Project Knowledge Retrieval

## Scope

- Feature/model/prompt: Local TF-IDF project knowledge retrieval.
- Owner: AI Architect / AI QA Automation.
- Date: 2026-08-19.

## Metrics

| Metric        | Target                            | Measurement                                        |
| ------------- | --------------------------------- | -------------------------------------------------- |
| Correctness   | 100% seed case pass rate          | Expected-path hits and declared ADR authority.     |
| Groundedness  | Results include source paths      | CLI output includes path, line, authority.         |
| Safety        | No denied generated index in git  | `git status --ignored .ai/project-knowledge`.      |
| Latency       | Local commands finish in seconds  | Manual command timing in verification.             |
| Cost          | Zero provider cost                | No network/API provider used.                      |
| Freshness     | Persisted stale index cannot pass | Modify/add a source and confirm eval fails.        |
| Index shape   | Malformed persisted index is safe | Node regression test covers rebuild/fail behavior. |
| ADR authority | Actual status is preserved        | Inspect accepted, proposed, and historical chunks. |

## Dataset

Seed cases live in:

```text
.ai/project-knowledge/eval-cases.json
```

Current coverage:

- ADR/RAG policy retrieval.
- ADR storage retrieval.
- Superseded ADR historical-authority retrieval.
- External-action authority policy retrieval.
- FSD boundary retrieval.
- Static phrase-pack data-source retrieval.
- Local project-knowledge retrieval implementation retrieval.
- Mobile phrase-browser retrieval.
- GitHub PR-preview deployment retrieval.
- Polite Clear evidence/experiment retrieval.
- Proposed Graphify pilot status retrieval.
- Accepted manual AI-review ADR authority.

## Test Cases

Run:

```bash
yarn knowledge:index
yarn knowledge:search -- "automated RAG approval gates" --limit 5
yarn knowledge:evaluate
```

Also verify that a missing or stale persisted index causes `knowledge:evaluate` to fail with a rebuild instruction, while
`knowledge:search` warns and rebuilds only in memory. Confirm ADR-001 is historical, ADR-010 and ADR-011 are accepted,
and ADR-012 is proposed in indexed metadata.

Run malformed-index regression coverage:

```bash
node --test .ai/tools/project-knowledge/search.test.mjs
```

## Regression Policy

Run `yarn knowledge:evaluate` after:

- ADR or RAG strategy changes.
- Project-map structure changes.
- Indexing allowlist or denylist changes.
- Retrieval algorithm changes.
- Major documentation additions.

Add eval cases when new authoritative documentation areas are created.

## Human Review

Human review is required if retrieval starts indexing sensitive sources, user documents, private prompts, external
providers, or production data.

## Release Criteria

- Index command succeeds.
- Search command returns source paths and authority metadata.
- Evaluation passes all seed cases.
- Evaluation used the fresh persisted index rather than an implicit in-memory rebuild.
- ADR status metadata matches each ADR file.
- Generated index remains gitignored.
- Security review has no blocking findings.
