# ADR-0003: Modular multiplatform workspace

Status: Proposed

Use one repository with Cargo and pnpm workspaces plus native Gradle, SwiftPM and Dart tooling. Core, WASM, C ABI and candidate UniFFI have narrow boundaries; optional platform adapters are separate deliverables. All listed official targets ship in the single public release. Separate package boundaries only for distribution, dependency, platform or measured size needs. No framework dependency in core; no CLI/docs dependency in consumer packages.
