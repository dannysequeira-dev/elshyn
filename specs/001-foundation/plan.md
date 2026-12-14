# Internal engineering checkpoints

All checkpoints contribute to one public 1.0.0. They are not release phases. Main session coordinates contract changes; parallelize disjoint transport/platform/docs work only after C1 freezes contracts. No agent may publish independently. C6 needs both Android and macOS/iOS environments. C8 is independent review and correction, not a paperwork step.

## C0 - Foundation approval

Approve name, license, contacts, scope, ADRs, support matrix draft, toolchain pins, real lockfiles and local baseline; confirm macOS/Xcode and real devices.

## C1 - Contracts and evidence design

Freeze semantic/wire contracts and fixture formats, fallback boundaries, versions/ABIs, performance budgets, runner matrix and threat model. Prototype FFI/WASM choices and measure before deciding.

## C2 - Core engine

F01-F06, F08-F09 algorithms, property tests, deterministic replay, bounded structures, native reference implementation.

## C3 - Transport and native host

F07/F10 native executor contracts, WASM, C ABI and chosen Kotlin/Swift generator, ownership/fuzzing, generated bindings, differential replay; finalize native packaging plan.

## C4 - Web host

Full WASM web path and explicit TS fallback subset, worker transport, observers and lifecycle, browser integration and vanilla example.

## C5 - Web framework adapters

React, Vue, Svelte, Angular; isolated packaging, lifecycle, contracts, SSR/import safety, framework examples.

## C6 - Native mobile hosts and adapters

Android/iOS utilities, Kotlin/Swift and React Native/Flutter, host executors and UI thread safety, native packages, real device tests and examples.

## C7 - Developer tools and docs integration

CLI, diagnostics/report schema, game-loop reference example, all API references, docs site, Wiki parity and runnable guides. Docs already maintained from C1 onward.

## C8 - Cross-platform evidence and independent audit

All F01-F13/target rows, dependency/FFI/security and architecture audit, realistic benchmarks, size/latency/memory gates, fixes and reruns. No skipped required evidence.

## C9 - Release readiness and authorization

Freeze artifacts, stage every registry package, clean-install consumer tests, complete site/wiki and brand/license/contacts, record hashes/SBOM/notes and obtain explicit release approval. Verify all publications before announcement.
