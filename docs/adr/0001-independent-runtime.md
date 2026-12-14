# ADR-0001: Independent lightweight runtime

Status: Proposed

## Context

The engine must serve unrelated applications without forcing a framework or service.

## Decision

Keep a small host-independent core, composable modules and explicit lifecycle. Do not include sportsbook-specific logic or a renderer.

## Consequences

Simpler adoption; less automatic integration. Consumers remain responsible for rendering and business behavior.
