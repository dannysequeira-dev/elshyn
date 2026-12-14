# Spec 001 - complete first stable release

Status: proposed; implementation not authorized. The maintainer requires a single public release, not a partial product. Detailed implementation decisions below remain proposed.

Normative after approval: F01-F13 and all platform entries in docs/release-matrix.json; product-scope.md, architecture.md, api-contract.md, platform-support.md, documentation.md, performance.md and release-policy.md. Exact tool/OS/API support and budgets are accepted at C0/C1. Every feature and target must map to tests, docs, packaging and evidence. No public release with missing acceptance criteria.

## Acceptance criteria

- AC01: core deterministic, safe, host-independent; no forbidden dependencies; bounded resource consumption and property/replay tests.
- AC02: F01-F09 behavior passes common fixtures including lifecycle, cancel, overload, invalidation, ranges, resource limits, worker failure and privacy.
- AC03: native Rust/C ABI/WASM and every adapter implement approved public contracts with typed capability status and errors; ABI ownership/thread safety independently audited.
- AC04: all official targets pass platform integration, clean install, supported environment matrix, examples and lifecycle evidence; native iOS requires macOS/Xcode and physical-device evidence for performance.
- AC05: reproducible benchmark suite compares meaningful baselines; final size/startup/latency/memory/native budgets approved and met; claims reflect actual evidence.
- AC06: CLI commands, schema, tests, install and docs complete; CLI independent of runtime.
- AC07: full canonical docs, generated API references, site and GitHub Wiki for every adapter; validated links, runnable examples, coverage and parity.
- AC08: governance, security, licensing, dependency audit, artifact integrity, staged package verification and explicit maintainer approval; one coordinated 1.0.0 publication only.

Non-goals and supported OS scope are in product-scope.md. Do not add consumers, renderers, backends, automatic device optimization or unsupported platform commitments.
