# Checkpoint approval records

Only the maintainer writes files here. Agents and reviewers never create, edit or approve them; project permissions block the file edit tools on this folder.

One file per approved checkpoint, `Cn.json`, committed by the maintainer:

```json
{
  "checkpoint": "C0",
  "commit": "<full 40-character SHA that was reviewed>",
  "scope": ["F01"],
  "paths": ["crates/core/"],
  "reviews": ["specs/001-foundation/evidence/<report>.md"],
  "decision": "approved",
  "approvedBy": "<maintainer>",
  "date": "YYYY-MM-DD"
}
```

Before starting work an agent reads the record and states its commit and scope; work outside `paths` stops. Before accepting work the maintainer compares `git diff --name-only <commit>` with `paths`. The foundation gate checks that every record is complete and names a commit in this branch.

These are controls against accidents, not a security boundary: a shell command can write a file here, and the author of a commit cannot be proven without signing. See [permissions](../../../docs/engineering/permissions.md).
