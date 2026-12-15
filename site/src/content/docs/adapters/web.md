---
title: "WebAssembly and vanilla JS/TS integration"
---

Status: design draft; not a working integration. No install commands or compatibility claims until verified.

## Target and distribution

Chromium, Firefox, WebKit; a mobile browser claim requires physical-device evidence. Planned distribution: npm. Candidate source: packages/web; crates/wasm.

## How it works

Browser host; requestAnimationFrame and feature-detected observers; the engine runs in WebAssembly, which is required; initialization failures are typed errors. The engine computes decisions using versioned shared contracts; this host is responsible for actual execution and lifecycle, not a second policy engine.

## Integration and release acceptance

1. Verify exact supported versions/ABIs, package install and initialization from a clean consumer.
2. Explain capability discovery, initialization errors, capability status, error codes, cancellation and backpressure.
3. Document lifecycle, ownership, thread affinity, frame source, worker/executor semantics, subscriptions and disposal.
4. Demonstrate scheduling, fixed/variable/grid virtualization, invalidation, resources, metrics and applicable host capabilities with runnable examples.
5. Provide troubleshooting, performance evidence with environment and limits, API reference links, and all relevant conformance tests.

All items are pending implementation and must be replaced by verified guidance before the public release.
