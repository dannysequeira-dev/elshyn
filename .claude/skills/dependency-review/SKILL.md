---
name: dependency-review
description: "Use when adding or upgrading tools, third-party packages, bindings, external skills or build dependencies."
---
# Dependency Review

Read `AGENTS.md` and the approved active spec before acting.

Identify exact version, source, license, transitive runtime and build impact, supported targets, maintenance and security status. Compare a simpler native implementation and alternatives. Pin version/commit and lockfile when approved; inspect scripts/hooks before execution; never pipe remote code to a shell. Separate runtime from development-only costs. Review provenance and advisories; produce an ADR for runtime dependencies or architecture changes. If unavailable, report blocked rather than inventing audit results.

Return requirement IDs, changed paths or findings, commands and observed evidence, blockers and next review action. No external changes or gate bypass.
