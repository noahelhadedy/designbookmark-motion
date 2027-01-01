# Do not disturb

A do not disturb switch that turns into a door hanger. Turn it on and the switch drops, hangs from its own knob and swings. Brush it, or grab it and let go.

<a href="https://designbookmark.com/motion/do-not-disturb?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=do-not-disturb"><img src="../../previews/do-not-disturb.gif" alt="Do not disturb" width="480"></a>

**[See it live on DesignBookmark](https://designbookmark.com/motion/do-not-disturb?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=do-not-disturb)** · Inputs

## How it moves

The knob slides on a spring and uncovers the words. Then the track loses its grip and becomes a real pendulum around the knob: gravity, the move to the centre and your pointer all push it. Going back, the knob waits until the track is level.

## Use it

Open `index.html` in a browser. That is the whole component: its CSS, its JavaScript and its springs, in one file with no dependencies.

To put it in your project, give the file to Claude Code, Cursor or Codex:

```text
Rebuild components/do-not-disturb/index.html from github.com/noahelhadedy/designbookmark-motion
in my project, with what my project already uses. Keep the spring values from its
:root tokens so it moves the same way, and use my colours, fonts and text.
```

## Change it

The `:root` block at the top of the file holds the colours (dark and light), type, radius and the springs, written as `stiffness damping` pairs. Change a token and the whole component follows. Set `data-theme="light"` on `<html>` for light mode.

[MIT](../../LICENSE) · part of [DesignBookmark Motion](../../README.md)
