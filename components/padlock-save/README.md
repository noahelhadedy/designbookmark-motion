# Padlock save

A save button with a padlock in it. On save the shackle drops and clicks shut and the label rolls to Saved. When a save fails the shackle hits the latch, springs back and the whole lock rattles.

<a href="https://designbookmark.com/motion/padlock-save?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=padlock-save"><img src="../../previews/padlock-save.gif" alt="Padlock save" width="480"></a>

**[See it live on DesignBookmark](https://designbookmark.com/motion/padlock-save?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=padlock-save)** · Buttons

## How it moves

The shackle and body are two SVG paths on their own springs. A swing spring kicked from side to side gives the rattle while the pill shakes, and the label rolls between words on a vertical spring.

## Use it

Open `index.html` in a browser. That is the whole component: its CSS, its JavaScript and its springs, in one file with no dependencies.

To put it in your project, give the file to Claude Code, Cursor or Codex:

```text
Rebuild components/padlock-save/index.html from github.com/noahelhadedy/designbookmark-motion
in my project, with what my project already uses. Keep the spring values from its
:root tokens so it moves the same way, and use my colours, fonts and text.
```

## Change it

The `:root` block at the top of the file holds the colours (dark and light), type, radius and the springs, written as `stiffness damping` pairs. Change a token and the whole component follows. Set `data-theme="light"` on `<html>` for light mode.

[MIT](../../LICENSE) · part of [DesignBookmark Motion](../../README.md)
