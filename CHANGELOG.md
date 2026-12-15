# Changelog

## Unreleased - foundation only

- Revised plan to a single coordinated stable 1.0.0 publication with all required features and targets.
- Added native/FFI adapter plans, release matrix, complete documentation requirements, draft site/wiki generation, and Claude Code agent/skill drafts.
- Release scope revised to web-first and platform-independent: seven targets, all F01-F13; mobile SDKs deferred (ADR-0010).
- Added F13 acceptance criterion, CLI distribution requirements, threat model draft and narrower credential ignore rules.
- Browser engine is WASM-only (no TypeScript subset or fallback); CLI command is `elshyn`; Windows x64 and Linux x64 proposed as mandatory native platforms.
- Rebuilt the foundation gate, hardened docs sync, generated agent catalog, added Spec Kit integrity manifest and tooling tests.
- Licensed under Apache-2.0 with DCO sign-off; added governance and brand policies; ratified the constitution.
- Pinned toolchains and lockfiles; added the validation workflow, secret, license and advisory checks, and project permission rules.
- No product behavior or public package release.
