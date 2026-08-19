# AI SDLC Coverage Matrix

This matrix maps the required virtual fullstack team documentation to concrete Polite files. If a future requirement is
not represented here, add the artifact before relying on AI to execute that work autonomously.

## Coverage Status

`Primary files` shows where a responsibility is described. `Maturity` states how far the responsibility has progressed;
file existence alone is not operational evidence.

| Area                        | Required capability                                                                                     | Primary files                                                                       | Maturity                                                                     |
| --------------------------- | ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Discovery / validation      | Market evidence, claim ledger, interviews, willingness-to-pay, distribution, experiments, kill criteria | `discovery-validation.md`, templates, `.ai/product-discovery/`                      | Level 2: applied E1 brief and unstarted E2 experiment                        |
| Product / business          | Vision, ICP, business model, roadmap, metrics, prioritization                                           | `product-business.md`, product templates                                            | Drafted baseline; monetization unvalidated                                   |
| Business analysis           | BRD, stories, use cases, acceptance criteria, flows, glossary, rules                                    | `business-analysis.md`, BA templates                                                | Template/baseline                                                            |
| Architecture                | System overview, ADRs, contracts, data model, NFRs                                                      | `architecture.md`, `adr.md`, `adr/`, architecture templates                         | Approved for current MVP architecture                                        |
| Engineering                 | Current stack, boundaries, coding rules, dependency review                                              | `engineering.md`, `AGENTS.md`, `eslint.config.mjs`                                  | Level 2: project tooling exists; CI is not required on unprotected `main`    |
| AI SDLC                     | Workflow, roles, gates, risk, autonomy, approval rules                                                  | `README.md`, `workflow.md`, `roles.md`, `quality-gates.md`                          | Drafted; enforcement is partial                                              |
| Team completeness           | Owner/input/output/gate/evidence audit and red flags                                                    | `completeness-audit.md`, `responsibility-matrix.md`                                 | Drafted; prior verdict overstated evidence                                   |
| Knowledge / RAG             | Source priority, local retrieval, freshness, citations, indexing, evals                                 | `rag-strategy.md`, `.ai/project-knowledge/`, `.ai/tools/project-knowledge/`         | Level 2: implemented/evaluated locally; not required by CI or hooks          |
| Manual QA                   | Test plans, exploratory testing, regression, smoke, UAT                                                 | `qa-manual.md`, manual QA templates                                                 | Template; feature evidence not consistently recorded                         |
| Automation QA               | Unit, component, E2E, CI, coverage and flake policy                                                     | `qa-automation.md`, test configuration and suites                                   | Level 2: configured and locally exercised; CI can be bypassed on `main`      |
| DevOps / web release        | Environments, deploy, rollback, monitoring, incidents                                                   | `devops-release.md`, `cicd-pipeline-github-actions-vercel.md`, `.github/workflows/` | CI implemented; production protection and deploy are not evidenced           |
| Mobile release              | Signing, EAS production build/submit, store metadata/privacy labels, OTA and rollback                   | `apps/mobile/eas.json`, mobile release docs when created                            | Missing                                                                      |
| Security / privacy          | Threat model, PII, access, secure coding, security review                                               | `security-risk.md`, security templates                                              | Baseline/templates; instantiate per sensitive feature                        |
| Content / linguistic safety | Provenance, schema, native-speaker/domain review, safety classification, freshness                      | `roles.md`, phrase data, future content evidence                                    | Level 1: owner/rules drafted; phrase provenance and qualified review missing |
| PR lifecycle                | PR creation, independent review, merge authorization, status evidence                                   | `roles.md`, `workflow.md`, `quality-gates.md`, `governance.md`                      | Documented; external enforcement is not guaranteed                           |
| Role matrix                 | Product/discovery, BA, architecture, engineering, content, QA, release, security, human approval        | `roles.md`, `responsibility-matrix.md`                                              | Level 2: responsibilities drafted; operating evidence remains limited        |

## Operating Rule

For any non-trivial task, AI must identify which rows apply before implementation. A missing or template-only capability
may allow research or drafting, but it cannot be cited as evidence that a production gate passed.

## Maturity Levels

Level 0 - Missing:

- No artifact exists.
- AI must not proceed without creating a minimum version or asking for human direction.

Level 1 - Template:

- A template exists, but project-specific details are incomplete.
- AI may draft the missing details and ask for approval when the details affect business, security, or production.

Level 2 - Drafted:

- A Polite-specific artifact exists but has not been approved or exercised.

Level 3 - Approved:

- The accountable human or role accepted the artifact for use.

Level 4 - Enforced:

- Tooling, permissions, or a required workflow prevents bypass rather than merely asking agents to comply.

Level 5 - Evidenced:

- Recent execution records show that the capability and gate work in practice.

Every maturity claim must point to current evidence. Production, payment, auth, sensitive-data, and release work should
not rely on a control below Level 4 without explicit risk acceptance.
