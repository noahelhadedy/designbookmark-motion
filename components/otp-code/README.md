# OTP code

A six digit code field where each digit drops in with a bounce.

<a href="https://designbookmark.com/motion/otp-code?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=otp-code"><img src="../../previews/otp-code.gif" alt="OTP code" width="480"></a>

**[See it live on DesignBookmark](https://designbookmark.com/motion/otp-code?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=otp-code)** · Inputs

## How it moves

A hidden input takes the keys and six boxes show them. When all six are in, the row confirms itself.

## Use it

Open `index.html` in a browser. That is the whole component: its CSS, its JavaScript and its springs, in one file with no dependencies.

To put it in your project, give the file to Claude Code, Cursor or Codex:

```text
Rebuild components/otp-code/index.html from github.com/noahelhadedy/designbookmark-motion
in my project, with what my project already uses. Keep the spring values from its
:root tokens so it moves the same way, and use my colours, fonts and text.
```

## Change it

The `:root` block at the top of the file holds the colours (dark and light), type, radius and the springs, written as `stiffness damping` pairs. Change a token and the whole component follows. Set `data-theme="light"` on `<html>` for light mode.

[MIT](../../LICENSE) · part of [DesignBookmark Motion](../../README.md)
