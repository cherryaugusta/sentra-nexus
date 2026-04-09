# Architecture Overview

Sentra Nexus is a frontend-first operational intelligence control plane for regulated, AI-assisted decision workflows, designed to demonstrate modular React architecture, policy-aware product modelling, explainable AI support, auditability, and production-minded UX.

## Purpose

Sentra Nexus is intentionally built as a serious internal control plane rather than a generic demo or a simple marketing shell. The architecture is designed to make the frontend layer materially visible as an engineering system: route composition, feature boundaries, typed domain logic, governed AI support, reliability surfaces, and operational UX are all explicit.

The application demonstrates how a React and TypeScript frontend can remain understandable as workflow complexity grows. It does that by separating presentation concerns from domain meaning, data access, local decision support, and state orchestration.

## Architectural goals

The architecture is designed around the following goals:

1. Keep domain behaviour reusable and testable outside of page components.
2. Preserve clear feature boundaries as the number of routes and surfaces grows.
3. Model regulated workflow constraints explicitly instead of burying them inside UI branches.
4. Support AI-assisted recommendations without presenting AI as autonomous.
5. Make evidence quality, auditability, and system state visible to users.
6. Keep the project easy to verify through layered automated tests and deterministic seeded data.

## System shape

At a high level, Sentra Nexus is organised into the following layers:

- application shell and route composition
- reusable UI primitives and layout foundations
- feature modules for route-level product surfaces
- typed domain entities, rules, validators, value objects, policies, and events
- typed service adapters and local recommendation logic
- seeded and scenario-based data sources
- client state stores for app, workspace, and filters
- testing layers covering unit, integration, contract, and end-to-end scopes

This structure keeps responsibilities narrow. Pages render and coordinate. Domain modules define meaning. Services adapt and assemble data. Stores hold interaction state. Tests verify each layer at the right level.

## Route and layout layer

The application shell is anchored by:

- `src/app/layout/site-layout.tsx`
- `src/app/providers/app-providers.tsx`
- `src/app/router/index.tsx`

This layer is responsible for:

- provider composition
- route registration
- shared navigation and shell framing
- cross-route visual consistency

The route layer should remain thin. It should focus on composing pages and providers rather than implementing business rules directly.

## Feature layer

The `src/features/*` structure groups route-facing functionality by product capability. Public product routes and operational control plane routes each live in their own feature modules. This keeps page logic, view composition, and feature-specific derivations close together without collapsing the entire application into a page-only architecture.

Examples include:

- `src/features/command-center/command-center-page.tsx`
- `src/features/intake-triage/intake-triage-page.tsx`
- `src/features/policy-decisions/policy-decisions-page.tsx`
- `src/features/ai-decision-assist/ai-decision-assist-page.tsx`
- `src/features/evaluation-center/evaluation-center-page.tsx`

Feature modules consume shared domain and service capabilities rather than re-defining them locally.

## Domain layer

The domain layer exists to keep workflow meaning stable and reusable. It is organised under `src/domain/` and includes:

- entities
- events
- policies
- rules
- types
- validators
- value objects

This layer contains the application�s shared operational vocabulary. It models cases, evidence, recommendations, approval requirements, evidence sufficiency, confidence interpretation, and audit semantics.

The domain layer is important because the application is not a decorative dashboard. It is a constrained operational surface. Decisions such as whether a recommendation is blocked, whether evidence is stale, or whether human approval is required should not be invented independently by each feature page.

## Service and AI support layer

Sentra Nexus uses typed frontend services rather than ad hoc page-local data shaping. Key modules include:

- `src/services/api/workflow-service.ts`
- `src/services/ai/recommendation-engine.ts`
- `src/services/telemetry/logger.ts`

The workflow service provides typed access to workflow-oriented data and scenario-aware views. The recommendation engine generates governed decision support from typed case and evidence inputs. The telemetry helper captures structured interaction and operational events in a form that is easy to test and evolve.

This service boundary keeps the feature layer from becoming a mixture of rendering logic, data assembly, and policy interpretation.

## Data and scenario layer

Seed and scenario configuration support deterministic, inspectable behaviour:

- `src/data/seed/cases.ts`
- `src/data/seed/evidence.ts`
- `src/data/scenarios/scenario-config.ts`

The seeded data gives the UI realistic operational content without depending on a live backend. Scenario configuration allows the product to demonstrate healthy, degraded, or exceptional states in a controlled way.

This is especially useful for:

- test determinism
- interview walkthroughs
- screenshot capture
- resilience and degraded-mode demonstrations

## State layer

The client state layer is intentionally scoped and explicit:

- `src/state/app/app-store.ts`
- `src/state/workspace/workspace-store.ts`
- `src/state/filters/filter-store.ts`

These stores support cross-surface state that should not be trapped in local component trees. They allow the application to maintain workspace context, shared filters, and app-level operational state without introducing hidden coupling.

The state layer is not a substitute for the domain layer. It stores interaction state and user context. Domain meaning remains defined in domain modules.

## Reliability and operational visibility

A core architectural decision in Sentra Nexus is that reliability should be visible in the product interface. The system surfaces:

- degraded mode
- latency signals
- service state
- stale evidence
- blocked approvals
- machine-origin actions in the audit timeline

This makes operational trust part of the product model rather than an afterthought. Users working in regulated or high-accountability environments need to understand not just the recommendation or workflow state, but also the quality and freshness of the system context around it.

## Human-in-the-loop AI architecture

The AI subsystem is deliberately advisory and policy-aware. Recommendations are presented with:

- rationale
- evidence traceability
- confidence value and confidence band
- alternatives
- blocked-state reasons
- approval requirements
- reviewer feedback and override paths

The architecture makes AI a bounded support capability rather than an autonomous actor. Human judgment remains explicit in the workflow, and AI-origin actions are visible where they matter.

## Testing strategy alignment

The architecture supports layered testing:

- unit tests for rules, policies, value objects, and telemetry helpers
- integration tests for user-facing page behaviour and interaction states
- contract tests for seeded data and recommendation outputs
- end-to-end tests for route rendering and critical flows

This testing model works because responsibilities are separated. Shared logic can be tested without booting the whole UI, while routed experiences can still be verified from the user perspective.

## Trade-offs

This architecture intentionally prefers clarity and explicitness over maximum short-term speed. It introduces more files and boundaries than a minimal demo would require. That cost is deliberate because the project is meant to demonstrate engineering judgment in a serious product context.

Key trade-offs include:

- more up-front structure in exchange for easier long-term reasoning
- explicit domain modelling in exchange for less ad hoc page logic
- governed AI framing in exchange for less superficially impressive automation
- deterministic seeded data in exchange for less backend realism

These trade-offs align with the project goal: demonstrate production-minded frontend architecture for regulated, AI-assisted workflows.

## Summary

Sentra Nexus is designed so that the frontend is not merely a visual wrapper around workflow concepts. The frontend is the place where workflow meaning, policy constraints, reliability communication, and human oversight become legible and usable. The architecture makes those concerns explicit through feature boundaries, typed domain modelling, typed service adapters, controlled state, governed AI support, and layered verification.
