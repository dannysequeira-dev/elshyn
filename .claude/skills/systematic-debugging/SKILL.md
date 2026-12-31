---
name: systematic-debugging
description: "Use for unexpected failures, flaky tests, native crashes, hangs, or performance regressions."
---
# Systematic Debugging

Read `AGENTS.md` and the approved active spec before acting.

Capture reproduction, commit, OS/toolchain, error and baseline. Narrow to the first failing boundary; inspect actual values, lifetimes, threads and clocks. Write competing hypotheses and a discriminating test. Change one causal variable; add a regression test before fixing. Avoid blanket retry/timeouts or disabling checks. Re-run original repro and neighboring scenarios; report root cause, rejected hypotheses and remaining risk.

Return requirement IDs, changed paths or findings, commands and observed evidence, blockers and next review action. No external changes or gate bypass.
