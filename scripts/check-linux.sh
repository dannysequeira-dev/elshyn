#!/usr/bin/env bash
# Runs the canonical checks on Linux x64 in a throwaway container, without sudo or host changes.
# Usage (repository root, Docker running):  bash scripts/check-linux.sh [--working-tree]
# Default: the committed HEAD. --working-tree also copies uncommitted files.
set -euo pipefail
image=rust@sha256:e8e9a26557403bec5a37ba8b0c3f57ec0992f984ade7dee820071ab418a86b85 # rust:1.100.1-bookworm
node_version=$(tr -d '\r\n' < .node-version)
node_sha256=d28a96af6c38596f6d9d97c0ee531c13d238d757742387d1928de822d959e997 # linux-x64.tar.xz, SHASUMS256.txt
src=$(pwd -W 2>/dev/null || pwd)

MSYS_NO_PATHCONV=1 docker run --rm -v "$src:/src:ro" \
  -e NODE_VERSION="$node_version" -e NODE_SHA256="$node_sha256" -e MODE="${1:-}" "$image" bash -euo pipefail -c '
  cd /tmp
  archive="node-v$NODE_VERSION-linux-x64.tar.xz"
  curl -fsSO "https://nodejs.org/dist/v$NODE_VERSION/$archive"
  echo "$NODE_SHA256  $archive" | sha256sum -c -
  tar -xf "$archive"
  export PATH="/tmp/node-v$NODE_VERSION-linux-x64/bin:$PATH"
  git config --global --add safe.directory "*"
  git clone -q --no-local /src /work
  if [ "$MODE" = --working-tree ]; then
    cd /src
    git ls-files -co --exclude-standard -z | while IFS= read -r -d "" f; do
      if [ -e "$f" ]; then mkdir -p "/work/$(dirname "$f")"; cp "$f" "/work/$f"; else rm -f "/work/$f"; fi
    done
  fi
  cd /work
  grep PRETTY_NAME /etc/os-release
  node scripts/check-all.mjs
'
