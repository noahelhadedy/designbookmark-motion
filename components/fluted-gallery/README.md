# Fluted gallery

Swipe a photo and a band of fluted glass bends the landscape as the next picture comes into view. Drag back to reverse the effect or tap a dot to jump to another photo.

<a href="https://designbookmark.com/motion/fluted-gallery?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=fluted-gallery"><img src="../../previews/fluted-gallery.gif" alt="Fluted gallery" width="480"></a>

**[See it live on DesignBookmark](https://designbookmark.com/motion/fluted-gallery?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=fluted-gallery)** · Cards

## How it moves

A canvas samples both photos through a row of curved ridges. Each ridge offsets the red and blue channels near its edges. The glass follows your finger, then the swipe speed decides which photo settles into place.

## Use it

Open `index.html` in a browser. That is the whole component: its CSS, its JavaScript and its springs, in one file with no dependencies.

To put it in your project, give the file to Claude Code, Cursor or Codex:

```text
Rebuild components/fluted-gallery/index.html from github.com/noahelhadedy/designbookmark-motion
in my project, with what my project already uses. Keep the spring values from its
:root tokens so it moves the same way, and use my colours, fonts and text.
```

## Change it

The `:root` block at the top of the file holds the colours (dark and light), type, radius and the springs, written as `stiffness damping` pairs. Change a token and the whole component follows. Set `data-theme="light"` on `<html>` for light mode.

[MIT](../../LICENSE) · part of [DesignBookmark Motion](../../README.md)
