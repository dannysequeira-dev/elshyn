# ADR-0004: Performance evidence

Status: Accepted in part (maintainer, 2026-12-14): the evidence requirement. Budgets, workloads and reference hardware stay proposed, assigned to C1.

## Context

A faster microbenchmark does not prove a faster application.

## Decision

Require reproducible workload-level comparisons, size budgets, bounded queues and feature detection. Hosts use feature detection for platform signals; there is no alternative engine (ADR-0010). No claim of feature parity until tested.

## Consequences

No performance marketing before evidence.
