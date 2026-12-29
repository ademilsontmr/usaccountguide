import { lastCheck, nextCheck } from "./calendar.js";

const TZ = "America/Sao_Paulo";
const DAY = 864e5;
/** GitHub may start a check hours after its time; with the Cloudflare clock on, one hour is already late. */
const LATE = { github: 6 * 36e5, clock: 36e5 };
const e = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const link = (u, text) => (/^https:\/\//.test(u ?? "") ? `<a href="${e(u)}" target="_blank" rel="noopener noreferrer">${e(text)}</a>` : e(text));
const format = (options) => {
  const f = new Intl.DateTimeFormat("pt-BR", { timeZone: TZ, ...options });
  return (t) => f.format(new Date(t));
};
const clock = format({ hour: "2-digit", minute: "2-digit" });
const date = format({ day: "2-digit", month: "2-digit" });
const weekday = format({ weekday: "short" });
const longDay = format({ weekday: "long", day: "numeric", month: "long" });
const when = (t) => (t ? `${date(t)}, ${clock(t)}` : "Nunca");
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const GROUPS = { mortgage: "Hipotecas", savings: "Contas e poupança", loans: "Empréstimos", cards: "Cartões", all: "Tudo", guide: "Só o artigo do dia" };

/** "há 3 h", "em 40 min". */
function relative(t, now) {
  const minutes = Math.round(Math.abs(now - t) / 6e4);
  const text = minutes < 60 ? `${minutes} min` : minutes < 48 * 60 ? `${Math.round(minutes / 60)} h` : `${Math.round(minutes / 1440)} dias`;
  return t > now ? `em ${text}` : `há ${text}`;
}

const table = (head, rows, empty) =>
  rows.length
    ? `<div class="box scroll"><table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows
        .map((cells) => `<tr>${cells.map((c, i) => `<td data-label="${head[i]}">${c}</td>`).join("")}</tr>`)
        .join("")}</tbody></table></div>`
    : `<p class="box empty">${empty}</p>`;

function bankState(b) {
  if (b.review) return '<span class="tag red">Precisa de revisão</span>';
  if (b.closed) return '<span class="tag">Página não abriu</span>';
  if (b.changed) return '<span class="tag upd">Taxa alterada</span>';
  if (!b.checked) return '<span class="tag">Só conferência manual</span>';
  return `<span class="tag new">${b.manual ? "Em dia, com parte manual" : "Em dia"}</span>`;
}

/** Pages created or updated in the last 7 days, by day, with the reason. */
function pagesSection({ history, historyError, repo, site, now }) {
  const intro = `<h2 id="paginas">Páginas dos últimos 7 dias</h2>`;
  if (historyError) return `${intro}<p class="msg">Não consegui ler o histórico de páginas: ${e(historyError)}</p>`;
  if (!history) return `${intro}<p class="box empty">O histórico aparece depois da próxima publicação ou verificação.</p>`;
  const events = history.events.filter((x) => now - Date.parse(x.t) <= 7 * DAY);
  const total = (list, isNew) => list.filter((x) => x.new === isNew).reduce((n, x) => n + x.pages.length, 0);
  const days = Array.from({ length: 8 }, (_, i) => now - (7 - i) * DAY).map((t) => ({ t, key: date(t), events: events.filter((x) => date(x.t) === date(t)) }));
  if (!days[0].events.length) days.shift();
  const most = Math.max(1, ...days.map((d) => total(d.events, true) + total(d.events, false)));
  const chart = days
    .map(({ t, key, events: list }) => {
      const [a, b] = [total(list, true), total(list, false)];
      const bar = (n, kind) => (n ? `<i class="${kind}" style="height:${Math.max(4, Math.round((n / most) * 72))}px"></i>` : "");
      const body = `<b>${a + b}</b><span class="bars">${bar(a, "new")}${bar(b, "upd")}</span><small>${e(weekday(t).replace(".", ""))}<br>${key}</small>`;
      const label = `${key}: ${plural(a, "página nova", "páginas novas")}, ${plural(b, "atualização", "atualizações")}`;
      return a + b ? `<a href="#d${key.replace("/", "-")}" aria-label="${label}">${body}</a>` : `<span aria-label="${label}">${body}</span>`;
    })
    .join("");
  const page = ([path, title]) => `<li>${link(site + path, title)}<small>${e(path)}</small></li>`;
  const row = (x) => {
    const pages = `<ul>${x.pages.map(page).join("")}</ul>`;
    return `<li class="ev ${x.new ? "is-new" : "is-upd"}"><span class="tag ${x.new ? "new" : "upd"}">${x.new ? "Nova" : "Atualizada"}</span><div class="why"><small>Motivo</small>${e(x.why)}</div><div class="pages">${
      x.pages.length > 3 ? `<details><summary>${x.pages.length} páginas</summary>${pages}</details>` : pages
    }</div></li>`;
  };
  const list = [...days]
    .reverse()
    .filter((d) => d.events.length)
    .map((d, i) => {
      const commits = [...new Set(d.events.map((x) => x.sha))].map((sha) => d.events.filter((x) => x.sha === sha));
      const [a, b] = [total(d.events, true), total(d.events, false)];
      return `<details class="box day" id="d${d.key.replace("/", "-")}"${i ? "" : " open"}><summary><b>${e(longDay(d.t))}</b><span>${[a && plural(a, "nova", "novas"), b && plural(b, "atualizada", "atualizadas")].filter(Boolean).join(" · ")}</span></summary>${commits
        .map((c) => {
          const { t, sha, robot, note } = c[0];
          const order = [...c].sort((x, y) => y.new - x.new);
          return `<section><p class="commit"><b>${clock(t)}</b> ${robot ? "Publicação do robô" : "Publicação manual"}${note ? `: <span>${e(note)}</span>` : ""} ${link(`https://github.com/${repo}/commit/${sha}`, "Ver no GitHub")}</p><ul class="evs">${order.map(row).join("")}</ul></section>`;
        })
        .join("")}</details>`;
    })
    .join("");
  const [a, b] = [total(events, true), total(events, false)];
  return `${intro}<p class="sub">${plural(a, "página nova", "páginas novas")} e ${plural(b, "atualização", "atualizações")}. Uma página pode mudar mais de uma vez. Mudanças só de layout não entram na lista.</p>
<div class="box"><p class="legend"><i class="new"></i>Novas <i class="upd"></i>Atualizadas</p><div class="chart">${chart}</div></div>
${events.length ? `<fieldset class="filter"><legend>Mostrar</legend><label><input type="radio" name="f" id="f-all" checked>Todas</label><label><input type="radio" name="f" id="f-new">Novas</label><label><input type="radio" name="f" id="f-upd">Atualizadas</label></fieldset>${list}` : '<p class="box empty">Nenhuma página criada ou atualizada nos últimos 7 dias.</p>'}`;
}

const CSS = `
:root{color-scheme:light dark;--bg:#f4f6fa;--card:#fff;--ink:#0f2347;--soft:#55637c;--line:#dce3ee;--blue:#0a5fc9;--green:#0b7048;--green-bg:#def3e8;--blue-bg:#e2edfc;--red:#b3142f;--red-bg:#fce6e9;--head:#032755}
@media(prefers-color-scheme:dark){:root{--bg:#0c1424;--card:#141f35;--ink:#e8eefa;--soft:#a3b1ca;--line:#273653;--blue:#7fb4ff;--green:#74dba9;--green-bg:#123a2b;--blue-bg:#1a3158;--red:#ff9aa9;--red-bg:#43202a;--head:#071d3f}}
*{box-sizing:border-box}body{margin:0;font:16px/1.5 system-ui,sans-serif;background:var(--bg);color:var(--ink)}
main,.in{width:min(1080px,100% - 2rem);margin:auto}a{color:var(--blue);text-underline-offset:.15em}:focus-visible{outline:3px solid var(--blue);outline-offset:2px}
header{background:var(--head);color:#fff;border-top:4px solid #c01231}header .in{display:flex;flex-wrap:wrap;gap:.8rem 1.5rem;align-items:center;justify-content:space-between;padding:1.1rem 0}
h1{font-size:1.3rem;line-height:1.3;margin:0}header p{margin:0;color:#c3d1e8;font-size:.9rem}nav{display:flex;flex-wrap:wrap;gap:.6rem}nav a{padding:.55rem 1rem;border-radius:8px;font-weight:600;text-decoration:none;color:#fff;border:1px solid #6f8bb8}nav a:first-child{background:#fff;color:#032755;border-color:#fff}
h2{font-size:1.2rem;margin:2.4rem 0 .6rem;scroll-margin-top:1rem}.sub{margin:-.3rem 0 .8rem;color:var(--soft)}small{color:var(--soft);font-size:.85rem}
.box{background:var(--card);border:1px solid var(--line);border-radius:12px}.empty{margin:0;padding:1rem;color:var(--soft)}
.state{margin:1.4rem 0 0;padding:.9rem 1.1rem;border-radius:12px;background:var(--green-bg);color:var(--green);font-weight:600}.state.bad,.msg{background:var(--red-bg);color:var(--red)}.state ul{margin:.3rem 0 0;padding-left:1.2rem;font-weight:400}.msg{margin:0;padding:.9rem 1.1rem;border-radius:12px}
.kpis{display:grid;grid-template-columns:repeat(4,1fr);margin-top:1rem}.kpis div{padding:1rem 1.1rem}.kpis div+div{border-left:1px solid var(--line)}.kpis span,.kpis small{display:block;color:var(--soft);font-size:.88rem}.kpis b{display:block;font-size:1.35rem;line-height:1.4;font-variant-numeric:tabular-nums}.bad b{color:var(--red)}
.chart{display:flex;gap:.3rem;padding:.9rem .6rem;justify-content:space-around}.chart>*{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;text-align:center;color:inherit;text-decoration:none;border-radius:8px;padding:.3rem 0;line-height:1.3;font-variant-numeric:tabular-nums}.chart a:hover{background:var(--bg)}.bars{display:flex;flex-direction:column;width:min(2.6rem,70%);gap:2px;margin:.2rem 0 .4rem;min-height:2px;background:var(--line)}.bars:has(i){background:none}.bars i{display:block;border-radius:3px}i.new{background:var(--green)}i.upd{background:var(--blue)}.legend{margin:0;padding:.8rem 1.1rem 0;color:var(--soft);font-size:.88rem}.legend i{display:inline-block;width:.75rem;height:.75rem;border-radius:3px;margin-right:.35rem}.legend i+i,.legend .upd{margin-left:.9rem}
.filter{display:flex;gap:.5rem;flex-wrap:wrap;border:0;padding:0;margin:1rem 0 .8rem;align-items:center}.filter legend{float:left;margin-right:.3rem;color:var(--soft)}.filter label{display:inline-flex;gap:.4rem;align-items:center;padding:.4rem .8rem;border:1px solid var(--line);border-radius:8px;background:var(--card);cursor:pointer}.filter label:has(:checked){border-color:var(--blue);background:var(--blue-bg)}.filter input{margin:0;accent-color:var(--blue)}
main:has(#f-new:checked) .is-upd,main:has(#f-upd:checked) .is-new,main:has(#f-new:checked) section:not(:has(.is-new)),main:has(#f-upd:checked) section:not(:has(.is-upd)),main:has(#f-new:checked) .day:not(:has(.is-new)),main:has(#f-upd:checked) .day:not(:has(.is-upd)){display:none}
.day{margin-bottom:.7rem;scroll-margin-top:1rem}summary{cursor:pointer}.day>summary{padding:.85rem 1.1rem}.day>summary b{margin-right:.7rem}.day>summary b::first-letter{text-transform:uppercase}.day>summary span{color:var(--soft)}.commit{margin:0;padding:.6rem 1.1rem;background:var(--bg);border-top:1px solid var(--line);font-size:.92rem;color:var(--soft)}.commit b{color:var(--ink)}
ul{overflow-wrap:anywhere}.evs{list-style:none;margin:0;padding:0}.ev{display:grid;grid-template-columns:6.4rem minmax(0,1fr) minmax(0,1.1fr);gap:.4rem 1rem;padding:.75rem 1.1rem;border-top:1px solid var(--line);align-items:start}.tag{justify-self:start;padding:.1rem .55rem;border-radius:6px;font-size:.82rem;font-weight:600}.tag{background:var(--bg);color:var(--soft)}.tag.red{background:var(--red-bg);color:var(--red)}h3{font-size:1.05rem;margin:1.6rem 0 .5rem}.tag.new{background:var(--green-bg);color:var(--green)}.tag.upd{background:var(--blue-bg);color:var(--blue)}.why small,.pages small{display:block}.why small{display:none}.pages ul{list-style:none;margin:0;padding:0}.pages li+li,.pages details ul{margin-top:.5rem}.pages summary{color:var(--blue)}.pages details ul{max-height:22rem;overflow:auto}
.scroll{overflow-x:auto}table{width:100%;border-collapse:collapse;font-size:.94rem}th,td{text-align:left;padding:.65rem 1.1rem;border-top:1px solid var(--line);vertical-align:top}thead th{border:0;color:var(--soft);font-size:.85rem;font-weight:600}
.fold{margin-top:.8rem}.fold>summary{padding:.85rem 1.1rem;font-weight:600}.fold .box{border:0;border-top:1px solid var(--line);border-radius:0}.fold .empty{border-top:1px solid var(--line)}footer{padding:2rem 0;color:var(--soft);font-size:.9rem}
@media(max-width:700px){.kpis{grid-template-columns:1fr 1fr}.kpis div{padding:.8rem .9rem}.kpis div:nth-child(3){border-left:0}.kpis div:nth-child(n+3){border-top:1px solid var(--line)}.kpis b{font-size:1.15rem}.ev{grid-template-columns:1fr}.why small{display:block}nav a{flex:1;text-align:center}nav{width:100%}
thead{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}table,tbody,tr,td{display:block}tr{padding:.7rem 1rem;border-top:1px solid var(--line)}tbody tr:first-child{border:0}td{border:0;padding:.12rem 0;display:grid;grid-template-columns:7rem minmax(0,1fr);gap:.6rem;overflow-wrap:anywhere}td::before{content:attr(data-label);color:var(--soft);font-size:.85rem}}`;

export function panel({ status: s, error, history, historyError, repo, site, now, clock: clockAlert, onTime }) {
  const run = `https://github.com/${repo}/actions/workflows/rates.yml`;
  const runs = s?.runs ?? [];
  const checked = Object.values(s?.checked ?? {}).reduce((a, b) => a + b, 0);
  const published = runs.find((r) => r.outcome === "publicado");
  const month = runs.filter((r) => r.outcome === "publicado" && r.t.slice(0, 7) === new Date(now).toISOString().slice(0, 7)).length;
  const cap = s?.cap ?? 80;
  const review = s?.review ?? [];
  const next = nextCheck(now);
  const count = (list, g) => (list ?? []).filter((x) => x.group === g).length;
  const items = (list) => (list ?? []).map((r) => [`<b>${e(r.name)}</b>`, e(GROUPS[r.group]), e(r.why), link(r.url, "Página oficial")]);
  const recent = (history?.events ?? []).filter((x) => now - Date.parse(x.t) <= 7 * DAY);
  const pages = (isNew) => recent.filter((x) => x.new === isNew).reduce((n, x) => n + x.pages.length, 0);

  const articles = s?.articles ?? [];
  // From the pages themselves, so a day in which the writer delivered nothing also shows.
  const guides = (history?.events ?? []).filter((x) => x.new && x.pages.some(([path]) => /^\/guides\/(?!page\/)/.test(path)));
  const lastGuide = Math.max(0, ...guides.map((x) => Date.parse(x.t)));
  const alerts = [
    error && `Não consegui ler o relatório: ${e(error)}`,
    !s && !error && "A primeira verificação ainda não rodou.",
    s && Date.parse(s.ran) < lastCheck(now - (onTime ? LATE.clock : LATE.github)) && "A verificação está atrasada. Abra o GitHub para ver o motivo.",
    clockAlert && e(clockAlert),
    s?.outcome === "falhou" && `A última verificação falhou. ${link(s.run, "Ver o erro")}`,
    s && month >= cap && "O robô chegou ao limite de publicações do mês.",
    s?.notice && s.notice.result !== "ok" && `O último aviso ao IndexNow falhou, em ${when(s.notice.t)}.`,
    articles[0] && articles[0].result !== "publicado" && `O artigo “${e(articles[0].title)}” não foi publicado: ${e(articles[0].why || articles[0].result)}`,
    history && now - lastGuide > 40 * 36e5 && `Nenhum artigo novo ${lastGuide ? `desde ${when(lastGuide)}` : "nos últimos dias"}. ${link("https://claude.ai/code/routines", "Ver a rotina")}`,
    review.length > 0 && `<a href="#revisar">${plural(review.length, "taxa precisa", "taxas precisam")} da sua revisão</a>`,
  ].filter(Boolean);
  const kpi = (label, value, note, bad) => `<div${bad ? ' class="bad"' : ""}><span>${label}</span><b>${value}</b><small>${note}</small></div>`;
  const fold = (title, body) => `<details class="box fold"><summary>${title}</summary>${body}</details>`;

  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>USAccountGuide Control Center</title><style>${CSS}</style></head>
<body><header><div class="in"><div><h1>USAccountGuide Control Center</h1><p>Horários de Brasília</p></div><nav>${link(run, "Verificar agora")}${link(site, "Abrir o site")}</nav></div></header><main>
<div class="state${alerts.length ? " bad" : ""}" role="status">${alerts.length ? `Precisa de atenção<ul>${alerts.map((a) => `<li>${a}</li>`).join("")}</ul>` : "Tudo em dia. Nada precisa da sua revisão."}</div>
<div class="box kpis">${kpi("Última verificação", s ? relative(Date.parse(s.ran), now) : "Nunca", s ? `${when(s.ran)}, ${e(s.outcome)}` : "Ainda não rodou")}${kpi("Próxima verificação", relative(next, now), `${when(next)}; só em dias úteis nos EUA`)}${kpi("Mudanças em páginas, 7 dias", history ? pages(true) + pages(false) : "–", history ? `${plural(pages(true), "nova", "novas")}, ${plural(pages(false), "atualização", "atualizações")}` : "Sem histórico ainda")}${kpi("Para revisar", review.length, `${plural(checked, "produto conferido", "produtos conferidos")} na última`, review.length)}</div>
${review.length ? `<h2 id="revisar">Para revisar</h2>${table(["Produto", "Categoria", "Motivo", "Fonte"], items(review))}` : ""}
${pagesSection({ history, historyError, repo, site, now })}
<h2>Robô de taxas</h2>${s?.terms ? `<p class="sub">Também conferiu ${plural(s.terms, "tarifa, bônus ou taxa promocional", "tarifas, bônus e taxas promocionais")}. Um valor novo desses só é publicado quando aparece igual em duas verificações seguidas${Object.keys(s.pending ?? {}).length ? `; ${plural(Object.keys(s.pending).length, "aguarda", "aguardam")} a confirmação` : ""}.</p>` : ""}${table(
    ["Categoria", "Conferidos", "Alterados", "Para revisar", "Manual"],
    ["mortgage", "savings", "loans", "cards"].map((g) => [`<b>${GROUPS[g]}</b>`, s?.checked?.[g] ?? "–", count(s?.changed, g), count(review, g), count(s?.manual, g)]),
  )}
<h3 id="bancos">Robô de bancos</h3><p class="sub">Contas correntes, poupança e CDs de cada banco. A taxa conferida é a da página oficial.</p>${table(
    ["Banco", "Contas", "Lidas pelo robô", "Manual", "Situação"],
    (s?.banks ?? []).map((b) => [`<b>${e(b.name)}</b>`, e(b.accounts), e(b.checked), e(b.manual), bankState(b)]),
    "Os bancos aparecem depois da próxima verificação.",
  )}
${fold(
    `Artigos do robô (${articles.length})`,
    table(["Quando", "Artigo", "Resultado", "Motivo"], articles.slice(0, 40).map((a) => [when(a.t), a.result === "publicado" ? link(`${site}/guides/${a.slug}/`, a.title) : `<b>${e(a.title)}</b>`, e(a.result), e(a.why || "–")]), "Nenhum artigo ainda."),
  )}
${fold(
    `Taxas, tarifas e bônus publicados pelo robô (${(s?.changes ?? []).length})`,
    table(["Quando", "Produto", "Antes", "Agora", "Fonte"], (s?.changes ?? []).slice(0, 40).map((c) => [when(c.t), `<b>${e(c.name)}</b>`, e(c.from), e(c.to), link(c.url, "Página oficial")]), "O robô ainda não publicou nenhuma mudança."),
  )}
${fold(`Conferência manual (${(s?.manual ?? []).length})`, table(["Produto", "Categoria", "Motivo", "Fonte"], items(s?.manual), "Nenhum produto."))}
${fold(`Páginas que não abriram na última verificação (${(s?.closed ?? []).length})`, table(["Produto", "Categoria", "Motivo", "Fonte"], items(s?.closed), "Todas abriram."))}
${fold(
    `Últimas execuções (${Math.min(runs.length, 25)})`,
    table(["Quando", "O quê", "Conferidos", "Alterados", "Para revisar", "Resultado"], runs.slice(0, 25).map((r) => [when(r.t), e(GROUPS[r.scope] ?? r.scope), e(r.checked), e(r.changed), e(r.review), link(r.run, r.outcome)]), "Ainda não rodou."),
  )}
<footer>Última publicação do robô: ${published ? when(published.t) : "nenhuma ainda"}. Publicações no mês: ${month} de ${cap}. Aviso ao IndexNow: ${s?.notice?.count ? `${plural(s.notice.count, "página", "páginas")} em ${when(s.notice.t)}` : "nenhum ainda"}.${history ? ` Histórico de páginas atualizado em ${when(history.t)}.` : ""}</footer></main></body></html>`;
}
