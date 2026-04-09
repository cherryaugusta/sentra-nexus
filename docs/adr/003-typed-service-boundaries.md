# ADR 003: Typed Service Boundaries

- Status: Accepted
- Date: 2026-04-09

## Context

The system combines seeded workflow data, scenario configuration, recommendation logic, and telemetry across multiple routed features. Without service boundaries, route components would accumulate orchestration responsibilities that do not belong in the rendering layer.

## Decision

The project uses typed service modules under `src/services/*`.

Representative files include:

- `src/services/api/workflow-service.ts`
- `src/services/ai/recommendation-engine.ts`
- `src/services/telemetry/logger.ts`

These services consume deterministic inputs from:

- `src/data/seed/*`
- `src/data/scenarios/scenario-config.ts`

Features consume typed service outputs rather than coordinating low-level data sources directly.

## Consequences

Route components remain cleaner, recommendation flows remain easier to reason about, and telemetry remains centralised. The trade-off is additional indirection compared with a minimal implementation.

## Outcome

Typed service boundaries are retained because they improve maintainability and keep orchestration concerns out of the page layer.
