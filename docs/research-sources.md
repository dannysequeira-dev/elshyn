# Design references (reviewed for proposal)

The Android, iOS, React Native, Flutter and UniFFI references apply to deferred mobile work only (ADR-0010).

- Mozilla UniFFI: https://mozilla.github.io/uniffi-rs/ ; Kotlin Gradle/JNA considerations: https://mozilla.github.io/uniffi-rs/next/kotlin/gradle.html
- React Native native modules: https://reactnative.dev/docs/turbo-native-modules-introduction
- Flutter native FFI: https://docs.flutter.dev/interop/bind-native-code
- Rust WASM bridge: https://wasm-bindgen.github.io/wasm-bindgen/
- Android Choreographer: https://developer.android.com/reference/android/view/Choreographer
- Apple CADisplayLink: https://developer.apple.com/documentation/quartzcore/cadisplaylink
- Flutter scheduler concepts: https://docs.flutter.dev/ui/animations/overview
- Starlight: https://starlight.astro.build/
- GitHub Wiki: https://docs.github.com/en/communities/documenting-your-project-with-wikis/adding-or-editing-wiki-pages
- Claude Code skills: https://code.claude.com/docs/en/skills ; agents: https://code.claude.com/docs/en/sub-agents

These establish available integration mechanisms, not compatibility or measured performance of this unimplemented engine. Confirm toolchain versions at C0/C1.

## Engineering workflow research (2026-12-14)

- Official Spec Kit v1.5.0: https://github.com/github/spec-kit/releases/tag/v1.5.0 ; https://github.github.com/spec-kit/installation.html ; https://github.github.com/spec-kit/integrations/claude.html ; https://github.github.com/spec-kit/quickstart
- Official Claude Code skills, agents and permissions: https://code.claude.com/docs/en/skills ; https://code.claude.com/docs/en/sub-agents ; https://code.claude.com/docs/en/permissions
- Anthropic example skills: https://github.com/anthropics/skills (reference for repository structure and progressive loading; not vendored).
- Superpowers: https://github.com/obra/superpowers (reference for failure-first tests, systematic debugging, independent review, isolated worktrees and verification; original project-specific instructions, no upstream skill code copied or installed).
- Rust API Guidelines: https://rust-lang.github.io/api-guidelines/ ; Rust Performance Book: https://nnethercote.github.io/perf-book/ (technical reference candidates, validate applicable sections during C1).

External integrations, extensions or skill collections require license/provenance review, a pinned revision and explicit approval before installation. Do not duplicate Spec Kit's planning workflow with another framework.
