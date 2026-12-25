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

const digest = async (s) => new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));

/** Basic sign-in: any user name with the ADMIN_PASSWORD secret. Compares hashes in constant time. */
async function allowed(request, password) {
  const header = request.headers.get("authorization") ?? "";
  if (!header.startsWith("Basic ")) return false;
  let given;
  try {
    given = new TextDecoder().decode(Uint8Array.from(atob(header.slice(6)), (c) => c.charCodeAt(0)));
  } catch {
    return false;
  }
  const [a, b] = await Promise.all([digest(given.slice(given.indexOf(":") + 1)), digest(password)]);
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== "/") return new Response("Not found", { status: 404 });
    // Open until the secret exists: everything shown here is already public on GitHub.
    if (env.ADMIN_PASSWORD) {
      if (env.ADMIN_PASSWORD.length < 12) return new Response("A senha ADMIN_PASSWORD precisa ter pelo menos 12 caracteres.", { status: 503 });
      if (!(await allowed(request, env.ADMIN_PASSWORD)))
        return new Response("Acesso restrito", {
          status: 401,
          headers: { "www-authenticate": 'Basic realm="USAccountGuide Control Center", charset="UTF-8"', "cache-control": "no-store" },
        });
    }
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
