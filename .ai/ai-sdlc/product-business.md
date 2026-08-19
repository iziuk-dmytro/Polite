# Product And Business Documentation

This document is the operating guide for the AI Product Owner and the human founder/product approver. It answers what
Polite is building, for whom, why it matters, how work is prioritized, and how AI should judge whether a task is worth
doing.

## Evidence Status

The product vision, ICPs, personas, business goals, North Star Metric, and roadmap below are planning hypotheses, not
proof of product-market fit. Unless an instantiated opportunity brief records stronger evidence, treat them as E0
(assumption) or E1 (secondary evidence) under `discovery-validation.md`.

The current phrase browser demonstrates a working web/mobile engineering baseline. It does not prove a
recurring pain, an acquisition channel, willingness to pay, retention, or a viable business model. Do not call the
product "validated" until direct user behavior, commitment, and retention evidence are recorded.

## Product Vision

Polite helps people communicate in practical real-life situations when they do not fully control the local language. The
current engineering MVP is a web/PWA and Expo/React Native phrase browser with ready-made phrases, phonetic hints,
translations, copy actions, and text to speech.

The long-term product direction can grow into:

- A multilingual phrase and conversation assistant.
- A travel, migration, and everyday-services communication helper.
- A mobile-first offline-capable product.
- A curated phrase knowledge base with scenario packs, personalization, and possibly AI-assisted phrase generation.

Use `templates/product-vision.md` whenever the product direction changes or a new product line is proposed.

## Target Users And ICP

Hypothesized primary ICP for the current MVP:

- People in a foreign country who need quick practical phrases.
- Users who need confidence in markets, pharmacies, transport, auto service, public services, or similar scenarios.
- Users who benefit from phonetic guidance and simple UI more than from complex chat interaction.

Secondary users:

- Travelers preparing for short trips.
- Immigrants or temporary residents building practical language confidence.
- Caregivers or family members helping someone communicate.
- Language learners who want situation-based practice.

AI must check that new product work serves at least one ICP hypothesis unless the user explicitly asks for exploratory
work. Serving a listed ICP is not evidence that the segment has the problem or will pay.

## Personas

Use personas to evaluate trade-offs.

Persona: First-week resident

- Goal: Solve everyday tasks quickly without embarrassment.
- Pain: Does not know which phrases are socially appropriate.
- Constraint: Often uses the app on a phone in a stressful environment.
- Product implication: Fast search, large readable text, simple actions, offline-friendly data.

Persona: Traveler in a hurry

- Goal: Ask for help, directions, products, prices, and services.
- Pain: Time pressure and unreliable connectivity.
- Constraint: Needs immediate phrase access, not a long conversation flow.
- Product implication: Categories, favorites, speech playback, phrase packs.

Persona: Language learner

- Goal: Practice common phrases and pronunciation.
- Pain: Needs repetition and phonetic hints.
- Constraint: May use desktop and mobile.
- Product implication: Repeat actions, pronunciation support, scenario grouping.

Use `templates/persona.md` for new personas.

## Business Goals

Until the business model is explicitly defined, evaluate work against these goals:

- Activation: users can find a useful phrase quickly on first visit.
- Retention: users return because packs cover real situations.
- Time-to-value: a user reaches a useful phrase with minimal steps.
- Trust: phrase content feels accurate, safe, and appropriate.
- Reach: the app works on mobile and can support more packs/languages.
- Maintainability: content and UI can evolve without rewriting the product.

Potential future business metrics:

- Conversion to paid packs or premium features.
- Number of active phrase packs used per user.
- Repeat usage by scenario.
- Cost per active user for AI-assisted features.

## North Star Metric

Candidate North Star Metric, pending instrumentation and validation:

- Successful phrase use per active user.

Until instrumentation exists, approximate it with:

- Search to phrase-card interaction.
- Copy action.
- Speech action.
- Pack selection followed by phrase interaction.

AI must not invent analytics implementation. If a metric is needed but not instrumented, propose instrumentation as a
separate product/engineering task.

## Product Strategy

The stages below describe a possible delivery path. Advancement is controlled by evidence and safety gates, not by the
existence of roadmap text.

MVP strategy:

- Keep the product simple and practical.
- Prioritize core phrase discovery and phrase usefulness.
- Prefer static curated content over complex AI generation until quality gates exist.
- Make the app reliable on mobile.
- Avoid features that add friction before the core workflow is validated.

Beta strategy:

- Add structured feedback loops.
- Improve content coverage and quality.
- Add analytics for activation and retention.
- Expand existing automated coverage for critical flows and make required checks enforceable.
- Consider offline behavior and mobile polish.

Production strategy:

- Harden monitoring, release practices, and security.
- Add clear ownership for content, platform, and product decisions.
- Introduce scalable content governance.
- Add AI features only with evals, safety checks, fallback, and human review where needed.

Scale strategy:

- Manage multiple language packs, markets, and user segments.
- Establish data-driven prioritization.
- Standardize architecture, testing, observability, and incident management.

## Roadmap Model

Roadmap stages:

MVP:

- Phrase browser, pack selection, search, phonetic hint, copy, speech, responsive UI.

Beta:

- Favorites or recently used phrases.
- More phrase packs and content validation.
- Basic analytics.
- Recorded manual QA regression evidence.
- Expanded critical-flow automated tests and enforced required checks.

Production:

- Release checklist and deployment discipline.
- Monitoring and error tracking.
- Offline/PWA hardening if required.
- Accessibility pass.
- Security and privacy baseline.

Scale:

- Content management workflow.
- Personalization.
- AI-assisted phrase suggestions or RAG over curated content, only with AI SDLC gates.
- Multi-platform support.

Use `templates/roadmap.md` for roadmap updates.

## Commercial Validation

For a new product, segment, or monetization model, follow `discovery-validation.md` before committing to a substantial
build. The opportunity brief must state:

- The painful job, trigger, frequency, and current workaround.
- Evidence level for each important claim, with dated sources and limitations.
- Direct and substitute competitors, including "do nothing" or manual work.
- Reachable distribution channels and the first ten-customer path.
- Pricing and willingness-to-pay hypothesis.
- Basic unit-economics assumptions: price, variable cost, gross margin, support burden, and refund risk.
- Pass/ambiguous/fail experiment thresholds and the resulting `Continue`/`Revise`/`Pause`/`Stop` decision.

Market size is context, not validation. TAM or a growing category cannot replace direct behavior evidence. Likewise,
competitor pricing is evidence that somebody charges, not that Polite's target user will pay Polite.

The current business model is unvalidated. Prices, revenue scenarios, or roadmap dates in discovery artifacts are
hypotheses until a human approves a test and users make a real commitment.

## Prioritization Framework

Default scoring model:

| Factor        | Score | Meaning                                                     |
| ------------- | ----- | ----------------------------------------------------------- |
| User value    | 1-5   | How strongly it improves the user outcome.                  |
| Strategic fit | 1-5   | How well it supports MVP, beta, production, or scale goals. |
| Confidence    | 1-5   | How much evidence supports the work.                        |
| Reach         | 1-5   | How many target users or flows it affects.                  |
| Effort        | 1-5   | How expensive it is, where 5 is high effort.                |
| Risk          | 1-5   | Product, security, operational, or technical risk.          |

Suggested formula:

```text
priority = (user value + strategic fit + confidence + reach) - effort - risk
```

Tie-breakers:

- Prefer learning over polish during MVP.
- Prefer reliability over novelty for production.
- Prefer maintainability when the same pattern will be reused.
- Prefer human approval when a business trade-off is ambiguous.

Use `templates/prioritization-score.md`.

## Product Gate Questions

Before implementation, AI Product Owner asks:

- Who benefits from this work?
- What did that person do the last time the problem occurred?
- Which claim is fact, which is inference, and what is its E0-E4 evidence level?
- What workaround or competitor do they use now?
- How can the first ten qualified users be reached without assuming viral distribution?
- What real commitment would demonstrate willingness to pay?
- Which current product stage does it serve?
- What user behavior or business metric should improve?
- What is the smallest useful version?
- What is out of scope?
- What pass, ambiguous, and fail thresholds inform the `Continue`, `Revise`, `Pause`, or `Stop` decision?
- Does this require human product approval?

## Product Artifacts

Required for new features:

- Feature brief.
- User story.
- Acceptance criteria.
- Prioritization score for significant roadmap items.
- Risk and approval note for sensitive flows.

Required for roadmap or strategy changes:

- Opportunity brief and evidence ledger.
- Experiment card for the next commitment test.
- Product vision update.
- Roadmap update.
- Decision log or ADR when technical direction changes.

## Human Approval Triggers

Human product approval is required for:

- Product strategy changes.
- Pricing or monetization decisions.
- New user segments that change the product direction.
- Legal, medical, financial, or safety-sensitive content.
- Launching AI-generated phrase content to users.
- Production release of business-critical workflows.
