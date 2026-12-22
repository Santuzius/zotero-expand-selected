#!/usr/bin/env bash
# Zips the plugin into zotero-expand-selected.xpi next to this script.
set -euo pipefail
cd "$(dirname "$0")"
rm -f zotero-expand-selected.xpi
python3 -c 'import glob, zipfile; z = zipfile.ZipFile("zotero-expand-selected.xpi", "w", zipfile.ZIP_DEFLATED); [z.write(f) for f in ["manifest.json", "bootstrap.js", *sorted(glob.glob("locale/*/*.ftl"))]]'
echo "Built $(pwd)/zotero-expand-selected.xpi"
