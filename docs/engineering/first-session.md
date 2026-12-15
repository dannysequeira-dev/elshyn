# First Claude session — foundation audit only

Copy the following into Claude Code, from the repository root:

```text
Act as Elshyn's main engineering orchestrator. This is C0 FOUNDATION ONLY, not permission to implement the engine.
Read CLAUDE.md, AGENTS.md, docs/constitution.md, docs/product-scope.md, docs/release-matrix.json, docs/architecture.md, docs/api-contract.md, docs/platform-support.md, docs/performance.md, docs/agent-workflow.md, docs/engineering/setup.md, docs/engineering/quality.md, ADRs and specs/001-foundation/.
Inspect the current branch, commit, status, local tool availability, Spec Kit initialization, effective agent/skill discovery, and run the dependency-free foundation gate. Do not modify the approved brand, scope or license without my approval. Do not install external plugins, enable GitHub Actions, push, merge, publish, or write product code.
Delegate a read-only architecture review, dependency review and security review with independent results. Identify inconsistencies, unresolved decisions, exact hardware/toolchain gaps, and compatibility/ABI risks. Propose minimal concrete toolchain choices, pinning/lockfile plan and baseline evidence plan; compare alternatives where appropriate. Preserve every F01-F13 requirement and all seven release targets (mobile targets are deferred, ADR-0010) in a single coordinated stable v1.0.0.
Return a C0 approval checklist, prioritized blockers, concrete ADR proposals, proposed C1 contract/test/evidence plan, and exact observed commands/results. Mark missing tooling or hardware BLOCKED. Stop for maintainer approval before implementing any product feature.
```

The owner reviews the report and authorizes C0/C1 changes explicitly. This prompt must not be interpreted as publication or implementation approval.
