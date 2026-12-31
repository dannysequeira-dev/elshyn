---
name: test-first
description: "Use for behavior changes or defect repairs after approved contracts; design failure-first tests and regressions."
---
# Test First

Read `AGENTS.md` and the approved active spec before acting.

Read the requirement and existing tests. Create the smallest meaningful failing test or fixture; run it and verify failure for the intended reason, not setup failure. Implement the minimum correct change; rerun the test, adjacent cases and regression suite. Refactor only after green. For platform tests that cannot run here, record BLOCKED, never simulate a pass. Preserve test inputs and exact command/output. A pure refactor requires a passing baseline before edits and regression tests after.

Return requirement IDs, changed paths or findings, commands and observed evidence, blockers and next review action. No external changes or gate bypass.
