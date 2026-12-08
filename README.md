# Panel: Use Free Space - GNOME Shell Extension

<img src="assets/icon.svg" width="64" height="64" alt="Panel: Use Free Space icon">

Lets the left and right side of the top bar use free space instead of truncating
items. The center block stays centered as long as it fits and only moves aside
when a side needs the room.

## Installation

Requires GNOME 45 to 51. From this directory (needs `npm` and `zip`):

```sh
npm run pack
gnome-extensions install --force dist/panel-use-free-space@DennisPohlmann.shell-extension.zip
```

Log out and back in, then run:

`gnome-extensions enable panel-use-free-space@DennisPohlmann`

## License

GPL-3.0-only, see `LICENSE`. © Dennis Pohlmann
