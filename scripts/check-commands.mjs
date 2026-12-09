// 查页面里的 MyGo 命令和版本号。MyGo 还在 beta，命令和开关会变；这里把每一条和官方命令行文档
// （docs/sources/raw/mygo/docs/cli.md，标签见 src/data/mygo.js）比一遍，不联网。
//
//   node scripts/check-commands.mjs              查 src/ 下的页面和数据、README（npm run check 里跑）
//   node scripts/check-commands.mjs <文件>…      只查这几个文件（scripts/check-page.mjs 会调）
//   node scripts/check-commands.mjs --selftest   用几条好的、坏的样例查这个脚本自己
//
// 查五样：
//   (a) 命令：代码里（`行内代码`、``` 代码块、<Copy code>、<Cmd c>）出现的每条 MyGo 命令行，子命令和开关都要在 cli.md 里有。
//       认得的写法：go tool mygo …、mygo …、bunx mygo …、bunx mygo-cli …、npx mygo-cli …、
//       go run github.com/egoist/mygo/cmd/mygo@<版本> …，还有 bun run dev|build|generate -- <开关>。
//       开关照官方文档写一个横线（-platform）；写成 --platform 会报出来。
//   (b) 版本：每个 egoist/mygo…@<版本>、mygo-cli@<版本> 和 v1.0.0-beta.N 这样的版本号，都等于 mygo.js 的 VERSION。
//   (c) @latest：跟在 MyGo 的模块路径或 mygo-cli 后面的 @latest 算错。Go 的 latest 不选预发布版本，会装到旧的 0.x（docs/TRIAL.md「版本」）。
//       要讲这件事，把 `@latest` 单独写，不要接在模块路径后面。
//   (d) 不该教的命令：sudo、xattr、spctl 的关闭开关、rm -…（docs/MAINTAINING.md 硬规矩第 3 条）。
//   (e) 核对到哪个版本：新手入门、完整教程、How-to 每页的 frontmatter 要有 checked，并且等于 VERSION；
//       wiki.js 的 WIKI_CHECKED、faq.js 的 FAQ_CHECKED 也一样。换版本以后它们会对不上：照页面重新做一遍，再改这个值。
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, dirname, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { VERSION } from "../src/data/mygo.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CLI_MD = join(ROOT, "docs/sources/raw/mygo/docs/cli.md");

// ---------- 从 cli.md 读出子命令和各自的开关 ----------
/** { "build": Set{"-platform", …}, "native build": Set{…}, … } */
export function parseCli(md) {
  const cmds = new Map();
  let cur = null;
  const flagsIn = (code) => {
    const text = code.replace(/\$\([^)]*\)/g, " ");
    return [...text.matchAll(/(?:^|[\s\[])(-{1,2}[a-z][\w-]*)/g)].map((m) => m[1]);
  };
  for (const line of md.split("\n")) {
    const h = line.match(/^#{2,3}\s+mygo\s+(.+?)\s*$/);
    if (h) { cur = h[1]; cmds.set(cur, new Set()); continue; }
    if (/^#{1,3}\s/.test(line)) { cur = null; continue; }
    if (!cur) continue;
    const set = cmds.get(cur);
    // 开关表的第一列：| `-platform` | … |
    const row = line.match(/^\|\s*`(-[^`]+)`\s*\|/);
    if (row) for (const f of flagsIn(row[1])) set.add(f);
    // 用法行（mygo generate [-o file] [dir]）和正文里以 mygo 或 - 开头的行内代码（`mygo vet -json [dir]`、`-sign -`）
    if (/^mygo\s/.test(line)) for (const f of flagsIn(line)) set.add(f);
    for (const m of line.matchAll(/`([^`]+)`/g)) if (/^(mygo\s|-)/.test(m[1])) for (const f of flagsIn(m[1])) set.add(f);
  }
  return cmds;
}

// ---------- 从一段文字里找出命令 ----------
const blank = (m) => m.replace(/[^\n]/g, " ");
/** 文件里算「代码」的几处，其余换成空白（行号不变）：``` 代码块、`行内代码`、code=… 和 c=… 的值 */
export function codeOnly(text) {
  const keep = new Array(text.length).fill(false);
  const mark = (a, b) => { for (let i = a; i < b; i++) keep[i] = true; };
  for (const m of text.matchAll(/```[^\n]*\n([\s\S]*?)```/g)) mark(m.index, m.index + m[0].length);
  for (const m of text.matchAll(/`[^`\n]+`/g)) mark(m.index, m.index + m[0].length);
  for (const m of text.matchAll(/\b(?:code|c)=(?:"[^"]*"|\{`[\s\S]*?`\}|\{"(?:[^"\\]|\\.)*"\})/g)) mark(m.index, m.index + m[0].length);
  return text.split("").map((ch, i) => (keep[i] || ch === "\n" ? ch : " ")).join("");
}

const MOD = "github\\.com\\/egoist\\/mygo\\/cmd\\/mygo";
const LAUNCH = new RegExp(
  `(?<![\\w./@-])(?:` +
    `(go run ${MOD}(?:@[^\\s\`"'\\\\]+)?)` +         // 1 不安装直接跑
    `|(go tool mygo)` +                                // 2 项目里钉住的版本
    `|((?:bunx|npx) mygo-cli(?:@[^\\s\`"'\\\\]+)?)` + // 3 项目外
    `|(bunx mygo)` +                                   // 4 网页前端的项目里
    `|(npx mygo)` +                                    // 5 官方文档没有这个写法
    `|(bun run (?:dev|build|generate))` +              // 6 package.json 里的脚本
    `|(mygo)` +                                        // 7 装到 PATH 上的
  `)(?![\\w./@-])`, "g");
const STOP = /^(&&|\|\||\||;|>|>>|#.*)$/;
const CJK = /[\u2E80-\u9FFF\uFF00-\uFFEF]/;
const clean = (tok) => tok.replace(/^[`"'(（「]+/, "").replace(/[`"'\\]+$/, "");

/** 一段代码文字里的 MyGo 命令：[{ index, text, problems: [说明] }] */
export function findCommands(code, cmds) {
  const out = [];
  const subs = [...cmds.keys()];
  for (const m of code.matchAll(LAUNCH)) {
    const lineEnd = code.indexOf("\n", m.index);
    const rest = code.slice(m.index + m[0].length, lineEnd < 0 ? code.length : lineEnd);
    const toks = [];
    for (const raw of rest.split(/\s+/).filter(Boolean)) {
      const t0 = clean(raw);
      if (!t0 || CJK.test(t0) || STOP.test(t0)) break;
      const ended = /[,.;:，。；：)）}]+$/.test(t0) && !/^\.\.?\/?$/.test(t0) && !/^\.\//.test(t0);
      const t = /^\.{1,3}\/?$/.test(t0) ? t0 : t0.replace(/[,;:，。；：)）}]+$/, "").replace(/(?<=\w)\.$/, "");
      if (t) toks.push(t);
      if (ended) break;
    }
    const problems = [];
    let sub = null, args = toks;
    if (m[6]) {
      // bun run build -- -platform …：-- 后面的开关是给 mygo build 的
      sub = m[6].split(" ")[2];
      const i = toks.indexOf("--");
      args = i < 0 ? [] : toks.slice(i + 1);
    } else {
      if (m[5]) problems.push("官方文档没有 `npx mygo` 这个写法（npm 上叫 mygo 的是另一个包）：项目外用 `npx mygo-cli`");
      const a = toks[0];
      // 后面没跟子命令（只是提到这个工具、[flags] 这样的用法占位）：不查
      if (!a || !/^[a-z][a-z0-9-]*$/.test(a)) { if (problems.length) out.push({ index: m.index, text: m[0], problems }); continue; }
      const two = `${a} ${toks[1] ?? ""}`.trim();
      const children = subs.filter((s) => s.startsWith(a + " "));
      const nextIsWord = /^[a-z][a-z0-9-]*$/.test(toks[1] ?? "");
      if (cmds.has(two) && toks.length > 1) { sub = two; args = toks.slice(2); }
      else if (children.length && (nextIsWord || !cmds.has(a))) problems.push(`\`mygo ${two}\`：cli.md 里 \`mygo ${a}\` 下面没有这个子命令（有：${children.join("、")}）`);
      else if (cmds.has(a)) { sub = a; args = toks.slice(1); }
      else problems.push(`\`mygo ${a}\`：cli.md 里没有这个子命令（有：${subs.join("、")}）。说的是产品的话写 MyGo`);
    }
    if (sub) {
      const known = cmds.get(sub);
      for (const t of args) {
        if (!/^-{1,2}[A-Za-z]/.test(t)) continue;
        const flag = t.split("=")[0];
        if (known.has(flag)) continue;
        const single = flag.replace(/^--/, "-");
        if (flag.startsWith("--") && known.has(single)) problems.push(`\`${flag}\`：官方文档写作 \`${single}\`（一个横线）`);
        else problems.push(`\`${flag}\`：cli.md 里 \`mygo ${sub}\` 没有这个开关（有：${[...known].join(" ") || "没有开关"}）`);
      }
    }
    if (problems.length) out.push({ index: m.index, text: `${m[0]} ${toks.join(" ")}`.trim(), problems });
  }
  return out;
}

/** 版本号和 @latest：整段文字都查（不只代码里）。[{ index, text, problem }] */
export function findVersions(text, version = VERSION) {
  const out = [];
  const bare = version.replace(/^v/, "");
  for (const m of text.matchAll(/(github\.com\/egoist\/mygo(?:\/[\w./-]*)?|\bmygo-cli)@([0-9A-Za-z][0-9A-Za-z.+-]*)/g)) {
    const v = m[2].replace(/\.+$/, "");
    const npm = m[1] === "mygo-cli";
    if (v === "latest") out.push({ index: m.index, text: m[0], problem: `\`${m[1]}@latest\` 会装到旧版（Go 的 latest 不选预发布版本；npm 的 latest 也可能落后）：写明版本 @${npm ? bare : version}` });
    else if (v !== (npm ? bare : version) && !(npm && v === version)) out.push({ index: m.index, text: m[0], problem: `版本 ${v} 和 src/data/mygo.js 的 VERSION（${version}）不一样` });
  }
  // 单独出现的预发布版本号（v1.0.0-beta.9）。前面是 @ 的上面已经查过
  for (const m of text.matchAll(/(?<![\w@.-])v\d+\.\d+\.\d+-[0-9A-Za-z]+(?:\.[0-9A-Za-z]+)*/g)) {
    if (m[0] !== version) out.push({ index: m.index, text: m[0], problem: `版本 ${m[0]} 和 src/data/mygo.js 的 VERSION（${version}）不一样` });
  }
  return out;
}

const FORBIDDEN = [
  [/(?<![\w-])sudo\s/, "sudo：本站不让读者用管理员权限运行命令"],
  [/(?<![\w-])xattr\b/, "xattr：不教去掉隔离标记这类绕过门禁的办法"],
  [/spctl\s+--(?:master|global)-disable/, "spctl 的关闭开关：不教关掉门禁"],
  [/(?<![\w-])rm\s+-/, "rm：不教会删东西的命令"],
];
export function findForbidden(code) {
  const out = [];
  for (const [re, why] of FORBIDDEN) for (const m of code.matchAll(new RegExp(re.source, "g"))) out.push({ index: m.index, text: m[0].trim(), problem: why });
  return out;
}

// ---------- 自测 ----------
function selftest(cmds) {
  const good = [
    "go run github.com/egoist/mygo/cmd/mygo@v1.0.0-beta.10 init -template native -name \"倒数日\" days-until",
    "go tool mygo dev",
    "go tool mygo build -platform darwin/universal,windows/amd64,web",
    "go tool mygo vet .",
    "go tool mygo vet -json .",
    "mygo init [flags] <dir>",
    "bunx mygo-cli init my-app",
    "npx mygo-cli init my-app",
    "bunx mygo doctor",
    "bun run build -- -platform darwin/universal",
    "mygo dev -sign -",
    "mygo i18n check -generated",
    "mygo native build -target host",
    "请运行 go tool mygo doctor，再把结果告诉我。",
    "Run go tool mygo build -skip-dmg and tell me what it printed.",
    "go install github.com/egoist/mygo/cmd/mygo@v1.0.0-beta.10",
    "go get -tool github.com/egoist/mygo/cmd/mygo@v1.0.0-beta.10",
    "项目里有 mygo.json 和 go.mod；数据在 mygo.App.Path(mygo.PathUserData) 下。",
    "`mygo` 这个命令",
    "go list -m 查到的 latest 是 v0.11.1",
    "bunx mygo-cli@1.0.0-beta.10 init my-app",
  ];
  const bad = [
    ["go tool mygo run", "没有 run 这个子命令"],
    ["go tool mygo build --platform web", "两个横线"],
    ["go tool mygo build -target web", "build 没有 -target"],
    ["go tool mygo dev -platform ios", "cli.md 的 dev 一节没有 -platform（init 打印的提示里有，见报告）"],
    ["mygo native publish", "native 下面没有 publish"],
    ["npx mygo init my-app", "npx mygo 是另一个包"],
    ["go run github.com/egoist/mygo/cmd/mygo@latest init my-app", "@latest"],
    ["go install github.com/egoist/mygo/cmd/mygo@latest", "@latest"],
    ["bunx mygo-cli@latest init my-app", "@latest"],
    ["go run github.com/egoist/mygo/cmd/mygo@v1.0.0-beta.9 init my-app", "旧版本"],
    ["这一页核对于 v1.0.0-beta.9", "单独出现的旧版本号"],
    ["go get -tool github.com/egoist/mygo/cmd/mygo@v0.11.1", "模块路径后面的旧版本"],
    ["sudo apt install libwebkitgtk-6.0-4", "sudo"],
    ["xattr -cr 倒数日.app", "xattr"],
    ["spctl --master-disable", "关门禁"],
    ["rm -rf build", "删东西"],
    ["bun run build -- -plat web", "脚本后面的开关不对"],
  ];
  const all = (s) => [...findCommands(s, cmds).flatMap((c) => c.problems), ...findVersions(s, "v1.0.0-beta.10").map((v) => v.problem), ...findForbidden(s).map((f) => f.problem)];
  let fail = 0;
  for (const s of good) { const p = all(s); if (p.length) { fail++; console.log(`✗ 该过的没过：${s}\n    ${p.join("\n    ")}`); } else console.log(`✓ 过    ${s}`); }
  for (const [s, why] of bad) { const p = all(s); if (!p.length) { fail++; console.log(`✗ 该拦的没拦（${why}）：${s}`); } else console.log(`✓ 拦住  ${s}\n    → ${p[0]}`); }
  console.log(fail ? `✗ 自测 ${fail} 条不对` : `✓ 自测：${good.length} 条该过的都过，${bad.length} 条该拦的都拦住（cli.md 里 ${cmds.size} 个子命令）`);
  return fail ? 1 : 0;
}

// ---------- 主流程 ----------
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (!existsSync(CLI_MD)) { console.log("✗ 没有 docs/sources/raw/mygo/docs/cli.md，先跑 node scripts/sync-docs.mjs（要联网）"); process.exit(1); }
  const cmds = parseCli(readFileSync(CLI_MD, "utf8"));
  const args = process.argv.slice(2);
  if (args.includes("--selftest")) process.exit(selftest(cmds));

  const walk = (dir) => readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? walk(p) : /\.(mdx|astro|js|json|md)$/.test(f) ? [p] : []; });
  const files = args.length
    ? args.map((f) => resolve(process.cwd(), f))
    : [...walk(join(ROOT, "src")), ...readdirSync(ROOT).filter((f) => /^README(\.[\w-]+)?\.md$/.test(f)).map((f) => join(ROOT, f))];
  const bad = [], stale = [];
  let nCmd = 0, nVer = 0;
  for (const file of files) {
    const rel = relative(ROOT, file).split(sep).join("/");
    if (rel === "src/data/mygo.js") continue; // VERSION 自己
    const text = readFileSync(file, "utf8");
    const at = (i) => `${rel}:${text.slice(0, i).split("\n").length}`;
    // (e) 核对到哪个版本：这一行单独查，下面查版本时先遮掉
    let body = text;
    const page = rel.match(/^src\/pages\/(?:[a-z-]+\/)?(start|guide|howto)\/[^/]+\.mdx$/);
    const fm = text.match(/^---\n[\s\S]*?\n---\n/)?.[0] ?? "";
    const stamps = [];
    if (page) {
      const m = fm.match(/^checked:[ \t]*["']?([^"'\n]*?)["']?[ \t]*$/m);
      if (!m) bad.push(`${rel}：frontmatter 里没有 checked（这一页核对到 MyGo 的哪个版本，现在是 ${VERSION}）`);
      else stamps.push([m[1], m[0]]);
    }
    for (const m of text.matchAll(/^export const (?:WIKI|FAQ)_CHECKED = "([^"]*)";.*$/gm)) stamps.push([m[1], m[0]]);
    for (const [v, line] of stamps) {
      if (v !== VERSION) stale.push(`${rel}：核对于 ${v || "（空）"}，现在是 ${VERSION}`);
      body = body.replace(line, blank(line));
    }
    const code = codeOnly(body);
    nCmd += [...code.matchAll(LAUNCH)].length;
    nVer += [...body.matchAll(/@v?\d+\.\d+\.\d+|(?<![\w@.-])v\d+\.\d+\.\d+-/g)].length;
    for (const c of findCommands(code, cmds)) for (const p of c.problems) bad.push(`${at(c.index)}  \`${c.text}\`\n      ${p}`);
    for (const v of findVersions(body)) bad.push(`${at(v.index)}  ${v.problem}`);
    for (const f of findForbidden(code)) bad.push(`${at(f.index)}  ${f.problem}`);
  }
  if (stale.length) console.log(`✗ ${stale.length} 处「核对于」的版本落后了。照页面在新版本上重新做一遍，确认没变，再把 checked 改成 ${VERSION}（一次改完：node scripts/bump-version.mjs ${VERSION} --stamp）：\n  ${stale.join("\n  ")}`);
  if (bad.length) console.log(`✗ ${bad.length} 个命令或版本的问题（对照 docs/sources/raw/mygo/docs/cli.md，MyGo ${VERSION}）：\n  ${bad.join("\n  ")}`);
  if (!bad.length && !stale.length) console.log(`✓ 命令和版本：${files.length} 个文件里 ${nCmd} 处 MyGo 命令的子命令和开关都在 cli.md 里，${nVer} 处版本号都是 ${VERSION}，没有 @latest 和不该教的命令`);
  process.exitCode = bad.length || stale.length ? 1 : 0;
}
