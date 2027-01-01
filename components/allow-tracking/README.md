# Allow tracking

A tracking switch that shows what it means. While it is on, footprints walk behind your cursor. Turn it off and they walk away.

<a href="https://designbookmark.com/motion/allow-tracking?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=allow-tracking"><img src="../../previews/allow-tracking.gif" alt="Allow tracking" width="480"></a>

**[See it live on DesignBookmark](https://designbookmark.com/motion/allow-tracking?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=allow-tracking)** · Inputs

## How it moves

Someone you never see follows the cursor with their own speed and direction. Each print is planted where the foot lands and fades on its own, so the trail is the real path. They always walk around the row, never over it.

## Use it

Open `index.html` in a browser. That is the whole component: its CSS, its JavaScript and its springs, in one file with no dependencies.

To put it in your project, give the file to Claude Code, Cursor or Codex:

```text
Rebuild components/allow-tracking/index.html from github.com/noahelhadedy/designbookmark-motion
in my project, with what my project already uses. Keep the spring values from its
:root tokens so it moves the same way, and use my colours, fonts and text.
```

## Change it

The `:root` block at the top of the file holds the colours (dark and light), type, radius and the springs, written as `stiffness damping` pairs. Change a token and the whole component follows. Set `data-theme="light"` on `<html>` for light mode.

[MIT](../../LICENSE) · part of [DesignBookmark Motion](../../README.md)
