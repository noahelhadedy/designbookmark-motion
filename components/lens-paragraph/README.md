# Lens paragraph

A paragraph read through a soft magnifying lens. Words under the pointer swell and brighten while their neighbours step aside, like a dock.

<a href="https://designbookmark.com/motion/lens-paragraph?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=lens-paragraph"><img src="../../previews/lens-paragraph.gif" alt="Lens paragraph" width="480"></a>

**[See it live on DesignBookmark](https://designbookmark.com/motion/lens-paragraph?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=lens-paragraph)** · Text

## How it moves

Each word gets a size from a soft lens around the pointer, measured on the resting layout so nothing jitters. Lines part above and below. Arrow keys move the lens word by word.

## Use it

Open `index.html` in a browser. That is the whole component: its CSS, its JavaScript and its springs, in one file with no dependencies.

To put it in your project, give the file to Claude Code, Cursor or Codex:

```text
Rebuild components/lens-paragraph/index.html from github.com/noahelhadedy/designbookmark-motion
in my project, with what my project already uses. Keep the spring values from its
:root tokens so it moves the same way, and use my colours, fonts and text.
```

## Change it

The `:root` block at the top of the file holds the colours (dark and light), type, radius and the springs, written as `stiffness damping` pairs. Change a token and the whole component follows. Set `data-theme="light"` on `<html>` for light mode.

[MIT](../../LICENSE) · part of [DesignBookmark Motion](../../README.md)
