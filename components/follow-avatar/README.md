# Follow

A profile card where pressing Follow slides your avatar into the button, then up into the follower stack while the count rolls up by one.

<a href="https://designbookmark.com/motion/follow-avatar?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=follow-avatar"><img src="../../previews/follow-avatar.gif" alt="Follow" width="480"></a>

**[See it live on DesignBookmark](https://designbookmark.com/motion/follow-avatar?utm_source=github&utm_medium=readme&utm_campaign=motion&utm_content=follow-avatar)** · Buttons

## How it moves

Your face rides one spring between the button and the front of the stack, lifted in an arc. The other faces step aside on their own springs and the last digit rolls when it lands.

## Use it

Open `index.html` in a browser. That is the whole component: its CSS, its JavaScript and its springs, in one file with no dependencies.

To put it in your project, give the file to Claude Code, Cursor or Codex:

```text
Rebuild components/follow-avatar/index.html from github.com/noahelhadedy/designbookmark-motion
in my project, with what my project already uses. Keep the spring values from its
:root tokens so it moves the same way, and use my colours, fonts and text.
```

## Change it

The `:root` block at the top of the file holds the colours (dark and light), type, radius and the springs, written as `stiffness damping` pairs. Change a token and the whole component follows. Set `data-theme="light"` on `<html>` for light mode.

[MIT](../../LICENSE) · part of [DesignBookmark Motion](../../README.md)
