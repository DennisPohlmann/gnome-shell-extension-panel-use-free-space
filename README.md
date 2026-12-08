# Panel: Use Free Space - GNOME Shell Extension

<img src="assets/icon.svg" width="64" height="64" alt="Panel: Use Free Space icon">

Lets the left and right side of the top bar use free space instead of truncating
items. The center block stays centered as long as it fits and only moves aside
when a side needs the room.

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

## License

GPL-3.0-only, see `LICENSE`. © Dennis Pohlmann
