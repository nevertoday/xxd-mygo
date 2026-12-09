import { existsSync } from "node:fs";
import { join } from "node:path";
import { load, overlay, L10N_LANGS } from "../l10n/load.js";
// 站点结构的唯一来源：左侧导航、首页路线图、上一步 / 下一步、How-to 目录、搜索都从这里读。
// ready: false 的页面还没写，导航里显示「编写中」，不给链接。
// 中文在根路径，英文在 /en/ 下（同样的 slug）。英文文字放在各条目的 en: {} 里，用 t(x, key, lang) 取。
// 另外 8 种语言的文字在 src/l10n/<语言>/nav.json，加载时叠到各条目的 <语言>: {} 上（见文件末尾）。

const BASE = (import.meta.env?.BASE_URL || "/").replace(/\/$/, "");
/**
 * 网站的语言。zh、en 是全站。另外 8 种语言 full: true 才是全站（导航、搜索、链接都指向 /<语言>/…）；
 * 没有 full 的只有首页和新手入门三课，别的页面链到英文版，构建后 scripts/l10n-dist.mjs 把它们已有的其他页面删掉。
 * 预览一种还没打开的语言：L10N_FULL=ja npm run build（逗号分隔几种），不用改这里。
 */
export const LANGS = [
  { code: "en", name: "English", html: "en", full: true },
  { code: "zh", name: "中文", html: "zh-CN", full: true },
];
const PREVIEW = (globalThis.process?.env?.L10N_FULL || "").split(",").map((x) => x.trim()).filter(Boolean);
const FULL = new Set([...LANGS.filter((l) => l.full).map((l) => l.code), ...PREVIEW]);
export const langInfo = (lang) => LANGS.find((l) => l.code === lang) ?? LANGS[0];
const PREFIXED = LANGS.filter((l) => l.code !== "zh").map((l) => l.code);
const PREFIX_RE = new RegExp(`^/(${PREFIXED.join("|")})(?=/|$)`);
/** 当前页面的语言：看路径前缀（/en/、/ja/……），没有前缀是中文 */
export const langOf = (pathname = "") => pathname.slice(BASE.length).match(PREFIX_RE)?.[1] ?? "zh";
/** 去掉子路径和语言前缀以后的站内路径：/en/guide/1-setup/ → /guide/1-setup/ */
export const stripLang = (pathname = "") => (pathname.slice(BASE.length) || "/").replace(PREFIX_RE, "") || "/";
/** 这种语言是不是全站（zh、en 是；另外 8 种看 LANGS 里的 full 和 L10N_FULL） */
export const isFull = (lang) => FULL.has(lang);
/** 只在全站语言里存在的页面（完整教程、How-to、Wiki、常见问题）：非全站语言链到英文版 */
export const fullLang = (lang) => (isFull(lang) ? lang : "en");
/** 站内链接：部署在子路径时自动加前缀；非中文加 /<语言> */
export const link = (path, lang = "zh") => `${BASE}${lang === "zh" ? "" : "/" + lang}${path}`;
/**
 * 这种语言有没有这一页（path 不带语言前缀，如 /guide/1-setup/）。中文、英文全都有；首页和新手入门每种语言都有；
 * 全站语言里，完整教程和 How-to 要 src/pages/<语言>/ 下有那篇 MDX（还没翻的那篇链到英文版），其余页面由数据生成，都有。
 */
export const hasPage = (lang, path) => {
  if (lang === "zh" || lang === "en") return true;
  if (path === "/" || path.startsWith("/start/")) return true;
  if (!isFull(lang) || /^\/404\/?$/.test(path)) return false;
  const m = path.match(/^\/(guide|howto)\/([^/]+)\/$/);
  return m ? existsSync(join(process.cwd(), "src/pages", lang, m[1], `${m[2]}.mdx`)) : true;
};
/** 链到一页：这种语言有这一页就用它，没有就用英文版 */
export const pageLang = (path, lang) => (hasPage(lang, path) ? lang : "en");
export const href = (path, lang = "zh") => link(path, pageLang(path, lang));
/** 同一页在另一种语言里的地址：那种语言没有这一页，就去它的首页 */
export const langHref = (pathname, target) => {
  const rel = stripLang(pathname);
  if (/\/404\/?$/.test(rel)) return link("/", target);
  return hasPage(target, rel) ? link(rel, target) : link("/", target);
};
/** 取某个对象在当前语言下的字段：先找 x[lang][key]，再找 x.en[key]（非中文的兜底），最后是中文 */
export const t = (x, key, lang) => {
  if (lang === "zh") return x[key];
  return x[lang]?.[key] ?? x.en?.[key] ?? x[key];
};

/** 这个教程站自己的仓库（反馈、源码） */
export const REPO = "https://github.com/nevertoday/xxd-mygo";
/** MyGo 的官方文档（英文、中文各一套）和仓库：地址和版本都在 mygo.js，这里只是转出去给外壳用 */
export { MYGO_DOCS, MYGO_REPO, docsFor, VERSION } from "./mygo.js";

// 新手入门：给会和 AI 聊天、没写过 Go（多半也没写过代码）的人。三课做同一个练手应用「倒数日」，一条路走到底。
// 每条的 sum 写的是「做完这一页，读者能做到什么」，写这一页的人要兑现它。
export const LESSONS = [
  { n: 1, slug: "1-first-window", title: "让智能体开出第一个窗口", minutes: "30 分钟，不含装 Go 和智能体", sum: "做完你能：把一句话交给智能体，让它用 MyGo 建好一个项目、跑通自带的测试，再自己用一条命令开出第一个窗口", en: { title: "Have an agent open your first window", minutes: "30 minutes, not counting installing Go and an agent", sum: "After this you can hand an agent one request and have it create a MyGo project and pass the test that comes with it, then open the first window yourself with one command" } },
  { n: 2, slug: "2-make-it-yours", title: "把它改成你的倒数日", minutes: "30 分钟", sum: "做完你能：用几句平常话让智能体把模板改成倒数日（写一件事、选一天、看还剩几天），并让它用测试证明改对了", en: { title: "Turn it into your countdown app", minutes: "30 minutes", sum: "After this you can use a few plain sentences to have the agent turn the template into Days Until (name a thing, pick a date, see the days left) and prove with a test that it works" } },
  { n: 3, slug: "3-package-and-share", title: "打包，再想清楚怎么发给别人", minutes: "20 分钟", sum: "做完你能：打出一个双击就能开的应用，并说得清它为什么在你自己的 Mac 上能开、发给别人会被拦，以及有哪几条正路", en: { title: "Package it, then decide how to share it", minutes: "20 minutes", sum: "After this you can build an app that opens with a double-click, and explain why it runs on your own Mac, why it gets blocked on someone else's, and which routes work" } },
];
export const lessonHref = (s, lang = "zh") => link(`/start/${s.slug}/`, lang);

export const STEPS = [
  { n: 0, slug: "0-what", title: "MyGo 是什么，适不适合你", minutes: "读 5 分钟", ready: true, sum: "读完你能判断 MyGo 适不适合你想做的那个小工具，也清楚官方文档管什么、本站管什么", en: { title: "What MyGo is, and whether it fits you", minutes: "5-minute read", sum: "After this you can tell whether MyGo fits the small tool you have in mind, and what the official docs cover versus what this site covers" } },
  { n: 1, slug: "1-setup", title: "装好三样东西：Go、智能体、MyGo", minutes: "20 分钟", ready: true, sum: "做完你的电脑上有 Go 和一个能用的智能体，并且让 MyGo 的 doctor 检查过，知道哪些提示可以不管", en: { title: "Set up three things: Go, an agent, MyGo", minutes: "20 minutes", sum: "After this your computer has Go and a working agent, MyGo's doctor has checked the machine, and you know which of its notes you can ignore" } },
  { n: 2, slug: "2-two-kinds", title: "两种窗口：网页，还是原生界面", minutes: "读 10 分钟", ready: true, sum: "读完你能说出网页窗口和原生界面差在哪，并为自己的小工具挑一种", en: { title: "Two kinds of window: a web page or native UI", minutes: "10-minute read", sum: "After this you can say how a web-page window differs from native UI and pick one for your own tool" } },
  { n: 3, slug: "3-talk", title: "怎么跟智能体说清楚你要什么", minutes: "15 分钟", ready: true, sum: "读完你能把一个想法说成智能体做得出来的要求：要什么、做成什么样算好、哪些先别碰", en: { title: "How to tell the agent what you want", minutes: "15 minutes", sum: "After this you can turn an idea into a request an agent can deliver: what you want, what counts as done, and what to leave alone for now" } },
  { n: 4, slug: "4-check", title: "让它自己检查：测试、vet 和出图", minutes: "15 分钟", ready: true, sum: "读完你会让智能体每次改完都跑测试和 vet（MyGo 自带的一道检查），再交一张界面的图给你看；你不用读代码，也知道它做没做对", en: { title: "Make it check itself: tests, vet and pictures", minutes: "15 minutes", sum: "After this you can have the agent run the tests and vet (a check that comes with MyGo) after every change and hand you a picture of the interface, so you know whether it's right without reading code" } },
  { n: 5, slug: "5-desktop", title: "桌面应用能要什么：菜单、托盘、对话框、通知", minutes: "读 10 分钟", ready: true, sum: "读完你知道菜单、托盘、对话框、通知各是什么，能判断自己的小工具要不要，并说得出口让智能体加上", en: { title: "What a desktop app can have: menus, tray, dialogs, notifications", minutes: "10-minute read", sum: "After this you know what menus, a tray icon, dialogs and notifications are, can decide whether your tool needs them, and can ask the agent for them" } },
  { n: 6, slug: "6-ship", title: "打包、签名和分发", minutes: "读 15 分钟", ready: true, sum: "读完你分得清打包、签名、公证三件事，知道把应用交到别人手里有哪几条路、各要准备什么", en: { title: "Packaging, signing and distribution", minutes: "15-minute read", sum: "After this you can tell packaging, signing and notarization apart, and you know the routes for getting an app into someone else's hands and what each one needs" } },
  { n: 7, slug: "7-keep-up", title: "beta 期间怎么跟版本", minutes: "读 10 分钟", ready: true, sum: "读完你知道怎么看自己的项目用的是哪个版本、什么时候值得升级、升级以后怎么确认没坏", en: { title: "Keeping up with versions during the beta", minutes: "10-minute read", sum: "After this you know how to see which version your project uses, when an upgrade is worth it, and how to confirm nothing broke afterwards" } },
];
export const stepHref = (s, lang = "zh") => href(`/guide/${s.slug}/`, lang);

// How-to：一篇只讲一件事。step 是它属于完整教程的哪一步；sum 是做完能做到什么。
// 每组的 id 只用来对上其他语言的翻译（src/l10n/<语言>/nav.json 的 howtoGroups）
export const HOWTO = [
  { id: "install", group: "安装和升级", en: { group: "Install and upgrade" }, items: [
    { slug: "install-go", step: 1, title: "装 Go，并确认装对了", sum: "做完你在终端里问 Go 的版本，它答得出来，而且版本够 MyGo 用", en: { title: "Install Go and confirm it works", sum: "After this, asking Go for its version in the terminal gets an answer, and the version is new enough for MyGo" } },
    { slug: "latest-trap", step: 1, title: "为什么 @latest 装到的是旧版", sum: "读完你明白命令里为什么要写明版本号，也看得出自己是不是装到了旧版", en: { title: "Why @latest installs an old version", sum: "After this you understand why the commands spell out a version, and you can tell whether you ended up on an old one" } },
    { slug: "upgrade", step: 7, title: "升级 MyGo", sum: "做完你的项目用上了新版 MyGo，自带的智能体技能也跟着更新，并且用测试确认过没坏", en: { title: "Upgrade MyGo", sum: "After this your project runs on a newer MyGo, the bundled agent skills are refreshed, and the tests confirm nothing broke" } },
  ]},
  { id: "agent", group: "跟智能体配合", en: { group: "Working with the agent" }, items: [
    { slug: "first-prompt", step: 3, title: "第一句话怎么说", sum: "做完你手里有一段可以直接交给智能体的开场白，它会照着建好项目并自己验证一遍", en: { title: "How to word the first prompt", sum: "After this you have an opening request you can hand straight to an agent, and it will create the project and verify it by itself" } },
    { slug: "agent-skills", step: 3, title: "让智能体读 MyGo 自带的技能", sum: "做完你的智能体在动手之前，会先读项目里 MyGo 自带的那份技能说明", en: { title: "Have your agent read MyGo's bundled skills", sum: "After this your agent reads the skill notes MyGo ships in the project before it starts changing things" } },
    { slug: "build-error", step: 4, title: "编译报错了怎么办", sum: "做完你知道报错时该把哪几行交给智能体，以及怎么确认它是真的修好了", en: { title: "What to do when the build fails", sum: "After this you know which lines of an error to hand to the agent and how to confirm the fix is real" } },
    { slug: "window-picture", step: 4, title: "不开窗口也能看到界面", sum: "做完你能让智能体交出一张界面的图，不开窗口就看到它做成了什么样", en: { title: "See the interface without opening a window", sum: "After this you can have the agent hand you a picture of the interface, so you see what it built without opening a window" } },
  ]},
  { id: "app", group: "让应用更像样", en: { group: "Making it a real app" }, items: [
    { slug: "save-data", step: 5, title: "让应用记住东西", sum: "做完你的应用关掉再打开，上次填的东西还在，你也知道它存在电脑的哪里", en: { title: "Make the app remember things", sum: "After this your app still has what you entered when you reopen it, and you know where on the computer it keeps that" } },
    { slug: "name-icon", step: 6, title: "改名字、图标和版本号", sum: "做完你的应用有自己的名字、图标和版本号，打包出来的文件名也跟着变了", en: { title: "Change the name, icon and version", sum: "After this your app has its own name, icon and version number, and the packaged files are named to match" } },
  ]},
  { id: "ship", group: "打包和分发", en: { group: "Packaging and sharing" }, items: [
    { slug: "share-mac", step: 6, title: "发给另一台 Mac：为什么会被拦", sum: "读完你明白应用到了另一台 Mac 上为什么打不开，以及不用削弱系统安全的几条正路", en: { title: "Sending it to another Mac: why it gets blocked", sum: "After this you understand why the app won't open on another Mac, and the proper routes that don't involve weakening the system's security" } },
    { slug: "windows-build", step: 6, title: "在 Mac 上打出 Windows 版", sum: "做完你在 Mac 上得到一个 Windows 用的 .exe，并知道它还缺什么、哪些地方本站没验证过", en: { title: "Build the Windows version on a Mac", sum: "After this you have a Windows .exe built on your Mac, and you know what it still lacks and what this site hasn't verified" } },
    { slug: "web-build", step: 6, title: "打成网页版", sum: "做完你得到一个可以放到任何静态网站上的文件夹，用浏览器就能打开你的应用", en: { title: "Build a version that runs in a browser", sum: "After this you have a folder you can put on any static host, and your app opens in a browser" } },
  ]},
];
export const howtoHref = (slug, lang = "zh") => href(`/howto/${slug}/`, lang);

export const wikiHref = (slug, lang = "zh") => href(`/wiki/${slug}/`, lang);

// 正文里虚线标出的术语：悬停看一句话解释（Term 组件）。wiki: 对应的 Wiki 条目（src/data/wiki.js 的 slug），没有条目的可以不写。
// 依据 MyGo 官方文档（docs/sources/raw/mygo/docs，标签见 mygo.js）和 docs/TRIAL.md。tip 一句话说清楚，像朋友顺口解释。
// 键是本站正文里用的中文说法，英文页也用中文键：<Term k="原生界面" />，英文名在 en.label。
export const GLOSSARY = {
  智能体: { tip: "Claude Code、Codex 这类能自己读文件、改文件、运行命令的 AI 帮手。命令是在你的电脑上跑的，所以它提议做什么，先看一眼再同意。", wiki: "agent", en: { label: "agent", tip: "An AI helper such as Claude Code or Codex that reads files, edits them and runs commands by itself. The commands run on your computer, so read what it proposes before you approve." } },
  Go: { tip: "一种编程语言，也是把代码编译成应用的那套工具。MyGo 的应用用它写、用它编译：你要装它，但不用学它。", wiki: "go", en: { label: "Go", tip: "A programming language, and the toolchain that compiles code into an app. MyGo apps are written in it and built with it: you install it, but you don't have to learn it." } },
  模块: { tip: "Go 里一个项目的单位：一个文件夹加一份叫 go.mod 的清单，上面记着项目的名字和它用到的每样东西各是哪个版本。", wiki: "module", en: { label: "module", tip: "Go's unit for one project: a folder plus a list called go.mod that records the project's name and the exact version of everything it uses." } },
  原生界面: { tip: "MyGo 自己在显卡上画出来的界面，只用 Go 写：没有 HTML、没有 JavaScript，也不用 webview。", wiki: "native-ui", en: { label: "native UI", tip: "An interface MyGo draws itself on the GPU, written in Go alone: no HTML, no JavaScript and no webview." } },
  webview: { tip: "系统自带的、在应用窗口里显示网页的部件：macOS 上是 WKWebView，Windows 上是 WebView2，Linux 上是 WebKitGTK。", wiki: "webview", en: { label: "webview", tip: "The part of the operating system that shows a web page inside an app's window: WKWebView on macOS, WebView2 on Windows, WebKitGTK on Linux." } },
  信号: { tip: "原生界面里装着一个会变的值的小盒子。值一变，界面上显示它的地方自己跟着变。", wiki: "signal", en: { label: "signal", tip: "A small box in native UI that holds a value that changes. When the value changes, the parts of the interface that show it update by themselves." } },
  热重载: { tip: "开发时让应用开着：代码一存盘，MyGo 就重新构建并重启它；新的编译不过，旧的那个继续开着。", wiki: "live-reload", en: { label: "live reload", tip: "Keeping the app open while you develop: when the code is saved, MyGo rebuilds and restarts it, and if the new build fails to compile, the previous one keeps running." } },
  打包: { tip: "把项目变成别人能装的东西：macOS 上是一个 .app 和一个 .dmg，Windows 上是一个 .exe 和一个安装包。", wiki: "build", en: { label: "packaging", tip: "Turning the project into something people can install: an .app and a .dmg on macOS, an .exe and an installer on Windows." } },
  签名: { tip: "给应用盖上「这是谁做的」的章，系统靠它决定放不放行。MyGo 默认用临时签名：官方文档说这样的应用在打包它的那台 Mac 上能运行，到了别的 Mac 上会被门禁拦住。", wiki: "code-signing", en: { label: "code signing", tip: "Stamping an app with who made it, which the system uses to decide whether to let it run. MyGo signs ad hoc by default: its docs say such an app runs on the Mac that built it, and Gatekeeper blocks it on others." } },
  公证: { tip: "把签好名的应用提交给 Apple 检查。要发给别的 Mac 用，除了 Developer ID 签名，还要过这一步。", wiki: "notarization", en: { label: "notarization", tip: "Submitting a signed app to Apple to be checked. To ship to other Macs, an app needs this on top of a Developer ID signature." } },
  门禁: { tip: "macOS 的一道安全检查，英文叫 Gatekeeper，查的是下载来的、别人发来的软件。只有临时签名的应用，发到别人的 Mac 上会被它拦住。", wiki: "gatekeeper", en: { label: "Gatekeeper", tip: "A security check built into macOS for software that was downloaded or sent to you. An app with only an ad hoc signature gets blocked by it when sent to someone else's Mac." } },
  终端: { tip: "打字下命令的窗口。智能体就是在终端里运行的，本站出现的命令也都在这里跑。", en: { label: "terminal", tip: "The window where you type commands. Agents run in a terminal, and every command on this site runs there too." } },
  测试: { tip: "一段替你检查应用的代码，由智能体来写。运行它，就知道「点了添加，列表里是不是多了一行」这类事还对不对。", wiki: "tester", en: { label: "test", tip: "A piece of code that checks the app for you, written by the agent. Running it tells you whether things like \"clicking add puts a new row in the list\" still hold." } },
  编译: { tip: "把人能读的代码翻译成电脑能直接运行的程序。这一步由 Go 来做，代码里写错的地方常常在这一步就报出来。", wiki: "go", en: { label: "compile", tip: "Translating code people can read into a program the computer can run directly. Go does this step, and mistakes in the code often show up right here." } },
  beta: { tip: "正式版之前的测试版。MyGo 的 1.0 还在 beta，发版很勤，命令和接口都可能变，所以本站每页都写着核对到哪个版本。", wiki: "beta-version", en: { label: "beta", tip: "A test release before the final one. MyGo 1.0 is still in beta and ships often, so commands and APIs may change. That's why every page here says which version it was checked on." } },
};

// 另外 8 种语言：src/l10n/<语言>/nav.json 的文字叠到各条目的 <语言>: {} 上（缺的键用英文），t(x, key, lang) 就能取到。
// 结构见 src/l10n/en/nav.json（scripts/l10n.mjs export 从上面的 en: {} 生成）。
for (const code of L10N_LANGS) {
  const n = load(code, "nav");
  if (!n) continue;
  for (const s of LESSONS) s[code] = overlay(s.en, n.lessons?.[s.slug]);
  for (const s of STEPS) s[code] = overlay(s.en, n.steps?.[s.slug]);
  HOWTO.forEach((g) => {
    g[code] = overlay(g.en, { group: n.howtoGroups?.[g.id] });
    for (const it of g.items) it[code] = overlay(it.en, n.howto?.[it.slug]);
  });
  for (const [k, g] of Object.entries(GLOSSARY)) g[code] = overlay(g.en, n.glossary?.[k]);
}
/** How-to 拉平成一列；grp 是所在的组（组名用 t(h.grp, "group", lang) 取） */
export const HOWTO_FLAT = HOWTO.flatMap((g) => g.items.map((i) => ({ ...i, group: g.group, groupEn: g.en.group, grp: g })));
/** 翻译模板（src/l10n/en/nav.json）：新手三课、完整教程每一步、How-to 的组名和每篇的标题与一句话、术语的名字和一句话解释 */
export const navTemplate = () => ({
  lessons: Object.fromEntries(LESSONS.map((s) => [s.slug, s.en])),
  steps: Object.fromEntries(STEPS.map((s) => [s.slug, s.en])),
  howtoGroups: Object.fromEntries(HOWTO.map((g) => [g.id, g.en.group])),
  howto: Object.fromEntries(HOWTO_FLAT.map((h) => [h.slug, h.en])),
  glossary: Object.fromEntries(Object.entries(GLOSSARY).map(([k, g]) => [k, g.en])),
});
/** 术语在某种语言里的名字和一句话解释（中文的名字就是键） */
export const termOf = (k, lang) => {
  const g = GLOSSARY[k];
  return lang === "zh" ? { label: k, tip: g.tip } : { label: t(g, "label", lang), tip: t(g, "tip", lang) };
};
