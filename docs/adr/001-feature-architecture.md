# ADR 001: Feature-First Frontend Architecture

- Status: Accepted
- Date: 2026-04-09

## Context

Sentra Nexus contains multiple public and operational routes with distinct responsibilities. The system requires clear route ownership, maintainable feature boundaries, and readable repository structure.

A flat page-centric structure would reduce clarity as the control plane grows. A purely technical structure without feature ownership would make route capabilities harder to locate and reason about.

## Decision

The project uses a feature-first frontend architecture.

The repository is organised as follows:

- `src/app/*` for application shell composition
- `src/components/*` for shared presentation primitives
- `src/features/*` for route-facing capabilities
- `src/domain/*` for typed workflow semantics
- `src/services/*` for typed operational services
- `src/state/*` for focused client state
- `src/tests/*` for layered verification

The correct router file remains `src/app/router/index.tsx`.

The correct provider file remains `src/app/providers/app-providers.tsx`.

The correct command-center files remain:

- `src/features/command-center/command-center-page.tsx`
- `src/features/command-center/use-command-center.ts`

## Consequences

This structure keeps route-facing capabilities modular, keeps repository navigation clear, and works well with a separate domain layer. The cost is additional structure compared with a smaller demo, but that cost is justified by improved clarity and maintainability.

## Outcome

Feature-first organisation is retained as the most suitable structure for a routed, workflow-heavy frontend system with multiple operational surfaces.
