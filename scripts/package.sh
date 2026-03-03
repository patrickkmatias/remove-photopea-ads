#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DIST_DIR="${ROOT_DIR}/dist"
PKG_DIR="${DIST_DIR}/package"

VERSION="$(node -p "require('${ROOT_DIR}/manifest.json').version")"
ZIP_NAME="remove-photopea-ads-v${VERSION}.zip"
ZIP_PATH="${DIST_DIR}/${ZIP_NAME}"

rm -rf "${PKG_DIR}"
mkdir -p "${PKG_DIR}" "${DIST_DIR}"

cp "${ROOT_DIR}/manifest.json" "${PKG_DIR}/manifest.json"
cp "${ROOT_DIR}/content.js" "${PKG_DIR}/content.js"
cp "${ROOT_DIR}/content.css" "${PKG_DIR}/content.css"
cp "${ROOT_DIR}/README.md" "${PKG_DIR}/README.md"

(
  cd "${PKG_DIR}"
  zip -r "${ZIP_PATH}" . >/dev/null
)

rm -rf "${PKG_DIR}"
echo "Package created: ${ZIP_PATH}"
