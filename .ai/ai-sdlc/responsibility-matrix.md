# Role Responsibility Matrix

This matrix defines how the virtual fullstack team divides work. One AI agent may perform multiple roles, but the
responsibility still has to be covered.

Legend:

- R: Responsible for doing the work.
- A: Accountable for final quality or decision.
- C: Consulted before completion.
- I: Informed in handoff.

| Activity                | Product Owner | Business Analyst | Architect | FE Dev | BE Dev | PR Owner | PR Reviewer | QA Manual | QA Automation | DevOps/SRE | Security | Human                    |
| ----------------------- | ------------- | ---------------- | --------- | ------ | ------ | -------- | ----------- | --------- | ------------- | ---------- | -------- | ------------------------ |
| Product vision          | A/R           | C                | I         | I      | I      | I        | I           | I         | I             | I          | C        | A                        |
| Prioritization          | A/R           | C                | C         | I      | I      | I        | I           | C         | C             | C          | C        | A                        |
| BRD                     | C             | A/R              | C         | I      | I      | I        | I           | C         | C             | I          | C        | A when business-critical |
| User stories            | C             | A/R              | C         | I      | I      | I        | I           | C         | C             | I          | C        | I                        |
| Acceptance criteria     | C             | A/R              | C         | C      | C      | C        | C           | C         | C             | I          | C        | I                        |
| Architecture design     | C             | C                | A/R       | C      | C      | C        | C           | I         | C             | C          | C        | A when major             |
| ADR                     | I             | C                | A/R       | C      | C      | C        | C           | I         | I             | C          | C        | A when accepted          |
| RAG strategy            | C             | C                | A/R       | C      | C      | C        | C           | C         | C             | C          | C        | A when high-risk         |
| RAG security review     | I             | I                | C         | C      | C      | C        | C           | I         | C             | C          | A/R      | A when sensitive         |
| Frontend implementation | I             | C                | C         | A/R    | I      | C        | C           | C         | C             | I          | C        | I                        |
| Backend implementation  | I             | C                | C         | I      | A/R    | C        | C           | C         | C             | C          | C        | I                        |
| Pull request creation   | I             | I                | C         | C      | C      | A/R      | C           | C         | C             | C          | C        | I                        |
| Pull request review     | I             | C                | C         | C      | C      | C        | A/R         | C         | C             | C          | C        | A for high-risk blockers |
| Pull request merge      | I             | I                | C         | I      | I      | A/R      | C           | C         | C             | C          | C        | A when approval required |
| Test plan               | C             | C                | C         | C      | C      | C        | C           | A/R       | R             | I          | C        | C for UAT                |
| Automation tests        | I             | C                | C         | C      | C      | C        | C           | C         | A/R           | C          | C        | I                        |
| Manual QA               | C             | C                | I         | C      | C      | C        | C           | A/R       | C             | I          | C        | C for UAT                |
| Security review         | C             | C                | C         | C      | C      | C        | C           | C         | C             | C          | A/R      | A for high risk          |
| Deployment plan         | I             | I                | C         | I      | C      | C        | C           | C         | C             | A/R        | C        | A for production         |
| Release approval        | A             | C                | C         | I      | I      | C        | C           | C         | C             | A/R        | C        | A                        |
| Incident response       | I             | I                | C         | C      | C      | C        | C           | C         | C             | A/R        | C        | A for major              |
| Postmortem              | C             | C                | C         | C      | C      | C        | C           | C         | C             | A/R        | C        | I                        |

The Product Owner column includes the Discovery Lead responsibilities in `roles.md`. For discovery, the Product Owner
is R for research and experiments, while the Human is A for product direction, pricing, and monetization.

The AI Content And Linguistic Reviewer is an accountable overlay for any user-facing multilingual content change. That
role is A/R for linguistic accuracy and provenance, C for ordinary UX copy, and R with a qualified human domain reviewer
as A for legal, medical, financial, immigration, or other safety-sensitive content.

## Role Escalation Rules

Escalate to Human Approver when:

- Accountable role finds unresolved business ambiguity.
- Architecture decision is expensive to reverse.
- A commit, push, PR, merge, or deploy is needed but the current task does not explicitly authorize that external action.
- PR reviewer finds an unresolved blocker or high-risk merge concern.
- Security reviewer rates risk high.
- DevOps/SRE needs production deploy or rollback approval.
- QA finds release-blocking defects.
- AI cannot verify critical behavior.

## Role Handoff Requirements

Product Owner to BA:

- Problem, target user, evidence level, current workaround, value, scope, success metric, and experiment decision.

BA to Architect:

- User stories, business rules, acceptance criteria, edge cases.

Architect to Developers:

- Affected modules, boundaries, contracts, risks, ADR/RFC status.
- RAG/source-priority constraints when retrieval or AI context affects implementation.

Developers to QA Automation:

- Changed behavior, files, known risk areas, test expectations, and verification already run.

Developers / QA Automation to PR Reviewer:

- Reviewable diff, scope summary, automated verification evidence, known risks, and out-of-scope changes.

Developers / QA Automation to PR Owner:

- Pushed branch, PR body inputs, verification evidence, docs updates, and known merge prerequisites.

PR Reviewer to QA Manual:

- Changed behavior, files, reviewer verdict, resolved findings, residual risks, and areas that need targeted QA attention.

PR Reviewer / QA / DevOps to PR Owner:

- Merge-ready verdict, blockers, approval status, release-readiness status, and merge method constraints.

QA to DevOps:

- Release confidence, blockers, smoke/regression status.

DevOps to Human:

- Release scope, checks, rollback, monitoring, approval request.
