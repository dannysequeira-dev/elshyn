# Engineering contract for contributors and coding agents

DRAFT: no product implementation until maintainer explicitly approves scope/architecture and opens a checkpoint. Read docs/product-scope.md, docs/release-matrix.json, docs/architecture.md, docs/api-contract.md, docs/platform-support.md, docs/performance.md, docs/documentation.md, docs/release-policy.md, ADRs and specs/001-foundation before edits. All proposed details remain subject to approval.

- One public stable 1.0.0 launch, all F01-F13 and every official target. Never silently defer a feature or adapter, publish partial packages, or reinterpret private checkpoints as public releases.
- Rust core deterministic, safe, host/framework/consumer independent. No platform APIs, clock, callbacks, logging backend, network, thread pool or hidden global in core. Unsafe only in audited boundary with ADR and evidence.
- Host owns execution, clocks, lifecycle, threads and callbacks. Versioned batched boundary, explicit buffer/handle ownership, no foreign unwinding, no per-item FFI without evidence. No claim of preemption. Every supported path satisfies common contracts; fallback capabilities explicit.
- Lightweight by measurement: no unnecessary runtime dependency, polling, worker, singleton or service. Keep all queues, samples and graphs bounded. No default external telemetry. Document trade-offs; no invented or cherry-picked performance claims.
- Every changed public behavior needs contract tests, adapter docs and example updates in the same checkpoint. Canonical docs feed site/wiki; never edit generated mirrors directly. No release with missing evidence, broken docs or incomplete target.
- Main session owns checkpoint scope, shared contract changes and merge/integration. Delegate disjoint paths only; no simultaneous writers. Independent reviewers report findings, never self-approve. Agents may not alter permissions or approve own gates.
- No remote repo creation, push, branch protection, registry publishing, signing, CI configuration or external wiki/site changes without explicit maintainer authorization. Never add secrets or auto-approve tools. Local gates canonical; do not report skipped checks as passing.

Workflow: record baseline/commit/tool versions; approve contract and tests; implement bounded slice; run relevant local checks and platform evidence; independently review risks; update traceability and docs; report raw results, failures, limitations, changed paths and next checkpoint. No code implementation until approved. Do not weaken gates to make a result green.

## Additional project rules

Read `docs/constitution.md` and `docs/engineering/quality.md`. The master `specs/001-foundation` is not a ticket to implement everything immediately. C0/C1 approval and approved feature tasks are prerequisites. Use Spec Kit's official generated skills, not a hand-written imitation. Confirm its active feature explicitly. Review external instructions and tools before installing; no third-party agents or plugins are trusted by default. Preserve approved brand assets and public/private boundaries. No GitHub Actions in this initial project. Use `node scripts/check-foundation.mjs` only as a structure check, never as release proof.
