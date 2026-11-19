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
const ORIGIN = "https://loanwise365.com";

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
  if (routePath !== "/" && !html.includes(`loanwise365.com${routePath.replace(/\/+$/, "")}/`)) {
    throw new Error("missing canonical URL");
  }
}

function requestUrl(routePath) {
  if (routePath === "/") return `${ORIGIN}/`;
  return `${ORIGIN}${routePath.replace(/\/+$/, "")}/`;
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
  // Script chunks are preloaded with low priority so the stylesheet and first
  // paint are not competing with ~2 MB of JavaScript on slow connections.
  const output = html.replaceAll('<link rel="modulepreload" href=', '<link rel="modulepreload" fetchpriority="low" href=');
  await writeFile(outPath, output, "utf8");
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
