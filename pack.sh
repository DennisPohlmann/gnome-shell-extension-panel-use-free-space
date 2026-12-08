#!/bin/sh
# Builds the zips for extensions.gnome.org into dist/: GNOME 45+ and the GNOME 42-44 legacy build.
set -eu
uuid=panel-use-free-space@DennisPohlmann
rm -rf dist
mkdir -p dist/legacy
zip -qX "dist/$uuid.shell-extension.zip" extension.js layout.js metadata.json LICENSE

cp legacy/extension.js legacy/metadata.json LICENSE dist/legacy/
# Old module system: drop `export`, top-level functions are exported automatically.
sed 's/^export function/function/' layout.js > dist/legacy/layout.js
(cd dist/legacy && zip -qX "../$uuid.legacy.shell-extension.zip" extension.js layout.js metadata.json LICENSE)
rm -r dist/legacy
