import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

/**
 * Prefer prerendered HTML in ASSETS (no Worker CPU) before invoking SSR.
 *
 * Every indexable route is prerendered into ASSETS, so a GET/HEAD that misses
 * ASSETS is a genuine not-found. Return the asset layer's 404 response
 * (public/404.html, status 404) instead of falling through to SSR, which
 * would render the not-found component with status 200 (soft 404).
 */
type AssetsEnv = { ASSETS?: { fetch: (req: Request) => Promise<Response> } };

/**
 * Nitro's cloudflare-module preset does not forward the Worker env to this
 * entry's `env` argument; it stores it on `globalThis.__env__` and on
 * `request.runtime.cloudflare.env`. Check all three.
 */
function resolveAssets(request: Request, env: unknown): AssetsEnv["ASSETS"] {
  const candidates = [
    env as AssetsEnv | undefined,
    (globalThis as { __env__?: AssetsEnv }).__env__,
    (request as Request & { runtime?: { cloudflare?: { env?: AssetsEnv } } }).runtime?.cloudflare?.env,
  ];
  return candidates.find((c) => c?.ASSETS)?.ASSETS;
}

async function tryStaticAsset(request: Request, env: unknown): Promise<Response | null> {
  const assets = resolveAssets(request, env);
  if (!assets) return null;

  const response = await assets.fetch(request);
  if (response.status !== 404) return response;

  const isPageRequest = request.method === "GET" || request.method === "HEAD";
  return isPageRequest ? response : null;
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const staticResponse = await tryStaticAsset(request, env);
    if (staticResponse) return staticResponse;

    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
