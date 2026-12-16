import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { ROBOTS_INDEX } from "../lib/seo";
import { site } from "../data/site";
import { NotFoundPage } from "../components/not-found-page";
import { SiteShell } from "../components/site-shell";

function NotFoundComponent() {
  return <NotFoundPage />;
}

/**
 * After a deploy, a tab opened earlier still runs the old JavaScript. Its
 * code-split chunks were replaced by new hashed files, so the next in-app
 * navigation fails to import them. Browsers word the error differently.
 */
const STALE_CHUNK_RE =
  /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module|Unable to preload CSS|ChunkLoadError|Loading chunk/i;

const isStaleChunkError = (error: unknown) =>
  error instanceof Error ? STALE_CHUNK_RE.test(`${error.name} ${error.message}`) : false;

/**
 * Do a full page load of `href` so the browser fetches the new HTML and
 * scripts. Guarded per URL for 30 seconds so a real outage can't loop.
 */
function reloadForNewVersion(href: string): boolean {
  const key = `lw365-reload:${href}`;
  try {
    const last = Number(sessionStorage.getItem(key) ?? 0);
    if (Date.now() - last < 30_000) return false;
    sessionStorage.setItem(key, String(Date.now()));
  } catch {
    // Storage blocked: still reload once; the guard only prevents loops.
  }
  window.location.assign(href);
  return true;
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  const staleChunk = isStaleChunkError(error);
  useEffect(() => {
    if (staleChunk && reloadForNewVersion(router.state.location.href)) return;
    console.error(error);
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error, staleChunk, router]);

  return (
    <SiteShell>
      <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our side. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: site.name },
      { name: "theme-color", content: "#0f59f2" },
      { name: "robots", content: ROBOTS_INDEX },
      { name: "googlebot", content: ROBOTS_INDEX },
      ...(site.bingVerification ? [{ name: "msvalidate.01", content: site.bingVerification }] : []),
      // AdSense site ownership check in the static HTML (the ad script itself loads after hydration).
      { name: "google-adsense-account", content: site.adsenseClient },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg?v=2", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon.ico?v=2", sizes: "48x48" },
      { rel: "icon", href: "/favicon-32x32.png?v=2", type: "image/png", sizes: "32x32" },
      { rel: "icon", href: "/favicon-48x48.png?v=2", type: "image/png", sizes: "48x48" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png?v=2", sizes: "180x180" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

/**
 * Load Google AdSense after hydration. Rendering the script in the SSR <head>
 * lets it mutate the document before React hydrates, which breaks hydration
 * (React error #418). Injecting it once on the client avoids that and keeps
 * the ad script off the critical rendering path.
 */
function useAdSense() {
  useEffect(() => {
    if (document.querySelector("script[data-adsense-loader]")) return;
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${site.adsenseClient}`;
    script.crossOrigin = "anonymous";
    script.setAttribute("data-adsense-loader", "");
    document.head.appendChild(script);
  }, []);
}

/** Vite fires this when a chunk preload fails, before the import rejects. */
function useReloadOnStaleChunks() {
  const router = useRouter();
  useEffect(() => {
    const onPreloadError = (event: Event) => {
      // During a navigation, location is already the destination.
      if (reloadForNewVersion(router.state.location.href)) event.preventDefault();
    };
    window.addEventListener("vite:preloadError", onPreloadError);
    return () => window.removeEventListener("vite:preloadError", onPreloadError);
  }, [router]);
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  useAdSense();
  useReloadOnStaleChunks();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
