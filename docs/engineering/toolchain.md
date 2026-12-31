# Toolchain and dependency pins

Verified against official release feeds on 2026-12-14. Pins live in the files named below; this page records why they are acceptable.

## Release-age policy

A third-party version is pinned only if released at least 14 days earlier. `pnpm-workspace.yaml` enforces this for npm (14 days, strict, versions with no publish date refused). Cargo has no equivalent here: check the release date of every entry in a changed `Cargo.lock`. Exceptions are for security fixes, required compatibility, or an already vendored tool whose content is fully verified; each names package, version, reason, approver and date in this file.

| Exception | Reason | Approved by |
| --- | --- | --- |
| Spec Kit v1.5.0 (released 2026-12-09) | vendored; 403 packaged files byte-identical to commit `5e688358d1b016b4ea9ff0c06d463e0a526bdecf`, 29 governed files reproduced from that source, license identical | maintainer, 2026-12-14 (conditional on the verification, which passed) |
| Former container `rust:1.100.1-bookworm` | test environment only; the maintainer reported critical/high OS findings and no approved exception | quarantined; `check-linux.sh` intentionally refuses to use it |

## Pins

| Tool | Version | Released | Pinned in | Notes |
| --- | --- | --- | --- | --- |
| Rust, rustfmt, Clippy, `wasm32-unknown-unknown` | 1.100.1 | 2026-11-25 | `rust-toolchain.toml` | |
| rustup-init (first install only) | 1.29.3 | 2026-11-03 | this page | verify the `.sha256` beside the archived installer |
| Node | 26.13.0 | 2026-10-28 | `.node-version` | installed Windows binary matches the official checksum |
| pnpm | 12.16.1 | 2026-10-27 | `package.json` (with SHA-512), `tools.json` | |
| TypeScript | 6.0.3 | 2026-04-16 | `package.json`, `pnpm-lock.yaml` | Angular 22 requires `>=6.0 <6.1`; 7.x is excluded |
| gitleaks / actionlint / cargo-deny | 8.30.1 / 1.7.12 / 0.22.2 | 2026-03-21 / 2026-03-30 / 2026-11-27 | [tools.json](tools.json) | SHA-256 per platform; cargo-deny 0.22.3 is too new |
| checkout / setup-node / cache / upload-artifact | v7.0.1 / v7.1.0 / v6.1.0 / v7.0.2 | eligible | `ci.yml` (commit SHA) | setup-node v7.2.0 is too new |

Framework, documentation-site, browser-test and benchmarking tools are pinned at the checkpoint that first uses them, after the same checks.

## Dependency evidence

`Cargo.lock` holds the two workspace crates and no third-party crate. `pnpm-lock.yaml` holds TypeScript 6.0.3 (Apache-2.0) and the pinned pnpm with its platform packages. No dependency may run install scripts (`allowBuilds` is empty). Licenses, advisories, sources and bans are checked by `check-supply-chain.mjs`.

## Install

Nothing changes PATH or needs administrator rights. Set the variables again in each new shell.

```powershell
& {
  $ErrorActionPreference = 'Stop'
  $env:RUSTUP_HOME = "$env:LOCALAPPDATA\elshyn-toolchain\rustup"
  $env:CARGO_HOME = "$env:LOCALAPPDATA\elshyn-toolchain\cargo"
  $d = New-Item -ItemType Directory "$env:TEMP\elshyn-rustup-$(Get-Random)"
  $u = "https://static.rust-lang.org/rustup/archive/1.29.3/x86_64-pc-windows-msvc"
  Invoke-WebRequest "$u/rustup-init.exe" -OutFile "$d\rustup-init.exe"
  Invoke-WebRequest "$u/rustup-init.exe.sha256" -OutFile "$d\rustup-init.exe.sha256"
  if ((Get-FileHash "$d\rustup-init.exe").Hash -ne (Get-Content "$d\rustup-init.exe.sha256").Split()[0]) { throw 'checksum mismatch' }
  & "$d\rustup-init.exe" -y --no-modify-path --default-toolchain 1.100.1 --profile minimal -c rustfmt,clippy -t wasm32-unknown-unknown
  if ($LASTEXITCODE -ne 0) { throw 'rustup-init failed' }
  $env:PATH = "$env:CARGO_HOME\bin;$env:PATH"
  node scripts/check-all.mjs
}
```

On a native Linux x64 host or WSL with a C toolchain, install Rust with the same rustup version and checksum, then run `node scripts/check-all.mjs`. Use the mandatory hosted Ubuntu gate if a local installation is unavailable. The Docker fallback is quarantined; a replacement needs a pinned digest, scan results and maintainer review.

## Licensing

Apache-2.0 with DCO; the dependency allowlist is in [deny.toml](../../deny.toml) and covers distributed code and development tools resolved by the package managers. Downloaded check tools (gitleaks, actionlint: MIT; cargo-deny: MIT or Apache-2.0; pnpm: MIT) are used, not distributed.
