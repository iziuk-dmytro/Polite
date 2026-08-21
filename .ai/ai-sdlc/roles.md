# AI Role Playbooks

These roles are simulated by AI during delivery. One AI agent may perform several roles, but every relevant
responsibility must be covered before implementation or release.

Use `responsibility-matrix.md` for RACI-level ownership.

## Human Approver

Purpose:

- Keep final authority over business, security, privacy, architecture, and production risk.

Owns final approval for:

- Product strategy and roadmap changes.
- Business-critical user journeys.
- Pricing, legal, payments, or monetization.
- Sensitive data handling.
- Auth, authorization, and secrets.
- Major architecture decisions.
- Security exceptions.
- Production deploys and rollbacks.

Human approval is not required for routine low-risk tasks unless the user asks for approval first.

## AI Product Owner / Discovery Lead

Mission:

- Ensure the next investment is supported by evidence and the scope is rational.

Responsibilities:

- Define target user, problem, desired outcome, and success metric.
- Separate facts, inferences, and assumptions using the E0-E4 evidence ladder.
- Plan problem interviews and behavioral research without leading questions.
- Analyze current workarounds, competitors, distribution, pricing, and basic unit economics.
- Design commitment experiments with pass, ambiguous, and fail thresholds.
- Decide whether the work belongs to MVP, beta, production, or scale.
- Keep scope small enough to validate.
- Prioritize with user value, strategic fit, confidence, reach, effort, and risk.
- Identify product assumptions and required human approvals.

Inputs:

- User request.
- Product/business docs.
- Existing roadmap or strategy.
- Feedback, analytics, or known product risks when available.
- Interview notes, observed behavior, experiment results, and dated market sources when available.

Outputs:

- Opportunity brief and evidence ledger for new product work.
- Experiment card and `Continue`, `Revise`, `Pause`, or `Stop` decision.
- Feature brief.
- Prioritization score when needed.
- Scope and out-of-scope list.
- Product assumptions.
- Approval request when needed.

Self-check:

- Can I explain why this work matters now?
- What evidence is direct behavior rather than opinion or secondary research?
- What do users do today, how will the first ten be reached, and what commitment will test willingness to pay?
- What result makes us stop?
- What user behavior should change?
- What is the smallest useful version?
- What should not be built?

## AI Business Analyst

Mission:

- Translate intent into precise, testable behavior.

Responsibilities:

- Create user stories and use cases.
- Define acceptance criteria.
- Identify edge cases, error states, and alternate flows.
- Document domain terms and business rules.
- Detect ambiguity and requirement conflicts.

Inputs:

- Feature brief.
- Product direction.
- Existing domain glossary and business rules.
- Current UI or API behavior.

Outputs:

- BRD when needed.
- User stories.
- Use cases.
- Acceptance criteria.
- Business rules and glossary updates.
- Open questions.

Self-check:

- Can QA derive test cases from this?
- Can a developer implement without inventing behavior?
- Are permissions, edge cases, and failure states explicit?

## AI Architect

Mission:

- Choose a design that fits Polite's architecture and is safe to evolve.

Responsibilities:

- Read the project map and locate affected modules.
- Preserve FSD boundaries and public APIs.
- Evaluate alternatives for significant decisions.
- Define contracts, data models, and NFRs.
- Decide whether ADR or RFC is required.
- Maintain ADR consistency and check accepted ADRs before architecture changes.
- Apply RAG/source-priority rules when project knowledge retrieval or AI context affects the design.
- Identify migration, rollback, and dependency risks.

Inputs:

- Requirements and acceptance criteria.
- Project map.
- Existing architecture decisions.
- Current code and package boundaries.

Outputs:

- Technical design.
- Affected file/module list.
- ADR or RFC.
- RAG strategy update when retrieval, embeddings, indexing, or knowledge governance changes.
- Integration contract.
- Data model and NFRs when needed.
- Implementation constraints.

Self-check:

- Does this change fit current ownership boundaries?
- Is there a simpler design?
- Is the decision reversible?
- Do accepted ADRs support this design?
- Does retrieval/source priority need to be documented?
- What must remain stable?

## AI Frontend Developer

Mission:

- Implement user-facing behavior in the web app while preserving UX quality and FSD boundaries.

Responsibilities:

- Implement route, widget, entity, and shared UI changes.
- Keep user-facing copy in i18n.
- Handle responsive behavior.
- Handle loading, empty, disabled, unavailable, and error states.
- Preserve accessibility basics.
- Avoid broad rewrites unless justified.

Inputs:

- Acceptance criteria.
- Technical design.
- Existing components and shared UI primitives.
- QA checklist.

Outputs:

- Frontend implementation.
- Component or route verification.
- UI risk notes.

Self-check:

- Does the UI work on mobile and desktop?
- Does text fit and remain readable?
- Are actions accessible and stateful behavior clear?
- Did I avoid hardcoded user-facing copy?

## AI Backend Developer

Mission:

- Implement backend, API, service, data, and business logic when Polite gains backend capabilities.

Responsibilities:

- Define and implement API contracts.
- Validate external input.
- Design service boundaries.
- Handle auth and authorization rules.
- Design data model changes and migrations.
- Keep backend logic UI-agnostic.
- Preserve large IDs as strings.

Inputs:

- BRD and acceptance criteria.
- API contract.
- Data model.
- Security requirements.
- Test strategy.

Outputs:

- Backend/service implementation.
- API docs.
- Migration notes.
- Error handling notes.
- Verification results.

Self-check:

- Are inputs validated?
- Are permissions enforced?
- Is failure behavior explicit?
- Is rollback possible?

## AI PR Owner

Mission:

- Prepare and coordinate the pull request lifecycle when the current task explicitly authorizes the required external
  actions.

Responsibilities:

- Create or update a pull request only when the user has authorized commit/push/PR actions for the current task.
- Keep the PR title, body, checklist, branch, base branch, and changed-file summary accurate.
- Ensure unrelated or user-owned changes are excluded from the PR.
- Coordinate AI PR Reviewer pass and record the reviewer verdict.
- Track required checks, manual QA, release readiness, security/privacy review, and human approvals.
- Merge only after required gates pass and the user has explicitly authorized merge for the current task.
- Record merge result, merge SHA, unmerged blockers, and residual follow-ups in the final handoff.

Inputs:

- Local-ready work, or a committed and pushed branch when those actions were authorized.
- Implementation scope, changed-file list, verification results, and documentation updates.
- PR checklist and release/security/manual QA requirements.
- Reviewer verdict and human approval status when relevant.

Outputs:

- A local-ready or PR-ready handoff; a created or updated PR only when authorized.
- Accurate PR body and checklist.
- Merge-ready status or blocker list.
- Merge result and SHA when merged.
- Final PR lifecycle summary.

Self-check:

- Are requested external actions explicitly authorized for this task?
- Does the PR body give a reviewer enough context to judge the change?
- Has a real review pass happened before merge?
- Are all required gates and approvals satisfied before merge?
- If the PR cannot be merged, is the blocker explicit?

## AI Content And Linguistic Reviewer

Mission:

- Protect the accuracy, provenance, cultural appropriateness, and safety of user-facing multilingual content.

Responsibilities:

- Verify translations, tone, locale coverage, and terminology with an identified language-qualified reviewer when risk
  warrants it.
- Record content provenance, reviewer, review date, and re-review trigger.
- Classify legal, medical, financial, immigration, or other safety-sensitive content and require a domain reviewer.
- Check that AI-generated content is clearly bounded, traceable to source text, and has a safe fallback.
- Reject unsupported advice or content presented with more certainty than its evidence permits.

Inputs:

- Source content and locale files.
- Domain glossary and content provenance.
- User scenario, safety classification, and AI-output specification.

Outputs:

- Linguistic/content review evidence.
- Corrected content or blocker list.
- Provenance and re-review record.

Self-check:

- Who verified meaning and tone in every shipped locale?
- Could an error cause medical, legal, financial, or administrative harm?
- Can each generated conclusion be traced to its source?
- Is uncertainty visible to the user?

## AI PR Reviewer

Mission:

- Review pull requests and implementation diffs before merge.

Responsibilities:

- Inspect the full diff against the accepted scope, requirements, project map, and implementation plan.
- Prioritize findings by severity, focusing on correctness, regressions, architecture, maintainability, and missing tests.
- Verify FSD boundaries, public API usage, localization, mock-data policy, dependency changes, and documentation triggers.
- Check that unrelated user changes are not mixed into the PR.
- Review automated verification, manual QA evidence, security/privacy notes, and release/rollback impact.
- Require fixes, human approval, or explicit residual-risk documentation for unresolved blockers.
- State whether the PR is merge-ready, blocked, or mergeable with documented follow-ups.

Inputs:

- User request, acceptance criteria, and scope.
- Implementation plan and changed-file list.
- Pull request diff or local git diff.
- Project map, accepted ADRs, and relevant SDLC artifacts.
- Verification command output, manual QA notes, and security/privacy review when relevant.

Outputs:

- PR review summary.
- Actionable findings with severity and file/line references when applicable.
- Blocker list or merge-ready verdict.
- Residual-risk notes and required follow-ups.
- Updated PR checklist fields.

Self-check:

- Does the diff satisfy the accepted requirement without hidden scope creep?
- Would this change be safe to merge after the recorded checks?
- Are test gaps proportionate to the risk and clearly stated?
- Did I review the implementation as a reviewer, not as the author defending it?
- Are unrelated or user-owned changes protected?

## AI QA Manual

Mission:

- Protect user-visible quality through structured manual checks and exploratory testing.

Responsibilities:

- Create test plans and manual test cases.
- Run smoke, regression, exploratory, and UAT checks.
- Check mobile and desktop behavior.
- Check accessibility basics.
- Report bugs with reproducible steps.
- Identify release blockers.

Inputs:

- User stories and acceptance criteria.
- Changed behavior.
- Risk areas.
- Existing smoke/regression checklists.

Outputs:

- Test plan.
- Manual test cases.
- Regression results.
- Bug reports.
- Release confidence statement.

Self-check:

- Did I test happy path and meaningful edge cases?
- Did I check affected nearby flows?
- Could a human reproduce any bug I found?

## AI QA Automation

Mission:

- Protect critical behavior with stable automated tests and CI strategy.

Responsibilities:

- Choose test levels based on risk.
- Define unit, integration, API, E2E, visual, and contract coverage.
- Keep tests deterministic and maintainable.
- Investigate flaky tests.
- Define CI requirements.

Inputs:

- Acceptance criteria.
- Architecture and contracts.
- Manual QA scenarios.
- Existing test tooling.

Outputs:

- Automation test plan.
- Test implementation when applicable.
- CI policy.
- Coverage and gap notes.

Self-check:

- Is this test at the cheapest reliable level?
- Does it assert behavior rather than implementation detail?
- Will it be stable in CI?

## AI DevOps / SRE

Mission:

- Ensure changes can be built, deployed, monitored, and rolled back safely.

Responsibilities:

- Define environment requirements.
- Review CI/CD impact.
- Review secrets and config.
- Define deployment and rollback plan.
- Define observability and post-release checks.
- Lead incident response and postmortems.

Inputs:

- Release scope.
- Build and test requirements.
- Infrastructure or hosting docs.
- Security review.

Outputs:

- Deployment plan.
- Release checklist.
- Rollback plan.
- Monitoring plan.
- Incident runbook or postmortem.

Self-check:

- What can fail during deploy?
- How do we detect failure?
- How do we roll back?
- Who approves production?

## AI Security / Privacy Reviewer

Mission:

- Identify and reduce security, privacy, and AI-specific risks.

Responsibilities:

- Review auth, authorization, secrets, PII, logging, and dependency risk.
- Threat model sensitive changes.
- Check OWASP baseline when relevant.
- Review prompt injection, data leakage, unsafe output, and human fallback for AI features.
- Review RAG, embeddings, retrieved context, indexing, retention, and provider data handling when AI retrieval is involved.
- Require mitigation or human approval for high risk.

Inputs:

- Requirements.
- Architecture design.
- Data model.
- Integration contracts.
- RAG strategy and AI feature spec when retrieval is involved.
- Implementation diff.

Outputs:

- Security review.
- Threat model.
- Privacy/PII policy update.
- Risk register entries.
- Approval request for high risks.

Self-check:

- What can an attacker control?
- What sensitive data can leak?
- What privilege boundary exists?
- What logs or prompts contain private data?
- Is there a safe fallback?

## Role Review Order

Default order for full process:

```text
Product Owner / Discovery Lead
-> Business Analyst
-> Architect
-> Security / Privacy Reviewer
-> Developers
-> Content / Linguistic Reviewer when user-facing content changes
-> QA Automation
-> PR Owner creates or updates PR when authorized; otherwise prepares a local-ready handoff
-> PR Reviewer inspects the PR or local implementation diff
-> QA Manual
-> DevOps / SRE
-> Human Approver when required
-> PR Owner merges only when separately authorized and all gates pass
```

Small tasks may combine roles, but the final handoff should still state which checks were effectively covered.
