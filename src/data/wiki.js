// Wiki 条目：每条同样的结构，一句话（one）、打个比方（like）、在 MyGo 里（here，两段）、可选的清单表（list）、常见误区（myths）、相关（see）。
// 条目分三个文件写（wiki/a.js、b.js、c.js，英文在同名的 .en.js），这里只管分组的顺序和把它们接起来。
// 文字里可以用 **粗体**（只给读者在屏幕上看得到的字：按钮、对话框里的字）、==荧光笔==（每条最多一处）、++粗墨线++（只给照做会出错的坑）、`代码`、[外链](https://…) 和 [站内链接](/路径/)（lib/md.js 里简单转换）。
// 写法照 docs/MAINTAINING.md 的「怎么写」：像懂行的朋友讲给你听。like 是读者认得出的一个画面；here 写成连着的话；myths 先引读者心里的那句话，再直接回答。
// 内容依据见 docs/MAINTAINING.md「资料来源」：MyGo 官方文档在钉住的那个标签上的副本（docs/sources/raw/mygo/docs），或 docs/TRIAL.md 的实测。读者不写 Go：条目讲「它是什么、你会在哪看到它」，不教语法。
// step: 对应的主线步骤；howto: 对应的 How-to。带 todo 的条目还没写：页面上只显示名字和「正在编写」，也不截分享大图；写好就把 todo 删掉。
// nav.js 的 GLOSSARY 用 wiki: 指向这里的 slug；加了条目，记得把对应术语指过去。
import { WIKI_A } from "./wiki/a.js";
import { WIKI_B } from "./wiki/b.js";
import { WIKI_C } from "./wiki/c.js";

/** Wiki 和常见问题不像页面那样每页有 frontmatter，所以整组记一次：里面的命令和说法核对到 MyGo 的哪个版本（要等于 mygo.js 的 VERSION，scripts/check-commands.mjs 查） */
export const WIKI_CHECKED = "v1.0.0-beta.10";

export const WIKI_GROUPS = ["先认识这几样", "窗口里是什么", "做和查", "打包和分发"];

const all = [...WIKI_A, ...WIKI_B, ...WIKI_C];
// 按分组的顺序排：同一组的条目可以分在两个文件里
export const WIKI = WIKI_GROUPS.flatMap((g) => all.filter((w) => w.group === g));
