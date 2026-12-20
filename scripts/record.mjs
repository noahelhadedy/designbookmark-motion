// Records previews/<src>.gif for every component in previews/manifest.json
// (written by scripts/sync.mjs).
//
//   npm install && npx playwright install chromium
//   node scripts/record.mjs            # only new or changed components
//   node scripts/record.mjs --all      # every one again
//   node scripts/record.mjs odometer   # just these
//
// Each component runs in headless Chromium at 600x560 and is played the way
// the site's cards play themselves (components/motion-gallery/useAutoPlay.ts
// on the site): loops just run, the rest get a real click, hold, drag or typed
// text. The video is cut and turned into a 480px GIF with ffmpeg. A component
// written in React has no HTML file, so its live page on the site is filmed
// and cropped to the demo instead.

import { chromium } from "playwright";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = resolve(new URL("..", import.meta.url).pathname);
const manifest = JSON.parse(readFileSync(join(ROOT, "previews/manifest.json"), "utf8"));
const hashFile = join(ROOT, "previews/.recorded.json");
const recorded = existsSync(hashFile) ? JSON.parse(readFileSync(hashFile, "utf8")) : {};

const args = process.argv.slice(2);
const named = args.filter((a) => !a.startsWith("--"));
const todo = manifest.filter((m) =>
  named.length ? named.includes(m.src) : args.includes("--all") || recorded[m.src] !== m.hash || !existsSync(join(ROOT, "previews", `${m.src}.gif`)),
);
const W = 600;
const H = 560;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function centre(page, selector) {
  const el = page.locator(selector ?? "button, [role=switch], [role=slider]").first();
  const box = await el.boundingBox();
  return box ? { x: box.x + box.width / 2, y: box.y + box.height / 2 } : null;
}

// One turn of the play, as on the site. Returns when the turn's time is up.
async function playOnce(page, play, turn) {
  await sleep(500);
  if (play.kind === "type") {
    await page.locator(play.target).first().click();
    await page.keyboard.type(play.text, { delay: 85 });
    await sleep(500);
    await page.keyboard.press("Enter");
    await sleep(Math.max(0, play.every - 900 - play.text.length * 85));
    return;
  }
  if (play.kind === "key") {
    await page.keyboard.press(play.key);
    await sleep(play.every);
    return;
  }
  const selector = play.kind === "tap" ? play.steps?.[turn % play.steps.length] : play.target;
  const c = await centre(page, selector);
  if (!c) return sleep(play.every);
  const path = play.kind === "drag" ? play.path : [[0, 0]];
  await page.mouse.move(c.x + path[0][0], c.y + path[0][1], { steps: 8 });
  await page.mouse.down();
  if (play.kind === "hold") await sleep(play.ms);
  for (let i = 1; i < path.length; i++) {
    const [ax, ay] = path[i - 1];
    const [bx, by] = path[i];
    const steps = Math.max(3, Math.round(Math.hypot(bx - ax, by - ay) / 6));
    for (let n = 1; n <= steps; n++) {
      await page.mouse.move(c.x + ax + ((bx - ax) * n) / steps, c.y + ay + ((by - ay) * n) / steps);
      await sleep(24);
    }
  }
  await page.mouse.up();
  await sleep(Math.max(0, play.every - 900));
}

// How long a GIF runs: a loop gets 6 s, the rest enough turns to show the
// whole thing once (every tap step, or two turns), capped at 9 s.
function plan(play) {
  if (play.kind === "loop") return { turns: 0, ms: 6000 };
  const turns = play.kind === "tap" ? Math.max(2, play.steps?.length ?? 1) : 2;
  return { turns, ms: Math.min(9000, turns * play.every + 400) };
}

async function record(browser, m) {
  const dir = mkdtempSync(join(tmpdir(), `rec-${m.src}-`));
  const live = m.react;
  const size = live ? { width: 1280, height: 900 } : { width: W, height: H };
  const context = await browser.newContext({ viewport: size, recordVideo: { dir, size }, reducedMotion: "no-preference" });
  const born = Date.now();
  const page = await context.newPage();
  let crop = null;
  if (live) {
    await page.goto(`https://designbookmark.com/motion/${m.src}`, { waitUntil: "networkidle" });
    await page.addStyleTag({ content: ".motion-theme{visibility:hidden!important}" });
    const stage = page.locator(".motion-stage").first();
    await stage.scrollIntoViewIfNeeded();
    const box = await stage.boundingBox();
    if (box) {
      // Same shape as the HTML ones (600:560), centred on the stage.
      const h = box.height;
      const w = Math.round((h * W) / H);
      crop = { x: box.x + (box.width - w) / 2, y: box.y, width: w, height: h };
      // A pointer on the stage stops the site's own autoplay, so the keys below are the only ones.
      await page.mouse.move(box.x + 8, box.y + 8);
    }
  } else {
    await page.goto(pathToFileURL(join(ROOT, "components", m.src, "index.html")).href, { waitUntil: "networkidle" });
  }
  await page.evaluate(() => document.fonts?.ready);
  await sleep(800);
  const start = (Date.now() - born) / 1000;
  const { turns, ms } = plan(m.play);
  if (live) {
    // Close, then open with K, twice.
    for (let t = 0; t < 2; t++) {
      await page.keyboard.press("Escape");
      await sleep(1200);
      await page.keyboard.press(m.play.key ?? "k");
      await sleep(1800);
    }
  }
  else {
    for (let t = 0; t < turns; t++) await playOnce(page, m.play, t);
    const left = ms - (Date.now() - born - start * 1000);
    if (left > 0) await sleep(left);
  }
  const video = await page.video().path();
  await context.close();

  const out = join(ROOT, "previews", `${m.src}.gif`);
  const cropF = crop
    ? `crop=${Math.round(Math.min(crop.width, size.width))}:${Math.round(Math.min(crop.height, size.height))}:${Math.round(crop.x)}:${Math.round(crop.y)},`
    : "";
  execFileSync("ffmpeg", [
    "-y", "-loglevel", "error",
    "-ss", start.toFixed(2), "-t", (ms / 1000).toFixed(2), "-i", video,
    "-vf", `${cropF}fps=24,scale=480:-1:flags=lanczos,split[a][b];[a]palettegen=stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle`,
    "-loop", "0", out,
  ]);
  rmSync(dir, { recursive: true, force: true });
  recorded[m.src] = m.hash;
  return out;
}

const browser = await chromium.launch();
const queue = [...todo];
const workers = Array.from({ length: 3 }, async () => {
  while (queue.length) {
    const m = queue.shift();
    try {
      await record(browser, m);
      writeFileSync(hashFile, JSON.stringify(recorded, null, 2) + "\n");
      console.log(`✓ ${m.src}`);
    } catch (e) {
      console.log(`✗ ${m.src}: ${e.message.split("\n")[0]}`);
    }
  }
});
await Promise.all(workers);
await browser.close();

// Drop GIFs of components that are no longer here (they went Pro).
const keep = new Set(manifest.map((m) => `${m.src}.gif`));
for (const f of readdirSync(join(ROOT, "previews"))) if (f.endsWith(".gif") && !keep.has(f)) rmSync(join(ROOT, "previews", f));
for (const k of Object.keys(recorded)) if (!keep.has(`${k}.gif`)) delete recorded[k];
writeFileSync(hashFile, JSON.stringify(recorded, null, 2) + "\n");
console.log(`done: ${todo.length} recorded`);
