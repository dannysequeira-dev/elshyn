# ADR-0004: Performance evidence and fallback

Status: Proposed

## Context

A faster microbenchmark does not prove a faster application.

## Decision

Require reproducible workload-level comparisons, size budgets, bounded queues and feature detection. Use native host fallbacks; no claim of feature parity until tested.

## Consequences

May choose simpler TypeScript on some paths. No performance marketing before evidence.
