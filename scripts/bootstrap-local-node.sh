#!/usr/bin/env bash
set -euo pipefail

NODE_VERSION="v20.18.0"
TARGET_DIR=".tools/node"
ARCHIVE="node-${NODE_VERSION}-linux-x64.tar.xz"
URL="https://nodejs.org/dist/${NODE_VERSION}/${ARCHIVE}"

mkdir -p "${TARGET_DIR}"

if [ ! -x "${TARGET_DIR}/bin/node" ]; then
  echo "Downloading ${URL}"
  curl -fsSL -o "${ARCHIVE}" "${URL}"
  tar -xf "${ARCHIVE}" -C "${TARGET_DIR}" --strip-components=1
  rm -f "${ARCHIVE}"
fi

"${TARGET_DIR}/bin/node" "${TARGET_DIR}/lib/node_modules/npm/bin/npm-cli.js" -v
"${TARGET_DIR}/bin/node" "${TARGET_DIR}/lib/node_modules/npm/bin/npm-cli.js" install
"${TARGET_DIR}/bin/node" "./node_modules/@playwright/test/cli.js" install chromium
PATH="$PWD/${TARGET_DIR}/bin:$PATH" "${TARGET_DIR}/bin/node" "${TARGET_DIR}/lib/node_modules/npm/bin/npm-cli.js" run test:e2e
