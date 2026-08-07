/**
 * Patch Nitro-generated wrangler.json for asset-first routing (fewer Worker invocations).
 * - html_handling: force-trailing-slash — matches canonical URLs, avoids redirect doubles
 * - not_found_handling: 404-page — static 404.html instead of SPA shell + Worker SSR
 * - run_worker_first: false — serve matching assets without invoking Worker CPU
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WRANGLER_PATH = join(".output/server/wrangler.json");

const config = JSON.parse(readFileSync(WRANGLER_PATH, "utf8"));

config.assets = {
  ...config.assets,
  html_handling: "force-trailing-slash",
  not_found_handling: "404-page",
  run_worker_first: false,
};

writeFileSync(WRANGLER_PATH, `${JSON.stringify(config, null, 2)}\n`);
console.log("Patched wrangler.json: asset-first routing, force-trailing-slash, 404-page");
