// npm test: runs the real command in empty folders.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const HERE = fileURLToPath(new URL(".", import.meta.url));
const BIN = join(HERE, "bin/designbookmark.mjs");
const { free, pro } = JSON.parse(readFileSync(join(HERE, "components.json"), "utf8"));

const project = (pkg) => {
  const dir = mkdtempSync(join(tmpdir(), "designbookmark-"));
  if (pkg) writeFileSync(join(dir, "package.json"), JSON.stringify(pkg));
  return dir;
};
const run = (cwd, ...args) => {
  const r = spawnSync(process.execPath, [BIN, ...args], { cwd, encoding: "utf8" });
  return { code: r.status, out: r.stdout, err: r.stderr };
};

test("the package holds every free component and nothing of Pro", () => {
  assert.deepEqual(readdirSync(join(HERE, "components")).sort(), free.map((c) => c.file).sort());
  for (const c of pro) {
    assert.deepEqual(Object.keys(c), ["name", "title"]);
    assert.ok(!free.some((f) => f.name === c.name), `${c.name} is in both lists`);
  }
});

test("a file has no style it asks for and does not define", () => {
  for (const c of free.filter((f) => f.file.endsWith(".html"))) {
    const text = readFileSync(join(HERE, "components", c.file), "utf8");
    for (const [, name] of text.matchAll(/var\((--[\w-]+)\)/g)) {
      assert.ok(new RegExp(`${name}['"]?\\s*[:,]`).test(text), `${c.file} uses ${name}`);
    }
  }
});

test("add writes the file exactly as it is in the package", () => {
  const dir = project();
  for (const c of free) {
    const r = run(dir, "add", c.name);
    assert.equal(r.code, 0, r.err);
    assert.equal(readFileSync(join(dir, "designbookmark", c.file), "utf8"), readFileSync(join(HERE, "components", c.file), "utf8"));
  }
});

test("names are forgiving", () => {
  const dir = project();
  assert.equal(run(dir, "add", "Sand Timeout", "jelly_slider", "SwipeDeck", "odometer.html").code, 0);
  assert.deepEqual(readdirSync(join(dir, "designbookmark")).sort(), ["jelly-slider.html", "odometer.html", "sand-timeout.html", "swipe-deck.html"]);
});

test("a file that is there stays, unless --overwrite", () => {
  const dir = project();
  run(dir, "add", "odometer");
  const file = join(dir, "designbookmark/odometer.html");
  writeFileSync(file, "mine");
  assert.match(run(dir, "add", "odometer").out, /already here/);
  assert.equal(readFileSync(file, "utf8"), "mine");
  run(dir, "add", "odometer", "--overwrite");
  assert.notEqual(readFileSync(file, "utf8"), "mine");
});

test("one wrong name writes nothing", () => {
  const dir = project();
  const typo = run(dir, "add", "odometer", "jely-slider");
  assert.equal(typo.code, 1);
  assert.match(typo.err, /Did you mean jelly-slider/);
  const paid = run(dir, "add", "odometer", pro[0].name);
  assert.equal(paid.code, 1);
  assert.match(paid.err, /part of Pro/);
  assert.equal(run(dir, "add", "../../outside").code, 1);
  assert.deepEqual(readdirSync(dir), []);
});

test("the React component goes with the project's own", () => {
  const app = project({ dependencies: { react: "19" } });
  mkdirSync(join(app, "src"));
  assert.match(run(app, "add", "command-button").out, /npm install motion/);
  assert.ok(existsSync(join(app, "src/components/CommandButton.tsx")));

  const ready = project({ dependencies: { react: "19", motion: "12" } });
  assert.doesNotMatch(run(ready, "add", "command-button").out, /npm install motion/);
  assert.ok(existsSync(join(ready, "components/CommandButton.tsx")));
});

test("--dir picks the folder", () => {
  const dir = project({ dependencies: { react: "19" } });
  assert.equal(run(dir, "add", "odometer", "command-button", "--dir", "a/b").code, 0);
  assert.deepEqual(readdirSync(join(dir, "a/b")).sort(), ["CommandButton.tsx", "odometer.html"]);
  assert.equal(run(dir, "add", "odometer", "--dir").code, 1);
});

test("list shows all of them, finds some, and speaks JSON", () => {
  const dir = project();
  const all = run(dir, "list").out;
  for (const c of free) assert.ok(all.includes(`  ${c.name} `), c.name);
  const found = JSON.parse(run(dir, "list", "slider", "--json").out);
  assert.ok(found.length > 0 && found.length < free.length);
  assert.ok(found.every((c) => c.url.endsWith(`/motion/${c.name}`)));
  assert.equal(run(dir, "list", "nothing-like-this").code, 1);
});
