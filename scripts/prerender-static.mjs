/**
 * Post-build static prerender for Cloudflare ASSETS.
 * Renders each indexable route once via the Nitro worker, writes HTML to
 * .output/public so crawlers get full meta/JSON-LD without runtime SSR.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { PRERENDER_PATHS } from "../prerender-paths.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const OUT_DIR = join(ROOT, ".output/public");
const WORKER_PATH = join(ROOT, ".output/server/index.mjs");
const ORIGIN = "https://usaccountguide.com";

const env = {};
const ctx = { waitUntil: () => {} };

function htmlOutputPath(routePath) {
  if (routePath === "/") return join(OUT_DIR, "index.html");
  const segments = routePath.replace(/^\//, "").split("/");
  return join(OUT_DIR, ...segments, "index.html");
}

function validateHtml(html, routePath) {
  if (!html.includes("<title")) {
    throw new Error("missing <title>");
  }
  if (routePath !== "/" && !html.includes(`usaccountguide.com${routePath.replace(/\/+$/, "")}/`)) {
    throw new Error("missing canonical URL");
  }
}

function requestUrl(routePath) {
  if (routePath === "/") return `${ORIGIN}/`;
  return `${ORIGIN}${routePath.replace(/\/+$/, "")}/`;
}

const MODULEPRELOAD_RE = /<link rel="modulepreload" href="([^"]+)"\/>/g;
const ENTRY_SCRIPT_RE = /<script type="module" async="" src="([^"]+)"><\/script>/;

/**
 * Start downloading the client JavaScript only after the page has painted.
 *
 * The HTML is fully prerendered, so the page is readable without JS. When the
 * entry script and its modulepreloads sit in the HTML, ~160 KB of JavaScript
 * downloads alongside the stylesheet and delays first paint on slow mobile
 * connections. Instead, an inline loader waits for `load` plus one frame,
 * then adds the same preloads and entry script, and React hydrates as before.
 */
function deferClientScripts(html) {
  const preloads = [...html.matchAll(MODULEPRELOAD_RE)].map((m) => m[1]);
  const entry = html.match(ENTRY_SCRIPT_RE);
  if (!entry) throw new Error("entry module script not found");

  const loader =
    "<script>(function(){var p=" +
    JSON.stringify(preloads) +
    ",e=" +
    JSON.stringify(entry[1]) +
    ';function go(){p.forEach(function(h){var l=document.createElement("link");l.rel="modulepreload";l.href=h;document.head.appendChild(l)});var s=document.createElement("script");s.type="module";s.src=e;document.body.appendChild(s)}' +
    'function later(){requestAnimationFrame(function(){setTimeout(go,0)})}document.readyState==="complete"?later():addEventListener("load",later)})()</script>';

  return html.replace(MODULEPRELOAD_RE, "").replace(ENTRY_SCRIPT_RE, loader);
}

async function prerenderRoute(worker, routePath) {
  const response = await worker.fetch(new Request(requestUrl(routePath)), env, ctx);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("text/html")) {
    throw new Error(`unexpected content-type: ${contentType}`);
  }

  const html = await response.text();
  validateHtml(html, routePath);

  const outPath = htmlOutputPath(routePath);
  await mkdir(dirname(outPath), { recursive: true });
  await writeFile(outPath, deferClientScripts(html), "utf8");
  return outPath;
}

async function main() {
  process.env.PRERENDER = "1";
  const worker = await import(WORKER_PATH);
  const handler = worker.default;

  console.log(`Prerendering ${PRERENDER_PATHS.length} routes into .output/public/…`);

  let ok = 0;
  const failures = [];

  for (const routePath of PRERENDER_PATHS) {
    try {
      const outPath = await prerenderRoute(handler, routePath);
      ok++;
      process.stdout.write(`  ✓ ${routePath} → ${outPath.replace(ROOT, "")}\n`);
    } catch (error) {
      failures.push({ routePath, error: error instanceof Error ? error.message : String(error) });
      process.stderr.write(`  ✗ ${routePath}: ${failures.at(-1).error}\n`);
    }
  }

  console.log(`\nPrerender complete: ${ok}/${PRERENDER_PATHS.length} OK`);

  if (failures.length > 0) {
    console.error("\nFailed routes:");
    for (const { routePath, error } of failures) {
      console.error(`  ${routePath}: ${error}`);
    }
    process.exit(1);
  }
}

main();
