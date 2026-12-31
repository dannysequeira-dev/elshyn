---
name: contract-testing
description: "Use for shared fixtures, platform tests, property tests, lifecycle or quality gates."
---
# Contract Testing

Read `AGENTS.md` and the relevant approved checkpoint before taking action. Until approval, produce proposals only.

Map every supported feature to deterministic conformance and host-specific tests. Cover invalid input, saturation, cancellation, failure, cleanup and capability status. Missing/skipped required evidence is not green.

Return changed paths or findings, mapped requirements, exact checks and outcomes, missing evidence and risks. Do not make external changes or report unverified results as passing.

Design versioned shared fixtures with seed, units, expected status/result and numeric tolerance. Test empty/extreme sizes, ordering, cancellation races, disposal, unsupported capabilities and backend parity. Require negative tests plus platform-specific lifecycle checks.
