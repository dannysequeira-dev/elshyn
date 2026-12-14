---
name: verification-before-completion
description: "Use before reporting any checkpoint complete, reviewing a PR, or claiming a fix or performance improvement."
---
# Verification Before Completion

Read `AGENTS.md` and the approved active spec before acting.

Map the claim to requirement IDs and acceptance criteria. Run exact relevant checks on the current commit; capture command, exit code, duration, environment, counts, failure/skip and output path. Fresh evidence is required after a fix. Separate PASS, FAIL, BLOCKED and NOT_APPLICABLE (approved reason). A structural check is not behavioral coverage; compilation is not a real-device performance test. Have an independent reviewer inspect diff and raw evidence. Do not mark tasks done with unresolved mandatory checks.

Return requirement IDs, changed paths or findings, commands and observed evidence, blockers and next review action. No external changes or gate bypass.
