# ADR 004: Human-in-the-Loop AI

- Status: Accepted
- Date: 2026-04-09

## Context

Sentra Nexus includes AI-assisted recommendation support in a workflow environment where evidence, approval, accountability, and auditability matter. Autonomous execution would misrepresent the appropriate role of AI in this context.

## Decision

The project adopts a human-in-the-loop AI model.

The AI subsystem is designed so that:

- recommendations are advisory
- rationale is visible
- evidence traceability is visible
- confidence value and confidence band are visible
- blocked-state reasons are explicit
- approval requirements remain explicit
- reviewer control remains visible
- machine-origin actions are visible in audit flows
- evaluation is represented in-product

## Consequences

The AI subsystem remains credible and reviewable in a policy-aware workflow context. The trade-off is a less theatrical AI experience than autonomous demo patterns.

## Outcome

The human-in-the-loop model is retained because it is appropriate for a constrained, accountability-sensitive operational product.
