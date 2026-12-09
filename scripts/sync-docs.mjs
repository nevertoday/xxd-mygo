// MyGo 官方资料同步。官方文档的源文件就在 MyGo 的开源仓库里（egoist/mygo，MIT）：英文 docs/**/*.md，中文 docs-zh/**/*.md。
// 线上地址和文件路径一一对应（2026-12-09 用 curl 核对过状态码）：
//   docs/<路径>.md        → https://mygo.run/docs/<路径>        docs/README.md → https://mygo.run/docs，docs/ui/README.md → https://mygo.run/docs/ui
//   docs-zh/<路径>.md     → https://mygo.run/zh/docs/<路径>     没有中文译文的页（如 architecture），中文地址打开是英文原文
//   docs/rfc/ 是设计草稿，线上没有，不收。
// 这个脚本把仓库浅克隆（或更新）到 docs/sources/raw/mygo，停在一个标签上，再和 docs/sources/official.json 里上次的指纹比对，
// 列出新增、删除、改动的页面，最后更新 official.json（每一页的标题、英文地址、中文地址、指纹）。
//
//   node scripts/sync-docs.mjs            更新到 src/data/mygo.js 里 VERSION 那个标签
//   node scripts/sync-docs.mjs --latest   问 GitHub 最新的发布是哪个标签（预发布也算），更新到它，打印 旧 → 新
//   node scripts/sync-docs.mjs --check    只比对本地已有的副本，不联网、不写文件（有变化时退出码 1）
//
// --latest 以后本地副本比 mygo.js 新：接着跑 node scripts/bump-version.mjs <新标签>，见 docs/MAINTAINING.md「同步」。
import { writeFileSync, readFileSync, mkdirSync, existsSync, readdirSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { join, dirname, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { VERSION, MYGO_REPO, MYGO_DOCS } from "../src/data/mygo.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const RAW = join(ROOT, "docs/sources/raw");
const SRC = join(RAW, "mygo");
const INDEX = join(ROOT, "docs/sources/official.json");
const CHECK = process.argv.includes("--check"), LATEST = process.argv.includes("--latest");
const sha = (s) => createHash("sha256").update(s).digest("hex").slice(0, 16);
const git = (...a) => execFileSync("git", a, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
const tagOf = () => { try { return git("-C", SRC, "describe", "--tags", "--exact-match"); } catch { return null; } };

let want = VERSION;
if (LATEST && !CHECK) {
  // 取最近 20 条发布里发布时间最晚、不是草稿的那条。列表本身的顺序不可靠（2026-12-09 实测 beta.9 排在 beta.10 前面），所以自己按时间排
  const api = MYGO_REPO.replace("https://github.com/", "https://api.github.com/repos/") + "/releases?per_page=20";
  const res = await fetch(api, { headers: { "user-agent": "docs-sync", accept: "application/vnd.github+json" } });
  if (!res.ok) { console.log(`✗ 问不到最新的发布（${api}：${res.status}）`); process.exit(1); }
  const rel = (await res.json()).filter((r) => !r.draft && r.published_at).sort((x, y) => y.published_at.localeCompare(x.published_at))[0];
  if (!rel) { console.log("✗ 仓库没有发布"); process.exit(1); }
  want = rel.tag_name;
  console.log(`最新的发布：${want}（${rel.published_at?.slice(0, 10)}）；src/data/mygo.js 里是 ${VERSION}${want === VERSION ? "，一样" : ""}`);
}

if (!CHECK) {
  mkdirSync(RAW, { recursive: true });
  const before = existsSync(join(SRC, ".git")) ? tagOf() ?? git("-C", SRC, "rev-parse", "--short", "HEAD") : null;
  if (before === null) git("clone", "--depth", "1", "--branch", want, MYGO_REPO + ".git", SRC);
  else if (before !== want) {
    git("-C", SRC, "fetch", "--depth", "1", "origin", `refs/tags/${want}:refs/tags/${want}`);
    git("-C", SRC, "checkout", "--detach", "--force", want);
  }
  console.log(before === want ? `本地副本已经在 ${want}` : `本地副本：${before ?? "（没有）"} → ${want}`);
}
if (!existsSync(SRC)) { console.log("没有 docs/sources/raw/mygo，先跑 node scripts/sync-docs.mjs（要联网）"); process.exit(1); }

const walk = (dir) => readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? walk(p) : p.endsWith(".md") ? [p] : []; });
const pages = {};
for (const f of walk(join(SRC, "docs"))) {
  const file = relative(join(SRC, "docs"), f).split(sep).join("/");
  if (file.startsWith("rfc/")) continue;
  const id = file.replace(/\.md$/, "").replace(/(^|\/)README$/, "").replace(/\/$/, "") || "index";
  const path = id === "index" ? "" : "/" + id;
  const text = readFileSync(f, "utf8");
  const zhFile = join(SRC, "docs-zh", file);
  pages[id] = {
    title: text.match(/^#\s+(.+?)\s*$/m)?.[1] ?? id,
    file: `docs/${file}`,
    url: MYGO_DOCS.en + path,
    zh: MYGO_DOCS.zh + path,
    // 有没有中文译文：没有的话中文地址显示的是英文原文
    translated: existsSync(zhFile),
    sha: sha(text),
  };
}
const meta = { tag: tagOf(), commit: git("-C", SRC, "rev-parse", "HEAD"), date: git("-C", SRC, "log", "-1", "--format=%cs") };
const old = existsSync(INDEX) ? JSON.parse(readFileSync(INDEX, "utf8")) : { pages: {} };
const added = Object.keys(pages).filter((k) => !old.pages[k]);
const removed = Object.keys(old.pages).filter((k) => !pages[k]);
const changed = Object.keys(pages).filter((k) => old.pages[k] && old.pages[k].sha !== pages[k].sha);
console.log(`MyGo ${meta.tag ?? meta.commit.slice(0, 9)}（${meta.date}）：${Object.keys(pages).length} 页官方文档，其中 ${Object.values(pages).filter((p) => p.translated).length} 页有中文译文${old.tag && old.tag !== meta.tag ? `；上次记的是 ${old.tag}` : ""}`);
for (const [name, list] of [["新增", added], ["删除", removed], ["改动", changed]]) if (list.length) console.log(`${name} ${list.length} 页：\n  ${list.join("\n  ")}`);
if (!added.length && !removed.length && !changed.length) console.log("✓ 和上次一样");
else if (old.tag) console.log("改动的页面对照 docs/sources/README.md 的「和本站的对应」表，看本站哪几页引用了它们。");
if (CHECK) process.exit(added.length || removed.length || changed.length ? 1 : 0);
writeFileSync(INDEX, JSON.stringify({ ...meta, pages: Object.fromEntries(Object.entries(pages).sort(([a], [b]) => a.localeCompare(b))) }, null, 2) + "\n");
if (meta.tag && meta.tag !== VERSION) console.log(`\n本地副本（${meta.tag}）比 src/data/mygo.js（${VERSION}）新。接着：node scripts/bump-version.mjs ${meta.tag}`);
