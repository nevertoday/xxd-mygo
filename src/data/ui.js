// 界面文字：外壳、首页、各页面框架和组件里的固定文字，按语言一份。
// zh、en 写在这里（英文是另外 8 种语言的模板，`node scripts/l10n.mjs export` 把它写成 src/l10n/en/ui.json）；
// 另外 8 种语言在 src/l10n/<语言>/ui.json，结构和 en 一样，缺的键显示英文。
// {名字} 是占位，由 fmt() 换成值，翻译时原样保留。链接、网址、命令不放这里。
// 改了中文，同一次提交里把英文也改了，再跑一次 export。
import { isFull } from "./nav.js";
import { load, overlay, L10N_LANGS } from "../l10n/load.js";

const zh = {
  site: {
    brand: "MyGo 新手教程（非官方）", desc: "MyGo 的非官方新手教程：不会 Go，也能做出桌面应用。你出主意，让 Claude Code、Codex 这类 AI 智能体用 MyGo 来写；从装好 Go、说出第一句话，到打包出一个能双击打开的应用，说人话。",
    skip: "跳到正文", menu: "打开目录", search: "搜索教程", searchPh: "搜课程、步骤、How-to、名词、问题……", searchEmpty: "没找到，换个词试试", look: "外观", lang: "语言",
    repo: "本教程的 GitHub 仓库", repoMore: "更多：MyGo 官方文档和仓库", repoDefault: "默认",
    repos: [["本教程", "教程的源码，有问题在这里提"], ["MyGo 官方文档", "命令和接口以这里为准"], ["MyGo 仓库", "源码、发布记录"]],
    navLabel: "网站目录", start: "开始", home: "首页", lessons: "新手入门：三课", main: "完整教程：想弄明白的人看", pending: "编写中", ref: "查资料", howto: "How-to：具体怎么做",
    wiki: "Wiki：这是什么", faq: "常见问题", toc: "本页", tocLabel: "本页目录", hintMain: "完整教程", hintLesson: "新手入门", hintFaq: "常见问题", section: "小节",
    docsLink: "MyGo 官方文档", sourceLink: "egoist/mygo",
    foot: "本站是 MyGo 的非官方新手教程，和 MyGo 的作者没有关系，不代表官方。MyGo 是开源软件（MIT 许可），仓库在 {source}，命令和接口以 {docs} 为准。MyGo 还在 beta，本站核对到 {version}。教程源码和问题反馈在 {github}。",
    appearance: { cornersDesc: "关掉就是直角" },
    // 每页标题下面的小标签：这一页的命令和步骤核对到 MyGo 的哪个版本（页面 frontmatter 的 checked）
    checked: "核对于 MyGo {v}", checkedTip: "MyGo 还在 beta，命令可能已经变了；对不上的时候以官方文档为准",
  },
  home: {
    h1: "不会 Go，也能做出应用",
    lead: ["你有一个想了很久的小工具：倒数日、打卡表、分账器。你不会写代码，但你会跟 AI 说话。", "把想法说给 AI 智能体听，让它用 MyGo 写成一个能双击打开的桌面应用", "，你来看、来试、来决定要不要。MyGo 是一个用 Go 语言做桌面应用的开源框架，智能体是 Claude Code、Codex 这类能自己动手的 AI。从装好 Go，到说出第一句话，到打包，这个网站一步一步带着走。"],
    cta: "新手从第 1 课开始", ctaHowto: "已经开工了？看 How-to",
    ctaNote: "三课做的是同一个练手应用「倒数日」：写一件事、选一天，看还剩几天。第 1 课让智能体开出第一个窗口，第 2 课把它改成你的倒数日，第 3 课打包。Go 代码全由智能体来写，你不用写。本站是非官方教程，和 MyGo 的作者没有关系；命令和接口以官方文档为准。",
    shotAlt: "练手应用「倒数日」的窗口：上面一行输入框、日期和添加按钮，下面是按日期排好的几件事，各写着还有几天",
    shotCap: "三课做完，你手里就是这样一个应用。图是应用自己的测试画出来的，怎么让智能体交这样一张图，完整教程第 4 步会讲。",
    painH: "你是不是也这样",
    PAIN: [
      "想要一个只给自己用的小工具，找了一圈，现成的不是太重，就是差那么一点。",
      "让 AI 写过一段代码，它给了你一屏字，可你不知道该存成什么文件、怎么让它跑起来。",
      "听说做桌面应用要学一门语言、装一大堆东西，还没开始就不想动了。",
      "AI 说「做好了」。你打不开，或者打开了不对，又说不清哪里不对。",
      "好不容易做出一个，发给朋友，对方的电脑不让打开。你不知道为什么，也不知道还有哪几条路可走。",
      "照着网上一篇教程敲命令，结果装到的版本和教程里的对不上。",
    ],
    lessonsH: "新手只要三课",
    lessonsP: "按顺序看。第 1 课之前要先装好 Go 和一个智能体，这一步另算时间；之后一课二三十分钟。学完这三课，你就能把一个想法交给智能体、看着它变成一个打得开的应用；网站上别的内容，遇到了再查。",
    lessonsLabel: "新手入门：共 3 课", lessonDone: "做完了", lessonsAllDone: "三课都做完了。你已经能把一个想法交给智能体，看着它变成一个打得开的应用。接下来想做什么，再查什么。",
    tracksH: "三课以后看这里",
    tracksP: "做完倒数日，你多半已经在想自己的那个小工具了。完整教程按顺序分成 8 步，大致是三条路，挑你眼下用得上的那条看。",
    TRACKS: [
      ["先弄清楚手里有什么", "MyGo 是什么、适合做什么，电脑上要装哪三样，窗口里放网页还是原生界面。弄懂这三件事，后面智能体说的话你大半听得懂。"],
      ["把话说清楚，让它自己检查", "一个想法怎么说成智能体做得出来的要求；做完以后让它跑测试、跑 vet（MyGo 自带的一道检查）、交一张界面的图，你不读代码也知道对不对。"],
      ["让它像个应用，再交到别人手里", "菜单、托盘、对话框、通知要不要；打包、签名、公证是怎么回事；MyGo 还在 beta，版本怎么跟。"],
    ],
    tracksLabel: "完整教程里对应的步骤",
    stepLink: "第 {n} 步：{title}",
    pending: "编写中",
    fitH: "适不适合你", yesH: "适合", noH: "先不用",
    YES: [
      "你想做一个给自己或身边几个人用的桌面小工具",
      "你已经在用（或者愿意装一个）Claude Code、Codex 这类能自己改文件、运行命令的 AI 智能体，订阅是你自己的",
      "你不打算学 Go，但愿意看一眼智能体要运行什么命令，再点同意",
      "你用的是 Mac：本站的步骤都是在 Mac 上实测的，Windows 和 Linux 上的没有验证过",
    ],
    NO: [
      "你会 Go，想查某个接口怎么用：直接看官方文档，那里是给你写的",
      "你要做的是给很多陌生人下载的正式产品：签名、公证、自动更新这些，本站只讲到是什么，照着做要看官方文档",
      "你只想在网页里和 AI 聊天，不想让它在你的电脑上运行命令：这条路走不通",
    ],
    officialH: "官方资料在哪",
    officialP: ["本站只带新手走通第一条路。MyGo 的每个接口、每条命令，都以官方为准：", "官方文档（中文）", "官方文档（英文）", "MyGo 的仓库"],
  },
  lesson: { eyebrow: "新手入门 · 第 {n} 课，共 {total} 课", prog: "进度：第 {n} 课，共 {total} 课", nav: "上一课和下一课", prev: "上一课", next: "下一课", title: "第 {n} 课：{title}", tldr: "一句话" },
  guide: { head: "第 {n} 步：{title}", eyebrow: "完整教程 · 第 {n} 步，共 {last} 步", prog: "进度：第 {n} 步，共 {last} 步", need: "要准备：", nav: "上一步和下一步", prev: "上一步", next: "下一步", pending: "下一步（编写中）", tldr: "一句话" },
  howto: { tldr: "一句话", for: "适用：", step: "完整教程第 {n} 步：", related: "同类文章", more: "「{group}」的其他文章" },
  howtoIndex: { h: "How-to：具体怎么做", p: "一篇只讲一件事。找到和你遇到的情况一样的那篇，照着做就行。" },
  faq: { h: "常见问题", p: ["第一次让智能体用 MyGo 做应用时最常冒出来的问题。没找到你的？到 ", " 提一个，或者按 ", " 搜索全站。"], pending: "这一组还在整理。" },
  notFound: { h: "找不到这个页面", p: ["链接可能写错了，或者页面换了地址。可以按 ", " 搜索，或者从这里重新开始："], home: "首页", step0: "新手入门：第 1 课", howto: "How-to", faq: "常见问题" },
  wikiIndex: { h: "Wiki：这是什么", p1: "教程里出现的每个词，用大白话讲清楚。每篇第一句就是答案，想多了解再往下看。", p2: "不想看完整文章的话：教程正文里带虚线的词，鼠标停在上面就能看到一句话解释，点一下进到这里。" },
  wikiEntry: { like: "打个比方", here: "在 MyGo 里", list: "清单", head: ["名字", "说人话"], myths: "常见误区", try: "动手操作：", step: "完整教程第 {n} 步：", see: "相关条目：", sep: "、", pending: "这一条正在编写。" },
  callout: { ok: "你应该看到", warn: "注意", no: "别这样做", tip: "小提示" },
  checkpoint: { title: "做到这里，检查一下", done: "都勾上了，这一页做完了。" },
  quiz: { title: "猜一猜", right: "答对了。", wrong: "再想想，换一个试试。" },
  // titleSlots：这段话里有可以改的空时用的标题；slot：读屏软件念到一个空时说的话
  copy: { title: "复制下面这段", copy: "复制", titleSlots: "带虚线的地方可以先改成你自己的，再复制", slot: "可以改成你自己的话" },
  // 学习进度（只记在读者自己的浏览器里）：侧栏和首页的「做完了」、首页按钮「接着上次」、清掉记录
  progress: { done: "做完了", resume: "接着上次：{title}", next: "接着做：{title}", reset: "清掉我的学习记录", resetSure: "再点一次，确认清掉", resetDone: "记录已经清掉。" },
  // 每页末尾：卡住时复制给智能体的一段话。{title} 页面标题，{url} 页面地址，{tldr} 这一页开头的那句概括
  askAgent: {
    summary: "卡住了？让你的智能体帮你查",
    lead: "在项目文件夹里打开你的智能体，把下面这段话贴给它。它会先看你做到了哪一步，再告诉你接下来怎么办。",
    title: "贴给智能体",
    // 这一页有检查点时，它的每一条会接在这句后面（Site.astro 的脚本加的），智能体不用打开网页也知道做完是什么样
    checks: "做完这一页，下面每一条都应该成立：",
    prompt: "我在照着一篇 MyGo 教程做，卡住了。我不会写 Go，请用大白话跟我说。教程是《{title}》：{url}（打不开这个地址也没关系，按下面的信息判断）\n这一页要做成的事：{tldr}\n先不要改任何文件，也先不要运行会改东西的命令。请看一下我现在的项目，然后告诉我：我已经做到了哪一步，哪里和教程说的不一样，接下来该做什么。判断不了的地方直接问我。",
  },
  cmd: { done: "已复制命令", label: "复制命令：{c}" },
  reply: { title: "示意：智能体大概会这样回" },
  tabs: { label: "选择" },
  shot: { stamp: "图生成于 {date}，界面以实际为准。" },
  annot: { stamp: "图生成于 {date}，界面以实际为准。" },
  feedback: { lead: "这一页有没看懂、或者照做不成的地方？", gh: "到 GitHub 提出来", faq: ["，也可以先翻翻", "常见问题", "。"] },
  contact: {
    h: "提问和讨论",
    p: "卡在哪一步、哪里没写清楚，或者想分享你让智能体做出来的小工具，都欢迎到 GitHub 上提出来。问得多的，我会补进教程。MyGo 本身的问题（它的缺陷、想要的功能），请到 MyGo 自己的仓库提。",
    faq: ["问之前可以先看看", "常见问题", "，很多答案已经在那里了。"],
    btn: "到 GitHub 提问或讨论",
    x: "作者在 X 上",
    privacy: "发截图或终端里的文字之前，先把密钥、令牌、账号邮箱、路径里的用户名和不想公开的内容去掉。",
  },
};

const en = {
  site: {
    brand: "MyGo for beginners (unofficial)", desc: "An unofficial beginner's guide to MyGo: build a desktop app without knowing Go. You bring the idea and have an AI agent such as Claude Code or Codex write it with MyGo, from installing Go and wording the first request to packaging an app that opens with a double-click, in plain words.",
    skip: "Skip to content", menu: "Open menu", search: "Search the guide", searchPh: "Search lessons, steps, how-tos, terms, questions…", searchEmpty: "Nothing found. Try another word", look: "Appearance", lang: "Language",
    repo: "This guide on GitHub", repoMore: "More: the official MyGo docs and repository", repoDefault: "Default",
    // 三个链接：[名字, 一句说明]，顺序固定（本教程、官方文档、MyGo 仓库）；地址和路径在 Site.astro，不翻
    repos: [["This guide", "Source for this guide; file issues here"], ["MyGo docs", "The source of truth for commands and APIs"], ["MyGo repository", "Source code and releases"]],
    navLabel: "Site navigation", start: "Start", home: "Home", lessons: "Beginner track: three lessons", main: "Full guide", pending: "In progress", ref: "Reference", howto: "How-to guides",
    wiki: "Wiki", faq: "FAQ", toc: "On this page", tocLabel: "On this page", hintMain: "Full guide", hintLesson: "Beginner track", hintFaq: "FAQ", section: "Section",
    // 页脚里 {docs}、{source} 两个链接上的字；{docs}、{source}、{github} 会换成链接，{version} 换成核对到的 MyGo 版本
    docsLink: "official MyGo docs", sourceLink: "egoist/mygo",
    foot: "An unofficial beginner's guide to MyGo. It is not affiliated with MyGo's author and does not speak for the project. MyGo is open-source software under the MIT License, developed at {source}. For commands and APIs, the {docs} are the source of truth. MyGo is in beta, and this guide was checked on {version}. Source and feedback for this guide are on {github}.",
    // 顶栏「外观」面板（UI Kit 的外观设置组）；中文、英文用 UI Kit 自带的文字，只换 cornersDesc
    appearance: {
      group: "Appearance", theme: "Theme", light: "Light", dark: "Dark", system: "System",
      corners: "Rounded corners", cornersDesc: "Off keeps every corner square",
      accent: "Accent", accentDesc: "Used for buttons, selection and focus",
    },
    // 每页标题下面的小标签：{v} 是 MyGo 的版本号，原样保留
    checked: "Checked on MyGo {v}", checkedTip: "MyGo is in beta and commands may have changed since. When something differs, the official docs win",
  },
  home: {
    h1: "You don't need to know Go to build an app",
    // lead：前半句、荧光笔那一句、后半句
    lead: ["There's a small tool you've wanted for a while: a countdown to a date, a habit tracker, a bill splitter. You don't write code, but you can talk to an AI. ", "Describe your idea to an AI agent and have it build a desktop app with MyGo that opens with a double-click", ", while you look, try it and decide what stays. MyGo is an open-source framework for building desktop apps in the Go language, and an agent is an AI that does the work itself, such as Claude Code or Codex. From installing Go, to the first request, to packaging, this site takes it one step at a time."],
    // cta：第 1 课的按钮；ctaHowto：How-to 的按钮
    cta: "New? Start with lesson 1", ctaHowto: "Already building? The how-tos",
    ctaNote: "All three lessons build one practice app, Days Until: name a thing, pick a date, see how many days are left. In lesson 1 an agent opens your first window, in lesson 2 it becomes your countdown app, and in lesson 3 you package it. The agent writes all the Go code. You write none. This is an unofficial guide, not affiliated with MyGo's author. For commands and APIs, the official docs are the source of truth.",
    shotAlt: "The window of the practice app Days Until: a text field, a date and an Add button on top, and below them a list of things sorted by date, each showing how many days are left",
    shotCap: "After the three lessons, this is the app you'll have. The app's own test drew this picture, and step 4 of the full guide shows how to have the agent hand you one.",
    painH: "Sound familiar?",
    PAIN: [
      "You want a small tool just for yourself. You looked around, and everything is either too heavy or not quite it.",
      "You asked an AI for some code and got a screenful of it, with no idea what file to save it in or how to make it run.",
      "You heard that building a desktop app means learning a language and installing a pile of things, and gave up before starting.",
      "The AI says it's done. It won't open, or it opens and something is off, and you can't say what.",
      "You finally built one and sent it to a friend, whose computer won't open it. You don't know why, or what other ways there are.",
      "You followed a tutorial you found online, typed the commands, and ended up with a version that doesn't match the tutorial.",
    ],
    lessonsH: "Three lessons are all you need to start",
    lessonsP: "Read them in order. Before lesson 1 you need Go and an agent installed, which takes its own time. After that each lesson is twenty or thirty minutes. After these three you can hand an idea to an agent and watch it become an app that opens. Everything else on the site is there to look up when you need it.",
    lessonsLabel: "Beginner track: 3 lessons", lessonDone: "Done", lessonsAllDone: "All three lessons done. You can hand an idea to an agent and watch it become an app that opens. From here, look things up as you need them.",
    tracksH: "After the three lessons",
    tracksP: "With Days Until finished, you're probably already thinking about your own tool. The full guide runs in 8 steps, roughly along three tracks. Start with whichever one you need right now.",
    // TRACKS：每个是 [标题, 说明]，图标、顺序和对应的教程步骤固定（views/Home.astro）
    TRACKS: [
      ["Know your tools", "What MyGo is and what it suits, the three things your computer needs, and whether a window shows a web page or native UI. With those clear, you'll follow most of what the agent says."],
      ["Say it clearly, then make it check itself", "How to turn an idea into a request an agent can deliver. Afterwards it runs the tests and vet (a check that comes with MyGo) and hands you a picture of the interface, so you know it's right without reading code."],
      ["Make it a real app, then hand it over", "Whether you want menus, a tray icon, dialogs or notifications. What packaging, signing and notarization are. And how to keep up with versions while MyGo is in beta."],
    ],
    tracksLabel: "Matching steps in the full guide",
    // 每条路下面链到完整教程的一步：{n} 是第几步，{title} 是那一步的标题
    stepLink: "Step {n}: {title}",
    pending: "In progress",
    fitH: "Is it for you?", yesH: "Yes, if", noH: "Not yet, if",
    YES: [
      "You want a small desktop tool for yourself or a few people around you",
      "You already use, or are willing to install, an AI agent that edits files and runs commands, such as Claude Code or Codex, on your own subscription",
      "You don't plan to learn Go, but you're willing to read what command the agent wants to run before you approve it",
      "You're on a Mac. Every step here was tested on a Mac, and nothing was verified on Windows or Linux",
    ],
    NO: [
      "You know Go and want to look up an API. Go straight to the official docs, which are written for you",
      "You're building a product for many strangers to download. This site only explains what signing, notarization and auto-updates are. To do them, follow the official docs",
      "You only want to chat with AI in a web page and don't want it running commands on your computer. This route won't work",
    ],
    // officialP：引子、三个链接上的字（中文文档、英文文档、仓库）
    officialH: "Where the official material is",
    officialP: ["This site only walks beginners down a first path. For every API and every command, the official sources win: ", "official docs (Chinese)", "official docs (English)", "the MyGo repository"],
  },
  // 新手入门一课的页面框架
  lesson: { eyebrow: "Beginner track · lesson {n} of {total}", prog: "Progress: lesson {n} of {total}", nav: "Previous and next lesson", prev: "Previous", next: "Next", title: "Lesson {n}: {title}", tldr: "In one line" },
  // 完整教程一步的页面框架
  guide: { head: "Step {n}: {title}", eyebrow: "Full guide · step {n} of {last}", prog: "Progress: step {n} of {last}", need: "You need: ", nav: "Previous and next step", prev: "Previous", next: "Next", pending: "Next (in progress)", tldr: "In one line" },
  // How-to 一篇的页面框架
  howto: { tldr: "In one line", for: "For: ", step: "Full guide step {n}: ", related: "Related articles", more: "More in “{group}”" },
  howtoIndex: { h: "How-to guides", p: "One task per article: find the one that matches your situation and follow it." },
  // p：链接「GitHub」前、⌘K 前、⌘K 后；pending：一组还没有问题时显示的一句
  faq: { h: "FAQ", p: ["The questions that come up most when people first have an agent build an app with MyGo. Didn't find yours? Open one on ", ", or press ", " to search the whole site."], pending: "This group is being put together." },
  // p：⌘K 前、⌘K 后
  notFound: { h: "Page not found", p: ["The link may be wrong, or the page has moved. Press ", " to search, or start again from here:"], home: "Home", step0: "Beginner track: lesson 1", howto: "How-to", faq: "FAQ" },
  wikiIndex: { h: "Wiki", p1: "Every term in the guide, explained in plain words. Each one starts with a single sentence; read on only if you want more.", p2: "Don't want the full article? Hover over any word with a dotted underline in the guide for a one-line explanation; click it to come here." },
  // pending：条目还没写好时显示的一句
  wikiEntry: { like: "An analogy", here: "In MyGo", list: "List", head: ["Name", "In plain words"], myths: "Common misconceptions", try: "Try it: ", step: "Full guide step {n}: ", see: "Related: ", sep: ", ", pending: "This entry is in progress." },
  // 正文里用到的组件
  callout: { ok: "You should see", warn: "Heads up", no: "Don't do this", tip: "Tip" },
  checkpoint: { title: "Before moving on, check", done: "All ticked. This page is done." },
  // 猜一猜：一道选择题的标题、答对和答错时的一句话（答对的那句后面接着显示解释）
  quiz: { title: "Quick guess", right: "Right. ", wrong: "Not quite. Try another." },
  copy: { title: "Copy this", copy: "Copy", titleSlots: "Change the dashed parts to your own words, then copy", slot: "Editable: put your own words here" },
  progress: { done: "Done", resume: "Pick up where you left off: {title}", next: "Up next: {title}", reset: "Clear my progress", resetSure: "Click again to clear it", resetDone: "Progress cleared." },
  askAgent: {
    summary: "Stuck? Have your agent look into it",
    lead: "Open your agent in the project folder and paste this to it. It will work out how far you got, then tell you what to do next.",
    title: "Paste to your agent",
    checks: "When this page is done, each of these should be true:",
    prompt: "I'm following a MyGo tutorial and I'm stuck. I don't write Go, so please explain in plain words. The page is \"{title}\": {url} (if you can't open it, go by what follows)\nWhat this page is meant to get done: {tldr}\nDon't change any files yet, and don't run anything that changes things. Look at my project as it is now, then tell me which step I've reached, what differs from the tutorial, and what I should do next. If you can't tell, ask me.",
  },
  cmd: { done: "Command copied", label: "Copy command: {c}" },
  // 示意的标题：开头那个词（Illustration）scripts/check-site.mjs 用来认出示意，翻译时冒号前放这种语言的同义词
  reply: { title: "Illustration: roughly what the agent says" },
  tabs: { label: "Choose" },
  shot: { stamp: "Picture made {date}; the interface may have changed since." },
  annot: { stamp: "Picture made {date}; the interface may have changed since." },
  // 每页末尾一行：{lead} {gh 链接}{faq[0]}{faq[1] 链接}{faq[2]}
  feedback: { lead: "Something on this page unclear, or didn't work as written?", gh: "Bring it up on GitHub", faq: [". Or check the ", "FAQ", " first."] },
  // 首页、常见问题末尾的「提问和讨论」卡片
  contact: {
    h: "Questions and discussion",
    p: "Stuck on a step, found something unclear, or built a small tool with your agent that's worth sharing? Bring it to GitHub. The questions that come up most get worked into the guide. Writing in your own language is fine. For problems with MyGo itself (bugs, feature requests), use MyGo's own repository.",
    faq: ["Before asking, check the ", "FAQ", ": many answers are already there."],
    btn: "Ask or discuss on GitHub",
    x: "The author is on X",
    privacy: "Before sending screenshots or terminal text, remove keys, tokens, account emails, the user name in paths and anything you don't want public.",
  },
  // 这种语言还不是全站时（只有首页和新手入门，其他页面链到英文版）替换上面对应的几句
  partial: {
    more: "More (in English)",
    main: "Full guide: 8 steps",
    hintMain: "Full guide (English)",
    hintFaq: "FAQ (English)",
    ctaHowto: "Already building? The how-tos (English)",
    devNote: "The full guide is in English (and Chinese) for now. The three beginner lessons are in your language.",
  },
};

export const UI = { zh, en };

const cache = {};
/** 某种语言的界面文字：zh、en 直接用；另外 8 种按 en 的结构叠上 src/l10n/<语言>/ui.json，还不是全站的换上 partial 那几句 */
export function ui(lang) {
  if (UI[lang]) return UI[lang];
  if (!L10N_LANGS.includes(lang)) return UI.en;
  if (cache[lang]) return cache[lang];
  const u = overlay(UI.en, load(lang, "ui"));
  if (!isFull(lang)) {
    const p = u.partial;
    u.site = { ...u.site, main: p.main, hintMain: p.hintMain, hintFaq: p.hintFaq, more: p.more };
    u.home = { ...u.home, ctaHowto: p.ctaHowto };
  }
  return (cache[lang] = u);
}
