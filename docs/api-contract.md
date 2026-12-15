# Public API and host contract - proposal

Names are conceptual, not implemented. Freeze versioned semantics at C1, before adapter teams start. Use host-idiomatic wrappers around one semantic specification rather than identical language syntax.

## Host port

- Clock: monotonic timestamps and duration units; no wall-clock assumption; explicit conversion at boundaries. Frame cadence is observed, not assumed to be 60 Hz.
- HostSignals: visibility, lifecycle, frame sample, optional resource pressure/thermal and executor availability; missing signals are explicit Unknown, not zero.
- Task registry: host-owned callback or registered serializable job; opaque task IDs, priority, deadline, estimate, continuation and cancellation token.
- Engine: create/configure, submit, cancel, ingest signals, plan batch, report outcomes, virtual range, invalidate/subscribe, suspend/resume, metrics snapshot, dispose.
- Executor: run bounded cooperative steps, return typed result (completed/yielded/cancelled/failed), apply backpressure, maintain thread affinity. No arbitrary callback held in core and no reentrant callback while holding a lock.
- Capability discovery: versioned feature availability, active executor (worker or inline), limits, and typed initialization errors with distinct causes: WebAssembly unavailable, blocked by policy, load, compile, instantiate, version mismatch and memory. No unsupported feature silently ignored.
- Stable error vocabulary: invalid argument, unsupported capability, queue full, cancelled, disposed, timeout/deadline, incompatible ABI, host/worker failure. Specify ordering, lifetime, overflow, precision and result semantics before coding.
- Virtualization: stable keys, half-open ranges, fixed/variable size and grid, viewport and measured size updates, anchor retention, bounded overscan, invalid input and empty dataset behavior. Fixed range avoids O(total items) allocation.
- Reactivity: explicit dependency graph, batched invalidation, subscriptions/disposal, cycle behavior and bounded graph; no framework internals.
- Privacy: local policy signals are bounded; external metric export requires explicit request; no user payloads or device fingerprint.

## Conceptual web consumer

```ts
import { createRuntime } from '@elshyn/web';
const runtime = await createRuntime({ metrics: false });
const work = runtime.schedule({ priority: 'user-visible', run: step });
work.cancel();
runtime.dispose();
```

The browser engine requires WebAssembly. `createRuntime` rejects with a typed error naming the cause; it never substitutes another engine, fetches from an external CDN or initializes on import. Each call returns an independent, explicitly owned instance. Feature entrypoints remain independently importable. Each host uses idiomatic lifecycle and async conventions, not a copied JS callback shape. Document ownership of instances, handles, buffers, tasks and subscriptions at every boundary.

## Contract fixtures

Use language-neutral versioned fixture data (JSON acceptable for tests, not necessarily transport) with expected ranges, decisions, stable error codes and state transitions. Define tolerance for floating point and cross-platform integer overflow, deterministic ordering and replay semantics. Every adapter runs common fixtures plus host integration tests. Generate API references from actual code, never from this sketch.
