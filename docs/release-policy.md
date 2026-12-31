# Single stable publication policy

One coordinated public launch: 1.0.0, all approved feature IDs F01-F13, all seven official platform rows and the CLI deliverable. Internal checkpoints and private/local artifacts are allowed. Do not publish preview packages, public tags or a partial stable release. Distribution across multiple registries is not physically atomic; stage immutable checksummed artifacts, test from staging/local registries, obtain owner approval, publish using an ordered runbook, verify each registry and release announcement only when all required artifacts are confirmed. If partial external publication fails, stop announcement, record incident and follow registry-specific recovery rules; never assume versions can be overwritten or removed.

Blocking evidence, matching `required_release_evidence` in the release matrix:

- `approved-scope-adr-contracts`
- `all-required-feature-tests`
- `all-platform-checks`
- `cross-language-replay`
- `ffi-safety-review`
- `browser-tests`
- `reproducible-benchmarks`
- `performance-and-size-budgets-met`
- `dependency-and-license-audit`
- `security-review`
- `locked-reproducible-builds`
- `package-installation`
- `cli-clean-install`
- `api-reference-coverage`
- `docs-site-and-wiki-parity`
- `link-checks`
- `final-branding-license-contacts`
- `artifact-manifest`
- `sbom`
- `checksums`
- `provenance`
- `release-notes`
- `maintainer-release-approval`

Failed, missing, skipped or unverified required evidence is not green. Installed-artifact tests run against the staged packages and binaries. Local-first gates are canonical; GitHub Actions runs the same scripts (ADR-0011, [CI](engineering/ci.md)). CI validates only and publishes nothing. Release automation is designed in ADR-0011 and needs explicit maintainer authorization; no push, merge or tag publishes by itself. No bypass for an unavailable host: without evidence, the environment is not claimed.

## Publication order and partial failure (proposed)

Channels for 1.0.0: crates.io, npm and GitHub Releases. Build once from the approved commit; stage and verify the exact bytes (package dry runs, packed tarballs in clean consumers, draft release assets); upload those bytes and nothing rebuilt.

1. GitHub Release draft with C ABI archives, headers, CLI binaries, checksums and SBOM.
2. After maintainer approval: crates.io in dependency order (core, then dependents, then CLI).
3. npm in dependency order (web runtime and WASM, then React, Vue, Angular, Svelte).
4. Verify every registry from clean consumers, then publish the GitHub Release, documentation site and Wiki, then announce.

Every distributed artifact carries the license and its third-party notices. The maintainer publishes, from a machine or account where no agent runs, with registry tokens scoped to the packages, short-lived and revoked afterwards. A draft release targets the full approved commit SHA, and the tag is checked after publishing.

If an artifact leaks a secret or is compromised, revoke and rotate credentials first, then deprecate or yank, then publish a security notice. Removal of a published version is reserved for security incidents.

On partial failure: stop, do not announce, record the channel, step and remote checksums. Retry transient failures with identical bytes. Never overwrite a published version, move a tag or reuse a version number; yank or deprecate as each registry allows. Whether a content defect leads to a new patch version across all channels is a maintainer decision.

After launch: SemVer, supported platform policy, issue/security triage and published changelog. Patches and future versions are maintenance/evolution, not deferred initial scope.
