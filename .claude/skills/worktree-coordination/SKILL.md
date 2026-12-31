---
name: worktree-coordination
description: "Use when the main session delegates parallel tasks or coordinates isolated feature branches."
---
# Worktree Coordination

Read `AGENTS.md` and the approved active spec before acting.

Check the working tree and approved active checkpoint. Define owned paths, shared read-only contracts and dependency ordering before delegation. Use isolated worktrees only when authorized; record base SHA, branch and resource budget. Never have two writers on a shared file, generated docs or lockfile. Integrate one reviewed slice at a time, rerun the combined gate, and retain conflicts and unresolved work. Never auto-merge or push.

Return requirement IDs, changed paths or findings, commands and observed evidence, blockers and next review action. No external changes or gate bypass.
