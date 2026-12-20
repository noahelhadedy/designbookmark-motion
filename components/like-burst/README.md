# Like burst

A like button where the heart squashes, fills and bursts a ring of dots while the count rolls up.

<a href="https://designbookmark.com/motion/like-burst?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=like-burst"><img src="../../previews/like-burst.gif" alt="Like burst" width="480"></a>

**[See it live on DesignBookmark](https://designbookmark.com/motion/like-burst?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=like-burst)** · Buttons

## How it moves

The heart squashes down and bounces up, a ring of dots flies out and fades, and the number rolls by one.

## Use it

Open `index.html` in a browser. That is the whole component: its CSS, its JavaScript and its springs, in one file with no dependencies.

To put it in your project, give the file to Claude Code, Cursor or Codex:

```text
Rebuild components/like-burst/index.html from github.com/noahelhadedy/designbookmark-motion
in my project, with what my project already uses. Keep the spring values from its
:root tokens so it moves the same way, and use my colours, fonts and text.
```

## Change it

The `:root` block at the top of the file holds the colours (dark and light), type, radius and the springs, written as `stiffness damping` pairs. Change a token and the whole component follows. Set `data-theme="light"` on `<html>` for light mode.

[MIT](../../LICENSE) · part of [DesignBookmark Motion](../../README.md)
