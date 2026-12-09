// 写一页时自己先查一遍，不用构建整站（几个人同时写也不会互相踩 dist/）：
//
//   node scripts/check-page.mjs src/pages/start/1-first-window.mdx src/pages/en/start/1-first-window.mdx
//
// 查：MDX 能编译（裸的 < { } 会在这里报错）；占位注释删掉了；<mark> 最多一处；用到的组件都 import 了；
//     <Term k> 在 nav.js 的 GLOSSARY 里；<Fig id> 在 figs.js 里；站内链接指向的页面在 nav.js / wiki 里；
//     中文页和 /en/ 页的组件个数一样；最后顺带跑这几个文件的命令和版本检查（check-commands：子命令和开关在官方 cli.md 里、
//     版本号等于 mygo.js 的 VERSION、没有 @latest、frontmatter 有 checked）。
import { readFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { compile } from "@mdx-js/mdx";
import { GLOSSARY, LESSONS, STEPS, HOWTO_FLAT } from "../src/data/nav.js";
import { WIKI } from "../src/data/wiki.js";
import { FIGS } from "../src/data/figs.js";

const files = process.argv.slice(2);
if (!files.length) { console.log("用法：node scripts/check-page.mjs <mdx 文件>…"); process.exit(1); }
const COMPONENTS = ["Callout", "Term", "Checkpoint", "Q", "Tabs", "Copy", "Cmd", "Reply", "Shot", "Annot", "Fig", "Quiz"];
const PATHS = new Set(["/", "/howto/", "/wiki/", "/faq/", ...LESSONS.map((l) => `/start/${l.slug}/`), ...STEPS.map((s) => `/guide/${s.slug}/`), ...HOWTO_FLAT.map((h) => `/howto/${h.slug}/`), ...WIKI.map((w) => `/wiki/${w.slug}/`)]);
const bad = [];
const count = {};
for (const f of files) {
  if (!existsSync(f)) { bad.push(`${f}：文件不存在`); continue; }
  const src = readFileSync(f, "utf8");
  const en = /[\\/]en[\\/]/.test(f);
  const fm = src.match(/^---\n[\s\S]*?\n---\n/)?.[0] ?? "";
  const body = src.slice(fm.length);
  try { await compile("\n".repeat(fm.split("\n").length - 1) + body); } catch (e) { bad.push(`${f}:${e.line ?? e.place?.line ?? e.place?.start?.line ?? "?"}  MDX 编译不过：${String(e.message).split("\n")[0]}`); continue; }
  if (/待写|待定|TBD/.test(src)) bad.push(`${f}：还留着占位字（待写 / 待定 / TBD）`);
  const marks = (body.match(/<mark[\s>]/g) ?? []).length;
  if (marks > 1) bad.push(`${f}：${marks} 处 <mark>，最多一处`);
  const prose = body.replace(/```[\s\S]*?```/g, "");
  for (const c of COMPONENTS) if (new RegExp(`<${c}[\\s/>]`).test(prose) && !new RegExp(`^import ${c} from`, "m").test(body)) bad.push(`${f}：用了 <${c}> 但没有 import`);
  for (const m of prose.matchAll(/<Term\s+k="([^"]+)"/g)) if (!GLOSSARY[m[1]]) bad.push(`${f}：<Term k="${m[1]}"> 不在 nav.js 的 GLOSSARY 里（k 用中文键，英文页也一样）`);
  for (const m of prose.matchAll(/<Fig\s+id="([^"]+)"/g)) if (!FIGS[m[1]]) bad.push(`${f}：<Fig id="${m[1]}"> 不在 figs.js 里`);
  for (const m of prose.matchAll(/\]\((\/[^)#\s]*)(#[^)\s]*)?\)|href="(\/[^"#]*)/g)) {
    const p = m[1] ?? m[3];
    const rel = p.replace(/^\/en(?=\/)/, "");
    if (en !== p.startsWith("/en/")) bad.push(`${f}：站内链接 ${p} ${en ? "要以 /en/ 开头" : "不该带 /en/"}`);
    if (!PATHS.has(rel)) bad.push(`${f}：站内链接 ${p} 指向的页面不存在（路径以 / 结尾，slug 照 nav.js）`);
    if (m[2] && !rel.startsWith("/faq/")) bad.push(`${f}：站内链接 ${p}${m[2]} 带了锚点。别的页面的小标题会改，只链到页面（常见问题的 /faq/#组-序号 除外）`);
  }
  const key = f.replace(/[\\/]en(?=[\\/])/, "");
  (count[key] ??= {})[en ? "en" : "zh"] = Object.fromEntries(COMPONENTS.map((c) => [c, (prose.match(new RegExp(`<${c}[\\s/>]`, "g")) ?? []).length]));
}
for (const [key, c] of Object.entries(count)) {
  if (!c.zh || !c.en) continue;
  for (const name of COMPONENTS) if (c.zh[name] !== c.en[name]) bad.push(`${key}：<${name}> 中文页 ${c.zh[name]} 个，英文页 ${c.en[name]} 个，要一样`);
}
const problems = bad.filter(Boolean);
console.log(problems.length ? `✗ ${problems.length} 个问题\n  ${problems.join("\n  ")}` : `✓ ${files.length} 个文件：能编译，组件、术语、图、站内链接都对`);
try { console.log(execFileSync("node", ["scripts/check-commands.mjs", ...files], { encoding: "utf8" }).trim()); } catch (e) { console.log(String(e.stdout).trim()); process.exitCode = 1; }
if (problems.length) process.exitCode = 1;
