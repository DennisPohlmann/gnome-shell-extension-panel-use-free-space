# Panel: Use Free Space - GNOME Shell Extension

<img src="assets/icon.svg" width="64" height="64" alt="Panel: Use Free Space icon">

Lets the left and right side of the top bar use free space instead of truncating
items. The center block stays centered as long as it fits and only moves aside
when a side needs the room.

## Screenshots

Top: without the extension the right side of the top bar is cut off.
Bottom: with the extension every item is visible and the clock moves aside.

![Top bar without (Off) and with (On) the extension](assets/screenshot.png)

## Installation

Supported: GNOME 42 to 51, which covers Ubuntu 22.04 (GNOME 42), 24.04 (46),
26.04 (50) and 26.10 (51).

Build both zips from this directory (needs `npm` and `zip`):

```sh
npm run pack
```

Then install the one for your GNOME version (`gnome-shell --version`):

- GNOME 45 to 51:
  `gnome-extensions install --force dist/panel-use-free-space@DennisPohlmann.shell-extension.zip`
- GNOME 42 to 44:
  `gnome-extensions install --force dist/panel-use-free-space@DennisPohlmann.legacy.shell-extension.zip`

Log out and back in, then run:

`gnome-extensions enable panel-use-free-space@DennisPohlmann`

## Release

Pushing a tag `v*` runs `.github/workflows/release.yml`. It builds both zips
and uploads them to extensions.gnome.org with `gnome-extensions upload`. It
needs the secrets `EGO_USERNAME` and `EGO_PASSWORD` of the extensions.gnome.org
account in the repository environment `main`, whose deployment rules must allow
tags `v*`. Each upload accepts the terms of service of
extensions.gnome.org, and every version still goes through the review there.

If the upload fails, do not re-run the job: it would upload the zips that
already arrived a second time. Check on extensions.gnome.org which zip is
already there and upload the missing one by hand.

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## Security

Please report vulnerabilities privately, see [SECURITY.md](SECURITY.md).

## License

GPL-3.0-only, see `LICENSE`. © Dennis Pohlmann
