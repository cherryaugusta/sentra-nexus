# ADR 005: Evaluation Surface as a Product Capability

- Status: Accepted
- Date: 2026-04-09

## Context

AI-assisted workflow systems need visible quality oversight in addition to inference-time recommendation support. Reviewer agreement, error patterns, and recommendation quality need product representation.

## Decision

Sentra Nexus includes a dedicated evaluation surface at `/demo/evaluation-center`.

The evaluation center surfaces recommendation quality signals separately from live decision support.

## Consequences

The product communicates a stronger governance posture and gives recommendation oversight a visible place in the system. The trade-off is an additional route to design and maintain.

## Outcome

The evaluation center is retained because recommendation oversight is part of a serious AI-enabled product, not only an offline engineering concern.
