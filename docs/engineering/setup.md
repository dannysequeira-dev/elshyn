# Developer setup and Spec Kit

Foundation only. Node.js (`.node-version`) and Git suffice for the structural gate. The full checks need the toolchain in `rust-toolchain.toml` and run with `node scripts/check-all.mjs`; see [toolchain](toolchain.md) and [CI](ci.md). Toolchains are pinned and lockfiles committed. The Rust and web manifests are private nonfunctional stubs with no runtime dependencies. Native SDKs and package names remain open.

## Spec Kit

Spec Kit v1.5.0 is already initialized and vendored in this repository (`.specify/` and `.claude/skills/speckit-*`). Do not re-run `specify init` or install extensions or presets without maintainer approval: it can overwrite tracked files. The foundation gate checks every vendored file against `docs/engineering/speckit-integrity.json`, whose hashes come from an independent regeneration with the pinned CLI.

To install the matching CLI on another machine, pin the verified upstream commit, not the movable tag:

```powershell
uv tool install specify-cli --from git+https://github.com/github/spec-kit.git@5e688358d1b016b4ea9ff0c06d463e0a526bdecf
specify version
```

The commit pin covers `specify-cli` itself. Its Python dependencies resolve at install time without a pin or age check; record them with a constraints file at C1.

An approved upgrade is a separate reviewed change that updates the files, the integrity manifest (regenerate into an empty directory and compare, as recorded in the manifest) and THIRD_PARTY_NOTICES.md together.

## Claude workflow

Restart Claude Code from the repo root. Check `/agents` and confirm local skills and `/speckit-constitution`, `/speckit-specify`, `/speckit-clarify`, `/speckit-plan`, `/speckit-checklist`, `/speckit-tasks`, `/speckit-analyze`, `/speckit-implement` and `/speckit-converge` are discovered. Commands are used in Claude chat, not PowerShell. Check the installed version's actual command list if different. The generated constitution skill may propose edits, but the master constitution cannot be silently changed.

Keep `specs/001-foundation/` as master release spec; create a distinct approved feature spec for each implementation slice. Spec Kit resolves the active feature via `.specify/feature.json` (or `SPECIFY_FEATURE_DIRECTORY`), not merely the Git branch; verify it before each invocation. Review the outputs from each planning step. Do not run implementation or convergence until the maintainer authorizes implementation after C0 and relevant contract freeze. Use `docs/engineering/first-session.md` as the initial prompt. No remote actions or new dependencies without owner approval.
