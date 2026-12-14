---
name: rust-core
description: "Use when implementing or reviewing deterministic Rust scheduling, virtualization, reactivity, resources or metrics."
---
# Rust Core

Read `AGENTS.md` and the relevant approved checkpoint before taking action. Until approval, produce proposals only.

Read architecture and API contract. Keep host signals explicit, safe Rust, bounded structures and deterministic replay. Require property/unit tests and allocations/complexity evidence; reject host imports.

Return changed paths or findings, mapped requirements, exact checks and outcomes, missing evidence and risks. Do not make external changes or report unverified results as passing.

Model queue capacity, deterministic tie-breaking and overflow explicitly. Prefer safe ownership and fixed bounded structures; use property tests for scheduling and ranges. Benchmark sparse and saturated work. Read https://rust-lang.github.io/api-guidelines/ and https://nnethercote.github.io/perf-book/ .
