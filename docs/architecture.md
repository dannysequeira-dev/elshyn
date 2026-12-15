# Architecture

## Dependency direction

Application -> framework adapter (optional) -> platform host -> transport/bindings -> Rust core. Native Rust can consume core directly. Native C consumers use the C ABI. No reverse imports. The Rust core never imports a runtime, DOM, UI framework, system clock, device API, network, logging service or consumer project. Preserve modular source organization without splitting every algorithm into a crate.

| Layer | Responsibility | Boundary |
| --- | --- | --- |
| core (Rust) | deterministic scheduling decisions, budgets, virtual range indexes, dependency graph, resource policy, bounded metrics | inputs, time and configuration explicit; no host execution or unsafe |
| wasm | WASM boundary (technique chosen at C1) | batched typed exchange, lazy initialization, no DOM |
| ffi | versioned C ABI, opaque handles, buffers/status | isolate and audit all unsafe; no unwinding across ABI |
| native host | clock, executor and platform-independent native support as needed | host owns threads; no framework dependency |
| web host | TypeScript, frame clock, visibility, observers, cooperative work, worker transport | import-safe SSR; loads WASM on explicit initialization only; no engine logic; no remote asset loader |
| framework adapters | idiomatic API, subscriptions, list/grid integration, lifecycle | depend only on stable public interfaces; no independent policies |
| CLI, docs, examples | developer tooling | never linked into consumer runtime |

Rust core modules: runtime, scheduler, policy, virtualization, reactivity, resources, metrics, contracts. Prefer safe Rust, std first, no external production core crates without ADR. Rust native + wasm32-unknown-unknown. The C ABI uses platform compiler toolchains and a versioned header. A new transport does not redefine policy.

## Execution model

Collect bounded platform samples -> core receives explicit timestamps/capabilities -> core issues an execution plan (task IDs, budgets, priorities, ranges, invalidations) -> host runs registered cooperative steps on correct executor -> host reports results -> policy adjusts at bounded cadence. No promise to preempt arbitrary synchronous work. Host callback stays in host registry. Cross boundary by batches, not per list item or reactive dependency edge; avoid unnecessary copying and allocations. Never hold locks while calling foreign code.

Worker execution is opt-in at runtime. Only registered transferable operations can run off-thread; UI updates return to main/UI executor. Use browser Worker/structured clone or transferable buffers, or native executors appropriate to the host. Avoid SharedArrayBuffer or isolation as default. Backpressure, fairness, cancellation, disposal and ordering must remain explicit in all modes. Backgrounding or thermal pressure changes future admission; never drop critical tasks implicitly.

## WASM and lightweight policy

Rust is the single authoritative implementation of engine algorithms. Browser execution requires WebAssembly; there is no TypeScript engine subset and no no-WASM fallback. TypeScript is responsible for host integration, execution, lifecycle, observers and framework adapters. Initialization failures are explicit typed errors, never silent degradation. No WASM startup on import, no polling, no mandatory worker and no external CDN. When workers are unavailable, registered jobs run inline through the same engine; this is an execution choice, not a second engine.

## Instances and ownership

One portable engine implementation; runtime instances are independent and explicitly owned by their creator. No mandatory global singleton or global runtime registry. Ownership, threading, lifecycle, cancellation, memory and error semantics are explicit at every boundary. Framework adapters receive or create an instance through public API and must not bring a second copy of the engine into a consumer bundle; C1 defines how that is proven with installed packages (peer dependencies alone are not proof).

## Native interoperability

The portable C ABI is a ratified 1.0.0 target; its design, ownership rules and versioning are decided at C1. A single semantic contract and shared replay vectors govern all bridges. Avoid JSON in hot paths; use explicit lengths, bounds, numeric widths and ABI version. Native ABI safety is an independent release gate.

## Portability

The core and C ABI must not assume a browser, a desktop OS or a particular thread model, so that later mobile integrations remain possible. This is an architectural property, not a support claim. Mobile SDKs are deferred (ADR-0010).

## Packaging

Cargo workspace and pnpm workspace for JS/docs. Private manifest flags until explicit authorization. Rust, C, web and each adapter independently consumable. ESM/type declarations for JS, separate optional entrypoints, lazy asset loading, no global side effects. No forced dependency on optional CLI, docs or examples.
