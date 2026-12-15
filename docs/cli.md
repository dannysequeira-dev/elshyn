# Standalone diagnostics CLI - required release deliverable

Not a runtime dependency. The command is `elshyn`. Prefer a small Rust CLI with a stable report schema; Node-based harness can orchestrate browsers where needed. No interactive UI, app scaffold, daemon or network by default. CLI never pretends it can inspect a device or browser it has not connected to.

Conceptual commands (not implemented):

```text
elshyn doctor [--json]
elshyn bench --scenario virtual-list --backend native --output report.json
elshyn compare baseline.json candidate.json
elshyn inspect report.json
elshyn validate report.json
```

Doctor reports only detected local tool/platform capabilities and missing requirements. Bench runs registered fixtures for an available runner and records machine, SDK, warmup, repeat and raw quantile metadata; browser results can be imported from approved harnesses. Compare rejects mismatched scenarios/config unless explicitly labelled incomparable. Inspect/validate use versioned schema, sensible exit codes, no secrets, no fake metrics. CLI ships with help, shell-friendly output, examples, tests and packaging evidence. Subcommands and options remain provisional until C1.

## Distribution and clean-consumer validation

Proposed channels: crates.io (`cargo install`) and prebuilt binaries with checksums on GitHub Releases for Linux x64 and Windows x64; macOS only after verification. Before release, on each claimed OS, a clean environment with no repository checkout installs the CLI from the staged artifact, verifies the checksum, runs `doctor`, `bench`, `validate` and `compare` against reference fixtures, and uninstalls. Also verify that no runtime package depends on the CLI and that the CLI needs no network by default.
