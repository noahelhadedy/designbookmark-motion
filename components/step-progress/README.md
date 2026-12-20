# Step progress

A step progress bar where a green line runs to the current step and each step checks itself off.

<a href="https://designbookmark.com/motion/step-progress?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=step-progress"><img src="../../previews/step-progress.gif" alt="Step progress" width="480"></a>

**[See it live on DesignBookmark](https://designbookmark.com/motion/step-progress?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=step-progress)** · Navigation

## How it moves

The line's length is a spring. Each step has a fill spring, a check that draws itself and a small pop.

## Use it

Open `index.html` in a browser. That is the whole component: its CSS, its JavaScript and its springs, in one file with no dependencies.

To put it in your project, give the file to Claude Code, Cursor or Codex:

```text
Rebuild components/step-progress/index.html from github.com/noahelhadedy/designbookmark-motion
in my project, with what my project already uses. Keep the spring values from its
:root tokens so it moves the same way, and use my colours, fonts and text.
```

## Change it

The `:root` block at the top of the file holds the colours (dark and light), type, radius and the springs, written as `stiffness damping` pairs. Change a token and the whole component follows. Set `data-theme="light"` on `<html>` for light mode.

[MIT](../../LICENSE) · part of [DesignBookmark Motion](../../README.md)
