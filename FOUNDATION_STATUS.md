# Foundation status

C0 is **blocked** until the maintainer approves the reviewed candidate commit. C1 and product implementation are not authorized.

Decided by the maintainer: name and visual identity (docs/brand.md), web-first 1.0.0 with seven targets (ADR-0010), constitution ratified, Apache-2.0 with DCO, maintainer-led governance, Windows x64 and Linux x64 as mandatory native platforms, GitHub Actions for validation (ADR-0011).

Included: private Rust/TypeScript stubs, adapter/example/test scaffolds (mobile ones inactive), 20 project agents (four inactive), 21 project skills (two inactive), vendored Spec Kit v1.5.0, pinned toolchains and lockfiles, local gates with tooling tests, a validation workflow with a verified hosted baseline on Windows x64 and Linux x64, project permission rules, master spec/plan/tasks and canonical manual with generated site/Wiki Markdown. The website and Wiki are not built or deployed. No engine behavior, supported platform or performance is verified.

Evidence is recorded under specs/001-foundation/evidence/, including the [hosted baseline](specs/001-foundation/evidence/2026-12-31-c0-hosted-baseline.md) at `083bc1f3`. The candidate branch was pushed; no package publication has occurred. The Docker helper is quarantined, and branch protection and remaining checklist/approval evidence must be confirmed before closure.
