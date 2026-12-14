# ADR-0002: Rust, WASM and native boundaries

Status: Proposed; supersedes the web-only design.

Keep Rust as the authoritative complete engine; wasm-bindgen for web; versioned C ABI for native interop and candidate UniFFI for Kotlin/Swift. Host owns clocks, execution, thread affinity, callbacks and platform signals. Compare batched boundaries and simple TS fallback; document capability differences. Audit every unsafe block and prevent panic unwinding across ABI. Native bridging and wasm do not imply automatic performance gains.
