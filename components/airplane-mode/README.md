# Airplane mode

An airplane mode switch that stands up into a cabin window. Drag the shade to look out over the clouds, and pull it all the way down to turn it off.

<a href="https://designbookmark.com/motion/airplane-mode?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=airplane-mode"><img src="../../previews/airplane-mode.gif" alt="Airplane mode" width="480"></a>

**[See it live on DesignBookmark](https://designbookmark.com/motion/airplane-mode?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=airplane-mode)** · Inputs

## How it moves

The track grows into the window frame while the knob stretches into the shade, each on its own spring. The sky is one small fragment shader, drawn only while the window is open, and the plane leans toward your pointer.

## Use it

Open `index.html` in a browser. That is the whole component: its CSS, its JavaScript and its springs, in one file with no dependencies.

To put it in your project, give the file to Claude Code, Cursor or Codex:

```text
Rebuild components/airplane-mode/index.html from github.com/noahelhadedy/designbookmark-motion
in my project, with what my project already uses. Keep the spring values from its
:root tokens so it moves the same way, and use my colours, fonts and text.
```

## Change it

The `:root` block at the top of the file holds the colours (dark and light), type, radius and the springs, written as `stiffness damping` pairs. Change a token and the whole component follows. Set `data-theme="light"` on `<html>` for light mode.

[MIT](../../LICENSE) · part of [DesignBookmark Motion](../../README.md)
