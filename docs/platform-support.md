# Official platform support - proposed

All entries are release blockers; none is implemented or tested in this foundation. Exact minimum/current versions, ABIs, browser/OS combinations, and device requirements are approved at C0/C1. Do not conflate language binding generation, successful compilation, emulator execution and real-device behavior.

| Target | Declared environment | Distribution | Host integration |
| --- | --- | --- | --- |
| Rust native | Linux, Windows, macOS | crates.io | Rust explicit clock and executor; standalone/headless examples. |
| C ABI | Linux, Windows, macOS; mobile ABIs as required by adapters | GitHub Release + header | C99 consumer; stable opaque handles, status codes, ownership and batched input/output. |
| Vanilla JS/TS | Chromium, Firefox, WebKit; mobile browser validation | npm | Browser host; requestAnimationFrame and feature-detected observers; optional WASM with explicit fallback capabilities. |
| React | Supported browser matrix | npm | Subscriptions and lifecycle cleanup; SSR import-safe; strict-mode mount/unmount. |
| Vue | Supported browser matrix | npm | Composable lifecycle and shallow subscriptions; no global singleton. |
| Svelte | Supported browser matrix | npm | Stores/runes integration selected at C0; unsubscribe and cleanup. |
| Angular | Supported browser matrix | npm | Injectable instance and destruction; avoid change-detection churn; choose zone/zoneless support at C0. |
| React Native | Android and iOS, New Architecture | npm | Codegen/TurboModules with narrow JSI/C++ bridge only when justified; host JS/UI threads stay distinct. |
| Flutter | Android and iOS | pub.dev | Dart FFI with native assets/build hooks; frame/lifecycle integration, isolates for longer work. |
| Kotlin / Android | Android; physical arm64 and emulator ABI | Maven Central / AAR | UniFFI candidate; Kotlin wrapper and Compose/View examples; compare JNI/JNA cost. |
| Swift / iOS | iOS devices and simulators | Swift Package Manager + XCFramework | UniFFI candidate or direct C import; SwiftUI/UIKit examples, MainActor-safe integration. |

For each adapter: common fixtures; initialization; lifecycle; cancellation and overload; range/invalidation/worker/resource capability contract; error mapping; import/install from isolated consumer; clean disposal; measured package/runtime overhead; runnable example; documentation; tested environment declaration. Each required feature must have a mapping (supported via host/backend or a specifically approved host restriction). A host-specific API missing on a device must not falsify metrics or silently drop tasks.

C0/C1 decisions: native ABI list (Android arm64-v8a and x86_64 emulator candidates; iOS arm64 devices and declared simulator slices); min OS, NDK, Xcode, RN New Architecture, Flutter, Gradle/JDK, SwiftPM and framework versions; physical low/mid-tier Android and iPhone access; desktop runners for Rust/C ABI. macOS with Xcode is necessary for iOS release builds/testing; Linux/WSL alone cannot establish this evidence. Flutter Web/desktop, KMP and other unsupported targets are excluded unless scope is explicitly amended before approval.
