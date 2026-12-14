---
name: abi-interop
description: "Use when working on WASM, C ABI, UniFFI, JSI or Dart FFI boundaries."
---
# Abi Interop

Read `AGENTS.md` and the relevant approved checkpoint before taking action. Until approval, produce proposals only.

Verify ABI/version, numeric widths, handles/buffers ownership, bounds, error mapping, panic containment, threading and no lock across foreign calls. Batch and benchmark crossing. Require common replay, malformed-input and lifecycle tests.

Return changed paths or findings, mapped requirements, exact checks and outcomes, missing evidence and risks. Do not make external changes or report unverified results as passing.

Use explicit version negotiation, fixed-width integers, validated lengths/alignment and opaque handles. Define who allocates/frees each buffer, thread affinity and destruction order; catch panics where appropriate, avoid UB even on invalid handles. Differential replay across Rust/WASM/native; fuzz malformed payloads. Read https://wasm-bindgen.github.io/wasm-bindgen/ and https://mozilla.github.io/uniffi-rs/ .
