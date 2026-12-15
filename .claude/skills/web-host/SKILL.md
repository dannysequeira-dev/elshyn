---
name: web-host
description: "Use for browser lifecycle, WASM loader, web worker, SSR and browser execution changes."
---
# Web Host

Read `AGENTS.md` and the relevant approved checkpoint before taking action. Until approval, produce proposals only.

Use native feature detection and explicit clocks. Keep callbacks in host; avoid import side effects, remote CDN, mandatory workers/COOP/COEP. Verify typed WASM initialization errors, SSR import safety, independent instances and browser coverage.

Return changed paths or findings, mapped requirements, exact checks and outcomes, missing evidence and risks. Do not make external changes or report unverified results as passing.
