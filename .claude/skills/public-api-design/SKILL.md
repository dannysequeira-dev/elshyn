---
name: public-api-design
description: "Use when designing or changing public contracts, errors, configuration, capabilities, versioning or language bindings."
---
# Public Api Design

Read `AGENTS.md` and the approved active spec before acting.

Specify semantics before signatures: lifecycle, units, ranges, errors, ownership, cancellation, threads, deterministic ordering, missing signals and backpressure. Avoid exposing host or internal layout types in the core. Use idiomatic adapters while preserving stable behavior, error codes and explicit capability status (no fallback engine). Create positive/negative fixtures and an API compatibility matrix. Test additive vs breaking changes, installed consumer use and documentation. Approve shared contracts before parallel adapter changes.

Return requirement IDs, changed paths or findings, commands and observed evidence, blockers and next review action. No external changes or gate bypass.
