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

Supported: GNOME 50 and 51, the versions GNOME still maintains. That covers
Ubuntu 26.04 (GNOME 50) and 26.10 (51).

Build the zip from this directory (needs `npm` and `zip`):

```sh
npm run pack
```

Then install it:

`gnome-extensions install --force dist/panel-use-free-space@DennisPohlmann.shell-extension.zip`

Log out and back in, then run:

`gnome-extensions enable panel-use-free-space@DennisPohlmann`

## Release

Pushing a tag `v*` runs `.github/workflows/release.yml`. It builds the zip
and uploads it to extensions.gnome.org with `gnome-extensions upload`. After
that it creates a GitHub release for the tag with the zip attached and the
tag's section of `CHANGELOG.md` as notes. It needs the secrets `EGO_USERNAME`
and `EGO_PASSWORD` of the extensions.gnome.org account in the repository
environment `main`, whose deployment rules must allow tags `v*`. Each upload
accepts the terms of service of extensions.gnome.org, and every version still
goes through the review there.

If the upload fails, check on extensions.gnome.org whether the zip arrived
before you re-run the job, so it is not uploaded twice. If only the GitHub
release fails, re-run just that job.

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## Security

Please report vulnerabilities privately, see [SECURITY.md](SECURITY.md).

## License

GPL-3.0-only, see `LICENSE`. © Dennis Pohlmann
