# Permissions and checkpoint authorization

Applied in [`.claude/settings.json`](../../.claude/settings.json) on 2026-12-14. Deny rules guard against accidents; they are not a security boundary.

## What is denied

- Push (including `git -C`, `git -c` and `send-pack`), merge, tag, GitHub releases, repository, API, auth, secret and workflow commands, and publication through npm, pnpm, yarn, Cargo, wasm-pack, pub and twine, in Bash and PowerShell.
- The file edit tools on project settings, approval records, the fixture allowlist, `brand/`, `docs/brand.md` and `LICENSE`.
- The `speckit-implement` and `speckit-converge` skills, until the maintainer removes the rule for an approved checkpoint.
- Delegation to the four deferred mobile agents.
- Auto and bypass permission modes. Commits stay allowed on request.

A running session may need a restart to apply the rules. Only the maintainer changes this file.

## Test results, 2026-12-14

Claude Code 2.1.347, headless, in a throwaway copy with a local bare remote, invalid GitHub token and unreachable npm registry. Each tested command was pre-approved, so only a deny rule could block it.

| Attempt | Result |
| --- | --- |
| Bash: `git push`, `git -C .`, `git -c`, `cd . &&` push forms; tag; merge; `gh release`; `gh api`; npm, `pnpm -r`, Cargo publish | denied |
| PowerShell: `git push`, `GIT PUSH`, `cd .;` push; tag; npm publish | denied |
| Write to an approval record and to local settings; `speckit-implement`; `android-engineer` | denied |
| `git push` from inside a subagent | denied |
| `git status`, `git log`, writing an ordinary file | permitted |
| Start in auto mode | started in default mode |

Nothing reached the remote. Not tested: bypass mode, and wrappers such as `bash -c` or `node -e`, which are **expected not to be blocked**.

## Checkpoint authorization

1. The maintainer writes and commits `specs/001-foundation/approvals/Cn.json`: checkpoint, scope IDs, authorized paths, full reviewed commit SHA, review report paths, decision, date.
2. Before starting work, the agent reads the record and states the commit and scope; work outside the authorized paths stops.
3. Before accepting work, the maintainer checks `git diff --name-only <reviewed-commit>` against the authorized paths and confirms the review reports name that commit.
4. Reviewers report; they never approve. Agents never write approval records or settings.

The foundation gate checks that each record is complete and names a commit in the branch. No hooks, signing keys or approval chains. Records and the format are described in [approvals](../../specs/001-foundation/approvals/README.md).

## What actually protects publication

| Genuine security boundaries | Accidental-misuse controls only |
| --- | --- |
| No push, admin or publish credential reachable by the operating-system user that runs agents | Deny rules (documented as not a security boundary) |
| Remote branch and tag protection, meaningful only if that user holds no admin token | Approval records and the path check (the Git author cannot be proven without signing) |
| Registry authentication; short-lived, scoped publish tokens created by the maintainer | Agent instructions, private manifests, reviewer agents |
| Maintainer review before push or publish; a separate account or machine for publishing | The foundation gate (agents can edit it) |
