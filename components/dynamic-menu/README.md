# Dynamic menu

A menu button that grows into a full menu panel, with the two lines turning into a close icon.

<a href="https://designbookmark.com/motion/dynamic-menu?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=dynamic-menu"><img src="../../previews/dynamic-menu.gif" alt="Dynamic menu" width="480"></a>

**[See it live on DesignBookmark](https://designbookmark.com/motion/dynamic-menu?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=dynamic-menu)** · Navigation

## How it moves

Width and height have their own springs, the height a little softer, so the panel widens first and then drops.

## Use it

Open `index.html` in a browser. That is the whole component: its CSS, its JavaScript and its springs, in one file with no dependencies.

To put it in your project, give the file to Claude Code, Cursor or Codex:

```text
Rebuild components/dynamic-menu/index.html from github.com/noahelhadedy/designbookmark-motion
in my project, with what my project already uses. Keep the spring values from its
:root tokens so it moves the same way, and use my colours, fonts and text.
```

## Change it

The `:root` block at the top of the file holds the colours (dark and light), type, radius and the springs, written as `stiffness damping` pairs. Change a token and the whole component follows. Set `data-theme="light"` on `<html>` for light mode.

[MIT](../../LICENSE) · part of [DesignBookmark Motion](../../README.md)
