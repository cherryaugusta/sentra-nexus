# ADR 004: Human-in-the-Loop AI

- Status: Accepted
- Date: 2026-04-09

## Context

Sentra Nexus includes an AI-assisted decision support surface, but the product is framed for regulated and accountability-sensitive workflows. In this context, an AI system should not behave as an invisible or autonomous decision-maker.

The product must show recommendation rationale, evidence relationships, confidence framing, approval constraints, blocked states, auditability, and explicit reviewer control. It must also avoid implying that model output is equivalent to policy approval.

## Decision

Adopt a human-in-the-loop AI architecture in which the recommendation engine is advisory, policy-aware, and explicitly constrained.

Recommendations must be surfaced with:

- suggested action
- rationale
- confidence value
- confidence band
- evidence traceability
- alternatives
- blocked-state reasons
- approval requirement visibility
- reviewer feedback and override affordances

AI-origin actions must remain visible in audit-related surfaces.

Evaluation must remain part of the product through the evaluation center rather than existing only as an offline engineering concern.

## Rationale

This decision aligns with the product�s intended seriousness. In operational workflows, users need to understand both what the AI suggests and why the suggestion may or may not be safe to act on.

Human-in-the-loop design is appropriate because:

- high-risk or critical cases may require explicit approval
- evidence may be missing, stale, or contradictory
- recommendations may be blocked by policy constraints
- reviewers need to inspect rationale and alternatives
- auditability requires visibility into machine-origin activity
- product trust depends on visible limitations, not hidden complexity

This design also better demonstrates responsible AI product thinking than a simplistic auto-approve or black-box assistant model would.

## Consequences

### Positive

- The AI subsystem is easier to explain and defend in regulated workflow contexts.
- Users retain explicit decision control.
- Recommendation limitations are surfaced instead of hidden.
- Auditability improves because machine-origin actions and reviewer overrides are visible.
- Evaluation and feedback loops become first-class product concerns.

### Negative

- The product may look less superficially automated than a fully autonomous AI demo.
- More UI space is needed for rationale, evidence traceability, and control surfaces.
- Some interactions require additional reviewer input instead of one-click automation.

## Alternatives considered

### Autonomous recommendation execution

This was rejected because it conflicts with the product�s governance and accountability goals.

### Minimal AI summary widget without evidence or policy framing

This was rejected because it obscures recommendation quality and weakens trust.

### Offline-only evaluation with no product surface

This was rejected because evaluation is part of responsible deployment, not only model development.

## Outcome

Sentra Nexus treats AI as governed decision support under human control. The product makes recommendation logic legible, limitations visible, and approval authority explicit.
