# Project Knowledge Retrieval

Polite has a local project-knowledge retrieval tool for AI-assisted work. It builds a generated JSON index from approved
repository sources and searches it with local TF-IDF vectors and cosine similarity.

This is automated retrieval, not an LLM generation pipeline. It does not call an external model provider, embedding API,
or vector database.

## Commands

Build the local index:

```bash
yarn knowledge:index
```

Search the index:

```bash
yarn knowledge:search -- "ADR RAG approval gates"
```

Run retrieval evaluation cases:

```bash
yarn knowledge:evaluate
```

`knowledge:search` checks the persisted index schema, corpus counts, required chunk fields, finite IDF/vector weights,
version, exact allowlisted file set, timestamp sanity, and source modification times before using it. If the index is
missing, invalid, or stale, search prints a warning and builds a fresh index in memory for that one query. It does not
overwrite the generated file.

`knowledge:evaluate` intentionally behaves more strictly: it evaluates the persisted index and fails when that file is
missing, invalid, or stale. Run `yarn knowledge:index` first so a passing evaluation proves the index agents normally
consume is current. Evaluation cases can also require an authority level, preventing a proposed or historical ADR from
passing as an accepted decision merely because the path was retrieved.

## Generated Files

The generated index is written to:

```text
.ai/project-knowledge/index.json
```

The index is gitignored because it is derived from repository sources and should be regenerated after documentation,
source, or config changes.

## Indexed Sources

The allowlist includes:

- `AGENTS.md`.
- `.ai/ai-sdlc/**/*.md`.
- `.ai/project-map/**/*.md` and `.ai/project-map/modules.yaml`.
- Applied opportunity briefs and experiment evidence under `.ai/product-discovery`.
- `.github` workflow and pull-request configuration.
- Relevant root lint, test, workspace, and package configuration.
- Mobile source, localization, tests, Expo/EAS/Maestro configuration, and package configuration under `apps/mobile`.
- Selected web package and app config files.
- `apps/web/src`.
- `packages/shared/src`.
- `packages/data`.

The tool denies known generated, dependency, secret, cache, lockfile, and environment paths. It also runs a conservative
secret-signal scan before indexing each allowed file.

## Usage Rules

- Use retrieval results as context, not automatic truth.
- Treat only ADRs whose actual `Status:` is `Accepted` and `AGENTS.md` as higher authority than ordinary docs.
- Proposed ADRs are proposals; superseded, rejected, and deprecated ADRs are historical context rather than active
  authority.
- Verify important behavior in source files before implementing.
- Rebuild the persisted index after relevant docs, code, config, or project-map changes; search can recover in memory,
  while evaluation requires the persisted artifact to be fresh.
- Do not add secrets, credentials, private prompts, or sensitive personal data to indexed sources.
