# ADR-0010: Web-first, platform-independent 1.0.0

Status: Accepted (maintainer, 2026-12-14). Implementation details are decided at C1.

## Context

The earlier draft required eleven targets, including four native mobile integrations that need hardware, toolchains and binding work unrelated to the web and portable core.

## Decision

1.0.0 delivers all F01-F13 on seven targets: native Rust, portable C ABI, WebAssembly with vanilla JavaScript/TypeScript, React, Vue, Angular and Svelte. React Native, Flutter, Kotlin/Android and Swift/iOS are deferred to a provisional 2.0.0. The vanilla API must serve arbitrary web frameworks. The core keeps architectural portability; no unverified platform is claimed. This is not an MVP.

Rust is the single engine implementation. The browser engine requires WebAssembly; the TypeScript engine subset and no-WASM fallback are removed from 1.0.0. Initialization failures are typed errors; imports are SSR-safe; runtime instances are multiple and explicitly owned, with no mandatory singleton or global registry. The CLI command is `elshyn`. Windows x64 and Linux x64 are the proposed mandatory native verification platforms; macOS and ARM64 platforms are unverified candidates; browser testing covers Chromium, Firefox and WebKit.

## Consequences

No mobile SDK, packaging, binding experiment or native device requirement blocks 1.0.0. Mobile agents, skills and scaffolds stay in the repository but are inactive. Desktop OS and browser claims still need evidence. Pages that cannot run WebAssembly get a typed error, not reduced functionality. The maintainer accepted the matching constitution changes on scope and on the absence of a mandatory global registry; the constitution was ratified on 2026-12-14. Amends the target list in ADR-0007; its single-release rule stands.
