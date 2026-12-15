# C1 engineering requirements - recorded, not started

C1 is not authorized. No experiment or implementation here may run before approval. Nothing below freezes a contract.

## WASM isolation (F01, F10, AC10)

Compare conventional wasm-bindgen, isolated per-instance initialization and a minimal hand-written boundary. Measure size, startup latency, memory, boundary overhead and fault isolation. Reusing a compiled module must not imply sharing mutable runtime state.

## Resource management (F08)

Distinguish a cancellation request from confirmed termination. Capacity is not released while work may still be executing. Define executor-loss, timeout, late-report and cancellation semantics.

## Diagnostics and replay (F09)

Distinguish complete replay, valid-prefix replay, truncated traces and invalid traces. Diagnostics stay bounded, local and opt-in. Incomplete evidence is never presented as complete deterministic reproduction.

## Native ABI (F10)

Investigate ownership, opaque handles, handle generation width, stale-handle behavior, threading, buffer safety and panic containment. Freeze only after experiments and independent review.

## Integration topology (F11)

Avoid duplicating the engine across framework adapters. Validate packed artifacts and real consumer bundles, not only peer-dependency declarations.

## Performance (AC05)

Size budgets in [performance.md](../../docs/performance.md) are proposed, revised for a WASM-only engine. Record baselines before any threshold becomes a gate. Approve the AC09 traces, tolerance, frame count and step limit.
