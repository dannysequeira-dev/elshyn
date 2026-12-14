# Claude Code engineering operating model - proposed

Repository-local `.claude/skills/<name>/SKILL.md` teaches repeatable procedures; `.claude/agents/<name>.md` defines specialized delegation roles and preloaded skills. These are Claude Code configuration drafts, not runtime dependencies or standalone ChatGPT skill bundles. No MCP servers, automatic tool approvals, hooks that bypass gates, persistent secrets or model-specific hardcoded costs. Discovery/invocation must be tested with installed Claude Code at C0. Main session is coordinator; user is maintainer. No agent approves scope or external actions.

## Skills

| Skill | Trigger | Expected evidence |
| --- | --- | --- |
| `scope-traceability` | Use when planning, changing or reviewing any feature, platform support or release requirement. | Map work to F01-F13, target rows and AC01-AC08; verify exclusions and checkpoint. Do not defer or expand without approval. Update traceability, acceptance and evidence obligations. |
| `rust-core` | Use when implementing or reviewing deterministic Rust scheduling, virtualization, reactivity, resources or metrics. | Read architecture and API contract. Keep host signals explicit, safe Rust, bounded structures and deterministic replay. Require property/unit tests and allocations/complexity evidence; reject host imports. |
| `abi-interop` | Use when working on WASM, C ABI, UniFFI, JSI or Dart FFI boundaries. | Verify ABI/version, numeric widths, handles/buffers ownership, bounds, error mapping, panic containment, threading and no lock across foreign calls. Batch and benchmark crossing. Require common replay, malformed-input and lifecycle tests. |
| `web-host` | Use for browser lifecycle, WASM loader, web worker, SSR and browser execution changes. | Use native feature detection and explicit clocks. Keep callbacks in host; avoid import side effects, remote CDN, mandatory workers/COOP/COEP. Verify typed fallback and browser coverage. |
| `web-framework-adapters` | Use for React, Vue, Svelte or Angular package changes. | Consume public web API only. Use idiomatic lifecycle/subscriptions, framework peer deps, cleanup, SSR import and isolated installed package tests. No duplicated engine policy. |
| `native-mobile-hosts` | Use for Android/Kotlin or iOS/Swift host lifecycle, frames, executors and packaging. | Respect Choreographer/CADisplayLink cadence and thread affinity; treat missing thermal/memory inputs as unknown. Verify cancellation/backgrounding, ABI slices, clean install and physical devices. Do not substitute simulator performance. |
| `cross-platform-mobile` | Use for React Native or Flutter integration and packaging. | Use supported RN New Architecture Codegen/TurboModules or Dart FFI/native assets; no arbitrary callback crossing. Test Android/iOS, JS/UI isolate affinity, cancellation and lifecycle; reuse native host only through public contracts. |
| `performance-evidence` | Use for any optimization, size budget, benchmark, overhead claim or regression. | Compare equivalent workloads, include cold/warm/transfer and idle overhead, real devices, quantiles, raw data and environment. Never cherry-pick or lower approved thresholds. Record tradeoffs and failure. |
| `contract-testing` | Use for shared fixtures, platform tests, property tests, lifecycle or quality gates. | Map every supported feature to deterministic conformance and host-specific tests. Cover invalid input, saturation, cancellation, failure, cleanup and capability status. Missing/skipped required evidence is not green. |
| `documentation-sync` | Use for public API, examples, documentation site, Wiki or developer guide updates. | Edit canonical docs/manual and source API comments, not generated mirrors; run sync and parity check. Require verified snippets, install steps, limits, links, threading, cleanup and version matrix. |
| `security-review` | Use when reviewing unsafe code, dependencies, privacy, packaging or supply-chain risks. | Threat model foreign input, lifetime, integer overflow, panic, concurrency, resource exhaustion and data collection; review dependencies/license/SBOM. Report findings with severity and evidence; no self-approval. |
| `release-readiness` | Use for checkpoint integration, package staging, release evidence and public launch readiness. | Read release policy and matrix; verify all evidence, clean installed examples, docs parity and artifact hashes. Do not publish, sign, tag, push or modify external services without explicit approval. |
| `developer-tooling` | Use for diagnostics CLI, schemas, local scripts, packaging and reproducible build tooling. | Keep tooling out of consumer runtime. Use stable report schema, deterministic exit codes, explicit unavailable capability errors, no network/telemetry by default. Pin toolchains at approved checkpoint. |

## Agents

| Agent | When to use | Skills | Responsibility |
| --- | --- | --- | --- |
| `architect` | Architecture and contract design; use for boundary changes, platform choices, ADRs and scope review. | scope-traceability, abi-interop | Review proposals, contract dependencies and failure semantics; report decisions and alternatives. Main session owns shared file changes. |
| `rust-core-engineer` | Implement approved Rust core algorithms and native reference contracts. | rust-core, contract-testing | Own crates/core and assigned fixtures only; do not redefine host contracts. |
| `interop-engineer` | Implement approved Rust/WASM/C ABI/UniFFI transports and generated binding contracts. | abi-interop, contract-testing | Own crates/wasm, crates/ffi, crates/uniffi and bindings/c; coordinate ABI changes with architect. |
| `web-runtime-engineer` | Implement the approved framework-neutral web host and worker integration. | web-host, contract-testing | Own packages/web and its examples/tests; avoid framework dependencies. |
| `web-adapter-engineer` | Implement approved React, Vue, Svelte and Angular adapters. | web-framework-adapters, contract-testing | Own assigned web adapter packages only; each adapter can be delegated independently. |
| `android-engineer` | Implement Android host, Kotlin wrapper, AAR and native device checks. | native-mobile-hosts, abi-interop | Own native/android and packages/kotlin. Coordinate with RN/Flutter rather than editing their paths. |
| `ios-engineer` | Implement iOS host, Swift wrapper, XCFramework/SwiftPM and device checks. | native-mobile-hosts, abi-interop | Own native/ios and packages/swift. Report missing Xcode/device as blocker. |
| `react-native-engineer` | Implement React Native Android/iOS adapter and integration tests. | cross-platform-mobile, abi-interop | Own packages/react-native, its example and tests; use frozen native/public contracts. |
| `flutter-engineer` | Implement Flutter Android/iOS adapter, FFI and isolate lifecycle. | cross-platform-mobile, abi-interop | Own packages/flutter, its example and tests; do not claim Flutter Web/desktop support. |
| `performance-engineer` | Design and execute reproducible benchmarks and analyze size/latency/memory regressions. | performance-evidence | Own assigned benchmarks and raw evidence; do not adjust production code or targets without approval. |
| `quality-engineer` | Build conformance, property, browser/device and package integration tests and quality checks. | contract-testing, developer-tooling | Own assigned tests/scripts; never remove failing tests to pass a gate. |
| `security-reviewer` | Independently review unsafe/FFI, privacy, dependencies and supply chain. | security-review | Read-only reviewer; output severity, reproducible evidence, affected files and proposed remediation. |
| `architecture-reviewer` | Independently verify dependency boundaries, scope and public contract consistency. | scope-traceability, abi-interop | Read-only reviewer; flag violations and missing acceptance evidence; do not approve own implementation. |
| `docs-engineer` | Maintain canonical docs, website, Wiki generation, API references and examples. | documentation-sync | Own docs/manual, site, wiki and assigned docs scripts. Never publish or deploy without approval. |
| `tooling-engineer` | Implement independent CLI and reproducible build/packaging tools. | developer-tooling, release-readiness | Own crates/cli and assigned build scripts. Do not configure external CI or registries. |
| `release-auditor` | Independently evaluate full release readiness across features, targets, docs and packaging. | release-readiness, security-review | Read-only: report blocking evidence, approved exceptions and exact commit; never publish or self-approve. |

## Delegation by checkpoint

C0/C1: architect + performance/quality/security review; freeze interfaces and tool versions first. C2: Rust engineer with independent quality/architecture review. C3: interop engineer and native host interface work after freeze; security reviewer. C4: web host. C5: web adapter engineer (disjoint assignments). C6: Android/iOS and RN/Flutter engineers can parallelize after shared host contracts are stable. C7: docs/tooling engineers (docs already accompany every change). C8: performance and quality engineers produce evidence; architecture/security reviewers independently inspect; main session fixes via owners. C9: release auditor reports readiness, maintainer alone authorizes external release.

Only delegate when task has meaningful scope and evidence. Use separate branches/worktrees or disjoint directories, with main session owning shared files, contracts, dependency manifests and integration. Do not activate all agents for a trivial change. Read-only reviewer tools are intentionally restricted; implementation roles inherit normal project permissions. Main session or designated quality engineer runs commands that reviewers cannot run. No agent self-approves its own work. Checkpoint report must identify commit, scope, commands/results, evidence, failures/skips and residual risk.

## Optional external tooling

Use official docs, local compilers, test harnesses, Git and approved package registries. MCP integrations are not required; add only if explicit benefit and permission (e.g. GitHub read-only issue/PR inspection). Never require an external AI service for runtime use. Project skills/agents are contributor tooling only.

## Execution controls

See [complete agent/skill catalog](engineering/agent-catalog.md). Additional skills cover test-first work, debugging, worktree coordination, verification, dependencies, API design, consumer integration and Spec Kit. Additional agents cover independent dependency review and debugging. Reviewer agents have only Read/Grep/Glob; ask the main session or quality engineer to run missing checks. Explicit tool allowlists limit exposed tools, not all file access by a shell. Project settings deny several common publication commands as defense in depth only; no permissive allow list, auto-approval, shell hooks or sandbox guarantee. Keep actual OS/user permissions minimal. Do not use bypass modes. Verify discovery and effective permissions locally before trusting agents. No third-party skills installed by default.

Delegate at most two writing agents at once by default (adjust only after measuring RAM/CPU). Use separate approved worktrees or disjoint owned paths; one integrator owns contracts, manifests and generated docs. Keep one task per handoff, include requirement IDs and exact acceptance commands, and demand independent review before the checkpoint closes. No autonomous PR merge or release.

## Model routing

See [Model routing](engineering/model-routing.md) for the explicit model assignment, two read-only scouts and escalation policy.
