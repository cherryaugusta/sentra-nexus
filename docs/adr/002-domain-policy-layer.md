# ADR 002: Explicit Domain Policy Layer

- Status: Accepted
- Date: 2026-04-09

## Context

Sentra Nexus models workflows where evidence quality, approval requirements, decision constraints, confidence interpretation, and audit visibility matter across multiple routes.

If those behaviours were implemented directly in page components, the system would become inconsistent and difficult to test.

## Decision

The project uses an explicit domain layer under `src/domain/*` as the source of truth for shared workflow semantics.

The domain layer includes:

- entities
- types
- validators
- rules
- policies
- events
- value objects

Representative files include:

- `src/domain/types/workflow.ts`
- `src/domain/validators/case-validator.ts`
- `src/domain/rules/approval-rules.ts`
- `src/domain/rules/evidence-rules.ts`
- `src/domain/policies/decision-policy.ts`
- `src/domain/events/audit-event.ts`
- `src/domain/value-objects/confidence-band.ts`

## Consequences

Shared workflow behaviour remains reusable, typed, and testable. Page components remain focused on UI composition instead of owning policy logic. The trade-off is more explicit modelling than a smaller application would require.

## Outcome

The explicit domain layer is retained because stable workflow semantics are necessary for a policy-aware operational product.
