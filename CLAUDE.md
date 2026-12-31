# Elshyn — Claude Code project instructions

Read `AGENTS.md`, `docs/constitution.md`, `docs/agent-workflow.md` and the active approved spec/checkpoint. Start each session by checking branch, clean/dirty state, scope and existing evidence. This repository is at foundation stage; no engine implementation is authorized until the maintainer approves C0 and the applicable checkpoint.

- Main session coordinates and owns shared contracts, spec and integration. Delegate disjoint paths only. Use the relevant repo-local skills and named agents; use `/agents` to verify discovery. Prefer small bounded tasks, not a fleet of concurrent agents.
- Spec Kit is the sole planning workflow; the master spec defines release completeness. Do not invent second roadmaps, edit the canonical constitution automatically, or silently change the active feature. See `docs/engineering/setup.md`.
- Run the actual relevant gates, retain raw evidence and request independent review. Never report skipped/unavailable tests as passing; never claim measured performance without raw reproducible data.
- Do not push, merge, publish, change permissions or repository settings, deploy, or install external plugins/extensions without explicit owner approval. GitHub Actions validation is authorized (ADR-0011); running it remotely still needs a maintainer push. No broad auto-approval or bypass mode.
- Preserve `brand/` and `docs/brand.md` exactly unless owner requests a visual change. Product remains independent of all consumers. Write public docs and code in English.

## Model routing

Follow `docs/engineering/model-routing.md`. Route routine factual discovery to `repo-scout` or `evidence-scout` (Haiku), implementation and test work to Sonnet agents, and architectural/security/final release decisions to Opus agents. Do not override their declared models for convenience. Record model substitutions and retain independent review.
