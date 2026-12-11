#!/bin/sh
# Builds the zip for extensions.gnome.org into dist/.
set -eu
uuid=panel-use-free-space@DennisPohlmann
rm -rf dist
mkdir -p dist
zip -qX "dist/$uuid.shell-extension.zip" extension.js layout.js metadata.json LICENSE
