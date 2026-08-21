# Product Discovery And Validation

This playbook prevents Polite from confusing an attractive idea, a market statistic, or an AI-generated concept with a
validated business. It applies before substantial implementation of a new product, segment, pricing model, or major
roadmap direction.

## Core Rule

Secondary research can show that a market and problem may exist. Only observed target-user behavior can show that the
problem is real for the chosen segment. Only a concrete commitment can support willingness-to-pay claims.

Use precise language:

- `assumption`: not yet supported.
- `signal`: indirect or limited evidence.
- `validated for the next step`: a predeclared experiment passed.
- `validated business`: do not use this phrase before repeat payment and retention evidence exists.

## Evidence Ladder

| Level | Evidence                                                                                       | What it permits                                                                                                                                   |
| ----- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| E0    | Founder or AI assumption                                                                       | Research and interview planning only                                                                                                              |
| E1    | Current credible secondary research, competitor behavior, search/community signals             | Rank hypotheses, recruit interviews, and build a bounded non-production interview prototype that uses no real user data or production integration |
| E2    | Interviews or observation of recent target-user behavior and current workarounds               | Design a concierge or prototype test                                                                                                              |
| E3    | Repeated use, deposit, preorder, paid pilot, signed letter of intent, or equivalent commitment | Build the smallest MVP needed to deliver the tested outcome                                                                                       |
| E4    | Repeat payment, retention, referrals, or expansion from real users                             | Invest in automation, scale, and broader roadmap work                                                                                             |

Evidence expires. Record source, publication or observation date, market, segment, sample, limitation, and confidence.
Re-check time-sensitive claims before a decision.

## Discovery Artifacts

For a new product direction, create:

- An opportunity brief from `templates/opportunity-brief.md`.
- One experiment card per risky assumption from `templates/experiment-card.md`.
- A claim ledger that separates fact, inference, and assumption.
- A decision record: `Continue`, `Revise`, `Pause`, or `Stop`.

The brief must cover:

- Narrow target segment and triggering situation.
- Current behavior and alternatives, including doing nothing.
- Pain intensity and frequency.
- Reachable market, estimated bottom-up rather than only broad TAM.
- Competitors, substitutes, positioning, pricing, and acquisition channels.
- Willingness-to-pay hypothesis and how it will be tested.
- First distribution channel and why the founder can access it.
- Riskiest assumptions, safety/privacy constraints, and kill criteria.

## Research Rules

- Prefer primary and authoritative sources for market size, regulation, platform capability, and competitor pricing.
- Date every market snapshot and link the source near the claim.
- Distinguish what a source states from the team's inference.
- Never treat app-store reviews, competitor existence, downloads, or a large TAM as direct proof that this segment will
  pay for this product.
- Analyze the user's current workaround and the cost of switching, not only competitor feature lists.
- Compare distribution: who reaches the user, through which channel, and at what likely cost or partnership burden.
- Use a reachable-market calculation such as `qualified people reachable through the first channel × realistic
conversion × test price`; label it as a scenario, not a forecast.

## Interview Rules

Ask about recent behavior rather than hypothetical enthusiasm:

- "Show me the last time this happened."
- "What did you do next?"
- "What did it cost in time, money, stress, or lost work?"
- "Which tool or person helped?"
- "What have you already paid for?"

Do not count friends, leading questions, compliments, waitlist email addresses, or "I would use it" as payment
validation. Record disconfirming evidence and segment mismatches.

Default starting point for a narrow consumer or solo-business hypothesis is 10-15 qualified conversations across at
least two candidate subsegments. This is a planning default, not a universal statistical claim; change it only with a
written reason.

## Experiment Sequence

Use the cheapest experiment that can invalidate the riskiest assumption:

1. Problem interviews and observation.
2. Concierge service using real inputs with informed consent.
3. Clickable or thin workflow prototype.
4. Real price request, deposit, preorder, or paid pilot.
5. Small MVP for repeat-use and retention testing.

Every experiment must declare before launch:

- Hypothesis and evidence level sought.
- Segment and recruitment channel.
- Method, timebox, and maximum budget.
- Primary metric and pass/fail threshold.
- Safety, privacy, and consent controls.
- What the team will do for pass, ambiguous, and fail outcomes.

Do not move thresholds after seeing results without recording that change as a new experiment.

## Opportunity Gate

Before substantial MVP implementation for a new product direction, all of the following must be true:

- The target segment and triggering problem are specific.
- E2 evidence shows the problem and workaround in recent behavior.
- The first distribution channel has been tested or has a concrete recruitment path.
- E3 evidence from a completed real price or commitment test exists. Scheduling the test authorizes only the bounded
  prototype or concierge work needed to run it, not substantial production automation.
- The MVP tests one outcome and excludes adjacent product lines.
- Pass/ambiguous/fail experiment thresholds are written.
- Privacy, legal, safety, and platform constraints are reviewed.
- The human approver accepts the product direction and pricing experiment.

An interactive prototype or concierge test may be built at E1-E2 when its purpose is learning and it cannot be mistaken
for a production-ready product. Production automation, broad architecture, and scale work are blocked until the relevant
evidence exists.

## Monetization And Distribution Gate

Pricing is a hypothesis until someone is asked to make a real commitment. Prefer tests that create a credible cost to
saying yes: payment, deposit, scheduled paid onboarding, signed pilot, or procurement step.

Before calling a monetization model supported, record:

- Payer and beneficiary.
- Price, billing unit, and alternative being replaced.
- Gross margin assumptions, including AI/OCR/payment/platform costs.
- Refund and cancellation expectations.
- First acquisition channel and target customer-acquisition ceiling.
- Evidence from actual commitments and repeat use.

## Decision Outcomes

- `Continue`: the predeclared threshold passed; name the next riskiest assumption.
- `Revise`: evidence supports the problem but not the segment, workflow, channel, or price; state exactly what changes.
- `Pause`: evidence is insufficient and another dependency must be resolved.
- `Stop`: a kill criterion was met; preserve learning and do not quietly restart the same hypothesis under a new name.

## Polite-Specific Baseline

Polite's current phrase-browser implementation is an engineering MVP, not a validated paid product. Until direct
behavior, payment, and retention evidence is recorded, its personas, roadmap, monetization ideas, and any proposed pivot
remain hypotheses.
