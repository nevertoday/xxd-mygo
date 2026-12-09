// 查要复制的话里的「空」（<Copy code> 里的 [[…]]，见 src/components/Copy.astro）：
//   括号成对、里面有字、不嵌套；中文页和 /en/ 页同一个 id 的空个数一样。
//   node scripts/check-slots.mjs
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : e.name.endsWith(".mdx") ? [join(dir, e.name)] : []));
const copies = (file) => {
  const out = new Map();
  for (const m of readFileSync(file, "utf8").matchAll(/<Copy\b[^>]*?\bid="([^"]+)"[^>]*?\bcode=(?:"([^"]*)"|\{"((?:[^"\\]|\\.)*)"\}|\{`([\s\S]*?)`\})/g)) out.set(m[1], m[2] ?? m[3] ?? m[4] ?? "");
  return out;
};
const bad = [];
let pages = 0, slots = 0;
for (const zh of walk("src/pages").filter((f) => !/^src\/pages\/en\//.test(f))) {
  const en = zh.replace("src/pages/", "src/pages/en/");
  const a = copies(zh), b = existsSync(en) ? copies(en) : new Map();
  for (const [file, map] of [[zh, a], [en, b]]) for (const [id, code] of map) {
    const rest = code.replace(/\[\[[^\[\]]+\]\]/g, "");
    if (/\[\[|\]\]/.test(rest)) bad.push(`${file}：Copy#${id} 的 [[ ]] 不成对、是空的，或者套了一层`);
  }
  const n = (code) => (code.match(/\[\[[^\[\]]+\]\]/g) ?? []).length;
  for (const [id, code] of a) {
    if (n(code)) { pages++; slots += n(code); }
    if (b.has(id) && n(b.get(id)) !== n(code)) bad.push(`${en}：Copy#${id} 有 ${n(b.get(id))} 个空，中文页是 ${n(code)} 个`);
  }
}
if (bad.length) { console.error(bad.join("\n")); process.exit(1); }
console.log(`✓ 可以改的空：${pages} 段话里 ${slots} 个，中英文个数一致`);
