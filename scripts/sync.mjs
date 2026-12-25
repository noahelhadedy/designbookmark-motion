// Builds this repo from the DesignBookmark site, so the two never drift.
//
//   node scripts/sync.mjs --site ../designbookmark
//
// Reads the site's own lists (lib/motion-gallery.ts, lib/motion-details.ts,
// lib/pro-price.ts) and copies every FREE component's code from
// public/motion-src/code/db-<src>.txt. Pro components are never read: their
// code is not in public/ on the site, and nothing here asks for it.
//
// Writes components/<src>/, the README, the gallery (index.html), the files of the
// npm package in cli/ (scripts/cli-files.mjs) and previews/manifest.json (what
// scripts/record.mjs records). GIFs are made by
// record.mjs, only for components that have none yet or changed.

import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { registerHooks } from "node:module";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { writeCliFiles } from "./cli-files.mjs";

const arg = (name) => {
  const i = process.argv.indexOf(`--${name}`);
  return i === -1 ? null : process.argv[i + 1];
};
const SITE = resolve(arg("site") ?? "../designbookmark");
const ROOT = resolve(new URL("..", import.meta.url).pathname);
const BASE = "https://designbookmark.com";
const utm = (path, content) =>
  `${BASE}${path}?utm_source=github&utm_medium=readme&utm_campaign=motion${content ? `&utm_content=${content}` : ""}`;

const load = (file) => import(pathToFileURL(join(SITE, file)).href);
const { MOTION_ITEMS, MOTION_ELEMENTS } = await load("lib/motion-gallery.ts");
const { MOTION_DETAILS } = await load("lib/motion-details.ts");
const { PRO_PRICE_USD } = await load("lib/pro-price.ts");
const { MOTION_SEO } = await load("lib/motion-seo.ts");

// For the npm package: the site already knows how to drop the shared tokens a file does not use,
// and our own notes. Its files import each other without ".ts", which plain Node does not find.
registerHooks({
  resolve: (spec, ctx, next) =>
    next(/^\.\.?\/[\w/-]+$/.test(spec) && ctx.parentURL?.endsWith(".ts") ? `${spec}.ts` : spec, ctx),
});
process.chdir(SITE); // trimShared reads the shared tokens from the folder it runs in
const { trimShared } = await load("lib/motion-mcp.ts");
const { tidy } = await load("lib/motion-code.ts");

const free = MOTION_ITEMS.filter((m) => !m.pro);
const pro = MOTION_ITEMS.filter((m) => m.pro);
const codeOf = (m) => readFileSync(join(SITE, "public/motion-src/code", `db-${m.src}.txt`), "utf8");
const pascal = (s) => s.replace(/(^|\s+)(\w)/g, (_, __, c) => c.toUpperCase());
const fileOf = (m) => (m.react ? `${pascal(m.name)}.tsx` : "index.html");
const firstSentence = (s) => (s.match(/^.*?[.!?](\s|$)/)?.[0] ?? s).trim();

// ── components/<src>/ ─────────────────────────────────────────────────
// A component that left the free list (it went Pro) is removed here too.
const keep = new Set(free.map((m) => m.src));
if (existsSync(join(ROOT, "components"))) {
  for (const dir of readdirSync(join(ROOT, "components"))) {
    if (!keep.has(dir)) rmSync(join(ROOT, "components", dir), { recursive: true });
  }
}

const manifest = [];
for (const m of free) {
  const d = MOTION_DETAILS[m.src];
  if (!d) throw new Error(`No words for ${m.src} in lib/motion-details.ts`);
  const dir = join(ROOT, "components", m.src);
  mkdirSync(dir, { recursive: true });
  const code = codeOf(m);
  writeFileSync(join(dir, fileOf(m)), code);

  const use = m.react
    ? `Copy \`${fileOf(m)}\` into your components folder, then:

\`\`\`bash
npm install motion
\`\`\`

It is written for React 19 and Tailwind v4.`
    : `Open \`index.html\` in a browser. That is the whole component: its CSS, its JavaScript and its springs, in one file with no dependencies.

To put it in your project, give the file to Claude Code, Cursor or Codex:

\`\`\`text
Rebuild components/${m.src}/index.html from github.com/noahelhadedy/designbookmark-motion
in my project, with what my project already uses. Keep the spring values from its
:root tokens so it moves the same way, and use my colours, fonts and text.
\`\`\``;

  writeFileSync(
    join(dir, "README.md"),
    `# ${m.name}

${d.what}

<a href="${utm(`/motion/${m.src}`, m.src)}"><img src="../../previews/${m.src}.gif" alt="${m.name}" width="480"></a>

**[See it live on DesignBookmark](${utm(`/motion/${m.src}`, m.src)})** · ${m.element}

## How it moves

${d.how}

## Use it

${use}
${m.react ? "" : `
## Change it

The \`:root\` block at the top of the file holds the colours (dark and light), type, radius and the springs, written as \`stiffness damping\` pairs. Change a token and the whole component follows. Set \`data-theme="light"\` on \`<html>\` for light mode.
`}
[MIT](../../LICENSE) · part of [DesignBookmark Motion](../../README.md)
`,
  );

  manifest.push({
    src: m.src,
    name: m.name,
    react: Boolean(m.react),
    play: m.play,
    tall: Boolean(m.tall || m.xl),
    hash: createHash("sha1").update(code).digest("hex").slice(0, 12),
  });
}

mkdirSync(join(ROOT, "previews"), { recursive: true });
writeFileSync(join(ROOT, "previews/manifest.json"), JSON.stringify(manifest, null, 2) + "\n");

// ── README ────────────────────────────────────────────────────────────
const cell = (m) => {
  const d = MOTION_DETAILS[m.src];
  return `<td width="33%" valign="top"><a href="components/${m.src}"><img src="previews/${m.src}.gif" alt="${m.name}" width="100%"></a><br><b><a href="components/${m.src}">${m.name}</a></b> · <a href="${utm(`/motion/${m.src}`, m.src)}">live</a><br><sub>${firstSentence(d.what)}</sub></td>`;
};
const sections = MOTION_ELEMENTS.map((el) => {
  const list = free.filter((m) => m.element === el);
  if (!list.length) return "";
  const rows = [];
  for (let i = 0; i < list.length; i += 3) {
    const three = [0, 1, 2].map((k) => (list[i + k] ? cell(list[i + k]) : '<td width="33%"></td>'));
    rows.push(`<tr>${three.join("")}</tr>`);
  }
  return `### ${el}\n\n<table>\n${rows.join("\n")}\n</table>\n`;
}).join("\n");

const heroPicks = ["sand-timeout", "jelly-slider", "swipe-deck"].filter((s) => keep.has(s));
const proNames = pro.slice(0, 8).map((m) => `[${m.name}](${utm(`/motion/${m.src}`, `pro-${m.src}`)})`);

writeFileSync(
  join(ROOT, "README.md"),
  `<br>

<p align="center"><a href="${utm("/motion", "logo")}"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.svg"><img src="assets/logo-light.svg" alt="DesignBookmark" width="200"></picture></a></p>

<p align="center"><b>${free.length} free animated UI components with real spring physics.</b><br>One HTML file each: no build, no framework, no dependencies. MIT.</p>

<p align="center">
  <a href="${utm("/motion", "nav")}">See them move</a> ·
  <a href="#use-one">Use one</a> ·
  <a href="#the-components">Browse</a> ·
  <a href="#more-on-pro">Pro</a>
</p>

<p align="center">${heroPicks.map((s) => `<a href="components/${s}"><img src="previews/${s}.gif" alt="${free.find((m) => m.src === s).name}" width="32%"></a>`).join(" ")}</p>

## Use one

Every component is one file. Open it and it runs.

\`\`\`bash
npx designbookmark add odometer
\`\`\`

That writes \`designbookmark/odometer.html\` in your project, and \`npx designbookmark list\` shows all ${free.length}. Or clone the repo and open [\`index.html\`](index.html) to see them moving on one page.

**In your project.** Give a component to Claude Code, Cursor or Codex and it rebuilds it with what your project already uses:

\`\`\`text
Rebuild components/odometer/index.html from github.com/noahelhadedy/designbookmark-motion
in my project, with what my project already uses. Keep the spring values from its
:root tokens so it moves the same way, and use my colours, fonts and text.
\`\`\`

**Change it.** The \`:root\` block at the top of each file holds the colours for dark and light, the type, the radius and the springs as \`stiffness damping\` pairs. Change a token and the whole component follows. Set \`data-theme="light"\` on \`<html>\` for light mode.

## The components

${sections}
## More on Pro

This repo holds the free half. ${pro.length} more components are on [DesignBookmark Pro](${utm("/motion/pro", "pro")}), $${PRO_PRICE_USD} a year: ${proNames.join(", ")} and the rest. Every one of them moves on the site for free; Pro opens the code and the prompts, and everything added later.

## Licence

[MIT](LICENSE) for everything in this repo: use it at work, change it, sell what you build with it. The DesignBookmark name and logo are not part of the licence, and Pro components are not in this repo.

This repo is built from [designbookmark.com/motion](${utm("/motion", "footer")}) by \`scripts/sync.mjs\`, and new free components land here when they ship. Found a bug or a browser it breaks in? [Open an issue](https://github.com/noahelhadedy/designbookmark-motion/issues), and a fix that lands goes back to the site too.
`,
);

// ── cli/ ──────────────────────────────────────────────────────────────
writeCliFiles({
  dir: join(ROOT, "cli"),
  base: BASE,
  free,
  pro,
  elements: MOTION_ELEMENTS,
  price: PRO_PRICE_USD,
  details: MOTION_DETAILS,
  heroPicks,
  fileOf,
  titleOf: (m) => {
    if (!MOTION_SEO[m.src]) throw new Error(`No title for ${m.src} in lib/motion-seo.ts`);
    return MOTION_SEO[m.src].title;
  },
  codeOf: (m) => tidy(m.react ? codeOf(m) : trimShared(codeOf(m))),
});

// ── index.html: every free component on one page ────────────────────
const tiles = free
  .filter((m) => !m.react)
  .map(
    (m) =>
      `  <figure><iframe src="components/${m.src}/index.html" title="${m.name}" loading="lazy"></iframe><figcaption><a href="components/${m.src}">${m.name}</a><span>${m.element}</span></figcaption></figure>`,
  )
  .join("\n");
writeFileSync(
  join(ROOT, "index.html"),
  `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>DesignBookmark Motion: ${free.length} free components</title>
<style>
  :root { color-scheme: dark; }
  body { margin: 0; background: #000; color: #fff; font: 14px/1.4 Inter, system-ui, sans-serif; }
  header { padding: 40px 24px 8px; max-width: 1320px; margin: 0 auto; }
  h1 { font-size: 20px; font-weight: 600; margin: 0 0 4px; }
  header p { margin: 0; color: #9a9a9a; }
  header a { color: #fff; }
  main { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; padding: 24px; max-width: 1320px; margin: 0 auto; }
  figure { margin: 0; }
  iframe { display: block; width: 100%; aspect-ratio: 600 / 560; border: 0; border-radius: 16px; background: #171717; }
  figcaption { display: flex; justify-content: space-between; padding: 10px 4px 0; }
  figcaption a { color: #fff; text-decoration: none; }
  figcaption span { color: #828282; }
</style>
</head>
<body>
<header>
  <h1>DesignBookmark Motion</h1>
  <p>${free.length} free components, one HTML file each. More, and the Pro ones, on <a href="${utm("/motion", "gallery")}">designbookmark.com/motion</a>.</p>
</header>
<main>
${tiles}
</main>
</body>
</html>
`,
);

console.log(`✓ ${free.length} free components written, ${pro.length} Pro left out, Pro price $${PRO_PRICE_USD}`);
