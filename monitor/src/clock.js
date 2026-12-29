// Starts the robot on time. GitHub's own schedule runs hours late or skips a turn, so Cloudflare asks for the run instead.
import { due } from "./calendar.js";

/** After this long without a finished run, only GitHub's schedule keeps trying. */
const GIVE_UP = 3 * 36e5;
const api = (env, path, init = {}) =>
  fetch(`https://api.github.com/repos/${env.REPO}/actions/workflows/rates-timer.yml${path}`, {
    ...init,
    headers: {
      authorization: `Bearer ${env.GITHUB_TOKEN}`,
      accept: "application/vnd.github+json",
      "x-github-api-version": "2022-11-28",
      "user-agent": "rate-clock",
    },
  });

/** Every 10 minutes: is a turn open and not done? rates-timer.yml checks again, so a run in progress is never doubled. */
export async function tick(env, now) {
  if (!env.GITHUB_TOKEN) return "no token";
  const report = await fetch(`https://raw.githubusercontent.com/${env.REPO}/rate-status/rate-status.json`);
  if (!report.ok) throw new Error(`report: HTTP ${report.status}`);
  const turn = due((await report.json()).runs ?? [], now);
  if (!turn || now - turn.since > GIVE_UP) return "nothing due";
  const r = await api(env, "/dispatches", { method: "POST", body: JSON.stringify({ ref: "main" }) });
  if (!r.ok) throw new Error(`GitHub refused to start the robot: HTTP ${r.status}`);
  return "started";
}

/** What the panel says about the clock, or "" when all is well. */
export async function clockProblem(env, now) {
  if (!env.GITHUB_TOKEN) return "O relógio da Cloudflare está desligado: falta cadastrar GITHUB_TOKEN. O robô depende do horário do GitHub, que atrasa.";
  const r = await api(env, "");
  if (r.status === 401) return "O token do GitHub venceu ou foi apagado. Crie outro e atualize GITHUB_TOKEN na Cloudflare.";
  if (!r.ok) return `Não consegui conferir o token do GitHub (HTTP ${r.status}).`;
  const ends = Date.parse((r.headers.get("github-authentication-token-expiration") ?? "").replace(" UTC", "Z").replace(" ", "T"));
  const days = Math.floor((ends - now) / 864e5);
  return days < 15 ? `O token do GitHub vence em ${days} dias. Crie outro e atualize GITHUB_TOKEN na Cloudflare.` : "";
}
