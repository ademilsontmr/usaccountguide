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
 * The SSR bundle in .output/server is still built (the prerender step uses
 * it); it just isn't deployed. To go back to a Worker, keep `main` and set
 * assets.binding/run_worker_first again.
 */
import { readFileSync, writeFileSync } from "node:fs";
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
console.log("Patched wrangler.json: assets-only deploy (no Worker), force-trailing-slash, 404-page");
