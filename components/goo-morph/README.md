# Goo morph

A headline where each word melts into the next one.

<a href="https://designbookmark.com/motion/goo-morph?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=goo-morph"><img src="../../previews/goo-morph.gif" alt="Goo morph" width="480"></a>

**[See it live on DesignBookmark](https://designbookmark.com/motion/goo-morph?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=goo-morph)** · Text

## How it moves

The old word blurs up while the new one sharpens, and a threshold filter turns the overlap into liquid.

## Use it

Open `index.html` in a browser. That is the whole component: its CSS, its JavaScript and its springs, in one file with no dependencies.

To put it in your project, give the file to Claude Code, Cursor or Codex:

```text
Rebuild components/goo-morph/index.html from github.com/noahelhadedy/designbookmark-motion
in my project, with what my project already uses. Keep the spring values from its
:root tokens so it moves the same way, and use my colours, fonts and text.
```

## Change it

The `:root` block at the top of the file holds the colours (dark and light), type, radius and the springs, written as `stiffness damping` pairs. Change a token and the whole component follows. Set `data-theme="light"` on `<html>` for light mode.

[MIT](../../LICENSE) · part of [DesignBookmark Motion](../../README.md)
