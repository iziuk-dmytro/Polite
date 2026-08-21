# Validation Prototype Brief: Polite Clear

## Purpose And Status

- Purpose: make the proposed source-traceable workflow concrete enough for E2 interviews; do not test OCR or AI quality.
- Delivery: isolated mobile-first web concept at `/clear`.
- Evidence status: E1. Building this prototype does not advance the hypothesis to E2 or E3.
- Product status: concept demo, not linked from the main phrase-browser journey and not production-ready.
- Delivery posture: local-only. Merging, exposing, or deploying `/clear` is blocked until the founder approves the product
  direction, a qualified reviewer approves the Slovak/Ukrainian wording, and the founder makes a deliberate exposure
  decision.

## User Story

As a Ukrainian-speaking resident handling a Slovak administrative notice, I want to see a simple explanation next to the
exact original fragments so I can verify critical details and understand the proposed next step.

## Acceptance Criteria

- The route presents a clearly fictional low-risk Slovak home-service notice.
- Ukrainian and English interface copy is available through the existing Polite locale mechanism.
- Amount, deadline, reference, and action each cite an exact Slovak source fragment.
- The user can interact with a local-only checklist and see a reminder preview and neutral Slovak reply draft.
- The UI clearly says it is an E1 concept, accepts or collects no user documents, and sends no document to OCR, AI, or a
  document-processing API.
- The UI discloses ordinary hosting requests and the locale-preference cookie used by the existing language switcher.
- The UI does not provide legal, medical, or financial advice.
- The immutable Slovak fixture is centralized outside the locale dictionaries, and tests verify that every displayed
  evidence fragment occurs in the displayed source notice.
- Route metadata localizes the page and Open Graph title/description through the existing locale dictionaries and asks
  crawlers not to index or follow `/clear`. This is defense-in-depth, not permission to expose it.
- The UI tells the user to verify critical fields against the original.
- The layout remains usable on an iPhone-class viewport.
- Focused component/model tests, lint, typecheck, web coverage, and production build pass.

## Explicit Non-Goals

- Upload, camera, OCR, AI model/provider, backend, document persistence, analytics, payment, or reminder creation. The
  existing locale-preference cookie remains in use.
- Processing real documents or making claims about extraction accuracy.
- Legal, medical, immigration, tax, debt, police, or court content.
- Adding the concept to the primary navigation or presenting it as an approved product direction.

## Risk Review

This static demo does not accept or handle user documents or sensitive document content. The host still receives normal
web requests, and the existing language switcher stores a locale-preference cookie. Its Slovak and Ukrainian wording has
not been signed off by a qualified linguistic/domain reviewer and must not be reused as production content without that
evidence. Any real document flow requires an approved threat model, privacy/retention policy, provider review, accuracy
eval, and human fallback before implementation. The `noindex, nofollow` metadata reduces accidental discovery but does
not replace the pending approvals or authorize merge, exposure, or deployment.

## Verification Evidence

- Focused model/component/page/i18n tests: 12 passed.
- Full web coverage: 16 files / 44 tests passed with 100% configured coverage.
- Web ESLint and TypeScript checks: passed.
- Production web build: passed and included `/clear`.
- Manual QA: inspected at an iPhone 13 viewport; no visible overflow or layout blocker observed.

## Next Decision

Use the prototype only after the founder approves Experiment 01 recruitment. Observe whether interviewees understand
the source-traceability workflow and whether it matches their recent behavior. Do not add real upload or AI processing
until the E2 and safety gates are satisfied.
