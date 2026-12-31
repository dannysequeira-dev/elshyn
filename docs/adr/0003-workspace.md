# ADR-0003: Modular multiplatform workspace

Status: Accepted (maintainer, 2026-12-14). Package boundaries are confirmed by measurement at C1 and C5.

Use one repository with Cargo and pnpm workspaces. Core, WASM and C ABI have narrow boundaries; framework adapters are separate deliverables. All official targets in the release matrix ship in the single public release. Separate package boundaries only for distribution, dependency, platform or measured size needs. No framework dependency in core; no CLI/docs dependency in consumer packages. Mobile scaffolds stay in the tree, inactive (ADR-0010).
