// What the `npx designbookmark` package ships, written by scripts/sync.mjs:
// cli/components/ (one file per free component), cli/components.json and cli/README.md.
// The command itself, cli/bin/designbookmark.mjs, is written by hand.
//
// A Pro component is only a name and a title here, so the command can say where it is.

import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RAW = "https://raw.githubusercontent.com/noahelhadedy/designbookmark-motion/main/previews";

/** `titleOf` and `codeOf` take a component, `fileOf` gives a React component's file name. */
export function writeCliFiles({ dir, base, free, pro, elements, price, details, heroPicks, titleOf, codeOf, fileOf }) {
  const nameOf = (m) => (m.react ? fileOf(m) : `${m.src}.html`);
  const url = (path, content) => `${base}${path}?utm_source=npm&utm_medium=readme&utm_campaign=motion&utm_content=${content}`;

  mkdirSync(join(dir, "components"), { recursive: true });
  // A component that went Pro must not stay in the package. Say so and stop, a person takes it out.
  const names = new Set(free.map(nameOf));
  const extra = readdirSync(join(dir, "components")).filter((f) => !names.has(f));
  if (extra.length) throw new Error(`No longer free, take out of cli/components with git rm, then run this again: ${extra.join(", ")}`);

  for (const m of free) writeFileSync(join(dir, "components", nameOf(m)), codeOf(m).trim() + "\n");

  writeFileSync(
    join(dir, "components.json"),
    JSON.stringify(
      {
        // In the site's order of groups, which is the order `list` prints.
        free: elements.flatMap((el) =>
          free
            .filter((m) => m.element === el)
            .map((m) => ({ name: m.src, title: titleOf(m), element: el, what: details[m.src].what, file: nameOf(m) })),
        ),
        pro: pro.map((m) => ({ name: m.src, title: titleOf(m) })),
      },
      null,
      2,
    ) + "\n",
  );

  const groups = elements
    .map((el) => [el, free.filter((m) => m.element === el)])
    .filter(([, items]) => items.length)
    .map(([el, items]) => `**${el}:** ${items.map((m) => `[${m.src}](${url(`/motion/${m.src}`, m.src)})`).join(", ")}`)
    .join("\n\n");

  writeFileSync(
    join(dir, "README.md"),
    `# designbookmark

${free.length} free animated UI components with real spring physics, from [DesignBookmark Motion](${url("/motion", "top")}). Add one to your project with one command.

\`\`\`bash
npx designbookmark add odometer
\`\`\`

<p>${heroPicks.map((s) => `<a href="${url(`/motion/${s}`, s)}"><img src="${RAW}/${s}.gif" alt="${free.find((m) => m.src === s).name}" width="32%"></a>`).join(" ")}</p>

## What you get

\`add\` writes \`designbookmark/odometer.html\`: the whole component in one file, with its CSS, its JavaScript and its springs. No dependencies. Open it in a browser and it runs.

To use it in your app, ask your AI agent (Claude Code, Codex, Cursor) to rebuild that file with what your project already uses. The command prints the words to give it.

One component, \`command-button\`, is written in React for Tailwind v4 and the \`motion\` package. In a React project it goes straight into your components folder.

## Commands

| Command | What it does |
|---|---|
| \`add <name...>\` | Add one or more components. \`--dir <folder>\` picks the folder, \`--overwrite\` replaces a file you already have |
| \`list [words]\` | Show every component, or find some: \`npx designbookmark list slider\`. \`--json\` for scripts and agents |

Needs Node 18 or newer. Nothing runs on install, and the command never goes online: the code is inside the package.

## The components

${groups}

## Pro

${pro.length} more components are on [DesignBookmark Pro](${url("/motion/pro", "pro")}), $${price} a year. All of them move on the site for free. Pro opens their code, and connects your AI agent to every component.

## Licence

MIT. Use them at work, change them, sell what you build with them. The code is on [GitHub](https://github.com/noahelhadedy/designbookmark-motion).
`,
  );
}
