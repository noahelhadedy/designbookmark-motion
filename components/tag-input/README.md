# Tag input

A tag field where tags pop in and the others slide over when one is removed.

<a href="https://designbookmark.com/motion/tag-input?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=tag-input"><img src="../../previews/tag-input.gif" alt="Tag input" width="480"></a>

**[See it live on DesignBookmark](https://designbookmark.com/motion/tag-input?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=tag-input)** · Inputs

## How it moves

A chip is born at the width of its word and scales in. Removing one shrinks its width so the rest slide along.

## Use it

Open `index.html` in a browser. That is the whole component: its CSS, its JavaScript and its springs, in one file with no dependencies.

To put it in your project, give the file to Claude Code, Cursor or Codex:

```text
Rebuild components/tag-input/index.html from github.com/noahelhadedy/designbookmark-motion
in my project, with what my project already uses. Keep the spring values from its
:root tokens so it moves the same way, and use my colours, fonts and text.
```

## Change it

The `:root` block at the top of the file holds the colours (dark and light), type, radius and the springs, written as `stiffness damping` pairs. Change a token and the whole component follows. Set `data-theme="light"` on `<html>` for light mode.

[MIT](../../LICENSE) · part of [DesignBookmark Motion](../../README.md)
