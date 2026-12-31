---
name: security-review
description: "Use when reviewing unsafe code, dependencies, privacy, packaging or supply-chain risks."
---
# Security Review

Read `AGENTS.md` and the relevant approved checkpoint before taking action. Until approval, produce proposals only.

Threat model foreign input, lifetime, integer overflow, panic, concurrency, resource exhaustion and data collection; review dependencies/license/SBOM. Report findings with severity and evidence; no self-approval.

Return changed paths or findings, mapped requirements, exact checks and outcomes, missing evidence and risks. Do not make external changes or report unverified results as passing.

Threat-model handles, malformed lengths, panic containment, cross-thread callbacks, dependency install scripts and diagnostics privacy. Inspect unsafe blocks and denial-of-service limits. Independent reviewer cannot edit the implementation or grant permissions.
