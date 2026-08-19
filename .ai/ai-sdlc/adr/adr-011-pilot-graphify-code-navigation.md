# ADR-011: Pilot Graphify For Code Navigation

Status: Proposed

Date: 2026-08-19

Owner: AI Architect

Related work: ADR-004, `.ai/project-map`, `.ai/project-knowledge`, `AGENTS.md`

## Context

ADR-004 requires Project Cartographer and a manually maintained project map. The global Cartographer skill currently
describes ClubAxis rather than Polite, and routine use can load more navigation context than a narrow task needs.
Graphify offers a local AST graph with symbol, import, call, path, and impact queries under a token budget.

An isolated code-only Polite trial showed promising small structural answers, but also missed the web
`PhraseBrowser -> filterPhrases` call through an `(() => ...) satisfies React.FC` expression. A later update broadened
the graph beyond the original code-only scope. Graphify also cannot replace the prose that explains product intent,
ownership, human gates, or ADR rationale.

## Decision Drivers

- Reduce context tokens without reducing file and constraint recall.
- Detect structural code changes more reliably than a fully manual dependency map.
- Preserve authoritative human-readable product, architecture, release, and governance decisions.
- Keep code and documents local during evaluation.
- Avoid a pre-1.0 dependency becoming mandatory without measured benefit and a reversal path.

## Proposed Decision

Run a bounded A/B pilot; do not replace Project Cartographer or supersede ADR-004 yet.

Pilot B uses a pinned Graphify version in an isolated local environment with:

- A code-only, explicitly scoped and gitignored graph.
- A freshness/update check before structural queries.
- A compact CLI/MCP instruction rather than loading the full Graphify build skill for routine tasks.
- Query budgets of 800-1,200 tokens for broad orientation and narrower budgets for known symbols.
- Source verification for every material answer.

Keep a compact curated project map for module ownership, entry points, routes, product intent, release state, and ADR
links. Keep local project-knowledge retrieval for SDLC and other prose. Graphify may become the primary structural
navigator only if the pilot passes.

## Pilot Protocol And Acceptance Criteria

Run A and B on the same commit in clean sessions across 12 pre-scored tasks: six structural, three decision/architecture,
and three freshness/change tasks. Alternate order and define expected files, relationships, and ADR constraints before
each run.

The pilot passes only when:

- Median total input context is at least 30% lower overall and 50% lower for structural tasks.
- Relevant-file recall is at least 95%.
- Critical ADR and human-gate constraints are recalled 100% of the time.
- No task needs more than two graph queries.
- Add/change/delete updates leave no stale nodes in every freshness task.
- Graph files remain untracked and do not conflict with existing hooks.
- The missed web `PhraseBrowser -> filterPhrases` edge is fixed or explicitly accepted as a bounded known limitation.

Failure of any safety/constraint requirement rejects replacement even if token use improves.

## Alternatives Considered

### Replace Project Cartographer Immediately

Pros:

- Less manual structural-map maintenance.
- Small symbol queries can be much cheaper than loading broad map files.

Cons:

- Current Polite trial has a demonstrated missing call edge and update-scope drift.
- Graph queries do not preserve the reasons behind decisions.
- The pre-1.0 tool adds Python/runtime, graph lifecycle, and integration maintenance.

### Keep The Current Workflow Unchanged

Pros:

- No new dependency or migration risk.
- Curated documentation remains easy to inspect.

Cons:

- The global skill is project-mismatched.
- Structural relationships and freshness depend on manual maintenance.
- Broad mandatory context can waste tokens.

### Use A Hybrid Without Measurement

Pros:

- Separates structural code data from curated decision memory.

Cons:

- Two systems can increase maintenance and tokens if routing is unclear.
- Benefits would remain vendor claims rather than Polite evidence.

## Consequences

Positive if the pilot is accepted and passes:

- Structural navigation can become smaller, query-specific, and incrementally refreshed.
- The curated map can shrink to information an AST graph cannot know.
- The team gains Polite-specific token, recall, and freshness evidence.

Negative or trade-offs:

- The pilot creates temporary setup and scoring work.
- Duplicate navigation systems remain during the evaluation.
- Parser blind spots and ambiguous symbols still require source inspection.
- Loading Graphify's full skill on every task can cost more than the current approach; the lean integration is essential.

## Security And Privacy Impact

Use local code-only extraction. Graph artifacts must be gitignored and secret-like files excluded. Do not enable
LLM-backed semantic ingestion, remote telemetry containing source, or document ingestion without a separate privacy and
security review.

## Operational Impact

No repository dependency, hook, CI step, or required agent workflow changes while this ADR remains Proposed. The pilot
environment lives outside the project or in an ignored local directory. Python/runtime versions must be pinned and
installation steps reproducible if the proposal is accepted.

## Rollback Or Reversal

Delete the isolated graph and environment and keep ADR-004 active. No code or project-map migration should be needed.

If the pilot passes, create a separate superseding ADR that defines the permanent routing, installation, freshness,
ignore, CI/hook, and fallback policy; then mark ADR-004 Superseded.

## Follow-Ups

- Human Approver decides whether the pilot itself is worth running.
- Create the 12-task gold set and record A/B token, recall, query-count, and freshness results.
- Verify license, telemetry defaults, pinned version, Python compatibility, and ignore rules before repository adoption.
- Re-check the TypeScript parser behavior for the missed web call and the scope of incremental updates.
