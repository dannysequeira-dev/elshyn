---
title: "C ABI integration"
---

Status: design draft; not a working integration. No install commands or compatibility claims until verified.

## Target and distribution

Linux x64 and Windows x64 mandatory; macOS and ARM64 unverified. Planned distribution: GitHub Release + header. Candidate source: crates/ffi; bindings/c.

## How it works

C99 consumer; stable opaque handles, status codes, ownership and batched input/output. The engine computes decisions using versioned shared contracts; this host is responsible for actual execution and lifecycle, not a second policy engine.

## Integration and release acceptance

1. Verify exact supported versions/ABIs, package install and initialization from a clean consumer.
2. Explain capability discovery, initialization errors, capability status, error codes, cancellation and backpressure.
3. Document lifecycle, ownership, thread affinity, frame source, worker/executor semantics, subscriptions and disposal.
4. Demonstrate scheduling, fixed/variable/grid virtualization, invalidation, resources, metrics and applicable host capabilities with runnable examples.
5. Provide troubleshooting, performance evidence with environment and limits, API reference links, and all relevant conformance tests.

All items are pending implementation and must be replaced by verified guidance before the public release.
