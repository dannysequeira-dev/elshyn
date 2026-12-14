# Architecture - proposed

## Dependency direction

Application -> framework adapter (optional) -> platform host -> transport/bindings -> Rust core. Native Rust can consume core directly. Native C consumers use the C ABI. No reverse imports. The Rust core never imports a runtime, DOM, UI framework, system clock, device API, network, logging service or consumer project. Preserve modular source organization without splitting every algorithm into a crate.

| Layer | Responsibility | Boundary |
| --- | --- | --- |
| core (Rust) | deterministic scheduling decisions, budgets, virtual range indexes, dependency graph, resource policy, bounded metrics | inputs, time and configuration explicit; no host execution or unsafe |
| wasm | wasm-bindgen bridge and generated glue | batched typed exchange, lazy initialization, no DOM |
| ffi | versioned C ABI, opaque handles, buffers/status | isolate and audit all unsafe; no unwinding across ABI |
| uniffi | generated Kotlin/Swift binding candidate | thin typed surface; benchmark against JNI/direct C; no algorithms |
| native host | clock, executor and platform-independent native support as needed | host owns threads; no framework dependency |
| web host | TypeScript, frame clock, visibility, observers, cooperative work, worker transport | import-safe SSR; no mandatory WASM at import or remote asset loader |
| Android/iOS hosts | native frame, lifecycle, executor, capability and platform signal integration | Android Choreographer; iOS CADisplayLink; optional thermal/memory signals; never access UI off its allowed thread |
| framework adapters | idiomatic API, subscriptions, list/grid integration, lifecycle | depend only on stable public interfaces; no independent policies |
| CLI, docs, examples | developer tooling | never linked into consumer runtime |

Rust core modules: runtime, scheduler, policy, virtualization, reactivity, resources, metrics, contracts. Prefer safe Rust, std first, no external production core crates without ADR. Rust native + wasm32-unknown-unknown. Native ABIs use platform compiler toolchains, headers and generated bindings. A new transport does not redefine policy.

## Execution model

Collect bounded platform samples -> core receives explicit timestamps/capabilities -> core issues an execution plan (task IDs, budgets, priorities, ranges, invalidations) -> host runs registered cooperative steps on correct executor -> host reports results -> policy adjusts at bounded cadence. No promise to preempt arbitrary synchronous work. Host callback stays in host registry. Cross boundary by batches, not per list item or reactive dependency edge; avoid unnecessary copying and allocations. Never hold locks while calling foreign code.

Worker execution is opt-in at runtime. Only registered transferable operations can run off-thread; UI updates return to main/UI executor. Use browser Worker/structured clone or transferable buffers, Dart isolates or native executors appropriate to the host. Avoid SharedArrayBuffer or isolation as default. Backpressure, fairness, cancellation, disposal and ordering must remain explicit in all modes. Backgrounding or thermal pressure changes future admission; never drop critical tasks implicitly.

## WASM and lightweight policy

Rust is the authoritative full implementation. Benchmark simple TypeScript paths for low-cost orchestration and a bounded no-WASM fallback with explicit capability reporting. Do not maintain a second full engine in TS. Full web functionality is available on the declared WASM backend; strict initialization returns a typed error if it cannot be loaded. A caller may select the supported subset without WASM. Any optimized alternate backend must pass semantic differential fixtures for the capabilities it claims. No unconditional WASM startup, polling, worker or CDN.

## Native interoperability

React Native New Architecture uses typed Codegen/TurboModules and a narrow C++/JSI-to-C bridge only where measurements justify it. Flutter uses dart:ffi and build hooks/native assets; longer operations must not block the UI isolate. Kotlin and Swift use UniFFI as a candidate, not a requirement; compare generated code, JNA runtime cost, JNI/direct C alternatives and threading before accepting. Android AAR and iOS XCFramework/Swift package handle bundling separately. A single versioned semantic contract and shared replay vectors govern all bridges. Avoid JSON in hot paths; explicit lengths, bounds, numeric widths and ABI version. Native ABI safety is an independent release gate.

## Packaging

Cargo workspace, pnpm workspace for JS/docs, separate Gradle, SwiftPM and Dart tooling. Private manifest flags until explicit authorization. Rust, C, web and each adapter independently consumable. ESM/type declarations for JS, separate optional entrypoints, lazy asset loading, no global side effects. Android/iOS host utilities may be shared across mobile integrations where packaging and measurements support reuse; no mandatory RN/Flutter dependency for Kotlin/Swift. No forced dependency on optional CLI, docs or examples.
