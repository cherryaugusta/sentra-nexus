# ADR 003: Typed Service Boundaries

- Status: Accepted
- Date: 2026-04-09

## Context

Sentra Nexus assembles seeded workflow data, scenario configuration, recommendation logic, and telemetry signals into routed feature surfaces. Without clear service boundaries, page components would need to combine data access, transformation, policy interpretation, and recommendation assembly directly in the UI layer.

That would make features harder to test, harder to maintain, and more likely to drift into inconsistent behaviour.

The project needs a typed service layer that sits between feature pages and lower-level data or logic sources.

## Decision

Use typed service boundaries for workflow-oriented data access, recommendation generation, and telemetry capture.

Primary service modules include:

- `src/services/api/workflow-service.ts`
- `src/services/ai/recommendation-engine.ts`
- `src/services/telemetry/logger.ts`

Seed data and scenario configuration remain separate inputs under:

- `src/data/seed/*`
- `src/data/scenarios/scenario-config.ts`

Feature modules consume service outputs rather than reaching into multiple low-level sources ad hoc.

## Rationale

Typed service boundaries keep the feature layer focused on presenting and coordinating product behaviour. They reduce the amount of orchestration logic trapped inside route components and make important flows easier to test in isolation.

This decision is especially important because Sentra Nexus demonstrates:

- seeded operational views
- AI-assisted recommendation logic
- policy-aware decision support
- reliability and service-state visibility
- telemetry and audit-related activity

Services provide a stable place to assemble and shape those concerns.

Typed boundaries are preferred because they:

- reduce accidental mismatch between data producers and consumers
- make recommendation inputs and outputs inspectable
- help preserve domain invariants
- simplify tests by giving features predictable dependencies

## Consequences

### Positive

- Feature components remain cleaner and more focused on UI behaviour.
- Recommendation generation becomes easier to verify through contract tests.
- Scenario-based behaviour can be controlled without scattering conditional logic across pages.
- Telemetry logic stays centralised and easier to evolve.

### Negative

- Developers must decide carefully what belongs in a service versus the domain layer.
- Some simple data shaping may feel more formal than necessary for a small demo.
- Over time, service modules must be kept disciplined so they do not become unstructured catch-all layers.

## Alternatives considered

### Page-local orchestration

This was rejected because it increases duplication and makes complex product surfaces harder to maintain.

### Direct feature access to seed data

This was rejected because it couples pages too tightly to data source structure and weakens substitution boundaries for future backend integration.

### State-store-driven business assembly

This was rejected because state stores should manage interaction and shared UI context, not absorb all service orchestration responsibilities.

## Outcome

Sentra Nexus uses typed service boundaries so routed features can consume stable, testable, policy-aware outputs while keeping data assembly, recommendation generation, and telemetry concerns out of the page layer.
