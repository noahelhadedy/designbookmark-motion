# Jelly slider

A slider whose thumb stretches like jelly as you drag it, with the value rising out of it as a drop.

<a href="https://designbookmark.com/motion/jelly-slider?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=jelly-slider"><img src="../../previews/jelly-slider.gif" alt="Jelly slider" width="480"></a>

**[See it live on DesignBookmark](https://designbookmark.com/motion/jelly-slider?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=jelly-slider)** · Inputs

## How it moves

The thumb follows the pointer through a spring and stretches with its speed. The thumb and the value drop share one goo layer.

## Use it

Open `index.html` in a browser. That is the whole component: its CSS, its JavaScript and its springs, in one file with no dependencies.

To put it in your project, give the file to Claude Code, Cursor or Codex:

```text
Rebuild components/jelly-slider/index.html from github.com/noahelhadedy/designbookmark-motion
in my project, with what my project already uses. Keep the spring values from its
:root tokens so it moves the same way, and use my colours, fonts and text.
```

## Change it

The `:root` block at the top of the file holds the colours (dark and light), type, radius and the springs, written as `stiffness damping` pairs. Change a token and the whole component follows. Set `data-theme="light"` on `<html>` for light mode.

[MIT](../../LICENSE) · part of [DesignBookmark Motion](../../README.md)
