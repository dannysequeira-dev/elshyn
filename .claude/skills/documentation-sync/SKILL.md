---
name: documentation-sync
description: "Use for public API, examples, documentation site, Wiki or developer guide updates."
---
# Documentation Sync

Read `AGENTS.md` and the relevant approved checkpoint before taking action. Until approval, produce proposals only.

Edit canonical docs/manual and source API comments, not generated mirrors; run sync and parity check. Require verified snippets, install steps, limits, links, threading, cleanup and version matrix.

Return changed paths or findings, mapped requirements, exact checks and outcomes, missing evidence and risks. Do not make external changes or report unverified results as passing.

Generate mirrors with `node scripts/sync-docs.mjs`, then `node scripts/sync-docs.mjs --check`. Replace drafts with verified API details and executable examples only when available; confirm links in both renderers. No remote Wiki/site writes without approval.
