# Official platform support

All entries below are release blockers; none is implemented or tested in this foundation. Do not conflate successful compilation with tested support.

## Kinds of support

| Kind | Meaning |
| --- | --- |
| architectural portability | The core builds without host assumptions. A design property, not a support claim. |
| native os | Rust, C ABI and CLI on an operating system and architecture with recorded evidence. |
| desktop browser | A desktop browser engine and version with recorded evidence. |
| mobile browser | A mobile browser on a physical device with recorded evidence; otherwise not claimed. |
| native mobile sdk | Not part of 1.0.0. |

## Targets

| Target | Declared environment | Distribution | Host integration |
| --- | --- | --- | --- |
| Rust native | Linux x64, Windows x64 (mandatory); macOS and ARM64 unverified candidates | crates.io | Rust explicit clock and executor; standalone/headless examples. |
| C ABI | Linux x64, Windows x64 (mandatory); macOS and ARM64 unverified candidates | GitHub Release + header | C99 consumer; stable opaque handles, status codes, ownership and batched input/output. |
| WebAssembly and Vanilla JS/TS | Chromium, Firefox, WebKit; a mobile browser claim requires physical-device evidence | npm | Browser host usable from any web framework; requestAnimationFrame and feature-detected observers; WASM engine required, with typed initialization errors. |
| React | Supported browser matrix | npm | Subscriptions and lifecycle cleanup; SSR import-safe; strict-mode mount/unmount. |
| Vue | Supported browser matrix | npm | Composable lifecycle and shallow subscriptions; no global singleton. |
| Svelte | Supported browser matrix | npm | Public store contract as the baseline, Svelte 5 runes where appropriate; unsubscribe and cleanup. |
| Angular | Supported browser matrix | npm | Zoneless first, with tested Zone.js compatibility; injectable instance and destruction; avoid change-detection churn. |

Deliverable: Standalone diagnostics CLI (`elshyn`), Linux x64, Windows x64 (mandatory); macOS and ARM64 unverified candidates, via crates.io and GitHub Release binaries (proposed).

For each target: common fixtures; initialization; lifecycle; cancellation and overload; range/invalidation/worker/resource capability contract; error mapping; import/install from isolated consumer; clean disposal; measured package/runtime overhead; runnable example; documentation; tested environment declaration. Each required feature must have a mapping (supported via host/backend or a specifically approved host restriction). A host-specific API missing on a device must not falsify metrics or silently drop tasks.

## Verification platforms

- Native, mandatory: Windows x64 and Linux x64.
- Native, compatibility candidates: macOS Intel, macOS ARM64, Linux ARM64 and Windows ARM64. Each becomes supported only after successful verification and maintainer approval.
- Browsers: integration tests on Chromium, Firefox and WebKit. A WebKit automation result does not establish Safari compatibility.
- Mobile browser support is separate from native mobile SDK support and is claimed only with physical-device evidence. No mobile toolchain or package is part of 1.0.0.

## Declared versions

Targets to be verified at C5; none is tested yet. The release records the exact versions that were.

| Environment | Declared |
| --- | --- |
| Chrome and Edge | current and previous stable major at release |
| Firefox | current stable and current ESR |
| Safari | claimed only after tests in real Safari, then current and previous major |
| React | 18.3 and 19 |
| Vue | 3.5 |
| Svelte | 5 |
| Angular | 21 and 22 |
| Node for tooling and SSR import | the repository pin; the minimum for published packages is set at C1 |

Every browser needs WebAssembly. Without module workers the engine runs inline.

Deferred to a provisional 2.0.0: React Native, Flutter, Kotlin/Android and Swift/iOS (see product-scope.md and ADR-0010).
