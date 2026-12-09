// 查站里所有指向 MyGo 官方的链接（官方文档 mygo.run/docs/… 和 mygo.run/zh/docs/…、仓库 github.com/egoist/mygo）。
//
//   node scripts/check-doc-links.mjs --offline   不联网：官方文档的链接要对得上 docs/sources/official.json 里的一页（npm run check 里跑）；
//                                                中文页链中文文档、英文页链英文文档
//   node scripts/check-doc-links.mjs             再联网查：每个链接打得开，文档页的 #锚点在线上页面里真的有（每个网址只抓一次）
//
// 锚点对着线上网页查（id="…"），不从本地副本的标题猜：中文文档的锚点是中文标题（#安装），英文是 #install。只是大小写不对的，会提示线上的写法。
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, dirname, relative, basename, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { MYGO_DOCS } from "../src/data/mygo.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OFFLINE = process.argv.includes("--offline");
const INDEX = join(ROOT, "docs/sources/official.json");
if (!existsSync(INDEX)) { console.log("✗ 没有 docs/sources/official.json，先跑 node scripts/sync-docs.mjs（要联网）"); process.exit(1); }
const official = JSON.parse(readFileSync(INDEX, "utf8"));
const known = new Map(Object.entries(official.pages).flatMap(([id, p]) => [[p.url, { id, lang: "en" }], [p.zh, { id, lang: "zh", translated: p.translated }]]));

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : /\.(mdx|js|astro)$/.test(f) ? [p] : [];
});
const readmes = readdirSync(ROOT).filter((f) => /^README(\.[\w-]+)?\.md$/.test(f)).map((f) => join(ROOT, f));
const files = [...walk(join(ROOT, "src")), ...readmes];
// 这个文件是哪种语言的页面：/en/ 下的页面、*.en.js 是英文，其余页面和数据是中文；
// mygo.js、外壳、组件和 README 两种地址都会有（README 故意两种文档都链），不管语言
const langOfFile = (rel) => (/^src\/(views|layouts|components)\//.test(rel) || /^src\/data\/(mygo|nav|ui)\.js$/.test(rel) || /^README/.test(rel) ? null
  : /^src\/pages\/en\//.test(rel) || /\.en\.js$/.test(basename(rel)) ? "en" : "zh");

const links = new Map();
const bad = [];
for (const file of files) {
  const rel = relative(ROOT, file).split(sep).join("/");
  const text = readFileSync(file, "utf8");
  for (const m of text.matchAll(/https:\/\/(?:mygo\.run|github\.com\/egoist\/mygo)[^\s)"'`<>\]]*/g)) {
    const url = m[0].replace(/[.,;:，。、）]+$/, "");
    if (!links.has(url)) links.set(url, new Set());
    links.get(url).add(rel);
    const page = url.split("#")[0].replace(/\/$/, "");
    if (!/^https:\/\/mygo\.run\/(zh\/)?docs(\/|$)/.test(page)) continue;
    const hit = known.get(page);
    const line = `${rel}:${text.slice(0, m.index).split("\n").length}`;
    if (!hit) { bad.push(`${line}  ${url}：official.json 里没有这一页（地址照 docs/sources/official.json 里的 url / zh 写）`); continue; }
    const want = langOfFile(rel);
    if (want && hit.lang !== want) bad.push(`${line}  ${url}：${want === "zh" ? "中文页链中文文档" : "英文页链英文文档"}（${official.pages[hit.id][want === "zh" ? "zh" : "url"]}）`);
  }
}
const nDocs = [...links.keys()].filter((u) => u.startsWith(MYGO_DOCS.en) || u.startsWith(MYGO_DOCS.zh)).length;
if (OFFLINE) {
  console.log(bad.length ? `✗ ${bad.length} 个官方链接对不上\n  ${bad.join("\n  ")}` : `✓ 官方链接：${links.size} 个（其中 ${nDocs} 个指向官方文档），都对得上 official.json（MyGo ${official.tag}），语言也对`);
  process.exit(bad.length ? 1 : 0);
}

const pages = new Map();
const fetchPage = (url) => {
  if (!pages.has(url)) pages.set(url, fetch(url, { headers: { "user-agent": "docs-link-check" }, redirect: "follow" })
    .then(async (r) => ({ ok: r.ok, status: r.status, html: r.ok ? await r.text() : "" }))
    .catch((e) => ({ ok: false, status: e.message, html: "" })));
  return pages.get(url);
};
for (const [url, where] of links) {
  const [page, hash] = url.split("#");
  const from = [...where].slice(0, 2).join(", ");
  const res = await fetchPage(page);
  if (!res.ok) { bad.push(`${url}：打不开（${res.status}） ← ${from}`); continue; }
  if (!hash || !page.includes("mygo.run")) continue;
  const want = decodeURIComponent(hash);
  if (res.html.includes(`id="${want}"`)) continue;
  const near = [...res.html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]).find((x) => x.toLowerCase() === want.toLowerCase());
  bad.push(`${url}：线上页面没有 #${want}${near ? `（线上是 #${near}）` : ""} ← ${from}`);
}
console.log(bad.length ? `✗ ${bad.length} 个问题\n  ${bad.join("\n  ")}` : `✓ ${links.size} 个官方链接都对得上 official.json、打得开，锚点都在`);
process.exitCode = bad.length ? 1 : 0;
