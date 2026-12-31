# Product scope - first stable release

One public product release, 1.0.0. All capabilities and official adapters below ship together. Internal checkpoints, local packages and private release candidates are not partial public releases. No product implementation starts before maintainer approval. The release matrix is normative after approval; scope changes require explicit review, not a silent deferral.

## Objective

Deliver a lightweight, framework-agnostic adaptive performance engine for interactive applications. Accept registered work and platform signals; compute bounded decisions; let the host execute. Preserve correctness, responsiveness, portability and predictable memory. No guaranteed acceleration for every workload or automatic optimization of arbitrary applications.

## Required features

| ID | Capability | Acceptance boundary |
| --- | --- | --- |
| F01 | Runtime lifecycle | Explicit instances, initialization, capabilities, suspend/resume, disposal; idempotent cancellation and cleanup. |
| F02 | Cooperative scheduling | Priority, fairness/aging, deadlines, continuation, cancellation, typed results; bounded queue, explicit backpressure. |
| F03 | Adaptive control | Frame budgets from measured cadence, bounded hysteresis and recovery, workload admission, configurable policy, deterministic replay. |
| F04 | Virtualization | Fixed/variable size ranges, measured-size updates, stable item identity and scroll anchoring, horizontal/vertical and grid ranges, bounded adaptive overscan. |
| F05 | Visibility and lifecycle | Viewport, background, resize and lifecycle signals; never suppress critical work solely because hidden. |
| F06 | Granular reactivity | Explicit dependency graph and invalidation, batching, cycle/error semantics and subscription cleanup; no replacement for framework state. |
| F07 | Worker execution | Optional web workers and host-supplied native executors, registered serializable compute, cancellation, bounded messages, inline execution of registered jobs with the same engine when workers are unavailable. |
| F08 | Resource prioritization | Registered resource tasks, budget/priority/concurrency limits, backpressure and cancellation; no replacement for networking or asset loading. |
| F09 | Local diagnostics | Opt-in exported metrics, bounded samples, traces/replay that state completeness, capability and backend-failure reporting; no remote collection. |
| F10 | Interop | Native Rust, C ABI, WASM and host adapters, versioned wire contract, consistent errors/ownership, cross-language fixtures. |
| F11 | Distribution | Installable independent packages, typed APIs, stable version and supported platform matrix, reproducible artifact evidence. |
| F12 | Developer experience | Standalone diagnostics CLI (`elshyn`) distributed and installable by clean consumers, examples for every target, complete website/wiki/API docs, security/governance and release process. |
| F13 | Graphics integration | Host-controlled game-loop/frame-budget reference example in Rust or web canvas with bounded work under changing frame cadence; no renderer or engine-specific dependency. |

## Required official targets

The 1.0.0 release is web-first and platform-independent (ADR-0010). Seven targets are mandatory: native Rust, the portable C ABI, WebAssembly with vanilla JavaScript/TypeScript, React, Vue, Angular and Svelte. All ship with independently installable artifacts and docs. The vanilla API must be usable from any web framework, with or without an official adapter. Exact browser, OS and framework version ranges are fixed at C0/C1. Platform-specific signals may be unavailable, but required semantic capabilities must work or return an explicit typed capability status where a host restriction genuinely prevents the operation. Browser engine execution requires WebAssembly: there is no TypeScript engine and no no-WASM fallback, and initialization failures are explicit typed errors. TypeScript covers host integration, execution, lifecycle, observers and framework adapters. Workers are optional to the consumer; they are mandatory to implement and test where supported.

## Deferred targets

React Native, Flutter, Kotlin/Android and Swift/iOS are deferred to a future mobile expansion, provisionally 2.0.0. Nothing about them blocks 1.0.0 and no mobile SDK, packaging or device work happens now. The core and C ABI must stay free of assumptions that would prevent it. This defers targets, not features: all F01-F13 ship in 1.0.0.

## Non-goals / explicit exclusions

- No second engine implementation: no TypeScript engine subset or no-WASM fallback.
- No renderer, UI kit, game engine, physics engine, animation engine, state management replacement, router, database, backend service or domain logic. No interception of arbitrary framework rendering or task preemption. No control over OS schedulers, CPU frequency or GPU clocks. No global monkey patches.
- No mandatory framework, network, cloud, telemetry, CDN, account, API key, cross-origin isolation or thread pool. No fingerprinting or raw app/customer data collection. No automatic remote update mechanism.
- No general server scheduler or Node server runtime; Node is a build/CLI host. No arbitrary closures crossing FFI or worker boundaries. No universal hard real-time deadlines. No claim of replacing framework virtualizers everywhere.
- No native mobile SDK or package in 1.0.0, and no bindings for other languages. Core/C ABI desktop support does not imply UI integrations. No Unity/Unreal/Godot/PixiJS adapter as a contractual dependency; the graphics reference example proves generic integration. Adding a named engine or OS is a scope decision, not an implied feature.
- No hosted SaaS, interactive CLI dashboard, install wizard, scaffolding generator or background daemon. CLI is an independent developer tool, not an app dependency.

## Release rule

All F01-F13, all listed platforms and deliverables and all release evidence are required for a single approved public release. Unsupported OS signals, offline mode and the WebAssembly requirement are documented limits, not excuses to omit promised work. No publication, external account setup or runtime implementation is authorized by this draft.
