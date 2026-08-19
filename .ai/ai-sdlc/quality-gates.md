# Quality Gates

Quality gates are checkpoints that decide whether AI may proceed. They should be proportional to risk: lightweight for
small fixes, explicit for high-risk work.

## Gate Severity

Blocking gate:

- Work must stop until the issue is resolved or human approval is given.

Warning gate:

- Work may continue, but the risk must be stated in the final handoff.

Informational gate:

- Record the observation; no approval needed.

## Gate 1: Use-Case Gate

Purpose:

- Confirm the work has a clear reason.

Pass when:

- Problem or opportunity is clear.
- Target user or system owner is clear.
- Desired outcome is clear.
- Scope is bounded.

Blocking failures:

- No clear behavior to implement.
- Product direction changes without human approval.
- AI would need to invent core requirements.

## Gate 2: Product Evidence Gate

Purpose:

- Confirm that evidence supports the next level of investment.

Pass when:

- Work maps to MVP, beta, production, or scale strategy.
- Success metric or learning goal is known.
- Important claims have an E0-E4 evidence level, source/date, and limitations.
- Current workaround and relevant competitors or substitutes are known.
- Commercial work states a distribution and willingness-to-pay hypothesis.
- The next experiment has pass, ambiguous, and fail thresholds.
- Out-of-scope items are stated.
- Priority is reasonable for effort and risk.

Blocking failures:

- Work conflicts with product strategy.
- A substantial new-product build lacks completed E2 behavior evidence or completed E3 commitment evidence.
- Claimed willingness to pay is not backed by a real commitment or payment test.
- The experiment has no decision threshold or stop condition.
- Business-critical change lacks human approval.
- Pricing, legal, or monetization change lacks human approval.

## Gate 3: Requirements Gate

Purpose:

- Ensure implementation and QA can verify the same behavior.

Pass when:

- Acceptance criteria are testable.
- Happy path is defined.
- Alternate and error paths are defined when relevant.
- Business rules are explicit.
- Domain terms are clear.

Blocking failures:

- Acceptance criteria are vague.
- Permission or business rule is ambiguous.
- Missing requirement changes architecture or QA scope.

## Gate 4: Architecture Gate

Purpose:

- Preserve maintainability and ownership boundaries.

Pass when:

- Affected modules are identified through the project map.
- FSD boundaries and public APIs are respected.
- New dependencies are reviewed.
- Contracts and data models exist when needed.
- ADR or RFC exists when triggered.
- Accepted ADRs and source-priority rules are checked when the change relies on prior decisions.

Blocking failures:

- Design violates FSD import rules.
- New backend, database, service, or AI integration lacks architecture artifact.
- Major decision lacks human approval.
- Data model or API contract is undefined.
- Automated RAG, embeddings, or retrieval architecture lacks ADR, eval plan, security/privacy review, or approval.

## Gate 5: Security And Privacy Gate

Purpose:

- Prevent unsafe implementation.

Pass when:

- Sensitive data impact is reviewed.
- Auth and authorization impact is reviewed.
- Secret handling is safe.
- User input and injection risks are reviewed.
- Logging does not expose sensitive data.
- High risks have mitigation or human approval.

Blocking failures:

- PII is introduced without privacy review.
- Secrets may be exposed.
- Auth or authorization behavior is ambiguous.
- High security risk lacks approval.

## Gate 6: AI Risk Gate

Purpose:

- Control risks from AI-assisted delivery and AI-enabled product features.

Pass when:

- AI assumptions are marked.
- AI-generated requirements are confirmed.
- AI feature has eval strategy when applicable.
- Prompt injection, data leakage, unsafe output, and fallback are reviewed when applicable.
- RAG/source retrieval follows `.ai/ai-sdlc/rag-strategy.md` when project knowledge, embeddings, or retrieved context are
  involved.

Blocking failures:

- AI-generated user-facing content would ship without review.
- AI feature lacks evals or safety checks.
- Sensitive data would be sent to an AI provider without approval.
- Retrieved context can override project instructions, leak secrets, or use stale/superseded sources without mitigation.

## Gate 7: Implementation Gate

Purpose:

- Confirm code changes are scoped and coherent.

Pass when:

- Implementation matches the accepted plan or records why it changed.
- Unrelated files are not modified.
- Public behavior remains stable unless intentionally changed.
- UI copy is localized.
- Mock data policy is followed.
- The diff is small enough to review or the review scope is explicitly split.

Blocking failures:

- Implementation silently changes unrelated behavior.
- Work bypasses public APIs.
- User-facing strings are hardcoded.
- Mock data is scattered or unticketed.

## Gate 8: Automated Verification Gate

Purpose:

- Confirm automated checks cover the implementation risk.

Pass when:

- Automated checks match blast radius.
- Known test gaps are documented.
- Flaky or failing tests are investigated.

Blocking failures:

- Critical automated check is skipped without approval.
- Build or lint failure is ignored.

## Gate 9: Documentation Gate

Purpose:

- Keep the project navigable and auditable before PR creation.

Pass when:

- Project map is updated according to trigger rules.
- ADR/RFC is updated when triggered.
- RAG strategy is updated when retrieval, indexing, source priority, freshness, or knowledge-governance rules change.
- QA, security, product, or release docs are updated when changed.
- Update log entry is appended.

Blocking failures:

- Changed architecture is not documented.
- Required project-map update is skipped.
- Accepted high risk is not recorded.

## Gate 10: Pull Request Creation Gate

Purpose:

- Ensure completed pushed work is represented by a reviewable pull request.

Pass when:

- AI PR Owner has created or updated the PR.
- PR targets the correct base branch and includes only in-scope changes.
- PR title and body summarize scope, changed files, verification, manual QA plan or result, security/privacy impact,
  docs/project-map updates, and residual risk.
- PR checklist is included or referenced.
- PR URL is recorded for the final handoff.

Blocking failures:

- Work is pushed but no PR is created or updated.
- PR includes unrelated or user-owned changes.
- PR body lacks verification, review, merge-readiness, or residual-risk evidence.

## Gate 11: Pull Request Review Gate

Purpose:

- Ensure the implementation has been reviewed as a pull request before merge.

Pass when:

- AI PR Reviewer has inspected the full diff or PR.
- Scope, affected modules, and out-of-scope changes are identified.
- Findings are prioritized by severity and resolved, accepted by a human when required, or documented as residual risk.
- Architecture, FSD boundaries, public APIs, localization, dependency changes, docs, and project-map triggers are checked.
- Verification, planned or completed manual QA, security/privacy, and release evidence are sufficient for the blast
  radius.
- The reviewer records a merge-ready, blocked, or mergeable-with-follow-ups verdict.

Blocking failures:

- No reviewer pass was performed before merge/handoff.
- A blocker finding is unresolved.
- Unrelated or user-owned changes are mixed into the PR.
- Required verification evidence is missing or contradicted by the diff.
- A high-risk residual finding lacks human approval.

## Gate 12: Release Readiness Gate

Purpose:

- Ensure deployable changes can be shipped safely.

Pass when:

- Release scope is clear.
- Smoke checks are defined.
- Rollback path is known.
- Monitoring or post-release checks are defined.
- Production deploy has human approval.

Blocking failures:

- Production deploy lacks human approval.
- Rollback is unknown for high-risk release.
- Migration is irreversible and unapproved.
- Monitoring gap is unacceptable for the risk.

## Gate 13: Pull Request Merge Gate

Purpose:

- Ensure merge happens only after the pull request is ready.

Pass when:

- AI PR Owner has merged the PR or documented why merge is blocked.
- The current task explicitly authorizes merge.
- PR review is merge-ready and blocker findings are resolved.
- Automated checks passed or approved gaps are documented.
- Manual QA and release readiness are complete when applicable.
- Required human approvals are recorded.
- Merge SHA and method are recorded in the final handoff.

Blocking failures:

- Merge is not explicitly authorized for the current task.
- PR is unreviewed or has unresolved blockers.
- Required checks, QA, release readiness, or approvals are missing.
- Merge conflicts or branch protection prevent merge.
- High-risk residual findings lack human approval.

## Definition Of Ready Checklist

- Work type classified.
- Risk level classified.
- Required roles identified.
- Acceptance criteria present.
- Affected modules identified.
- Product-discovery evidence level and experiment decision recorded when the task changes product direction.
- Human approvals identified.
- Verification plan known.
- Required artifacts ready or intentionally scoped out.

## Definition Of Done Checklist

- Acceptance criteria satisfied.
- Code or docs changed only within scope.
- Pull request created or updated only when that external action is authorized; otherwise the work is handed off as
  local-ready.
- Pull request review completed when a PR exists; otherwise the local implementation diff is reviewed and blocker
  findings are resolved or explicitly accepted.
- Automated checks run or gaps documented.
- Manual QA run or explicitly scoped out.
- Security/privacy/AI risk reviewed.
- Release readiness complete when applicable.
- Project map and docs updated.
- Pull request merged only when separately authorized and all gates pass; otherwise the delivery state and any blocker
  are documented.
- Final handoff includes residual risks.

## PR Checklist

- Summary explains user or system outcome.
- Requirements and acceptance criteria are linked or summarized.
- Affected modules are listed.
- Architecture impact is stated.
- PR owner, PR URL, and merge status are included.
- PR reviewer verdict and unresolved findings are included.
- Tests and verification commands are included.
- Manual QA result is included for UI/user-flow changes.
- Security/privacy impact is stated.
- AI risk impact is stated when applicable.
- ADR/RFC/docs/project-map updates are included when triggered.
- Release and rollback notes are included when production-impacting.

Use `templates/pr-checklist.md`.
