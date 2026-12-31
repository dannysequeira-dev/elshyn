# ADR-0006: Privacy and resource safety

Status: Accepted (maintainer, 2026-12-14).

## Context

An adaptive runtime can collect unnecessary information and consume unbounded resources.

## Decision

Local opt-in measurements only; no fingerprinting, background polling or remote telemetry by default. Explicit disposal, bounded buffers/queues, cancellation, fairness and documented overload behavior.

## Consequences

Some adaptive signals unavailable on certain hosts; degrade conservatively and report capabilities.
