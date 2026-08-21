# Data Flow

Last verified: 2026-08-21

## Phrase Browser

```mermaid
flowchart TD
  Data["packages/data/*.json"] --> WebEntity["apps/web/src/entities/phrase"]
  Data --> MobileEntity["apps/mobile/src/entities/phrase"]
  Types["packages/shared/src/types"] --> WebEntity
  Types --> MobileEntity
  Filter["packages/shared/src/lib/filter-phrases.ts"] --> WebWidget
  Filter --> MobileWidget
  WebEntity --> WebWidget["apps/web/src/widgets/phrase-browser"]
  MobileEntity --> MobileWidget["apps/mobile/src/widgets/phrase-browser"]
  Cookie["locale cookie"] --> I18nRequest["apps/web/src/shared/core/i18n/request.ts"]
  Messages["apps/web/src/shared/core/i18n/translations/*.json"] --> I18nRequest
  I18nRequest --> Layout["apps/web/src/app/layout.tsx"]
  Layout --> WebI18n["next-intl provider and @shared/core/i18n facade"]
  WebI18n --> WebWidget
  MobileI18n["apps/mobile/src/shared/core/i18n"] --> MobileWidget
  WebUi["apps/web/src/shared/ui"] --> WebWidget
  MobileUi["apps/mobile/src/shared/ui"] --> MobileWidget
  WebWidget --> WebCard["Web PhraseCard"]
  MobileWidget --> MobileCard["RN PhraseCard"]
  WebCard --> BrowserFacade["apps/web/src/shared/lib/browser"]
  BrowserFacade --> SharedHelpers["packages/shared/src/lib"]
  SharedHelpers --> Speech["Web Speech API"]
  SharedHelpers --> Clipboard["Clipboard API"]
  MobileCard --> NativeActions["apps/mobile/src/shared/lib/native"]
  NativeActions --> ExpoSpeech["expo-speech"]
  NativeActions --> ExpoClipboard["expo-clipboard"]
```

## State Ownership

- Web and mobile `PhraseBrowser` components own selected pack, search query, and large text mode locally.
- `next-intl` owns request-scoped UI messages through the root layout provider.
- `useTranslation` is the local shared facade for `next-intl` and exposes the current locale plus a cookie-backed setter.
- Mobile `useTranslation` reads the static mobile translation map.
- `filterPhrases` is a pure cross-platform helper in `packages/shared/src/lib/filter-phrases.ts`; both phrase-browser
  widgets consume it through their public dependency path.
- `PhraseCard` owns only per-card reply expansion state.
- Shared UI primitives are stateless wrappers around platform-native elements.

## Copy And Content

- UI copy lives in `apps/web/src/shared/core/i18n/translations/en.json` and `apps/web/src/shared/core/i18n/translations/uk.json`.
- The default interface locale is Ukrainian (`uk`); English (`en`) is selectable in the phrase toolbar.
- Mobile UI copy lives in `apps/mobile/src/shared/core/i18n/translations/en.json` and
  `apps/mobile/src/shared/core/i18n/translations/uk.json`.
- Phrase pack domain content stays in `packages/data/*.json`.
- Phrase interfaces are exported from `packages/shared/src/types` and re-exposed through the phrase entity public API.

## External APIs

- Web Speech API is guarded in `packages/shared/src/lib/speech.ts`.
- Clipboard API is guarded in `packages/shared/src/lib/clipboard.ts`.
- Mobile speech uses `expo-speech` through `apps/mobile/src/shared/lib/native/actions.ts`.
- Mobile copy uses `expo-clipboard` through `apps/mobile/src/shared/lib/native/actions.ts`.
- No backend API or TanStack Query usage exists yet.

## Polite Clear Validation Concept

```mermaid
flowchart TD
  Route["apps/web/src/app/clear/page.tsx"] --> Widget["@widgets/clear-demo"]
  Fictional["MOCK_CLEAR_NOTICE"] --> Widget
  Messages["web uk/en translation JSON"] --> I18n["@shared/core/i18n"]
  I18n --> Widget
  Widget --> Summary["source-linked summary and critical fields"]
  Widget --> Checklist["component-local checklist state"]
  Widget --> Previews["static reminder and neutral reply previews"]
```

- `/clear` is a mobile-first static concept for interviews, backed only by fictional Slovak notice data and localized
  UI copy.
- It does not accept files, call OCR or an AI model, persist document data, charge money, create a real reminder, or
  submit a reply.
- The route remains separate from `/`; building or showing it does not raise Polite Clear above E1 evidence.

## AI SDLC Delivery Flow

```mermaid
flowchart TD
  Request["User request"] --> Agents["AGENTS.md"]
  Agents --> Branch["Dedicated task branch"]
  Agents --> Cartographer["Global Project Cartographer required by ADR-004"]
  Cartographer --> Map["Read full INDEX.md and modules.yaml, then verify relevant source"]
  Agents --> OperatingModel[".ai/ai-sdlc operating model"]
  OperatingModel --> Coverage["coverage-matrix.md"]
  OperatingModel --> Discovery["E0-E4 discovery, distribution, and WTP evidence when product scope changes"]
  OperatingModel --> ADRs["ADR policy and records whose actual status is Accepted"]
  OperatingModel --> Retrieval["RAG/source-priority strategy"]
  Discovery --> EvidenceGate["Pass/ambiguous/fail thresholds and Continue/Revise/Pause/Stop decision"]
  Coverage --> Artifacts["Product, BA, architecture, engineering, QA, DevOps, security, governance artifacts"]
  EvidenceGate --> Artifacts
  ADRs --> Artifacts
  Retrieval --> Artifacts
  Artifacts --> Roles["Role reviews: PO, BA, Architect, Dev, PR Owner, PR Reviewer, QA, DevOps, Security"]
  Roles --> Gates["Quality gates and human approval checks"]
  Gates --> Implementation["Scoped implementation"]
  Implementation --> AutoVerification["Automated verification"]
  AutoVerification --> Docs["Docs, ADRs, release notes, and project-map updates"]
  Docs --> LocalReady["Local-ready handoff"]
  LocalReady --> Authority["Explicit current-task authority for each external action"]
  Authority --> PRCreate["Create or update pull request when authorized"]
  PRCreate --> PRReview["Pull request/code review"]
  PRReview --> ManualVerification["Manual QA and release readiness when relevant"]
  ManualVerification --> PRMerge["Merge only when authorized and gates pass"]
```

- Small low-risk fixes can use the lightweight path documented in `.ai/ai-sdlc/README.md`.
- Product discovery artifacts under `.ai/product-discovery` must preserve evidence level, sources, limitations,
  alternative behavior, distribution, willingness-to-pay, thresholds, and disconfirming evidence. Polite Clear is E1.
- Context retrieval follows `.ai/ai-sdlc/rag-strategy.md`; accepted ADRs in `.ai/ai-sdlc/adr/` constrain architecture
  decisions.
- External actions are distinct delivery states: local-ready does not authorize commit, push, PR creation/update, merge,
  publish, or deploy.
- High-risk work keeps the relevant role reviews, pull request creation, pull request review, merge readiness, artifacts,
  gates, QA strategy, security review, release readiness, rollback plan, and human approvals explicit.
- As verified on 2026-08-21, `main` requires up-to-date `Verify`, `Deploy Preview`, and `Publish Preview Comment`
  checks, resolved conversations, and administrator enforcement. The `Production` environment requires review and
  protected branches. No workflow deploys production automatically; production remains a separate human-approved
  action.

## Local Project Knowledge Retrieval

```mermaid
flowchart TD
  Allowlist["Allowlisted sources"] --> Scanner["Path denylist and secret-signal scan"]
  Scanner --> Chunker["Markdown heading and line-range chunking"]
  AdrStatus["Actual ADR Status field"] --> Metadata["Authority/source metadata"]
  Chunker --> Metadata
  Metadata --> Vectors["Local TF-IDF vectors"]
  Vectors --> Index["Version 2 persisted index (gitignored)"]
  Current["Current allowlisted file set and mtimes"] --> SearchFreshness["Search freshness check"]
  Current --> EvalFreshness["Evaluation freshness check"]
  Index --> SearchFreshness
  Index --> EvalFreshness
  Query["Search query"] --> QueryVector["Query TF-IDF vector"]
  Query --> SearchLoad["Search loader"]
  SearchLoad --> SearchFreshness
  SearchFreshness -->|fresh| Search["Cosine similarity search"]
  SearchFreshness -->|stale or missing| Memory["Fresh in-memory build; persisted file unchanged"]
  Memory --> Search
  QueryVector --> Search
  Search --> Results["Ranked source paths, line ranges, excerpts"]
  Eval["Evaluation cases"] --> RequirePersisted["Require fresh persisted index"]
  Eval --> QueryVector
  RequirePersisted --> EvalFreshness
  EvalFreshness -->|fresh| Search
  EvalFreshness -->|stale or missing| Fail["Fail and require yarn knowledge:index"]
```

- Implementation lives in `.ai/tools/project-knowledge`.
- Version 2 expands the corpus to product-discovery, mobile, GitHub workflow, and relevant root configuration sources.
- ADR authority is classified from the record's actual status: Proposed is non-governing and
  Superseded/Rejected/Deprecated is historical.
- `knowledge:search` can recover from a stale persisted artifact for one query; `knowledge:evaluate` tests the fresh
  persisted artifact agents normally consume and fails if it is stale or missing.
- User-facing/product RAG and external embedding/vector providers are not implemented.
- Any future external or product RAG path still requires ADR, evaluation, security/privacy review, rollback, and human
  approval gates.
- Proposed ADR-012 may A/B-test local Graphify structural navigation, but ADR-004 and the current project-map flow remain
  active until a later accepted superseding decision.
