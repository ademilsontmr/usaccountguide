/**
 * Tell IndexNow search engines (Bing, Yandex, Seznam, Naver and others) which
 * URLs changed. Run AFTER a deploy is live, because the engines fetch the key
 * file from the site to prove ownership:
 *
 *   npm run indexnow                    # every URL in the sitemap
 *   npm run indexnow -- --since=2026-11-19   # only URLs with lastmod >= date
 *   npm run indexnow -- --dry-run       # print what would be sent
 *
 * The key is public by design: it must match public/<key>.txt.
 */
import { readFileSync, readdirSync } from "node:fs";

const HOST = "loanwise365.com";
const ENDPOINT = "https://api.indexnow.org/indexnow";

const keyFile = readdirSync("public").find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (!keyFile) throw new Error("No IndexNow key file (public/<32 hex>.txt) found.");
const key = keyFile.replace(".txt", "");
if (readFileSync(`public/${keyFile}`, "utf8").trim() !== key) throw new Error("Key file content must equal its name.");

const args = process.argv.slice(2);
const since = args.find((a) => a.startsWith("--since="))?.split("=")[1];
const dryRun = args.includes("--dry-run");

const sitemap = readFileSync("public/sitemap.xml", "utf8");
const urls = [...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?/g)]
  .filter(([, , lastmod]) => !since || (lastmod && lastmod >= since))
  .map(([, loc]) => loc);

if (!urls.length) {
  console.log("No URLs to submit.");
  process.exit(0);
}
console.log(`${urls.length} URLs${since ? ` changed since ${since}` : ""}.`);
if (dryRun) {
  console.log(urls.slice(0, 10).join("\n"), urls.length > 10 ? "\n…" : "");
  process.exit(0);
}

const live = await fetch(`https://${HOST}/${keyFile}`);
if (!live.ok || (await live.text()).trim() !== key) {
  throw new Error(`Key file is not live at https://${HOST}/${keyFile} — deploy first.`);
}

// The API accepts up to 10,000 URLs per request.
const res = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${keyFile}`, urlList: urls }),
});
console.log(`IndexNow responded ${res.status} ${res.statusText}`);
if (![200, 202].includes(res.status)) process.exit(1);
