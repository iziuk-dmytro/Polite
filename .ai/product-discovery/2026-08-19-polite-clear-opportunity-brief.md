# Opportunity Brief: Polite Clear (`Зрозумій лист`)

## Metadata

- Working title: Polite Clear / `Зрозумій лист`.
- Owner: founder as Human Approver; AI Product Owner / Discovery Lead prepares evidence.
- Date and market snapshot: 2026-08-19, Slovakia first; Czechia is a later hypothesis.
- Decision outcome: Continue to E2 discovery only.
- Current evidence: E1. No Polite target-user interviews, payments, or retention evidence yet.
- Human product approval required: yes, before a pricing test, sensitive-document processing, or product-direction change.

## Segment And Trigger

- Narrow target segment: Ukrainian-speaking adults living in Slovakia who receive Slovak administrative letters and are
  not confident that translation alone tells them what to do.
- Triggering situation: a school, utility provider, landlord, or health-insurance administrator sends a letter containing
  an amount, date, reference number, requested action, or reply expectation.
- Job to be done: "Help me understand what this letter actually requires, verify the important details, and take the
  next step without exposing it in a public group or waiting for a fluent friend."
- Current workaround: Google Translate or DeepL camera translation, a friend/relative, community groups, the sender's
  help desk, or a paid professional for high-risk cases.
- Cost of the workaround: assumed time, anxiety, privacy exposure, and risk of missing an action. Frequency and severity
  have not been measured for the target segment.

## Claim Ledger

| Claim                                                                                                                                                                     | Type                | Level | Source and date                                                                                                                                                                                                                       | Market/sample                                  | Limitation                                                                              | Confidence |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- | ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- | --------------------------------------------------------------------------------------- | ---------- |
| 4.41 million non-EU citizens who fled Ukraine held temporary protection in the EU at the end of June 2026; Slovakia had the second-highest ratio at 27.2 per 1,000 people | Fact                | E1    | [Eurostat, 11 August 2026](https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20260811-1)                                                                                                                                 | EU administrative data                         | Measures protected population, not this problem or willingness to pay                   | High       |
| First-language explanations can reduce miscommunication for newly arrived migrants                                                                                        | Fact                | E1    | [OECD, _Introduction Measures for Newly-Arrived Migrants_](https://www.oecd.org/en/publications/introduction-measures-for-newly-arrived-migrants_5aeddbfe-en/full-report/component-9.html), published 2023-02-16, accessed 2026-08-19 | Cross-country policy review                    | Does not test a consumer mobile product in Slovakia                                     | Medium     |
| Camera and document translation are already widely available, so translation alone is not a defensible wedge                                                              | Fact plus inference | E1    | [Google Translate](https://translate.google.com/about/); [DeepL mobile apps](https://www.deepl.com/en/mobile-apps/), accessed 2026-08-19                                                                                              | Global products                                | Feature availability does not prove identical quality for Slovak administrative letters | High       |
| Adjacent official-letter assistants offer paid plans                                                                                                                      | Fact                | E1    | [Amtsbrief App Store listing](https://apps.apple.com/de/app/amtsbrief-post-%C3%BCbersetzer/id6787681296); [BriefCode](https://www.briefcode.de/en); [BehördenPilot](https://behordenpilot.de/), accessed 2026-08-19                   | Primarily German-language market               | Listings do not prove completed payments or Slovak/Ukrainian willingness to pay         | Medium     |
| Subscription app launches reached 14,700+ per month by January 2026, while apps launched before 2020 generated 69% of subscription revenue                                | Fact                | E1    | [RevenueCat, _State of Subscription Apps 2026: Business_](https://www.revenuecat.com/state-of-subscription-apps-2026-business), accessed 2026-08-19                                                                                   | RevenueCat report using AppFigures market data | Not specific to this segment and does not predict Polite Clear demand                   | Medium     |
| Source-backed actions, reminders, and replies are more valuable than raw translation for this segment                                                                     | Inference           | E1    | Derived from the alternatives above                                                                                                                                                                                                   | No direct Polite sample                        | Must be tested through recent behavior and a concierge workflow                         | Low        |
| Five supported scans for EUR 4.99 is acceptable                                                                                                                           | Assumption          | E0    | Founder test hypothesis, 2026-08-19                                                                                                                                                                                                   | None                                           | No price exposure or payment                                                            | Low        |
| Ukrainian community groups and partner organizations can recruit qualified users cheaply                                                                                  | Assumption          | E0    | Channel hypothesis, 2026-08-19                                                                                                                                                                                                        | None                                           | Access, moderation rules, reach, and conversion are unknown                             | Low        |

## Market And Alternatives

- Reachable first market: Ukrainian-speaking residents in Slovakia reachable through two permission-based community or
  partner channels. The actual accessible audience must be measured; the national population is not a reachable market.
- Bottom-up validation scenario: recruit 15 qualified interviewees, serve 10 consented concierge users, then expose 100
  qualified visitors to a real five-scan offer. Ten purchases at EUR 4.99 would be EUR 49.90 gross validation revenue.
  This is an experiment threshold, not a forecast.
- Revenue scenario only: 200 active subscribers at EUR 4.99 would be EUR 998 gross monthly revenue before VAT, platform,
  payment, OCR/model, support, refund, and hosting costs. No evidence currently supports reaching or retaining 200.
- Direct competitors: official-letter explanation tools such as Amtsbrief, BriefCode, and BehördenPilot, concentrated in
  the German market.
- Indirect alternatives: Google Translate, DeepL, friends, community groups, sender help desks, interpreters, and lawyers.
- Competitor pricing signal: adjacent tools list paid plans or prices for explanation workflows, but a complete
  Slovak/Czech app-store and web competitor audit is still required before positioning is approved.
- Positioning wedge: Ukrainian-first, Slovakia-specific, source-traceable actions rather than generic translation.
- Why the wedge may fail: low problem frequency, strong free human help, distrust of document upload, weak OCR, costly
  expert review, or general translators adding equivalent extraction and reminders.
- Distribution risk: subscription-app supply is growing quickly and revenue remains concentrated in older products, so a
  narrow reachable channel and real payment test matter more than merely shipping another mobile app.

## Business Hypothesis

- Payer and beneficiary: the Ukrainian-speaking resident receiving the letter.
- Pricing/billing hypothesis: three free examples or previews, then five supported scans for EUR 4.99; subscription is a
  later retention hypothesis, not the default.
- Gross-margin assumptions: unknown. Before an E3 test, estimate VAT, payment fees, OCR/model cost per page, encrypted
  storage, support/review time, refunds, and mobile-store fees if native billing is used.
- First distribution channel: two permission-based Ukrainian community organizations or moderated groups in Slovakia.
- Founder access or advantage: local access is an assumption to confirm; no partnership or audience is recorded yet.

## Candidate Solution

One-sentence promise: photograph a supported Slovak administrative letter and get a plain Ukrainian explanation, exact
source references, confirmed critical fields, a checklist/reminder, and a neutral Slovak reply draft.

Smallest testable outcome: the user correctly completes the next administrative action with less outside help.

In scope for a concierge or thin mobile-web prototype:

- Utility bills and service notices.
- School or childcare administrative notices.
- Health-insurance administration that does not interpret diagnosis, treatment, or clinical advice.
- User-redacted input where possible.
- OCR text alongside every extracted amount, date, reference number, and requested action.
- Explicit user confirmation of critical fields before a reminder or reply is created.
- Neutral reply draft that the user copies; no automatic submission.

Out of scope:

- Court, police, tax, debt-enforcement, immigration-decision, employment-dispute, or medical-treatment documents.
- Legal, tax, immigration, medical, or financial advice.
- Automatic form filing, signature, submission, payment, or deadline guarantee.
- General chat, a broad document vault, multi-country launch, or native-store release.

## Riskiest Assumptions

| Assumption                                                     | Current evidence | Next experiment                                                            | Pass threshold                                                                                             | Kill criterion                                                                         |
| -------------------------------------------------------------- | ---------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| The problem is recent, frequent, and costly enough             | E1 context only  | 15 behavior interviews                                                     | At least 8 show a qualifying letter from the last 90 days and a meaningful workaround cost                 | Fewer than 5 show the behavior, or most solve it safely in under five minutes for free |
| The workflow improves action completion without harmful errors | E0               | Human-reviewed concierge with 10 users and at least 30 supported documents | At least 8/10 complete the intended next step; zero wrong critical amounts, dates, or actions after review | Any uncontained harmful instruction or repeated critical extraction failure            |
| The segment will pay EUR 4.99 for five supported scans         | E0               | Real checkout after the concierge value is shown                           | At least 10% of 100 qualified visitors buy and at least five payments complete                             | Under 5% buy, excluding a diagnosed checkout failure                                   |
| The first channel is reachable                                 | E0               | Recruit through two permission-based channels                              | 15 qualified interviews recruited in 14 days within the approved budget                                    | Fewer than 8 qualified recruits or channel owners reject the use case                  |

## Risk And Trust

- Sensitive data: names, addresses, identifiers, account numbers, health-insurance information, signatures, and document
  metadata may be present.
- Legal/regulatory: GDPR purpose limitation, lawful basis, minimization, processor agreements, deletion, access requests,
  cross-border providers, and possible consumer-protection claims require review.
- Harmful-error risk: an invented or mistranscribed date, amount, or required action could cause financial or
  administrative harm.
- Consent and deletion: prototype data collection requires explicit informed consent, minimum retention, an immediate
  deletion path, and no model training use. Do not collect real documents until a privacy/PII policy and threat model are
  approved.
- Human fallback: manually verify every concierge result; send excluded/high-risk categories to an appropriate human
  professional or the original authority.

## Decision

- Decision: Continue to E2 discovery only.
- Rationale: the market and adjacent paid-offer/pricing signals justify interviews, while free translation, privacy risk,
  local competition uncertainty, and zero direct user evidence make a production build premature.
- Evidence level reached: E1.
- Human approval: pending for product direction, recruitment, pricing experiment, and handling any real document.
- Next review: after Experiment 01 or by 2026-09-02, whichever comes first.
