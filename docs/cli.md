# Standalone diagnostics CLI - required release deliverable

Not a runtime dependency. Prefer a small Rust CLI with a stable report schema; Node-based harness can orchestrate browsers where needed. No interactive UI, app scaffold, daemon or network by default. CLI never pretends it can inspect a mobile device or browser it has not connected to.

Conceptual commands (not implemented):

```text
adaptive doctor [--json]
adaptive bench --scenario virtual-list --backend native --output report.json
adaptive compare baseline.json candidate.json
adaptive inspect report.json
adaptive validate report.json
```

Doctor reports only detected local tool/platform capabilities and missing requirements. Bench runs registered fixtures for an available runner and records machine, SDK, warmup, repeat and raw quantile metadata; browser/mobile results can be imported from approved harnesses. Compare rejects mismatched scenarios/config unless explicitly labelled incomparable. Inspect/validate use versioned schema, sensible exit codes, no secrets, no fake metrics. CLI ships with help, shell-friendly output, examples, tests and packaging evidence. Command names remain provisional until C1.
