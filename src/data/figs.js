// 正文里的图示（components/Fig.astro 画）。每张图一个 id，MDX 里写 <Fig id="…" />。
//   type：画法（compare 两条路对比、term 终端、folder 文件夹、anatomy 一句话拆成几块、stack 分层、
//         flow 几步流程、night 一夜、ladder 一级一级、fan 一个对几个、tree 一个带几个）
//   base：和语言无关的部分（图标、命令、哪一步要你开口……；term 的窗口标题写在 base.app）
//   zh / en：文字。以后加的语言在 src/l10n/<语言>/figs.json，结构和这里的 en 一样（模板由 node scripts/l10n.mjs export 生成）；
//   新手三课用到的图（LESSON_FIGS）还不是全站的语言也要有（l10n.mjs check 会查）。
// 每种画法要哪些字段，看 Fig.astro 里对应的那一段。
// 写图里的字：短，一格一件事；不重复正文的整句，也不重复「卖点」（见 docs/MAINTAINING.md）。
export const FIG_UI = {
  zh: { label: "图示", replay: "再看一遍" },
  en: { label: "Diagram", replay: "Replay" },
};

// 新手三课用到的图（每种语言都要有）。现在还没有图：加了以后把 id 列在这里
export const LESSON_FIGS = [];

// 现在是空的。加一张图：在这里写数据（照 Fig.astro 里那种画法要的字段），再在中文页和 /en/ 页同一位置放 <Fig id="…" />。例：
//   "l1-chain": {
//     type: "flow",
//     base: { icons: ["MessageSquare", "Bot", "Eye"] },
//     zh: { steps: [{ t: "你说", d: "一句平常话" }, { t: "它做", d: "建项目、写代码、跑测试" }, { t: "你看", d: "窗口，或者一张图" }], loop: "哪里不对，再说一句" },
//     en: { steps: [{ t: "You say", d: "one plain sentence" }, { t: "It builds", d: "project, code, tests" }, { t: "You look", d: "a window, or a picture" }], loop: "Something off? Say one more thing" },
//   },
export const FIGS = {};
