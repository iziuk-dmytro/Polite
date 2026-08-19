# Polite Product Discovery

This folder contains applied product-discovery evidence. It is not a backlog of approved features.

## Current Decision

As of 2026-08-19, the recommended hypothesis is **Polite Clear** (`Зрозумій лист`): a mobile-first assistant that helps
Ukrainian-speaking residents in Slovakia understand selected administrative letters, verify critical details, and draft
a neutral reply in Slovak.

Status: `Continue discovery`, evidence level E1. A learning prototype is allowed; a broad production build is not.

## Ranked Hypotheses

Scores are directional E1 judgments from current market evidence, not measured demand. Five is favorable; for safety
risk, five means high risk.

| Hypothesis                  | Pain/frequency | Reachable wedge | Revenue signal | Buildability | Safety risk | Decision                                       |
| --------------------------- | -------------- | --------------- | -------------- | ------------ | ----------- | ---------------------------------------------- |
| Polite Clear                | 4              | 4               | 3              | 4            | 4           | Test first; closest fit with Polite            |
| Polite Work / Voice2Cash    | 5              | 3               | 4              | 3            | 2           | Runner-up; crowded field-service/booking space |
| MoveProof CEE               | 3              | 3               | 4              | 4            | 3           | Consider if document trust is too risky        |
| Generic phrase subscription | 2              | 2               | 2              | 5            | 1           | Do not prioritize without direct evidence      |

Polite Clear ranks first because it extends Polite's language/trust direction and has a narrower Central European
localization wedge. It does not rank first because the demand is already validated; it is not.

## Active Artifacts

- `2026-08-19-polite-clear-opportunity-brief.md`: market snapshot, claim ledger, scope, risks, and decision.
- `2026-08-19-polite-clear-experiment-01.md`: first interview and behavior-evidence test.
- `2026-08-19-polite-clear-prototype-brief.md`: bounded `/clear` concept scope, acceptance criteria, and verification.

Advance the status only under `.ai/ai-sdlc/discovery-validation.md` and preserve disconfirming evidence.
