# Sand timeout

A session timeout card where the question Still there? crumbles into sand as the time runs out. Tap the round button and every grain flies back into its letter, and the clock starts again.

<a href="https://designbookmark.com/motion/sand-timeout?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=sand-timeout"><img src="../../previews/sand-timeout.gif" alt="Sand timeout" width="480"></a>

**[See it live on DesignBookmark](https://designbookmark.com/motion/sand-timeout?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=sand-timeout)** · Text

## How it moves

The words are cut into 2px grains. Each grain falls through a small sand simulation and slides off the grains below, so the sand heaps up under its own letter. On tap the grains spring back to their places, last to fall first, while the arrow turns back once.

## Use it

Open `index.html` in a browser. That is the whole component: its CSS, its JavaScript and its springs, in one file with no dependencies.

To put it in your project, give the file to Claude Code, Cursor or Codex:

```text
Rebuild components/sand-timeout/index.html from github.com/noahelhadedy/designbookmark-motion
in my project, with what my project already uses. Keep the spring values from its
:root tokens so it moves the same way, and use my colours, fonts and text.
```

## Change it

The `:root` block at the top of the file holds the colours (dark and light), type, radius and the springs, written as `stiffness damping` pairs. Change a token and the whole component follows. Set `data-theme="light"` on `<html>` for light mode.

[MIT](../../LICENSE) · part of [DesignBookmark Motion](../../README.md)
