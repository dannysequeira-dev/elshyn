# Internal engineering checkpoints

All checkpoints contribute to one public 1.0.0. They are not release phases. Main session coordinates contract changes; parallelize disjoint transport/platform/docs work only after C1 freezes contracts. No agent may publish independently. C8 is independent review and correction, not a paperwork step.

## C0 - Foundation approval

Approve name, license, contacts, scope, ADRs, support matrix draft, toolchain pins, real lockfiles and local baseline; declare verification hosts for every operating system and browser to be claimed.

## C1 - Contracts and evidence design

Freeze semantic/wire contracts and fixture formats, WASM initialization errors, versions/ABIs, performance workloads and budgets, runner matrix and threat model. Prototype WASM and C ABI choices and measure before deciding, following [c1-requirements.md](c1-requirements.md).

## C2 - Core engine

F01-F04, F06 and F08-F09 algorithms and the host-neutral F05 visibility/lifecycle policy, property tests, deterministic replay, bounded structures, native reference implementation. Record size and performance baselines and add regression checks.

## C3 - Transport and native host

F07/F10 native executor contracts, caller-supplied F05 signals through the C ABI, WASM, C ABI, ownership/fuzzing, differential replay; F11 packaging and clean install of the Rust and C ABI artifacts. Size and overhead regression checks.

## C4 - Web host

Full WASM web path with typed initialization errors, F07 worker transport, observers and lifecycle (F05 web signals), browser integration and vanilla example; F11 web packaging. Size and overhead regression checks.

## C5 - Web framework adapters

React, Vue, Svelte, Angular; F10 host-adapter contracts; F11 isolated packaging, lifecycle, contracts, SSR/import safety, framework examples. Duplicate-engine and size regression checks.

## C6 - Reserved (deferred)

Native mobile hosts and adapters are deferred to a provisional 2.0.0 (ADR-0010). No work, evidence or blocker for 1.0.0.

## C7 - Developer tools and docs integration

F12 standalone CLI with distribution and clean-consumer validation, F09 diagnostics/report schema, F13 game-loop reference example, all API references, docs site, Wiki parity and runnable guides. Docs already maintained from C1 onward.

## C8 - Cross-platform evidence and independent audit

All F01-F13 and target rows, dependency/FFI/security and architecture audit, realistic benchmarks, size/latency/memory gates, fixes and reruns. No skipped required evidence.

## C9 - Release readiness and authorization

Verify all F01-F13 evidence, freeze artifacts, F11 stage every registry package, F12 clean-install consumer tests including the CLI, complete site/wiki and brand/license/contacts, record hashes/SBOM/notes and obtain explicit release approval. Verify all publications before announcement.
