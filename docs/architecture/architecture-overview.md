# Architecture Overview

Sentra Nexus is a frontend-first operational intelligence control plane for regulated, AI-assisted decision workflows, designed to demonstrate modular React architecture, policy-aware product modelling, explainable AI support, auditability, and production-minded UX.

## System Purpose

Sentra Nexus is designed as a serious internal platform surface rather than a generic dashboard or marketing-heavy demo. The system focuses on workflow clarity, evidence visibility, policy-aware decisioning, auditability, reliability communication, and governed AI support.

The architecture is intentionally explicit so that the frontend carries meaningful product responsibility. Workflow semantics, approval constraints, evidence rules, recommendation boundaries, and operational state are represented clearly in both the codebase and the interface.

## Product Surfaces

The application is divided into two primary layers.

### Public Product Layer

The public routes establish platform framing, trust posture, architectural context, and product positioning:

- `/`
- `/about`
- `/platform`
- `/solutions`
- `/trust`
- `/security`
- `/architecture`
- `/case-study`
- `/contact`

### Operational Control Plane

The operational routes provide the system's core workflow capabilities:

- `/demo`
- `/demo/intake-triage`
- `/demo/workflow-operations`
- `/demo/policy-decisions`
- `/demo/incidents`
- `/demo/evidence-explorer`
- `/demo/audit-timeline`
- `/demo/analytics-lab`
- `/demo/ai-decision-assist`
- `/demo/evaluation-center`
- `/demo/system-health`

## Architectural Structure

### Application Layer

Application composition is defined in:

- `src/app/layout/site-layout.tsx`
- `src/app/providers/app-providers.tsx`
- `src/app/router/index.tsx`

This layer owns layout, route registration, provider composition, and shell-level consistency.

### Shared Component Layer

Reusable presentation elements live under:

- `src/components/ui/*`
- `src/components/navigation/*`
- `src/components/feedback/*`

This layer provides consistent visual building blocks without owning workflow-specific business rules.

### Feature Layer

Route-facing product capabilities live under `src/features/*`.

Representative examples include:

- `src/features/command-center/command-center-page.tsx`
- `src/features/command-center/use-command-center.ts`
- `src/features/intake-triage/intake-triage-page.tsx`
- `src/features/workflow-ops/workflow-ops-page.tsx`
- `src/features/policy-decisions/policy-decisions-page.tsx`
- `src/features/incidents/incidents-page.tsx`
- `src/features/evidence-explorer/evidence-explorer-page.tsx`
- `src/features/audit-timeline/audit-timeline-page.tsx`
- `src/features/analytics-lab/analytics-lab-page.tsx`
- `src/features/ai-decision-assist/ai-decision-assist-page.tsx`
- `src/features/evaluation-center/evaluation-center-page.tsx`
- `src/features/system-health/system-health-page.tsx`

### Domain Layer

Shared workflow semantics live under `src/domain/*`.

Representative files include:

- `src/domain/types/workflow.ts`
- `src/domain/entities/case.ts`
- `src/domain/entities/evidence.ts`
- `src/domain/entities/recommendation.ts`
- `src/domain/validators/case-validator.ts`
- `src/domain/rules/approval-rules.ts`
- `src/domain/rules/evidence-rules.ts`
- `src/domain/policies/decision-policy.ts`
- `src/domain/events/audit-event.ts`
- `src/domain/value-objects/confidence-band.ts`

The domain layer keeps approval requirements, evidence logic, policy constraints, confidence interpretation, and audit semantics stable and reusable across features.

### Services Layer

Typed services live under `src/services/*`.

Representative files include:

- `src/services/api/workflow-service.ts`
- `src/services/ai/recommendation-engine.ts`
- `src/services/telemetry/logger.ts`

These services provide workflow assembly, recommendation generation, and telemetry handling without pushing orchestration into page components.

### State Layer

Client state is managed through focused Zustand stores:

- `src/state/app/app-store.ts`
- `src/state/workspace/workspace-store.ts`
- `src/state/filters/filter-store.ts`

State stores manage UI and workspace state while domain meaning remains in the domain layer.

### Data Layer

Deterministic data sources live under:

- `src/data/seed/cases.ts`
- `src/data/seed/evidence.ts`
- `src/data/scenarios/scenario-config.ts`

This supports predictable product behaviour, repeatable tests, and stable demonstrations.

## AI Support Model

The AI subsystem is intentionally governed. Recommendations are advisory and surfaced with rationale, evidence traceability, confidence framing, alternatives, blocked-state visibility, and approval requirement context.

The product does not present AI as autonomous. Human authority remains explicit, and machine-origin activity is visible in audit flows.

## Reliability Model

Operational trust is represented directly in the interface through service-state visibility, degraded-mode context, stale evidence handling, blocked approvals, incident framing, and audit visibility.

This is a deliberate product decision. Internal workflow systems need to communicate system conditions as part of normal use.

## Verification Alignment

The architecture supports layered verification:

- unit tests for shared workflow logic
- integration tests for route-level behaviour
- contract tests for seeded data and recommendation output
- end-to-end tests for public and demo routes

## Summary

Sentra Nexus uses explicit architecture because the system is intended to demonstrate serious frontend engineering for workflow-heavy, policy-aware, AI-assisted product surfaces. The repository structure, domain modelling, service boundaries, reliability visibility, and verification model all reinforce that goal.
