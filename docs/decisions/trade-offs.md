# Trade-Offs

## Overview

Sentra Nexus favours architectural clarity, explicit workflow semantics, governed AI support, reliability visibility, and layered verification over minimal setup and rapid demo construction.

## Key Trade-Offs

### Explicit Architecture

The repository uses more structure than a minimal demo in order to keep responsibilities clear.

### Feature-First Organisation

Route-facing capabilities are organised as features to preserve modularity across public and operational surfaces.

### Explicit Domain Layer

Workflow semantics are centralised in typed domain modules rather than embedded inside route components.

### Typed Services

Workflow assembly, recommendation generation, and telemetry remain outside the page layer.

### Deterministic Data

Seeded and scenario-based data are used instead of live backend integration to keep behaviour predictable and reviewable.

### Governed AI

The system presents AI as advisory decision support rather than autonomous execution.

### Visible Reliability

Operational state is surfaced directly instead of being hidden behind a happy-path UI.

### Layered Verification

The repository includes multiple verification layers rather than a lightweight visual-only setup.

## Summary

These trade-offs increase implementation effort, but they make the system stronger as a workflow-heavy, production-grade frontend project.
