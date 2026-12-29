// Control Center and clock. The page is read-only; every 10 minutes clock.js starts the robot if a check is due.
// It shows the last report of the "Check rates" workflow and the pages changed in the last 7 days; visitors of the site never reach it.
import { clockProblem, tick } from "./clock.js";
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

const PLAIN = { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" };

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
    // Closed by default: without the secret nobody gets in, instead of everybody.
    if ((env.ADMIN_PASSWORD ?? "").length < 12)
      return new Response("Painel fechado: cadastre a senha ADMIN_PASSWORD com pelo menos 12 caracteres.", { status: 503, headers: PLAIN });
    if (!(await allowed(request, env.ADMIN_PASSWORD)))
      return new Response("Acesso restrito", {
        status: 401,
        headers: { ...PLAIN, "www-authenticate": 'Basic realm="USAccountGuide Control Center", charset="UTF-8"' },
      });
    const read = async (file) => {
      const r = await fetch(`https://raw.githubusercontent.com/${env.REPO}/rate-status/${file}`, { cf: { cacheTtl: 60 } });
      if (r.status === 404) return null;
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return r.json();
    };
    const [status, history, clock] = await Promise.allSettled([read("rate-status.json"), read("page-history.json"), clockProblem(env, Date.now())]);
    const page = panel({
      status: status.value ?? null,
      error: status.reason?.message,
      history: history.value ?? null,
      historyError: history.reason?.message,
      repo: env.REPO,
      site: env.SITE,
      clock: clock.status === "fulfilled" ? clock.value : "Não consegui falar com o GitHub para conferir o token.",
      onTime: Boolean(env.GITHUB_TOKEN),
      now: Date.now(),
    });
    return new Response(page, { headers: HEAD });
  },
  async scheduled(event, env) {
    console.log(await tick(env, event.scheduledTime));
  },
};
