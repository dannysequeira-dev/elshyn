---
name: native-mobile-hosts
description: "DEFERRED (ADR-0010, do not delegate). Use for Android/Kotlin or iOS/Swift host lifecycle, frames, executors and packaging."
---
# Native Mobile Hosts

Mobile work is deferred to a provisional 2.0.0; keep this procedure for later.

Read `AGENTS.md` and the relevant approved checkpoint before taking action. Until approval, produce proposals only.

Respect Choreographer/CADisplayLink cadence and thread affinity; treat missing thermal/memory inputs as unknown. Verify cancellation/backgrounding, ABI slices, clean install and physical devices. Do not substitute simulator performance.

Return changed paths or findings, mapped requirements, exact checks and outcomes, missing evidence and risks. Do not make external changes or report unverified results as passing.
