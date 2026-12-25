/**
 * Tell IndexNow search engines (Bing, Yandex, Seznam, Naver and others) which
 * URLs changed. Run AFTER a deploy is live, because the engines fetch the key
 * file from the site to prove ownership:
 *
 *   npm run indexnow                     # only new URLs or URLs whose lastmod changed
 *   npm run indexnow -- --dry-run        # print what would be sent
 *   npm run indexnow -- --all            # resend every URL (avoid: Bing flags bulk "batch mode")
 *   npm run indexnow -- --mark-submitted # record the sitemap as sent without sending
 *   npm run indexnow -- --urls list.txt  # send these URLs (markup changed, lastmod did not)
 *
 * Bing Webmaster Tools warns against "batch mode" (re-submitting the whole
 * site at once). This script therefore remembers what it sent, per URL and
 * lastmod, in indexnow-submitted.json (commit it) and only sends the
 * difference.
 *
 * The key is public by design: it must match public/<key>.txt.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";

const HOST = "usaccountguide.com";
/** The engines share what they receive, so the first one that accepts is enough. */
const ENDPOINTS = ["https://api.indexnow.org/indexnow", "https://www.bing.com/indexnow", "https://yandex.com/indexnow"];
/** GitHub Actions keeps its own copy of the state, and reads the sitemap that is live. */
const STATE_FILE = process.env.INDEXNOW_STATE ?? "indexnow-submitted.json";
const SITEMAP_FILE = process.env.INDEXNOW_SITEMAP ?? "public/sitemap.xml";
/** Above this, refuse unless --all: a deploy rarely changes this many pages. */
const MAX_WITHOUT_ALL = 150;

const keyFile = readdirSync("public").find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (!keyFile) throw new Error("No IndexNow key file (public/<32 hex>.txt) found.");
const key = keyFile.replace(".txt", "");
if (readFileSync(`public/${keyFile}`, "utf8").trim() !== key) throw new Error("Key file content must equal its name.");

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const all = args.includes("--all");
const markOnly = args.includes("--mark-submitted");

const sitemap = readFileSync(SITEMAP_FILE, "utf8");
const entries = [...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?/g)].map(
  ([, loc, lastmod]) => ({ loc, lastmod: lastmod ?? "" }),
);

/** @type {Record<string, string>} url -> lastmod last sent */
const state = existsSync(STATE_FILE) ? JSON.parse(readFileSync(STATE_FILE, "utf8")) : {};
const saveState = () => {
  for (const { loc, lastmod } of entries) state[loc] = lastmod;
  const sorted = Object.fromEntries(Object.entries(state).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(STATE_FILE, `${JSON.stringify(sorted, null, 2)}\n`);
};

if (markOnly) {
  saveState();
  console.log(`Recorded ${entries.length} URLs as submitted in ${STATE_FILE}.`);
  process.exit(0);
}

// --urls <file>: send exactly these URLs (one per line), e.g. pages whose markup
// changed without a new lastmod. Each must be in the sitemap.
const urlsFileIndex = args.indexOf("--urls");
const listed =
  urlsFileIndex >= 0
    ? readFileSync(args[urlsFileIndex + 1], "utf8")
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)
    : null;
if (listed) {
  const known = new Set(entries.map((e) => e.loc));
  const unknown = listed.filter((u) => !known.has(u));
  if (unknown.length) throw new Error(`Not in the sitemap: ${unknown.slice(0, 5).join(", ")}`);
}

const urls =
  listed ?? entries.filter(({ loc, lastmod }) => all || state[loc] !== lastmod).map(({ loc }) => loc);

if (!urls.length) {
  console.log("No new or changed URLs to submit.");
  process.exit(0);
}
console.log(`${urls.length} URLs ${all ? "(all)" : "new or changed since the last submission"}.`);
if (dryRun) {
  console.log(urls.slice(0, 20).join("\n"), urls.length > 20 ? "\n…" : "");
  process.exit(0);
}
if (!all && urls.length > MAX_WITHOUT_ALL) {
  console.error(
    `Refusing to send ${urls.length} URLs at once (Bing flags bulk submissions as batch mode). ` +
      "If that many pages really changed, pass --all; if they were already submitted, pass --mark-submitted.",
  );
  process.exit(1);
}

const live = await fetch(`https://${HOST}/${keyFile}`);
if (!live.ok || (await live.text()).trim() !== key) {
  throw new Error(`Key file is not live at https://${HOST}/${keyFile} — deploy first.`);
}

let accepted = false;
for (const endpoint of ENDPOINTS) {
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${keyFile}`, urlList: urls }),
    });
    console.log(`${new URL(endpoint).host} responded ${res.status} ${res.statusText}`);
    accepted = [200, 202].includes(res.status);
  } catch (e) {
    console.log(`${new URL(endpoint).host}: ${e.message}`);
  }
  if (accepted) break;
}
if (!accepted) process.exit(1);
saveState();
console.log(`Updated ${STATE_FILE}.`);
