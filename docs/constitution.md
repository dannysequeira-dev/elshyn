# Elshyn Constitution

Version: 1.0.0 | Ratified: 2026-12-14 by the maintainer | Amendments: explicit ADR and maintainer sign-off only.

## I. Independent, lightweight core

Rust is the authoritative full engine. The core MUST have no host APIs, framework, implicit clock, I/O, thread pool, hidden singleton, mandatory global runtime registry or telemetry. Runtime instances are independent and explicitly owned. Diagnostics are local, bounded and opt-in, and package imports are SSR-safe. Prefer the Rust standard library. Start with zero third-party runtime dependencies in core and base JS; exceptions require measured evidence and an ADR. Enforce bounded memory and work; favor simple data structures over speculative abstraction.

## II. Correctness and host ownership

Host adapters own execution, lifecycle, callbacks, clocks, UI thread affinity, executors and rendering. Use explicit capabilities and stable typed errors. Never advertise automatic optimization or preemption. Rust must not unwind through foreign ABI boundaries. Any unsafe code is narrowly isolated, justified and independently reviewed. Do not silently substitute a partial backend.

## III. Evidence before claims

Define contracts and acceptance tests before implementation. Use deterministic fixtures and tests for cancellation, overload, lifetime, replay, numerical boundaries and missing signals. Measure comparable real workloads, including overhead and adverse cases. No claim without repeatable evidence; missing, failed or skipped required checks block acceptance. Never weaken an approved threshold to obtain a green gate.

## IV. Portability without lock-in

All seven 1.0.0 integration targets (native Rust, C ABI, WASM with vanilla JS/TS, React, Vue, Angular, Svelte) must satisfy the approved capability matrix. Native mobile SDKs are deferred; keep the core portable and claim only environments with evidence. Implement platform-specific mechanics in hosts, not duplicated engine policy. Verify actual consumer package installations, lifecycle and device/browser compatibility. No consumer-specific coupling to EBENYRA or any other project.

## V. Complete first public release

All F01-F13, all seven targets and release criteria ship in one coordinated stable v1.0.0. Internal checkpoints and private artifacts are not public releases. Do not publish preview or placeholder packages. Only the maintainer authorizes public tags, releases, registry and website/Wiki changes.

## VI. Documentation and security by construction

Every public API, adapter, behavior change and limitation must have matching tests, runnable examples and canonical English docs. Generate the website and Wiki from one source; never publish draft API or benchmark claims. Default to local-only diagnostics, synthetic fixtures, minimal privileges and explicit privacy contracts. Report vulnerabilities privately via a verified route.

## VII. Governed execution

Spec Kit organizes specifications; the main Claude session coordinates bounded tasks, distinct file ownership and independent review. Agents cannot self-approve, change scope, bypass gates, change permissions or publish. Engineering is local-first: canonical validation scripts live in the repository, and GitHub Actions runs those same scripts on free standard hosted runners (ADR-0011). CI validates only; it holds no publishing or signing credential, and nothing is published because of a push, merge or tag. Record exact commands, versions, outputs, limitations, commits and review evidence. No product implementation before C0 and the relevant approved checkpoint; no autonomous external actions.

## Governance

The maintainer ratified these principles on 2026-12-14. Ratification does not approve C0. Changes require impact assessment, ADR and explicit maintainer approval. If documents conflict, stop and ask for resolution; the constitution and approved requirements control. No downstream tool may silently replace this canonical document. Mirror to `.specify/memory/constitution.md` only after official Spec Kit initialization and review.
