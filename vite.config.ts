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
    // TanStack prerender targets dist/server — incompatible with Nitro cloudflare-module.
    // Post-build prerender: scripts/prerender-static.mjs writes HTML to .output/public.
    spa: { enabled: false },
    prerender: { enabled: false },
  },
  nitro: {
    cloudflare: {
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
