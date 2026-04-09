# ADR 001: Feature-First Frontend Architecture

- Status: Accepted
- Date: 2026-04-09

## Context

Sentra Nexus includes both a public product layer and a multi-surface operational control plane. The application needs to demonstrate strong frontend architecture, typed domain modelling, policy-aware workflows, explainable AI support, and production-minded UX.

A flat page-only structure would make the repository harder to reason about as the number of routes and operational surfaces grows. A purely technical layering model without feature boundaries would also make route-level ownership less clear and increase the chance of unrelated concerns drifting together.

The project requires a structure that keeps product capabilities understandable while preserving reuse of shared primitives, domain rules, and services.

## Decision

Adopt a feature-first frontend architecture for routed product surfaces.

Use:

- `src/features/*` for route-facing capabilities and page composition
- `src/components/*` for reusable UI primitives and shared presentation pieces
- `src/app/*` for providers, layout, and router composition
- `src/domain/*` for reusable workflow meaning and constraints
- `src/services/*` for typed adapters and recommendation logic
- `src/state/*` for shared client state concerns

The router remains in `src/app/router/index.tsx`.

Application provider composition remains in `src/app/providers/app-providers.tsx`.

Feature structure for the command center remains:

- `src/features/command-center/command-center-page.tsx`
- `src/features/command-center/use-command-center.ts`

## Rationale

This decision aligns the repository with how users experience the product. Each routed surface represents a meaningful product capability, such as command center, policy decisions, incidents, or evaluation center. A feature-first structure keeps each capability visible and makes route ownership easier to understand.

At the same time, it avoids duplicating shared business logic because the feature layer consumes typed domain and service modules instead of inventing local rules independently.

This approach supports:

- clear route-to-feature mapping
- modular growth as more product surfaces are added
- reuse of shared domain rules and UI primitives
- easier navigation during interviews and code review
- better alignment between product language and code layout

## Consequences

### Positive

- Routed capabilities remain easy to locate and evolve.
- Shared primitives can stay focused and reusable.
- Domain logic stays separate from page rendering.
- The repository communicates intent clearly to reviewers and collaborators.
- Testing can target features, shared logic, and routes at the appropriate level.

### Negative

- The repository contains more files and directories than a minimal demo.
- Developers must be disciplined about deciding whether code belongs in features, components, domain, services, or state.
- Some small utilities may feel slightly more distant than in a tightly collapsed structure.

## Alternatives considered

### Flat page-centric structure

This was rejected because it encourages page-local business logic and makes the control plane harder to scale.

### Pure technical layering without feature modules

This was rejected because route-level capabilities become less discoverable, especially when the application includes many operational workspaces with different responsibilities.

### Single dashboard-style demo surface

This was rejected because it would underrepresent the product scope and fail to demonstrate route composition, feature boundaries, and operational UX diversity.

## Outcome

The accepted architecture makes Sentra Nexus easier to navigate, easier to explain, and easier to extend while preserving the separation between product features, shared presentation primitives, typed domain behaviour, and typed service boundaries.
