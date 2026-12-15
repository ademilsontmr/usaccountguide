// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
    // Route `head` functions always ship in the main client bundle; loaders do
    // not when split. Routes therefore build their head inside `loader` and
    // `head` only reads loaderData, so page data (product catalog, glossary,
    // guides…) stays in per-route chunks instead of loading on every page.
    router: {
      codeSplittingOptions: {
        defaultBehavior: [["loader"], ["component"], ["errorComponent"], ["notFoundComponent"]],
      },
    },
    // TanStack prerender targets dist/server — incompatible with Nitro cloudflare-module.
    // Post-build prerender: scripts/prerender-static.mjs writes HTML to .output/public.
    spa: { enabled: false },
    prerender: { enabled: false },
  },
  nitro: {
    // Pin the preset: on Cloudflare Pages (CF_PAGES=1) Nitro would otherwise
    // auto-detect `cloudflare-pages`, emit a _worker.js and skip the
    // .output/server bundle that the prerender step needs. The deployed site
    // is the static .output/public either way.
    preset: "cloudflare-module",
    cloudflare: {
      // @ts-expect-error -- Nitro accepts this at runtime; its types lag behind. scripts/patch-wrangler.mjs enforces the same settings.
      wrangler: {
        assets: {
          not_found_handling: "404-page",
          html_handling: "force-trailing-slash",
          run_worker_first: false,
        },
      },
    },
  },
});
