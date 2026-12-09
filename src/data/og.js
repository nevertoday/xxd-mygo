// 分享大图（og:image）：每张卡一条，path 是它在 public/ 下的路径，query 是填进 tools/og.html 的参数。
// 全站两张（中文页用 og.png，其他语言用 og-en.png），每个写好的 Wiki 条目中英文各一张，
// 新手三课、完整教程每一步、每篇 How-to 也是中英文各一张（标题和 nav.js 里那句「做完你能」）。
// copies：截完顺带存一份到仓库里别的地方，width 是存成多宽（按比例缩）。英文那张缩成 1280×640 存成 assets/social.png，给 GitHub 仓库的 Social preview 手动上传。
// tools/build_og.py 照这张表截图（npm run og），scripts/check-site.mjs 照它查卡在不在、是不是最新。
import { WIKI } from "./wiki.js";
import { LESSONS, STEPS, HOWTO_FLAT, t } from "./nav.js";
import { WIKI_EN, WIKI_GROUPS_EN } from "./wiki.en.js";
import { plain } from "../lib/md.js";

/** 截图尺寸：1280×640 的海报，2 倍清晰度 */
export const OG_SIZE = { width: 1280, height: 640, scale: 2 };
export const SITE_OG = { zh: "/og.png", en: "/og-en.png" };
// 另外 8 种语言的 Wiki 条目用英文那张
export const wikiOg = (slug, lang) => `/og${lang === "zh" ? "" : "/en"}/wiki/${slug}.png`;

/** 新手课、完整教程的一步、How-to 自己的卡：section 是 start / guide / howto，slug 是文件名 */
export const pageOg = (section, slug, lang) => `/og${lang === "zh" ? "" : "/en"}/${section}/${slug}.png`;
const pageCard = (section, slug, lang, x, group) => ({ path: pageOg(section, slug, lang), copies: [], query: { kind: "page", lang, title: t(x, "title", lang), one: t(x, "sum", lang), group } });
const PAGE_CARDS = ["zh", "en"].flatMap((lang) => [
  ...LESSONS.map((s) => pageCard("start", s.slug, lang, s, lang === "zh" ? `新手入门 · 第 ${s.n} 课` : `Beginner track · Lesson ${s.n}`)),
  ...STEPS.map((s) => pageCard("guide", s.slug, lang, s, lang === "zh" ? `完整教程 · 第 ${s.n} 步` : `Full guide · Step ${s.n}`)),
  ...HOWTO_FLAT.map((h) => pageCard("howto", h.slug, lang, h, `How-to · ${lang === "zh" ? h.group : h.groupEn}`)),
]);

const wikiCard = (slug, lang, { title, one }, group) => ({ path: wikiOg(slug, lang), copies: [], query: { kind: "wiki", lang, title, one: plain(one), group } });
export const OG_CARDS = [
  { path: SITE_OG.zh, copies: [], query: { lang: "zh" } },
  { path: SITE_OG.en, copies: [{ path: "assets/social.png", width: OG_SIZE.width }], query: { lang: "en" } },
  // 还没写的 Wiki 条目（数据里带 todo）不截：写好、删掉 todo 以后它的卡才进这张表，那时 npm run check 会提醒跑 npm run og
  ...PAGE_CARDS,
  ...WIKI.filter((w) => !w.todo).flatMap((w) => [wikiCard(w.slug, "zh", w, w.group), wikiCard(w.slug, "en", WIKI_EN[w.slug], WIKI_GROUPS_EN[w.group])]),
];
