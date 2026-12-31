# ADR-0002: Rust, WASM and native boundaries

Status: Accepted in part (maintainer, 2026-12-14): Rust authority, WebAssembly for the web and host ownership. The binding technique and the C ABI design stay proposed, assigned to C1.

Keep Rust as the authoritative complete engine; WASM for web, with wasm-bindgen as one candidate boundary; versioned C ABI as the native interop target, with its design decided at C1. Host owns clocks, execution, thread affinity, callbacks and platform signals. There is no TypeScript engine or no-WASM fallback (ADR-0010). The WASM boundary technique is chosen at C1 from measurements. Audit every unsafe block and prevent panic unwinding across ABI. Native bridging and WASM do not imply automatic performance gains. Mobile bindings are deferred (ADR-0010).
