# ADR 002: Explicit Domain Policy Layer

- Status: Accepted
- Date: 2026-04-09

## Context

Sentra Nexus models constrained workflows where evidence quality, approval requirements, policy decisions, confidence interpretation, and blocked actions all matter. These behaviours appear in multiple surfaces, including:

- command center
- intake and triage
- policy decisions
- evidence explorer
- audit timeline
- AI decision-assist
- evaluation center

If those rules were implemented directly inside page components, the application would become inconsistent and difficult to test. Similar workflow cases could behave differently across screens, and product meaning would drift over time.

The project needs a shared domain layer that defines workflow language once and allows the UI to reuse it consistently.

## Decision

Adopt an explicit domain policy layer under `src/domain/` and keep reusable workflow meaning there.

Use domain modules for:

- core entities
- workflow types
- validation logic
- approval and evidence rules
- decision policies
- audit event definitions
- value objects such as confidence band

Representative files include:

- `src/domain/entities/*`
- `src/domain/types/workflow.ts`
- `src/domain/validators/case-validator.ts`
- `src/domain/rules/approval-rules.ts`
- `src/domain/rules/evidence-rules.ts`
- `src/domain/policies/decision-policy.ts`
- `src/domain/events/audit-event.ts`
- `src/domain/value-objects/confidence-band.ts`

## Rationale

The domain policy layer exists to ensure that business meaning does not depend on whichever page is currently rendering a case.

Examples of behaviour that should be shared rather than page-local include:

- whether evidence is sufficient
- whether evidence is stale
- whether approval is required
- whether a recommendation is blocked
- how confidence should be translated into a meaningful band
- how audit events distinguish human and machine origin

By centralising those behaviours, the application becomes easier to reason about and easier to test.

This decision supports:

- consistent workflow semantics across features
- better unit test coverage of important rules
- less duplication inside page components
- more reliable AI-assist behaviour because inputs and constraints are typed
- stronger auditability because business meaning is explicit

## Consequences

### Positive

- Domain behaviour can be tested independently from React.
- Features can share the same workflow language and policy logic.
- Important decisions become easier to review during interviews and code walkthroughs.
- Policy-aware product behaviour becomes more transparent.

### Negative

- The architecture introduces additional abstraction compared with embedding all logic in pages.
- Developers must maintain clear boundaries so domain modules do not become UI-aware.
- Some simple behaviours may initially feel slower to implement because they must be modelled explicitly.

## Alternatives considered

### Page-local rule implementation

This was rejected because it causes duplication, inconsistent behaviour, and weaker testability.

### Service-only policy logic

This was rejected because policies and rules are part of domain meaning, not merely data access or orchestration concerns.

### Loose utility collection without domain structure

This was rejected because it obscures intent and makes it harder to distinguish domain logic from generic helper code.

## Outcome

Sentra Nexus uses an explicit domain policy layer so workflow rules, evidence constraints, audit semantics, and recommendation guardrails remain stable, typed, reusable, and testable across the application.
