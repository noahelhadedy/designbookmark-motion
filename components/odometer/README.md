# Odometer

A big number whose digits roll like a car odometer. When a digit carries, the roll ripples left column by column.

<a href="https://designbookmark.com/motion/odometer?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=odometer"><img src="../../previews/odometer.gif" alt="Odometer" width="480"></a>

**[See it live on DesignBookmark](https://designbookmark.com/motion/odometer?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=odometer)** · Text

## How it moves

Every digit column has its own spring and each higher column waits a beat. Digits sit on a shallow drum and blur with their own speed; new columns grow in and fold away.

## Use it

Open `index.html` in a browser. That is the whole component: its CSS, its JavaScript and its springs, in one file with no dependencies.

To put it in your project, give the file to Claude Code, Cursor or Codex:

```text
Rebuild components/odometer/index.html from github.com/noahelhadedy/designbookmark-motion
in my project, with what my project already uses. Keep the spring values from its
:root tokens so it moves the same way, and use my colours, fonts and text.
```

## Change it

The `:root` block at the top of the file holds the colours (dark and light), type, radius and the springs, written as `stiffness damping` pairs. Change a token and the whole component follows. Set `data-theme="light"` on `<html>` for light mode.

[MIT](../../LICENSE) · part of [DesignBookmark Motion](../../README.md)
