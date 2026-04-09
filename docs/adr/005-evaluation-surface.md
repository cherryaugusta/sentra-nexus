# ADR 005: Evaluation Surface as a Product Capability

- Status: Accepted
- Date: 2026-04-09

## Context

AI-assisted workflows require more than recommendation generation. Teams also need to understand how recommendation quality behaves over time, where reviewer agreement is weak, which unsafe examples exist, and where false positives or false negatives may affect operational trust.

If evaluation remains invisible or strictly offline, users and stakeholders cannot see how recommendation quality is being monitored. That weakens governance and makes the AI subsystem look less accountable.

The project needs evaluation to be visible as part of the operational product.

## Decision

Implement evaluation as an explicit product surface through the evaluation center.

The evaluation center should expose operationally relevant quality signals such as:

- reviewer agreement
- false positives
- false negatives
- unsafe examples
- calibration framing
- recommendation quality trends

This evaluation surface complements the AI decision-assist workspace rather than replacing it. One surface supports live recommendation review. The other supports oversight, quality interpretation, and governance.

## Rationale

This decision reflects the idea that responsible AI is not just about generating recommendations with rationale. It is also about showing how the system is monitored, reviewed, and challenged over time.

Evaluation is a product capability because it supports:

- trust in recommendation quality
- visibility into reviewer disagreement
- operational feedback loops
- governance conversations with stakeholders
- safer iteration of AI-assisted workflows

Making evaluation visible also strengthens the project as an engineering example because it demonstrates that AI systems need more than inference-time UX.

## Consequences

### Positive

- The product communicates a stronger governance posture.
- Evaluation becomes visible to users and reviewers, not just developers.
- AI quality concerns are easier to discuss during demos and interviews.
- Recommendation oversight is represented as an ongoing operational concern.

### Negative

- The application includes another surface that must be designed and maintained.
- Evaluation metrics can be misunderstood if not framed carefully.
- Some viewers may expect deeper analytics than a frontend-first demo should provide.

## Alternatives considered

### No evaluation surface

This was rejected because it leaves AI governance underrepresented.

### Evaluation only in documentation

This was rejected because it hides an important operational concern from the product itself.

### Fold evaluation into the recommendation page only

This was rejected because live decision support and system-level quality oversight are related but distinct concerns.

## Outcome

Sentra Nexus includes evaluation as a dedicated product surface so recommendation quality, disagreement, risk, and oversight remain visible parts of the operational control plane.
