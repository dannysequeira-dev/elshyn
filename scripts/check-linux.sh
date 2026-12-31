#!/usr/bin/env bash
# The previous Docker image has not been approved after vulnerability triage.
# Fail closed: do not execute or pull the unresolved image.
set -euo pipefail
cat >&2 <<'EOF'
BLOCKED: the C0 Docker fallback is quarantined pending an independently
reviewed, digest-pinned replacement and vulnerability evidence.
Use a native Linux x64 or WSL toolchain and run:
  node scripts/check-all.mjs
The mandatory hosted Ubuntu validation remains enabled.
EOF
exit 1
