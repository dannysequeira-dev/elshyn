---
name: cross-platform-mobile
description: "DEFERRED (ADR-0010, do not delegate). Use for React Native or Flutter integration and packaging."
---
# Cross Platform Mobile

Mobile work is deferred to a provisional 2.0.0; keep this procedure for later.

Read `AGENTS.md` and the relevant approved checkpoint before taking action. Until approval, produce proposals only.

Use supported RN New Architecture Codegen/TurboModules or Dart FFI/native assets; no arbitrary callback crossing. Test Android/iOS, JS/UI isolate affinity, cancellation and lifecycle; reuse native host only through public contracts.

Return changed paths or findings, mapped requirements, exact checks and outcomes, missing evidence and risks. Do not make external changes or report unverified results as passing.
