# Word roll

A headline whose last word rolls over to the next one, letter by letter.

<a href="https://designbookmark.com/motion/word-roll?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=word-roll"><img src="../../previews/word-roll.gif" alt="Word roll" width="480"></a>

**[See it live on DesignBookmark](https://designbookmark.com/motion/word-roll?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=word-roll)** · Text

## How it moves

The old word rolls up and out while the new one rolls in from below, and its space stretches to the new width on a spring.

## Use it

Open `index.html` in a browser. That is the whole component: its CSS, its JavaScript and its springs, in one file with no dependencies.

To put it in your project, give the file to Claude Code, Cursor or Codex:

```text
Rebuild components/word-roll/index.html from github.com/noahelhadedy/designbookmark-motion
in my project, with what my project already uses. Keep the spring values from its
:root tokens so it moves the same way, and use my colours, fonts and text.
```

## Change it

The `:root` block at the top of the file holds the colours (dark and light), type, radius and the springs, written as `stiffness damping` pairs. Change a token and the whole component follows. Set `data-theme="light"` on `<html>` for light mode.

[MIT](../../LICENSE) · part of [DesignBookmark Motion](../../README.md)
