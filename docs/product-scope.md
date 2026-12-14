# Product scope - proposed first stable release

One public product release, 1.0.0. All capabilities and official adapters below ship together. Internal checkpoints, local packages and private release candidates are not partial public releases. No product implementation starts before maintainer approval. The release matrix is normative after approval; scope changes require explicit review, not a silent deferral.

## Objective

Deliver a lightweight, framework-agnostic adaptive performance engine for interactive applications. Accept registered work and platform signals; compute bounded decisions; let the host execute. Preserve correctness, responsiveness, portability and predictable memory. No guaranteed acceleration for every workload or automatic optimization of arbitrary applications.

## Required features

| ID | Capability | Acceptance boundary |
| --- | --- | --- |
| F01 | Runtime lifecycle | Explicit instances, initialization, capabilities, suspend/resume, disposal; idempotent cancellation and cleanup. |
| F02 | Cooperative scheduling | Priority, fairness/aging, deadlines, continuation, cancellation, typed results; bounded queue, explicit backpressure. |
| F03 | Adaptive control | Frame budgets from measured cadence, bounded hysteresis and recovery, workload admission, configurable policy, deterministic replay. |
| F04 | Virtualization | Fixed/variable size ranges, measured-size updates, stable keys and anchoring, horizontal/vertical and grid ranges, bounded adaptive overscan. |
| F05 | Visibility and lifecycle | Viewport, background, resize and lifecycle signals; never suppress critical work solely because hidden. |
| F06 | Granular reactivity | Explicit dependency graph and invalidation, batching, cycle/error semantics and subscription cleanup; no replacement for framework state. |
| F07 | Worker execution | Optional web workers and platform-appropriate executors/isolates, registered serializable compute, cancellation, bounded messages, inline cooperative fallback. |
| F08 | Resource prioritization | Registered resource tasks, budget/priority/concurrency limits, backpressure and cancellation; no replacement for networking or asset loading. |
| F09 | Local diagnostics | Opt-in exported metrics, bounded samples, traces/replay, capability and fallback reporting; no remote collection. |
| F10 | Interop | Native Rust, C ABI, WASM and host adapters, versioned wire contract, consistent errors/ownership, cross-language fixtures. |
| F11 | Distribution | Installable independent packages, typed APIs, stable version and supported platform matrix, reproducible artifact evidence. |
| F12 | Developer experience | Standalone diagnostics CLI, examples for every target, complete website/wiki/API docs, security/governance and release process. |
| F13 | Graphics integration | Host-controlled game-loop/frame-budget reference example in Rust or web canvas; no renderer or engine-specific dependency. |

## Required official targets

Rust native and C ABI, vanilla web (JS/TS), React, Vue, Svelte, Angular, React Native Android/iOS, Flutter Android/iOS, Kotlin Android, Swift iOS. All ship with independently installable artifacts and docs. Exact SDK, browser, OS and framework version ranges are fixed at C0/C1 using available real hardware. Platform-specific signals may be unavailable, but required semantic capabilities must work via the supported backend or return an explicit typed capability status where a host restriction genuinely prevents the operation. The full browser engine is supported on the declared WASM path; a no-WASM fallback is a bounded, documented subset, not a claim of identical features. Workers are optional to the consumer; they are mandatory to implement and test where supported.

## Non-goals / explicit exclusions

- No renderer, UI kit, game engine, physics engine, animation engine, state management replacement, router, database, backend service or domain logic. No interception of arbitrary framework rendering or task preemption. No control over OS schedulers, CPU frequency or GPU clocks. No global monkey patches.
- No mandatory framework, network, cloud, telemetry, CDN, account, API key, cross-origin isolation or thread pool. No fingerprinting or raw app/customer data collection. No automatic remote update mechanism.
- No general server scheduler or Node server runtime; Node is a build/CLI host. No arbitrary closures crossing FFI or worker boundaries. No universal hard real-time deadlines. No claim of replacing framework virtualizers everywhere.
- Official mobile targets are Android/iOS, not Flutter Web/desktop, React Native Windows/macOS, Kotlin Multiplatform/JVM desktop, Swift macOS/watchOS or other languages. Core/C ABI desktop support does not imply UI integrations. No Unity/Unreal/Godot/PixiJS adapter as a contractual dependency; the graphics reference example proves generic integration. Adding a named engine or OS is a scope decision, not an implied feature.
- No hosted SaaS, interactive CLI dashboard, install wizard, scaffolding generator or background daemon. CLI is an independent developer tool, not an app dependency.

## Release rule

All F01-F13, all listed platforms and all release evidence are required for a single approved public release. Unsupported OS signals, offline mode and explicit no-WASM fallback behavior are documented limits, not excuses to omit promised work. No publication, external account setup or runtime implementation is authorized by this draft.
