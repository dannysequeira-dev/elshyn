# Secret scanning

Two checks, neither complete.

| Check | Covers |
| --- | --- |
| gitleaks 8.30.1, pinned, default rules (`check-supply-chain.mjs`) | tracked and untracked files on disk, staged changes, history of all refs |
| Foundation gate | key-like file names, private-key headers, common token formats, literal `.npmrc` credentials |

Every gitleaks call uses `--redact` and ignores inline `gitleaks:allow` comments. Before scanning, a self-test creates a random token outside the repository and requires detection without printing the value.

## Known limits, probed on every run

- Plain and base64-encoded tokens are detected.
- **UTF-16 encoded files are not detected.**
- Only known formats and high-entropy assignments are found; other encodings, split strings and unknown formats pass.
- Ignored build folders are not scanned.

## Exceptions

The reviewed-fixture allowlist is empty. `.gitleaksignore` holds two history-only false positives (the words "stable keys and anchoring" in commit `22204fe`); the script accepts only commit-bound fingerprints, which cannot hide anything in current files. There is no path or regex allowlist.

If a real secret is found: revoke and rotate it first; removing it from history is secondary. A reviewed non-secret root `.npmrc` may be committed; credentials belong in the user-level file.
