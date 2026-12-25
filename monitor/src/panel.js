const e = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const link = (u, text) => (/^https:\/\//.test(u ?? "") ? `<a href="${e(u)}" target="_blank" rel="noopener noreferrer">${e(text)}</a>` : e(text));
const when = (t) =>
  t ? new Date(t).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : "nunca";
const GROUPS = { mortgage: "Hipotecas", savings: "Contas e poupança", loans: "Empréstimos", cards: "Cartões", all: "Tudo" };

/** The workflow starts at 16:20 and 22:20 UTC every day. */
export function nextRun(now) {
  const at = (day, hour) => new Date(now).setUTCHours(hour, 20, 0, 0) + day * 864e5;
  return [at(0, 16), at(0, 22), at(1, 16)].find((t) => t > now);
}

export function panel({ status: s, error, repo, site, now }) {
  const card = (a, b, c, bad) => `<div class="k${bad ? " bad" : ""}"><span>${a}</span><b>${b}</b><small>${c}</small></div>`;
  const table = (head, rows, empty) =>
    `<div class="b"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.join("") || `<tr><td colspan="${head.length}">${empty}</td></tr>`}</tbody></table></div>`;
  const run = `https://github.com/${repo}/actions/workflows/rates.yml`;
  const checked = s ? Object.values(s.checked).reduce((a, b) => a + b, 0) : 0;
  const published = s?.runs?.find((r) => r.outcome === "publicado");
  const failed = s?.runs?.filter((r) => r.outcome === "falhou").length ?? 0;
  const month = s?.runs?.filter((r) => r.outcome === "publicado" && r.t.slice(0, 7) === new Date(now).toISOString().slice(0, 7)).length ?? 0;
  const late = s && now - Date.parse(s.ran) > 26 * 36e5;
  const count = (list, g) => (list ?? []).filter((x) => x.group === g).length;
  const items = (list) => (list ?? []).map((r) => `<tr><td><b>${e(r.name)}</b></td><td>${e(GROUPS[r.group])}</td><td>${e(r.why)}</td><td>${link(r.url, "Página oficial")}</td></tr>`);
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>USAccountGuide Control Center</title><style>
*{box-sizing:border-box}body{margin:0;font:16px/1.5 system-ui,sans-serif;background:#f3f6fc;color:#14284f}header{background:#14284f;color:#fff;border-top:6px solid #cf313e;padding:1.1rem 0}main,header div{width:min(1120px,100% - 2rem);margin:auto}h1{font-size:1.35rem;margin:0}header p{margin:0;color:#b9c6de}h2{font-size:1.1rem;margin:2rem 0 .7rem}a{color:#1e63c6}
.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.8rem;margin-top:1.4rem}.k,.b{background:#fff;border:1px solid #d9e1ee;border-radius:12px;padding:.9rem 1rem}.k span,small{color:#51607a;font-size:.88rem}.k b{display:block;font-size:1.3rem;line-height:1.35}.bad{border-color:#cf313e}.bad b{color:#b3142f}
.b{overflow-x:auto;padding:0}table{width:100%;border-collapse:collapse;font-size:.93rem}th,td{text-align:left;padding:.6rem .8rem;border-top:1px solid #e5ebf5;vertical-align:top}thead th{border:0;color:#51607a;font-size:.83rem}.btn{display:inline-block;margin-top:1.2rem;padding:.65rem 1.1rem;border-radius:8px;background:#1e63c6;color:#fff;font-weight:600;text-decoration:none}.msg{margin:1.2rem 0 0;padding:.8rem 1rem;border-radius:10px;background:#fbe1e5}footer{padding:2rem 0;color:#51607a;font-size:.88rem}@media(max-width:600px){.g{grid-template-columns:1fr 1fr;gap:.6rem}.k{padding:.7rem .8rem}.k b{font-size:1.1rem}}</style></head>
<body><header><div><h1>USAccountGuide Control Center</h1><p>Horários de Brasília</p></div></header><main>${error ? `<p class="msg">Não consegui ler o relatório: ${e(error)}</p>` : ""}${!s && !error ? '<p class="msg">A primeira verificação ainda não rodou.</p>' : ""}${late ? '<p class="msg">A verificação está atrasada. Abra o GitHub para ver o motivo.</p>' : ""}
<div class="g">${card("Última verificação", when(s?.ran), e(s?.outcome ?? "Ainda não rodou"), late)}${card("Última publicação", when(published?.t), published ? `${published.changed} ${published.changed === 1 ? "produto atualizado" : "produtos atualizados"}` : "Nenhuma ainda")}${card("Próxima verificação", when(nextRun(now)), "Às 13:20 e 19:20; o GitHub pode atrasar")}${card("Conferidos sozinho", checked, "Produtos lidos na página oficial")}${card("Para revisar", s?.review.length ?? 0, `${s?.closed?.length ?? 0} ${s?.closed?.length === 1 ? "página não abriu" : "páginas não abriram"} hoje`, s?.review.length)}${card("Conferência manual", s?.manual.length ?? 0, "O site do banco não permite ou não é claro")}${card("Publicações no mês", s ? `${month} de ${s.cap ?? 80}` : "–", "Trava do robô; a conta permite 500", s && month >= (s.cap ?? 80))}${card("Aviso ao IndexNow", s?.notice?.count ? `${s.notice.count} ${s.notice.count === 1 ? "página" : "páginas"}` : "Nenhum ainda", s?.notice ? `${s.notice.result === "ok" ? "Aceito" : "Falhou"} em ${when(s.notice.t)}` : "Sai sozinho quando uma página muda", s?.notice && s.notice.result !== "ok")}${card("Falhas", failed, `Nas últimas ${s?.runs?.length ?? 0} execuções`, failed)}</div>
<a class="btn" href="${run}" target="_blank" rel="noopener noreferrer">Verificar agora no GitHub</a>
<h2>Categorias</h2>${table(["Categoria", "Conferidos", "Alterados", "Para revisar", "Manual"], ["mortgage", "savings", "loans", "cards"].map((g) => `<tr><td><b>${GROUPS[g]}</b></td><td>${s?.checked[g] ?? "–"}</td><td>${count(s?.changed, g)}</td><td>${count(s?.review, g)}</td><td>${count(s?.manual, g)}</td></tr>`))}
<h2>Para revisar</h2>${table(["Produto", "Categoria", "Motivo", "Fonte"], items(s?.review), "Nada para revisar.")}
<h2>Taxas publicadas recentemente</h2>${table(["Quando", "Produto", "Antes", "Agora", "Fonte"], (s?.changes ?? []).slice(0, 40).map((c) => `<tr><td>${when(c.t)}</td><td><b>${e(c.name)}</b></td><td>${e(c.from)}</td><td>${e(c.to)}</td><td>${link(c.url, "Página oficial")}</td></tr>`), "Nenhuma ainda.")}
<h2>Execuções</h2>${table(["Quando", "O quê", "Conferidos", "Alterados", "Para revisar", "Resultado"], (s?.runs ?? []).slice(0, 25).map((r) => `<tr><td>${when(r.t)}</td><td>${e(GROUPS[r.scope] ?? r.scope)}</td><td>${e(r.checked)}</td><td>${e(r.changed)}</td><td>${e(r.review)}</td><td>${link(r.run, r.outcome)}</td></tr>`), "Ainda não rodou.")}
<h2>Conferência manual</h2>${table(["Produto", "Categoria", "Motivo", "Fonte"], items(s?.manual), "Nenhum.")}
<footer>${link(site, "Abrir o site")}</footer></main></body></html>`;
}
