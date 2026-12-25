#!/usr/bin/env node
// npx designbookmark: adds a free DesignBookmark Motion component to a project.
// No dependencies, Node 18+, never goes online: the components ship inside the package.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = fileURLToPath(new URL("..", import.meta.url));
const readJSON = (file) => {
  try {
    return JSON.parse(readFileSync(file, "utf8"));
  } catch {
    return null;
  }
};
const { version } = readJSON(join(HERE, "package.json"));
const { free, pro } = readJSON(join(HERE, "components.json"));

const page = (path) => `https://designbookmark.com${path}?utm_source=npm&utm_medium=cli&utm_campaign=motion`;
const color = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (code) => (s) => (color ? `\x1b[${code}m${s}\x1b[0m` : s);
const [bold, dim, green] = [paint(1), paint(2), paint(32)];

function die(message) {
  console.error(message);
  process.exit(1);
}

const HELP = `${bold("designbookmark")} ${version}
${free.length} free animated UI components with real spring physics.

  npx designbookmark add <name...>   Add components to this project
  npx designbookmark list [words]    Show them all, or find some

  --dir <folder>   Where add writes (default: designbookmark)
  --overwrite      Replace a file you already have
  --json           list as JSON

See them move: ${page("/motion")}`;

// ---------- arguments ----------

function parse(argv) {
  const words = [];
  const options = {};
  for (let i = 0; i < argv.length; i++) {
    const [flag, inline] = argv[i].split(/=(.*)/s);
    if (flag === "--dir") {
      options.dir = inline ?? argv[++i];
      if (!options.dir || options.dir.startsWith("--")) die("--dir needs a folder, like --dir src/motion");
    } else if (["--overwrite", "--json", "--help", "--version"].includes(flag)) options[flag.slice(2)] = true;
    else if (flag === "-h") options.help = true;
    else if (flag === "-v") options.version = true;
    else if (flag.startsWith("-")) die(`Unknown option ${flag}. See: npx designbookmark --help`);
    else words.push(argv[i]);
  }
  return { words, options };
}

// ---------- finding a component ----------

/** "Sand Timeout", "sand_timeout" and "sand-timeout.html" are all sand-timeout. */
const slug = (s) =>
  s
    .replace(/\.(html|tsx)$/i, "")
    .replace(/([a-z])([A-Z])/g, "$1-$2")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    row = next;
  }
  return row[b.length];
}

/** Every word has to be somewhere in the component's name, title, group or description. */
function search(words) {
  const wanted = words.join(" ").toLowerCase().split(/[\s-]+/).filter(Boolean);
  return free.filter((c) => {
    const text = `${c.name} ${c.title} ${c.element} ${c.what}`.toLowerCase();
    return wanted.every((w) => text.includes(w));
  });
}

function closest(name) {
  const near = free
    .map((c) => [distance(name, c.name), c.name])
    .filter(([d]) => d <= Math.max(2, Math.floor(name.length / 3)))
    .sort((a, b) => a[0] - b[0])
    .map(([, n]) => n);
  return [...new Set([...near, ...search([name]).map((c) => c.name)])].slice(0, 3);
}

// ---------- commands ----------

function list(words, { json }) {
  const found = words.length ? search(words) : free;
  if (json) return console.log(JSON.stringify(found.map(({ file, ...c }) => ({ ...c, url: `https://designbookmark.com/motion/${c.name}` })), null, 2));
  if (!found.length) die(`Nothing found for "${words.join(" ")}". See them all: npx designbookmark list`);

  const width = Math.max(...found.map((c) => c.name.length));
  for (const element of new Set(found.map((c) => c.element))) {
    console.log(`\n${bold(element)}`);
    for (const c of found.filter((x) => x.element === element)) console.log(`  ${c.name.padEnd(width)}  ${dim(c.title)}`);
  }
  console.log(`\nAdd one: npx designbookmark add ${found[0].name}`);
  console.log(dim(`See them move: ${page("/motion")}`));
  if (!words.length) console.log(dim(`${pro.length} more on Pro: ${page("/motion/pro")}`));
}

function add(words, { dir, overwrite }) {
  if (!words.length) die("Which one? Like: npx designbookmark add odometer\nSee them all: npx designbookmark list");

  // Every name is checked before anything is written.
  const wanted = [...new Set(words.map(slug))];
  const problems = wanted.flatMap((name) => {
    if (free.some((c) => c.name === name)) return [];
    if (pro.some((c) => c.name === name)) return [`${name} is part of Pro. See it move: ${page(`/motion/${name}`)}`];
    const near = closest(name);
    return [`No component called "${name}".${near.length ? ` Did you mean ${near.join(", ")}?` : " See them all: npx designbookmark list"}`];
  });
  if (problems.length) die(problems.join("\n"));

  const pkg = readJSON("package.json");
  const deps = { ...pkg?.dependencies, ...pkg?.devDependencies };
  const written = [];
  let skipped = 0;
  for (const c of wanted.map((name) => free.find((x) => x.name === name))) {
    const react = c.file.endsWith(".tsx");
    // A React component goes with the project's own, where Tailwind and TypeScript look for it.
    const folder = dir ?? (react && deps.react ? `${existsSync("src") ? "src/" : ""}components` : "designbookmark");
    const file = join(folder, c.file);
    if (existsSync(file) && !overwrite) {
      skipped++;
      console.log(`  ${dim(`${file} is already here, --overwrite replaces it`)}`);
      continue;
    }
    try {
      mkdirSync(folder, { recursive: true });
      writeFileSync(file, readFileSync(join(HERE, "components", c.file)));
    } catch (e) {
      die(`Could not write ${file}: ${e.message}`);
    }
    written.push({ ...c, react, path: file.replace(/\\/g, "/") });
    console.log(`  ${green("+")} ${file}`);
  }
  if (!written.length) return;

  const html = written.filter((c) => !c.react);
  if (html.length) {
    const one = html.length === 1;
    const files = one ? html[0].path : `${html.slice(0, -1).map((c) => c.path).join(", ")} and ${html.at(-1).path}`;
    console.log(`
Open ${one ? "it" : "them"} in a browser to see ${one ? "it" : "them"} run. To use ${one ? "it" : "them"} in your app, tell your AI agent:

  Read ${files}, then rebuild ${one ? "it" : "them"} in this project with what it already uses.
  Keep the spring numbers so ${one ? "it moves" : "they move"} the same way.
  Use our colors, fonts and real text, and leave out the part that plays the demo by itself.`);
  }
  if (written.some((c) => c.react)) {
    console.log(`\n${written.find((c) => c.react).file} needs React 19 and Tailwind v4.${deps.motion ? "" : " It also needs: npm install motion"}`);
  }
  console.log(`\n${dim(written.length === 1 ? `Live: ${page(`/motion/${written[0].name}`)}` : `Live: ${page("/motion")}`)}`);
}

// ---------- run ----------

const { words, options } = parse(process.argv.slice(2));
const [command, ...rest] = words;
if (options.version) console.log(version);
else if (options.help || !command || command === "help") console.log(HELP);
else if (command === "list" || command === "search") list(rest, options);
else if (command === "add") add(rest, options);
else if (free.some((c) => c.name === slug(command))) die(`To add it: npx designbookmark add ${slug(command)}`);
else die(`Unknown command "${command}".\n\n${HELP}`);
