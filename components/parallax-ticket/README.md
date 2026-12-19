# Parallax ticket

An event ticket that tilts toward your cursor, with its layers separating in depth. Tap to flip it.

<a href="https://designbookmark.com/motion/parallax-ticket?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=parallax-ticket"><img src="../../previews/parallax-ticket.gif" alt="Parallax ticket" width="480"></a>

**[See it live on DesignBookmark](https://designbookmark.com/motion/parallax-ticket?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=parallax-ticket)** · Cards

## How it moves

Each layer moves by its own depth, so the orb, the title and the badge come apart in space, and a glare follows the cursor.

## Use it

Open `index.html` in a browser. That is the whole component: its CSS, its JavaScript and its springs, in one file with no dependencies.

To put it in your project, give the file to Claude Code, Cursor or Codex:

```text
Rebuild components/parallax-ticket/index.html from github.com/noahelhadedy/designbookmark-motion
in my project, with what my project already uses. Keep the spring values from its
:root tokens so it moves the same way, and use my colours, fonts and text.
```

## Change it

The `:root` block at the top of the file holds the colours (dark and light), type, radius and the springs, written as `stiffness damping` pairs. Change a token and the whole component follows. Set `data-theme="light"` on `<html>` for light mode.

[MIT](../../LICENSE) · part of [DesignBookmark Motion](../../README.md)
