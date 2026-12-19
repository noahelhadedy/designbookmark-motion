# Password strength

A password field with a strength meter that fills bar by bar as the password gets stronger.

<a href="https://designbookmark.com/motion/password-strength?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=password-strength"><img src="../../previews/password-strength.gif" alt="Password strength" width="480"></a>

**[See it live on DesignBookmark](https://designbookmark.com/motion/password-strength?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=password-strength)** · Inputs

## How it moves

The score counts length, mixed case, a number and a symbol. Each bar has its own width spring, a beat after the last.

## Use it

Open `index.html` in a browser. That is the whole component: its CSS, its JavaScript and its springs, in one file with no dependencies.

To put it in your project, give the file to Claude Code, Cursor or Codex:

```text
Rebuild components/password-strength/index.html from github.com/noahelhadedy/designbookmark-motion
in my project, with what my project already uses. Keep the spring values from its
:root tokens so it moves the same way, and use my colours, fonts and text.
```

## Change it

The `:root` block at the top of the file holds the colours (dark and light), type, radius and the springs, written as `stiffness damping` pairs. Change a token and the whole component follows. Set `data-theme="light"` on `<html>` for light mode.

[MIT](../../LICENSE) · part of [DesignBookmark Motion](../../README.md)
