# 维护说明

把 [MyGo](https://github.com/egoist/mygo)（egoist 做的开源框架，用 Go 做桌面应用，窗口里放网页或它自己画的原生界面）讲给<strong>不会 Go、多半也没写过代码</strong>的人：读者不写 Go，让 AI 智能体（Claude Code、Codex 这类）用 MyGo 写一个桌面小工具，从装 Go，到说第一句话，到打包出应用。

官方文档（[mygo.run/docs](https://mygo.run/docs)，中文全译 [mygo.run/zh/docs](https://mygo.run/zh/docs)）是写给 Go 开发者的接口参考。本站补的是它没有的那条新手路。两边不重复：接口、选项、平台细节一律链到官方。

五块内容：新手入门（三课）、完整教程（按顺序 0–7 步）、How-to（具体怎么做）、Wiki（这是什么）、常见问题。首页是 `src/views/Home.astro`：你是不是也这样 → 新手三课 → 三课以后的几条路 → 适不适合 → 官方资料在哪 → 提问和讨论。

**本站是非官方教程**，和 MyGo 的作者没有关系。首页、页脚、常见问题和 README 都要写明这一点，并链到官方文档和仓库。不用 MyGo 的图标，不写成官方的口吻，不替作者说话（不说「MyGo 打算……」「作者认为……」，只说文档写了什么、实测看到了什么）。MyGo 本身是 MIT 许可的开源软件。

- 站点骨架沿用 xxd-orca（`../xxd-orca`），那边一路来自 xxd-keyboard-maestro、xxd-saily、xxd-grokbot、xxd-pstack 和小小东 VPS 教程站：同样的外壳、组件、搜索和写作规矩。
- 界面用 xxd-ui-kit（`public/xxd/` 里自带一份，不走 CDN）。
- 中英双语：中文在根路径，英文在 `/en/` 下，slug 相同，顶栏按钮切到对应页。改了一篇中文，**同一次提交里把英文版也改了**：
  - 正文：`src/pages/en/start/`、`src/pages/en/guide/`、`src/pages/en/howto/`（MDX，路径多一层 `../`；站内链接加 `/en`；`<Term k="中文键" />` 照原样，英文名在 `nav.js` 的 `GLOSSARY[k].en`）。
  - 官方链接：中文页链中文文档（`https://mygo.run/zh/docs/…`），英文页链英文文档（`https://mygo.run/docs/…`）。每一页的两个地址在 `docs/sources/official.json`。
  - 数据：`nav.js` 各条目的 `en: {}`；Wiki 在 `src/data/wiki/a.js`、`b.js`、`c.js`，英文在同名的 `.en.js`；`faq.js` 和 `faq.en.js`（结构和条数要和中文一致）；`figs.js` 各图的 `en`；界面文字在 `src/data/ui.js` 的 zh / en 两份。
  - 改完数据或界面文字，跑 `node scripts/l10n.mjs export`，更新英文模板 `src/l10n/en/`（以后加语言时交给翻译的就是它）。
  - 强调：每页最多一处 `<mark>`（这页最要紧的一句），`<u>` 只给照做会失败的坑；英文页放在对应的那句上。
- **现在只有中文和英文。** 多语言的机器都留着（`src/l10n/load.js` 的 `L10N_LANGS`、`nav.js` 的 `LANGS`、`scripts/l10n*.mjs`）。要加语言，照 xxd-keyboard-maestro 的 `docs/MAINTAINING.md`「另外 8 种语言」和 `docs/TRANSLATE.md` 做。

```bash
npm install
npm run dev        # http://localhost:4481 ；用完关掉，再用 lsof -i :4481 确认端口空了
npm run build      # 输出到 dist/
npm run check      # 构建以后跑：多语言、整站、命令和版本、官方链接、例子、可以改的空
node scripts/check-page.mjs <mdx 文件>…   # 写一页时先查这一页，不用构建
```

这台开发机只有 16 GB 内存：自己起的开发服务器、静态服务器、打开的应用窗口，用完都要自己关掉。

## 现在的状态

骨架（2026-12-09）：站点结构、外壳、检查脚本和写作规矩都在，页面还没写。新手入门三课、完整教程 0–7 步、12 篇 How-to 各有一个骨架页（中英文），24 个 Wiki 条目只有名字，常见问题三组还空着。MyGo 核对到 `v1.0.0-beta.10`（`src/data/mygo.js`）。还没部署，仓库和域名也还没建（见「部署」）。

已经有的事实来源：`docs/TRIAL.md`（2026-12-09 在一台 Apple 芯片的 Mac 上把整条路走了一遍的记录）、`examples/days-until/`（练手应用「倒数日」的 Go 源码）、`public/img/days-until/`（模板窗口和倒数日窗口的图，测试里画出来的）。

`npm run release` 在部署前查 `src/pages`、`src/views`、`src/l10n`、`src/data` 里还有没有 `待写` 或 `TBD:`，有就停下并列出文件。骨架阶段它是红的，这是对的。

## 硬规矩

这七条比后面所有的写法都优先。拿不准的时候，回到这里。

1. **事实只有两个来源。** 关于 MyGo 的每一句话（它能做什么、命令怎么写、会生成什么文件、会打印什么），要么出自官方文档在钉住的那个标签上的本地副本（`docs/sources/raw/mygo/docs/`，英文为准；标签在 `src/data/mygo.js`），要么出自 `docs/TRIAL.md` 的实测。出自实测的要说「实测」，并带上是在什么机器上（「在一台 Apple 芯片的 Mac 上实测」），不写成所有电脑都一样。两边都没有的，不写。MyGo 还在 beta，几乎每天发版：新手入门、完整教程、How-to 每一页都写明核对到哪个版本（见下面「核对到哪个版本」）。
2. **读者不写 Go。** 页面不教 Go 的语法，不让读者手改代码。教的是四样：跟智能体说什么，智能体应该运行什么，读者会看到什么，怎么知道成了。读者看到的代码只当作「智能体写出来的样子」给一眼，要短（十行以内），不逐行讲。
3. **命令只用官方文档里出现过的。** 读者或智能体运行的命令，都要能在官方文档里找到。不写 `sudo`，不写会删东西的命令，不教读者削弱系统安全：不写「右键打开绕过门禁」，不写 `xattr`，不写 `spctl --master-disable`。门禁（Gatekeeper）拦住应用的时候，讲清它在做什么，再讲正路：在自己的 Mac 上用、Developer ID 签名加公证、打成网页版、打 Windows 版。官方文档里个别带 `sudo` 的命令（Linux 上装 WebKitGTK）本站也不抄，说「照官方文档装」并给链接。
4. **不写价格，不夸性能。** Apple Developer Program、各家智能体的订阅，都写「以官网为准」并给链接，不写数字、不比价。快慢、大小、内存，只写官方 README 和文档说过的，或 `docs/TRIAL.md` 量过的（带机器限定，说明只量了一次的要照说）。
5. **智能体只举 Claude Code 和 Codex 两个例子。** 没验证过的不写成某家专有的步骤（`docs/TRIAL.md` 里写明：别的智能体读不读 `.agents/skills/` 没有测过）。读者用的是自己的订阅。要直说：智能体是在读者的电脑上运行命令的，它提议做什么，先看一眼再同意。不吓人，也不轻描淡写。
6. **非官方，不替作者说话。**
7. **步骤要真的做过。** 写手在 `$TMPDIR` 下自己的一份练手项目里把步骤跑一遍（不在本仓库里建项目）。能用 `ui.NewTester` 的测试或一次构建看到的东西，就不开图形窗口。自己起的服务、打开的应用，用完关掉。

## 核对到哪个版本

MyGo 的版本只在 `src/data/mygo.js` 定一次（`VERSION`，现在是 `v1.0.0-beta.10`）。

- **页面里的命令照官方文档写死版本号**：`go run github.com/egoist/mygo/cmd/mygo@v1.0.0-beta.10 init …`。不能写 `@latest`：Go 的 latest 不选预发布版本，会装到旧的 0.x，接口不一样（`docs/TRIAL.md`「版本」）。
- **每页标题下面有一个小标签**「核对于 MyGo v1.0.0-beta.10」（`src/components/Checked.astro`，三种页面框架都带），值来自页面 frontmatter 的 `checked`。点它去完整教程第 7 步「beta 期间怎么跟版本」。Wiki 和常见问题没有 frontmatter，整组记一次：`wiki.js` 的 `WIKI_CHECKED`、`faq.js` 的 `FAQ_CHECKED`，显示在页尾一行小字里。页脚也写着全站核对到的版本。
- **`scripts/check-commands.mjs`**（在 `npm run check` 和 `check-page.mjs` 里）查五样，对的是本地那份官方 `docs/cli.md`，不联网：
  1. 代码里的每条 MyGo 命令（`go tool mygo …`、`mygo …`、`bunx mygo-cli …`、`npx mygo-cli …`、`go run …/cmd/mygo@… …`、`bun run build -- …`），子命令和开关都在 `cli.md` 里有；开关照官方写一个横线。
  2. 每个 `egoist/mygo…@<版本>`、`mygo-cli@<版本>` 和 `v1.0.0-beta.N` 这样的版本号都等于 `VERSION`。
  3. 模块路径或 `mygo-cli` 后面的 `@latest` 算错。要讲这个坑，把 `@latest` 单独写。
  4. 没有 `sudo`、`xattr`、`spctl` 的关闭开关、`rm -…`。
  5. 每页有 `checked`，并且等于 `VERSION`。
  `node scripts/check-commands.mjs --selftest` 用 38 条好的、坏的样例查这个脚本自己；改了脚本或 `cli.md` 的格式变了，先跑它。
- 已知的一处出入：`mygo init` 结束时打印的提示里有 `go tool mygo dev -platform ios`，可 `cli.md` 的 `mygo dev` 一节没有 `-platform` 这个开关，检查会拦。本站不讲手机，用不到；哪天要写，先看官方 `mobile/` 那几页，再决定要不要让检查也读它们。

## 同步

MyGo 发新版以后（beta 期间几乎每天）：

```bash
node scripts/sync-docs.mjs --latest        # 问 GitHub 最新的发布，把 docs/sources/raw/mygo 更新到那个标签，打印 旧 → 新，列出新增、删除、改动的官方文档页，更新 docs/sources/official.json
node scripts/bump-version.mjs <新标签>      # 把 src/ 和 README 里命令上的版本号都换成新的，改 mygo.js 的 VERSION 和 COMMIT；每页的「核对于」先不动
npm run build && npm run check             # check-commands 会拦住新版里没有了的子命令和开关，并列出每一页「核对于」还是旧版本
```

然后是人要做的部分：

1. 看 `sync-docs` 列出的改动页面，对照 `docs/sources/README.md` 的「和本站的对应」表（`node scripts/source-map.mjs --write` 重新数一遍），找出本站引用了它们的页。
2. 在 `$TMPDIR` 下用新版本把新手三课的路重新走一遍，结果记进 `docs/TRIAL.md`（加一节，写日期、版本、机器；旧的不删）。和旧记录不一样的地方，改对应的页面。
3. 都对上了，再跑 `node scripts/bump-version.mjs <新标签> --stamp`，把每页的 `checked`、`WIKI_CHECKED`、`FAQ_CHECKED` 改成新版本。没重新验证的页，不要盖这个章。
4. `node scripts/l10n.mjs export && npm run build && npm run check`，再 `node scripts/check-doc-links.mjs`（联网查官方链接打得开、锚点在线上页面里真的有）。

只想把本地副本对到 `mygo.js` 写的那个标签（比如新克隆了本仓库）：`node scripts/sync-docs.mjs`。只想看本地副本和上次比有没有变：加 `--check`。

`docs/sources/raw/` 在 `.gitignore` 里，不进仓库；`docs/sources/official.json` 进仓库。

## 怎么改

- **站点结构**只在 `src/data/nav.js` 改：新手入门三课（`LESSONS`）、主线 8 步（`STEPS`）、How-to 清单（`HOWTO`）、术语解释（`GLOSSARY`）、本站仓库（`REPO`）。MyGo 的版本、仓库和官方文档地址在 `src/data/mygo.js`。每条都有一句 `sum`，写的是「做完这一页，读者能做到什么」：写这一页的人要兑现它，兑现不了就改 `sum`，不要让页面和它各说各的。
- **新手入门**每一课是 `src/pages/start/<n>-<slug>.mdx`，开头写 `layout: ../../layouts/Lesson.astro`、`lesson: n`、`checked`。
- **主线教程**每一步是 `src/pages/guide/<n>-<slug>.mdx`，开头写 `layout: ../../layouts/Guide.astro`、`step: n`、`checked`。
- **How-to** 是 `src/pages/howto/<slug>.mdx`（`layout: ../../layouts/HowTo.astro`，`slug` 要和 `HOWTO` 里一致，`step` 是它属于主线的哪一步，`checked`）。
- **Wiki** 和 **常见问题** 只改数据：`src/data/wiki/*.js`、`src/data/faq.js`。Wiki 条目可以带一张 `list` 表。带 `todo` 的条目还没写，页面上只显示名字和「正在编写」；写好了把 `todo` 删掉（中英文一起），然后 `npm run og` 给它截分享大图。`GLOSSARY` 的术语用 `wiki:` 指向一条 Wiki 条目（可以不指，那就只有悬停解释）。
- **教程组件**（在 MDX 里 import）：`Callout`（`ok` / `warn` / `no` / `tip`）、`Term`（术语，`k` 对应 `GLOSSARY`）、`Checkpoint`（可打勾的检查点）、`Quiz`（猜一猜，一道选择题）、`Q`（「卡住了？」里的一条）、`Tabs`（按系统或做法切换同一处内容）、`Copy`（带复制按钮的一段话或命令）、`Cmd`（正文里一点就复制的命令）、`Reply`（示意智能体的回复、终端的输出）、`Shot`（配图）、`Annot`（带箭头和编号的图）、`Fig`（图示）。
- **读者的学习记录**（全部只存在读者自己的浏览器里，网站没有后端）：
  - 只有一份数据：每个检查点勾了哪几条（`xxd-mygo-check:<id>`）。「这一页做完了」是从它算出来的。检查点的 `id` 固定是 `lesson-<n>` 和 `guide-<n>`，侧栏、首页都按这个名字找，不要改。
  - 侧栏里做完的课和步骤，序号变成一个勾。读者亲手勾完一页的最后一条，检查点下面出「去下一课 / 下一步」的按钮。
  - 首页的大按钮：没来过是「新手从第 1 课开始」；来过以后，上次那页没做完就是「接着上次」，做完了就是它后面第一个没做完的。首页路线下面有一行小字「清掉我的学习记录」，有记录才出现，点两次才清。
  - 逻辑都在 `public/site.js`，文字在 `ui.js` 的 `progress`。
- **可以改的空**：`Copy` 的 `code` 里用 `[[…]]` 括起来的字，页面上带虚线，读者可以点进去换成自己的话，复制到的是换过的整段；括号里写例子的字，不改就照它复制。给智能体的话里，「读者会换成自己的事」的那几个字最适合留空（应用的名字、要记的那件事）。命令里要和后文对得上的字不要留。中英文同一个 `id` 的空个数要一样，`node scripts/check-slots.mjs` 会查。
- **卡住了，贴给智能体**：每一课、每一步、每篇 How-to 末尾自动带一个折叠块（`src/components/AskAgent.astro`），里面是一段写好的话：页面标题、地址、这一页的 `tldr`，请智能体先看做到了哪一步，并且先不要改文件。文字在 `ui.js` 的 `askAgent`，所以每页的 `tldr` 要写成「这一页做成什么」。
- **翻页**：`site.css` 里一条 `@view-transition`，`Site.astro` 里一小段脚本让侧栏翻页后停在原来的位置。**不要加预取**（speculation rules、`rel=prefetch`）：Cloudflare 对 Worker 托管的站一律拒绝预取请求，只会白发请求。
- **整站的交互脚本**在 `public/site.js`（搜索、目录抽屉、学习进度、检查点、猜一猜、可以改的空）。页面上要用的文字从 DOM 的 `data-*` 里读，所以文件里没有任何一种语言的字。
- **搜索**（⌘K）自动收录新手入门每一课、主线每一步、每篇 How-to、每个 Wiki 条目和每条常见问题，正文按小节做全文搜索。
- **界面文字**（顶栏、侧栏、首页、页面框架和组件里固定的字）只改 `src/data/ui.js`：中文、英文各一份。改完 `node scripts/l10n.mjs export`。
- How-to 新加一组，要给它一个 `id`。
- **UI Kit 升级**：在 xxd-ui-kit 里 `pnpm xxd sync <本目录>`，不要手改 `public/xxd/`。改完界面跑 `pnpm xxd doctor <本目录>`。

## 让新手学得进去的三样东西

这个站要让没写过代码的人也愿意往下做。靠的不是口号，是下面三样，改新手三课时别丢：

1. **三课做同一个练手应用：「倒数日」。** 写一件事、选一天，看还剩几天。第 1 课让智能体用 MyGo 的原生界面模板开出第一个窗口，第 2 课把模板改成倒数日，第 3 课打包。源码在 `examples/days-until/`，整条路的实测在 `docs/TRIAL.md`。读者在一个新建的空文件夹里做练习，做坏了也不心疼。每一课前十分钟内，读者就要看到一样看得见的东西：一个窗口，或者测试画出来的一张图。
2. **每课一道「猜一猜」**（`Quiz` 组件）：问读者刚学到的那一个判断，点一下马上知道对不对，答对了才显示解释。不考记忆，不设陷阱。完整教程的一步最多也放一道，How-to 不放。
3. **每课末尾的检查点 id 固定是 `lesson-1`、`lesson-2`、`lesson-3`。** 读者都勾上以后，首页那一课后面出现「做完了」，三课都做完有一句祝贺。改 id 会让读者已经点亮的进度消失。检查点的每一条写成读者自己看得出真假的话（「终端里最后一行是 ok」），不写成要读代码才知道的话。

每课还可以有一个「顺手玩一下」的小挑战，标明是可选的，不做也不影响下一课。

## 资料来源

1. **MyGo 官方文档**在钉住的标签上的本地副本：`docs/sources/raw/mygo/docs/**/*.md`（英文，为准）和 `docs-zh/**/*.md`（中文译文）。文件路径和网址一一对应，见 `docs/sources/README.md`；每一页的英文、中文地址在 `docs/sources/official.json`。命令行以 `docs/cli.md` 为准。
2. **仓库的 README**（`docs/sources/raw/mygo/README.md`）：MyGo 是什么、有哪些能力的总述。
3. **`docs/TRIAL.md`**：本站自己的实测记录。「你会看到什么」里官方文档没写的（第一次运行要多久、打印了哪几行、生成了哪些文件、产物多大），都从这里引，并带机器限定。它也记着没有测的东西：那些只能写「官方文档说」，不能写「你会看到」。
4. **`examples/days-until/`**：练手应用的源码，是智能体照 MyGo 文档写的。页面里给读者看的「智能体写出来的样子」从这里摘，不另编。

- 原文副本只留在本地（`.gitignore` 排除了）。读资料的笔记记在 `docs/sources/README.md`。
- 写进网站的内容一律用自己的话讲，引用原话一次不超过一句，并附官方那一页的链接。
- 资料里没写的行为、选项、数字，不写。拿不准就不写，或者写「以官方文档为准」并给链接。
- 其他地方看来的（博客、帖子、别的教程）不是出处。

## 写作规矩

- **加粗只给读者在屏幕上看得到的字**：练手应用里的按钮（**添加**、**删除**）、macOS 对话框里的按钮。`**…**` 就是「屏幕上有这几个字」。要强调一句话、一个词，用 `<strong>`。产品名（MyGo、Go、Claude Code、Codex、Xcode）不加粗。这一条没有自动检查，靠写的人自觉。
- **本站自己的几个词**：
  - 「智能体」/ agent：Claude Code、Codex 这类。第一次出现时顺口解释成「能自己读文件、改文件、运行命令的 AI」。不叫「代理」「机器人」。
  - 「原生界面」/ native UI，「网页窗口」/ a web-page window（官方说 a web page in the system's webview）。
  - 「打包」/ packaging（`mygo build`），「签名」/ code signing，「公证」/ notarization，「门禁」/ Gatekeeper（中文页第一次出现时带英文名）。
  - 「练手应用」「倒数日」/ the practice app, Days Until。
  - 「终端」/ terminal。「热重载」/ live reload。「模块」/ module。
  - 这些词第一次出现都用 `Term`。键在 `nav.js` 的 `GLOSSARY`。
- 命令放进 `Copy`、`Cmd` 或代码块；正文里提到一个命令或文件名，用行内代码。占位符写在代码里（`` `<你的文件夹>` ``）。
- 智能体的回复、终端的输出，用 `Reply` 组件，标题默认带「示意」。终端输出要么照 `docs/TRIAL.md` 里记下来的原样摘（那是真的），要么写成「大概是这样」的示意，两种不要混。示意里不出现真实的姓名、邮箱、路径里的用户名、密钥。
- 配图：窗口的图用测试里 `tt.Image()` 画出来的（`docs/TRIAL.md` 讲了怎么出），放 `public/img/`，用 `Shot`，说明里写明「不是截屏」。真截屏的话，先去掉用户名、路径和个人内容。
- 强调：每页最多一处 `<mark>`，放这页的核心那一句；`<u>` 只给照做会出错的坑。
- 中文页和 `/en/` 下的英文页一起改，讲的事实和结构保持一致。
- 站内链接只链到页面，不链别的页面的小标题（小标题会改）；常见问题的 `/faq/#组-序号` 除外。
- MDX 正文里不能出现裸的 `<`、`{`、`}`：占位符写在代码里。

## 怎么写：像一个懂行的朋友，坐在旁边讲给你听

这套写法从 Grok Bot 站经 Saily、Keyboard Maestro、Orca 站沿用过来。参照凯文·凯利那种「抓住一个核心，用一个画面讲透」的写法：对话的口吻比说明书好学，故事比条目好记，意思连贯的长句比切碎的短句省力。

1. **一页一个核心。** 开头几句就把它说出来，最好落在读者自己的处境上。这一句用 `<mark>` 标出来，全页只这一处。
2. **先讲痛点，再讲办法。** 用电脑前真会遇到的事讲成小故事：AI 给了一屏代码却不知道存成什么文件、它说做好了可是打不开、发给朋友的应用被系统拦下。道理放在故事后面，一两句就够。
3. **让句子连起来。** 该用「因为」「所以」「可是」「其实」「比如」「于是」就用。长句短句交替，不机械地拆句。写完念出声，哪里卡住就改哪里。
4. **像说话，不像说明书。** 用「你」，用平常的口语。避开公文腔和翻译腔：进行、基于、用于、对……进行、以……的方式、相关、该（当「这个」用）。也别喊口号、别装熟：正文里不写「超简单」「零基础也能」「几分钟搞定」，具体说它做了什么、你会看到什么。
5. **段与段之间有过渡。** 读者应该一直知道「为什么现在讲这个」。
6. **格式克制。** 列表只放真正并列的几样东西；加粗留给屏幕上的字；Callout 一页一两个，只放真有用的提醒。「你应该看到」只用在屏幕上会出现东西、读者需要确认自己没走错的地方。
7. **新词顺手解释。** 像朋友那样一句带过（「模块，就是 Go 里一个项目的单位」），不要一段里堆好几个新词。读者没学过编程：编译、终端、依赖这些词也要解释。
8. **收个尾。** 页末一两句：刚才学会了什么，下一步去哪。
9. **给智能体的话像平时说话。** 「帮我用 MyGo 做一个倒数日的小应用：我写一件事、选一天，它告诉我还剩几天。做好以后跑一遍测试，再告诉我怎么打开看。」不用填空模板腔，各页的提示词不要一个句式。好的提示词里有三样：要什么、做成什么样算好、做完怎么让我看到。
10. **英文页同理。** Conversational, warm and plain. Contractions are fine. Vary sentence length. No corporate words (leverage, utilize, seamless, empower). No em dashes.

例子要照顾到各种读者，哪个国家的都行：学生、上班族、老师、家长、照顾父母的人、自由职业者、小店老板、找工作的人、写东西的人、做志愿者或社团的人。MyGo 适合做的是个人小工具，所以例子都是「一个给自己或身边几个人用的小应用」：倒数日（新手三课的练手应用）、习惯打卡、单位换算、会议成本计时器、阅读记录、分账、行李清单、喝水提醒、单词卡片盒、单价比较。不写只有某个国家才有的东西，钱只写数、不带币种，不写品牌。每页用哪种人、哪个小工具记在 `docs/EXAMPLES.md`，一页一行，两页不共用；`npm run check` 里的 `scripts/check-examples.mjs` 拦品牌、只属于某个国家的例子和几页共用的套话。

每类页面的样子：

- **新手入门三课**（`src/pages/start/`，数据在 `nav.js` 的 `LESSONS`）：给会和 AI 聊天、没写过代码的人。开头一个小场景，然后马上动手；只给一条路（Mac、原生界面模板、一个智能体），别的做法放进页尾「不对怎么办」，按读者看到的现象写（「终端说 command not found: go」）；不出现没解释过的词；说清楚三课之外的都是「遇到了再查」。
- **完整教程**（`guide/`）：一个核心想法，配一个日常的例子，再把要点讲清楚，最后「卡住了？」。
- **How-to**：一件具体的事。开头一句说做完你会得到什么，然后按「什么时候会遇到、跟智能体怎么说、做完怎么确认」讲下去，写成连贯的话，不是几个填空。
- **Wiki**：保留「一句话 → 打个比方 → 在 MyGo 里 → 常见误区」的结构，每一块都用说话的口吻写。讲「它是什么、你会在哪看到它」，不教怎么写。

## 正文里的图示（`<Fig id="…" />`）

一张图讲清一个关系，放在最需要的那一节：两条路的对比、几步的顺序、哪一层、一个带几个。不是每节都配；同一页最多两张。现在 `figs.js` 是空的，机器都在。

- **数据和文字**在 `src/data/figs.js`：每张图一个 id，`type` 选画法（compare、term、folder、anatomy、stack、flow、night、ladder、fan、tree），`base` 放和语言无关的部分，`zh` / `en` 放文字。每种画法要哪些字段，看 `Fig.astro` 里对应的那段。
- **画法**在 `src/components/Fig.astro`，样式在 `public/site.css` 的「图示」一节。全部是 HTML + CSS，跟着亮暗、直角圆角、主色走。
- **动画**：进入视野后一步步亮起来，放两遍停在完整的样子。系统设了减少动效、或者没有脚本时直接显示完整的图。
- **图里的字**：一格一件事，短。不抄正文整句。
- **新加一张**：先在 `figs.js` 写数据，再在中文页、`/en/` 页同一位置放 `<Fig id="…" />` 并 `import Fig`；`npm run build` 后亮色、暗色、手机宽度各看一眼。新手三课用到的图把 id 加进 `LESSON_FIGS`。

## 反馈入口

每页末尾一行（`Feedback.astro`）：没看懂、照做不成，就到 GitHub 提（带好页面信息的 issue 模板：系统、MyGo 版本、Go 版本、用的智能体、想做什么、实际发生了什么、试过什么），或者先翻常见问题。首页和常见问题页末尾是「提问和讨论」卡片（`Contact.astro`），里面说明 MyGo 本身的问题请到 MyGo 自己的仓库提；下面一行提醒发截图或终端文字之前，先去掉密钥、令牌、邮箱和路径里的用户名。

## 部署

计划的地址：<https://mygo.xiaoxiaodong.ai>　仓库：<https://github.com/nevertoday/xxd-mygo>。**2026-12-09：都还没建，没有部署过。**
Cloudflare Workers 静态资源，Worker 叫 `xxd-mygo-site`，配置在 `wrangler.jsonc`（只走自定义域名，`workers_dev`、`preview_urls` 都关着）。更新：`npm run release`（构建、跑 `npm run check`、确认没有还空着的页和占位文字，都过了才 `wrangler deploy`；需要先 `npx wrangler login`）。

## 分享大图和标志

- 分享大图：样子在 `tools/og.html`（一张 HTML 海报：`?lang=zh` / `?lang=en` 是全站那张，`?kind=wiki&title=…&one=…&group=…` 是 Wiki 条目那张）。截哪些卡、填什么字在 `src/data/og.js`。`npm run og` 用无界面的 Chrome 直接打开这个文件截图（不用起服务器），每张的指纹记在 `tools/og-manifest.json`，没变的不重截；`npm run check` 照指纹查过期。现在只有全站两张；Wiki 条目写好、删掉 `todo` 以后，跑 `npm run og`，把 `public/og/` 和 `tools/og-manifest.json` 一起提交。
- 本站标志（`Site.astro` 里的 `site-mark` 和 `public/favicon.svg`）是一个窗口：墨色方块里一条标题栏，下面一个空着的窗口框，讲的是「开出第一个窗口」。和小小东其他站同一套笔法，和 MyGo 官方的图标无关。
- 配色要干净通透：画布接近白，卡片纯白，线和次要文字用 UI Kit 的 `--line`、`--muted`。不要灰米色底和偏棕的阴影。
