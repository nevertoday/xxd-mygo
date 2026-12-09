// 换 MyGo 的版本：把 src/ 和 README 里写死的版本号（命令里的 …@v1.0.0-beta.10、mygo-cli@1.0.0-beta.10、单独的 v1.0.0-beta.10）
// 全部换成新的，并改 src/data/mygo.js 的 VERSION 和 COMMIT。docs/ 不动（docs/TRIAL.md 是当时的实测记录，不改写）。
//
//   node scripts/bump-version.mjs v1.0.0-beta.11            换命令里的版本号；每页的「核对于」（checked）不动
//   node scripts/bump-version.mjs v1.0.0-beta.11 --stamp    照新版本把页面重新做过一遍以后：把 checked、WIKI_CHECKED、FAQ_CHECKED 也改成新版本
//   node scripts/bump-version.mjs v1.0.0-beta.11 --dry      只列出会改哪些文件
//
// 先跑 node scripts/sync-docs.mjs --latest，让 docs/sources/raw/mygo 停在新标签上（COMMIT 从那里读，check-commands 对的也是那份 cli.md）。
// 不带 --stamp 换完以后，npm run check 会列出每一页「核对于」还是旧版本：这是故意的，命令换了、还没重新验证的页不该显示成已核对。
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { VERSION as OLD, COMMIT as OLD_COMMIT } from "../src/data/mygo.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const RAW = join(ROOT, "docs/sources/raw/mygo");
const args = process.argv.slice(2);
const NEW = args.find((a) => !a.startsWith("--"));
const STAMP = args.includes("--stamp"), DRY = args.includes("--dry");
if (!NEW || !/^v\d+\.\d+\.\d+(-[0-9A-Za-z.]+)?$/.test(NEW)) {
  console.log(`用法：node scripts/bump-version.mjs <新版本，如 v1.0.0-beta.11> [--stamp] [--dry]\n现在是 ${OLD}`);
  process.exit(1);
}

// 新标签的提交：本地副本正好停在这个标签上才读得到
let commit = null;
try {
  const tag = execFileSync("git", ["-C", RAW, "describe", "--tags", "--exact-match"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  if (tag === NEW) commit = execFileSync("git", ["-C", RAW, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
} catch {}
if (!commit && NEW !== OLD) {
  console.log(`✗ docs/sources/raw/mygo 没停在 ${NEW} 上。先跑：node scripts/sync-docs.mjs --latest（或把 mygo.js 的 VERSION 改成 ${NEW} 后跑 node scripts/sync-docs.mjs）`);
  process.exit(1);
}

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const oldBare = OLD.replace(/^v/, ""), newBare = NEW.replace(/^v/, "");
// 后面不能再跟数字或字母：v1.0.0-beta.1 不会误伤 v1.0.0-beta.10
const reV = new RegExp(`${esc(OLD)}(?![0-9A-Za-z])`, "g");
const reNpm = new RegExp(`(mygo-cli@)${esc(oldBare)}(?![0-9A-Za-z])`, "g");
const reAny = /v\d+\.\d+\.\d+(?:-[0-9A-Za-z]+(?:\.[0-9A-Za-z]+)*)?/;
const isStamp = (line) => /^checked:\s/.test(line) || /^export const (?:WIKI|FAQ)_CHECKED = /.test(line);

const walk = (dir) => readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? walk(p) : /\.(mdx|astro|js|json|md)$/.test(f) ? [p] : []; });
const files = [...walk(join(ROOT, "src")), ...readdirSync(ROOT).filter((f) => /^README(\.[\w-]+)?\.md$/.test(f)).map((f) => join(ROOT, f))];
let nFiles = 0, nCmd = 0, nStamp = 0, kept = 0;
for (const file of files) {
  const rel = relative(ROOT, file);
  const text = readFileSync(file, "utf8");
  let out;
  if (rel === join("src", "data", "mygo.js")) {
    out = text.replace(/(export const VERSION = ")[^"]*(")/, `$1${NEW}$2`);
    if (commit) out = out.replace(/(export const COMMIT = ")[^"]*(")/, `$1${commit}$2`);
  } else {
    out = text.split("\n").map((line) => {
      if (isStamp(line)) {
        // 「核对于」这一行：不管它现在写的是哪个版本，只有带 --stamp 才改成新版本
        const cur = line.match(reAny)?.[0];
        if (!cur || cur === NEW) return line;
        if (!STAMP) { kept++; return line; }
        nStamp++;
        return line.replace(reAny, NEW);
      }
      const next = line.replace(reV, NEW).replace(reNpm, `$1${newBare}`);
      if (next !== line) nCmd++;
      return next;
    }).join("\n");
  }
  if (out !== text) { nFiles++; if (DRY) console.log(`  会改 ${rel}`); else writeFileSync(file, out); }
}
console.log(`${DRY ? "（只是看看，没有写文件）" : "✓"} ${OLD} → ${NEW}：${nFiles} 个文件，${nCmd} 行命令或版本号${STAMP ? `，${nStamp} 处「核对于」` : ""}${commit && commit !== OLD_COMMIT ? `，COMMIT ${commit.slice(0, 9)}` : ""}`);
if (kept) console.log(`  还有 ${kept} 处「核对于」停在旧版本，没动。照 docs/MAINTAINING.md「同步」把页面在 ${NEW} 上重新做一遍，再跑：node scripts/bump-version.mjs ${NEW} --stamp`);
if (!DRY) console.log("  接着：node scripts/l10n.mjs export && npm run build && npm run check");
