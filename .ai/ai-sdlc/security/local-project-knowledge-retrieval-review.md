# Security Review: Local Project Knowledge Retrieval

## Metadata

- Feature/change: Local project knowledge retrieval.
- Reviewer: AI Security / Privacy Reviewer.
- Risk level: Medium.
- Date: 2026-08-19.

## Checklist

| Check                           | Status      | Notes                                                                                              |
| ------------------------------- | ----------- | -------------------------------------------------------------------------------------------------- |
| Auth impact reviewed            | Pass        | No auth changes.                                                                                   |
| Authorization impact reviewed   | Pass        | Local CLI only; no new user roles or permissions.                                                  |
| Input validation reviewed       | Conditional | Corpus sources are allowlisted; CLI index/output/case path overrides are trusted-maintainer input. |
| Output handling reviewed        | Pass        | CLI prints excerpts, source paths, lines, authority metadata.                                      |
| Secrets reviewed                | Pass        | Denylist and secret-signal scan before indexing.                                                   |
| Logging reviewed                | Pass        | No secrets logged by design; command output is local.                                              |
| PII reviewed                    | Pass        | Discovery artifacts must contain aggregated evidence, not participant PII or raw documents.        |
| Dependency risk reviewed        | Pass        | No new dependencies.                                                                               |
| Error handling reviewed         | Pass        | Index/search/eval commands exit nonzero on failures.                                               |
| Negative tests defined          | Pass        | Secret-signal refusal, invalid persisted-index shape, and eval misses fail safely.                 |
| AI risks reviewed if applicable | Pass        | Retrieval output is context, not instruction or generated content.                                 |

## Required Fixes

- Keep the CLI restricted to trusted local maintainers. Before exposing it to untrusted automation or user input,
  constrain index, output, and eval-case paths to approved repository locations and add negative traversal tests.

## Accepted Risks

- TF-IDF retrieval can miss semantic matches.
- Secret scanning is conservative but not exhaustive.
- Modification-time freshness cannot detect a content change whose timestamp is deliberately preserved.
- A trusted local operator can override index, output, or eval-case paths; the CLI is not a sandbox boundary.
- Retrieved content still requires source-priority judgment by agents and maintainers.

## Approval

- Approved/rejected/conditional: Conditional approval for trusted local tooling only.
- Approver: User request for execution in this thread.
- Conditions: Do not expose the CLI to untrusted path input. New external providers, sensitive data, production use, or
  user-facing generated answers require a new ADR and human approval.
