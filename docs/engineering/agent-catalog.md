# Agent and skill catalog

Project-local Claude Code configuration. Spec Kit adds upstream `speckit-*` skills separately.

## Agents

| Agent | Trigger / responsibility | Preloaded skills | Mode |
| --- | --- | --- | --- |
| `android-engineer` | Implement Android host, Kotlin wrapper, AAR and native device checks. | native-mobile-hosts, abi-interop, test-first | Assigned execution |
| `architect` | Architecture and contract design; use for boundary changes, platform choices, ADRs and scope review. | scope-traceability, abi-interop, test-first | Read-only |
| `architecture-reviewer` | Independently verify dependency boundaries, scope and public contract consistency. | scope-traceability, abi-interop, verification-before-completion | Read-only |
| `debugging-engineer` | Investigate a reproducible defect or regression within an assigned slice, then propose or implement an approved minimal fix. | systematic-debugging, test-first, verification-before-completion | Assigned execution |
| `dependency-reviewer` | Review proposed dependencies, third-party tooling, licenses and supply-chain impact independently. | dependency-review, security-review, verification-before-completion | Read-only |
| `docs-engineer` | Maintain canonical docs, website, Wiki generation, API references and examples. | documentation-sync, test-first | Assigned execution |
| `flutter-engineer` | Implement Flutter Android/iOS adapter, FFI and isolate lifecycle. | cross-platform-mobile, abi-interop, test-first | Assigned execution |
| `interop-engineer` | Implement approved Rust/WASM/C ABI/UniFFI transports and generated binding contracts. | abi-interop, contract-testing, test-first | Assigned execution |
| `ios-engineer` | Implement iOS host, Swift wrapper, XCFramework/SwiftPM and device checks. | native-mobile-hosts, abi-interop, test-first | Assigned execution |
| `performance-engineer` | Design and execute reproducible benchmarks and analyze size/latency/memory regressions. | performance-evidence, verification-before-completion | Assigned execution |
| `quality-engineer` | Build conformance, property, browser/device and package integration tests and quality checks. | contract-testing, developer-tooling, verification-before-completion | Assigned execution |
| `react-native-engineer` | Implement React Native Android/iOS adapter and integration tests. | cross-platform-mobile, abi-interop, test-first | Assigned execution |
| `release-auditor` | Independently evaluate full release readiness across features, targets, docs and packaging. | release-readiness, security-review, verification-before-completion | Read-only |
| `rust-core-engineer` | Implement approved Rust core algorithms and native reference contracts. | rust-core, contract-testing, test-first | Assigned execution |
| `security-reviewer` | Independently review unsafe/FFI, privacy, dependencies and supply chain. | security-review, verification-before-completion | Read-only |
| `tooling-engineer` | Implement independent CLI and reproducible build/packaging tools. | developer-tooling, release-readiness, test-first | Assigned execution |
| `web-adapter-engineer` | Implement approved React, Vue, Svelte and Angular adapters. | web-framework-adapters, contract-testing, test-first | Assigned execution |
| `web-runtime-engineer` | Implement the approved framework-neutral web host and worker integration. | web-host, contract-testing, test-first | Assigned execution |

## Skills

| Skill | Trigger |
| --- | --- |
| `abi-interop` | Use when working on WASM, C ABI, UniFFI, JSI or Dart FFI boundaries. |
| `consumer-integration` | Use when authoring or reviewing Elshyn consumer examples, adapter quickstarts, installation or integration guidance. |
| `contract-testing` | Use for shared fixtures, platform tests, property tests, lifecycle or quality gates. |
| `cross-platform-mobile` | Use for React Native or Flutter integration and packaging. |
| `dependency-review` | Use when adding or upgrading tools, third-party packages, bindings, external skills or build dependencies. |
| `developer-tooling` | Use for diagnostics CLI, schemas, local scripts, packaging and reproducible build tooling. |
| `documentation-sync` | Use for public API, examples, documentation site, Wiki or developer guide updates. |
| `native-mobile-hosts` | Use for Android/Kotlin or iOS/Swift host lifecycle, frames, executors and packaging. |
| `performance-evidence` | Use for any optimization, size budget, benchmark, overhead claim or regression. |
| `public-api-design` | Use when designing or changing public contracts, errors, configuration, capabilities, versioning or language bindings. |
| `release-readiness` | Use for checkpoint integration, package staging, release evidence and public launch readiness. |
| `rust-core` | Use when implementing or reviewing deterministic Rust scheduling, virtualization, reactivity, resources or metrics. |
| `scope-traceability` | Use when planning, changing or reviewing any feature, platform support or release requirement. |
| `security-review` | Use when reviewing unsafe code, dependencies, privacy, packaging or supply-chain risks. |
| `spec-kit-workflow` | Use when creating, reviewing or changing specs, plans, tasks, or Spec Kit project configuration. |
| `systematic-debugging` | Use for unexpected failures, flaky tests, native crashes, hangs, or performance regressions. |
| `test-first` | Use for behavior changes or defect repairs after approved contracts; design failure-first tests and regressions. |
| `verification-before-completion` | Use before reporting any checkpoint complete, reviewing a PR, or claiming a fix or performance improvement. |
| `web-framework-adapters` | Use for React, Vue, Svelte or Angular package changes. |
| `web-host` | Use for browser lifecycle, WASM loader, web worker, SSR and browser execution changes. |
| `worktree-coordination` | Use when the main session delegates parallel tasks or coordinates isolated feature branches. |

## Model routing

See [Model routing](model-routing.md) for all 20 named agents, including `repo-scout` and `evidence-scout` (Haiku; read-only; no preloaded skills).
