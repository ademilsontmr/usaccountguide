// Read-only Control Center. It shows the last report of the "Check rates" workflow; visitors of the site never reach it.
import { panel } from "./panel.js";

const HEAD = {
  "content-type": "text/html; charset=utf-8",
  "cache-control": "no-store",
  "x-robots-tag": "noindex",
  "x-frame-options": "DENY",
  "x-content-type-options": "nosniff",
  "referrer-policy": "no-referrer",
  "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
};

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== "/") return new Response("Not found", { status: 404 });
    let status = null;
    let error = null;
    try {
      const r = await fetch(`https://raw.githubusercontent.com/${env.REPO}/rate-status/rate-status.json`, { cf: { cacheTtl: 60 } });
      if (r.status !== 404) {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        status = await r.json();
      }
    } catch (e) {
      error = e.message;
    }
    return new Response(panel({ status, error, repo: env.REPO, site: env.SITE, now: Date.now() }), { headers: HEAD });
  },
};
