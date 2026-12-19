# Star rating

A star rating that lights up to your cursor and pops each star you pick.

<a href="https://designbookmark.com/motion/star-rating?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=star-rating"><img src="../../previews/star-rating.gif" alt="Star rating" width="480"></a>

**[See it live on DesignBookmark](https://designbookmark.com/motion/star-rating?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=star-rating)** · Inputs

## How it moves

Stars light with a short stagger, each with a fill spring and a pop spring. Leaving goes back to the set rating.

## Use it

Open `index.html` in a browser. That is the whole component: its CSS, its JavaScript and its springs, in one file with no dependencies.

To put it in your project, give the file to Claude Code, Cursor or Codex:

```text
Rebuild components/star-rating/index.html from github.com/noahelhadedy/designbookmark-motion
in my project, with what my project already uses. Keep the spring values from its
:root tokens so it moves the same way, and use my colours, fonts and text.
```

## Change it

The `:root` block at the top of the file holds the colours (dark and light), type, radius and the springs, written as `stiffness damping` pairs. Change a token and the whole component follows. Set `data-theme="light"` on `<html>` for light mode.

[MIT](../../LICENSE) · part of [DesignBookmark Motion](../../README.md)
