<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="brand/logos/lockup-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="brand/logos/lockup-light.svg">
    <img src="brand/logos/lockup-light.svg" alt="ELSHYN — Performance that adapts" width="360">
  </picture>
</p>

<p align="center"><strong>One engine. Many platforms. Minimal overhead. No lock-in.</strong></p>
<p align="center">A lightweight, cross-platform, framework-agnostic adaptive performance engine for interactive applications.</p>

> **Status: foundation / pre-implementation.** No public package, supported release, measured performance claim or working adapter exists yet. The first coordinated public release will be a complete stable `v1.0.0`, after all approved requirements and targets are verified.

## Vision

Elshyn helps applications adapt the workloads they explicitly delegate to the engine. A deterministic Rust core computes scheduling, virtualization, reactivity and resource decisions; platform hosts own execution, clocks, lifecycle, threads and rendering. Features remain composable. No mandatory cloud service, framework or remote telemetry.

## Planned capabilities

- Cooperative scheduling, fairness, cancellation, backpressure and deadlines.
- Adaptive budgets, workload admission and frame pacing support.
- Fixed/variable list and grid virtualization, visibility and granular invalidation.
- Optional workers/executors, resource prioritization, local diagnostics and deterministic replay.
- Portable C ABI and WebAssembly, standalone CLI, complete documentation and reproducible benchmarks.

See [scope and exclusions](docs/product-scope.md), [architecture](docs/architecture.md), [public contract](docs/api-contract.md) and [release matrix](docs/release-matrix.json).

## Planned integrations

Web-first and platform-independent. All thirteen capability areas ship together in 1.0.0.

| Target | Intended distribution |
| --- | --- |
| Native Rust | crates.io |
| Portable C ABI | GitHub Release with header |
| WebAssembly and vanilla JavaScript/TypeScript, usable from any web framework | npm |
| React, Vue, Angular, Svelte | npm |

React Native, Flutter, Kotlin/Android and Swift/iOS are deferred to a later mobile release (provisionally 2.0.0). Exact versions and support constraints require approval and platform tests. See [platform support](docs/platform-support.md). No installation commands for consumers until verified.

## Engineering

- [Constitution](docs/constitution.md) and [ADRs](docs/adr/README.md)
- [Master release spec](specs/001-foundation/spec.md), [plan](specs/001-foundation/plan.md), [tasks](specs/001-foundation/tasks.md)
- [Developer setup and Spec Kit](docs/engineering/setup.md)
- [Claude Code operating model](docs/agent-workflow.md) and [agent catalog](docs/engineering/agent-catalog.md)
- [Quality and evidence](docs/engineering/quality.md), [performance](docs/performance.md), [conformance](docs/conformance.md)
- [Canonical documentation](docs/manual/index.md), [website/Wiki policy](docs/documentation.md)

Run `node scripts/check-foundation.mjs` for a dependency-free structural check (Node 22+). This does not test engine behavior. Full product quality and platform gates are not complete yet.

## Community

[Contributing](CONTRIBUTING.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [Security](SECURITY.md) · [Governance](docs/governance.md) · [Changelog](CHANGELOG.md)

License: [Apache-2.0](LICENSE), with [DCO](DCO) sign-off for contributions. The name and logos follow the [brand policy](docs/brand-policy.md). Nothing has been released yet.

[Brand guidelines](docs/brand.md) · [Brand assets](brand/README.md)

*Inspired by Isaiah 40:31. Strength in adaptation.*
