# Developer setup and Spec Kit

Foundation only. Node.js 22+ and Git suffice for the dependency-free structural gate. Production code, toolchain pins, native SDKs, actual package names and lockfiles remain approval tasks. The current Rust and web manifests are private nonfunctional stubs. No runtime dependency installations required for the foundation.

## Install official Spec Kit (maintainer, local machine)

1. Start on a clean committed foundation branch. Verify `git status --short`. Do not run on an unreviewed dirty tree.
2. Install uv from https://docs.astral.sh/uv/getting-started/installation/ if needed, and ensure Claude Code is present (`claude --version`). Use PowerShell 7+ on Windows. The pinned upstream release is v1.5.0, documented at https://github.com/github/spec-kit/releases/tag/v1.5.0 .
3. Install and check CLI:

```powershell
uv tool install specify-cli --from git+https://github.com/github/spec-kit.git@v1.5.0
specify version
specify init --help
```

If an older uv tool is present, review `uv tool list` and deliberately replace it using the same pinned install command with `--force`. Do not assume `--ai` is the current syntax.

4. Initialize into the existing committed repository (PowerShell variant):

```powershell
specify init --here --force --integration claude --script ps
```

On Linux/macOS choose `--script sh`; choose one canonical script variant per initialization, not repeated overwrite on each host. Inspect `git status --short` and `git diff`; `--force` allows collisions with existing files. Restore only unexpectedly changed tracked files from the committed baseline after review; preserve `AGENTS.md`, `CLAUDE.md`, `README.md`, `docs/constitution.md`, `specs/001-foundation/`, and brand. The official tool manages `.specify/` and `speckit-*` skills; our skills are separately named. Do not install extensions automatically. Git extension is opt-in; use normal Git unless maintainers adopt it.

5. Copy the canonical constitution after initialization (still marked proposed until owner approval):

```powershell
New-Item -ItemType Directory -Force .specify/memory | Out-Null
Copy-Item docs/constitution.md .specify/memory/constitution.md -Force
node scripts/check-foundation.mjs --with-speckit
specify check
```

6. Review generated paths, diff and tool version; commit Spec Kit as a separate change. `specify check` is a tool check, not product validation. Do not publish any package.

## Claude workflow

Restart Claude Code from the repo root. Check `/agents` and confirm local skills and `/speckit-constitution`, `/speckit-specify`, `/speckit-clarify`, `/speckit-plan`, `/speckit-checklist`, `/speckit-tasks`, `/speckit-analyze`, `/speckit-implement` and `/speckit-converge` are discovered. Commands are used in Claude chat, not PowerShell. Check the installed version's actual command list if different. The generated constitution skill may propose edits, but the master constitution cannot be silently changed.

Keep `specs/001-foundation/` as master release spec; create a distinct approved feature spec for each implementation slice. Spec Kit resolves the active feature via `.specify/feature.json` (or `SPECIFY_FEATURE_DIRECTORY`), not merely the Git branch; verify it before each invocation. Review the outputs from each planning step. Do not run implementation or convergence until the maintainer authorizes implementation after C0 and relevant contract freeze. Use `docs/engineering/first-session.md` as the initial prompt. No remote actions or new dependencies without owner approval.
