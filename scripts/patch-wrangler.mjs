/**
 * Patch the Nitro-generated wrangler.json into an assets-only Worker.
 *
 * Every route is prerendered to static HTML (scripts/prerender-static.mjs) and
 * the app uses no server functions, so nothing needs a Worker at runtime.
 * Deploying without `main` lets Cloudflare serve everything from the static
 * asset layer: asset requests are free and don't count as Worker invocations,
 * and requests for missing paths (bots, typos) get the static 404.html with a
 * real 404 status instead of spinning up the Worker.
 *
 * - html_handling: force-trailing-slash — matches canonical URLs
 * - not_found_handling: 404-page — nearest 404.html, status 404
 *
 * It also removes the `/assets/*` rule Nitro appends to .output/public/_headers
 * (its default immutable cache for /assets). public/_headers already sets that
 * rule and first detaches the site-wide Cache-Control ("! Cache-Control");
 * Nitro's copy has no detach line, so Cloudflare would join both values again.
 *
 * The SSR bundle in .output/server is still built (the prerender step uses
 * it); it just isn't deployed. To go back to a Worker, keep `main` and set
 * assets.binding/run_worker_first again.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WRANGLER_PATH = join(".output/server/wrangler.json");

const original = JSON.parse(readFileSync(WRANGLER_PATH, "utf8"));

const config = {
  name: original.name,
  compatibility_date: original.compatibility_date,
  assets: {
    directory: original.assets?.directory ?? "../public",
    html_handling: "force-trailing-slash",
    not_found_handling: "404-page",
  },
};

writeFileSync(WRANGLER_PATH, `${JSON.stringify(config, null, 2)}\n`);
console.log(
  "Patched wrangler.json: assets-only deploy (no Worker), force-trailing-slash, 404-page",
);

const HEADERS_PATH = join(".output/public/_headers");
if (existsSync(HEADERS_PATH)) {
  const headers = readFileSync(HEADERS_PATH, "utf8");
  // Nitro writes its rules in lowercase; ours use "Cache-Control" after a detach.
  const cleaned = headers.replace(/\n*\/assets\/\*\n {2}cache-control: [^\n]*\n?/g, "\n\n");
  if (cleaned !== headers) {
    writeFileSync(HEADERS_PATH, `${cleaned.trimEnd()}\n`);
    console.log("Patched _headers: removed Nitro's duplicate /assets/* rule");
  }
}
