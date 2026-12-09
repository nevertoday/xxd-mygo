# 资料来源和笔记

本站的事实只有两个来源：MyGo 官方文档在钉住的那个标签上的本地副本，和 `docs/TRIAL.md` 的实测。规矩在 `docs/MAINTAINING.md` 的「硬规矩」和「资料来源」。这一份记的是资料放在哪、路径怎么对应网址，以及读资料时值得记住的几条。

## 文件

| 在哪 | 是什么 |
| --- | --- |
| `docs/sources/raw/mygo/` | MyGo 仓库的浅克隆（`egoist/mygo`，MIT），停在 `src/data/mygo.js` 的 `VERSION` 那个标签上。不进本仓库（`.gitignore`）；没有的话跑 `node scripts/sync-docs.mjs` |
| `docs/sources/raw/mygo/docs/**/*.md` | 官方文档，英文，**以它为准** |
| `docs/sources/raw/mygo/docs-zh/**/*.md` | 官方的中文译文（`TRANSLATION.txt` 记着译到哪）。中文页的用词可以参考它，事实仍以英文为准 |
| `docs/sources/raw/mygo/docs/cli.md` | 命令行参考。`scripts/check-commands.mjs` 对的就是它 |
| `docs/sources/raw/mygo/README.md` | 仓库的 README：MyGo 是什么的总述 |
| `docs/sources/raw/mygo/examples/` | 官方的示例应用。可以读来确认「MyGo 能做这个」，不抄进本站 |
| `docs/sources/official.json` | 每一页官方文档的标题、英文地址、中文地址、有没有中文译文、内容指纹。`sync-docs` 生成，进仓库 |
| `docs/TRIAL.md` | 本站自己的实测记录 |
| `examples/days-until/` | 练手应用「倒数日」的源码 |

## 文件路径怎么对应网址

2026-12-09 用 `curl` 核对过（只看状态码）：

| 本地文件 | 英文地址 | 中文地址 |
| --- | --- | --- |
| `docs/README.md` | `https://mygo.run/docs` | `https://mygo.run/zh/docs` |
| `docs/<路径>.md`，如 `docs/cli.md` | `https://mygo.run/docs/<路径>`，如 `/docs/cli` | `https://mygo.run/zh/docs/<路径>` |
| `docs/<目录>/README.md`，如 `docs/ui/README.md`、`docs/mobile/README.md` | `https://mygo.run/docs/<目录>`，如 `/docs/ui` | `https://mygo.run/zh/docs/<目录>` |
| `docs/<目录>/<页>.md`，如 `docs/ui/testing.md` | `https://mygo.run/docs/ui/testing` | `https://mygo.run/zh/docs/ui/testing` |
| `docs/rfc/**` | 线上没有（404），不引用 | |

- 地址末尾不带 `/`（带了会 307 跳回不带的）。`/docs/ui/README` 是 404：目录的首页就是目录本身。
- 没有中文译文的页（现在只有 `architecture`），中文地址也打得开（200）。`official.json` 里它的 `translated` 是 `false`。
- 小标题的锚点是线上页面里的 `id`：英文是标题小写、空格换成连字符（`## mygo build` → `#mygo-build`），中文页是中文标题本身（`#安装`）。不确定就不带锚点；`node scripts/check-doc-links.mjs`（联网）会对着线上页面查。
- 中文页链中文地址，英文页链英文地址。`node scripts/check-doc-links.mjs --offline`（在 `npm run check` 里）查每个链接都对得上 `official.json` 的一页、语言也对。

## 版本

- 钉住的版本：`src/data/mygo.js` 的 `VERSION` 和 `COMMIT`。现在是 `v1.0.0-beta.10`（2026-12-09 发布，提交 `b2e5baedd`）。
- 怎么换版本：`docs/MAINTAINING.md` 的「同步」。
- 官方文档里的命令每一条都写死了版本号（`…/cmd/mygo@v1.0.0-beta.10`）。原因在 `docs/TRIAL.md`「版本」：Go 的 `@latest` 不选预发布版本。

## 写的时候要记得的几条

读官方文档和实测时记下来的。写页面前看一眼。

- **两种项目，命令不一样。** 原生界面模板（`init -template native`）建出来的是一个只有 Go 的项目，命令是 `go tool mygo dev`、`go tool mygo build`，不需要 Bun。默认模板（网页前端）要 Bun，命令是 `bun run dev`、`bun run build`。新手三课走的是原生界面那条；网页模板本站没有实测过（`docs/TRIAL.md`「没有测的」），提到它时只能说「官方文档说」。
- **项目外和项目里的命令不一样。** 建项目用 `go run github.com/egoist/mygo/cmd/mygo@<版本> init …`；进了项目以后用 `go tool mygo …`，跑的是 `go.mod` 钉住的那个版本。
- **`bunx mygo` 和 `bunx mygo-cli` 不是一回事。** 官方 `cli.md` 说 npm 上叫 `mygo` 的是不相干的包；`docs/TRIAL.md` 看到它的描述是「Compatibility package for mygo-cli」。两处说法对不上，所以页面里只说「在项目外用 `bunx mygo-cli` 或 `npx mygo-cli`」，不评价那个包。
- **`mygo init` 打印的提示里有 `go tool mygo dev -platform ios`，`cli.md` 的 `mygo dev` 一节没有这个开关。** 本站不讲手机，不写这条命令。
- **模板带两个智能体技能，官方 CLI 文档只提了一个。** 实测建出来的是 `.agents/skills/mygo-maintenance/` 和 `.agents/skills/mygo-native-modules/`；`cli.md` 只说 `mygo-maintenance`。写的时候说「实测有两个」，并说明 `install-skills` 会覆盖自带的文件（`cli.md`）。别的智能体读不读这个目录没有测过。
- **`doctor` 的输出里 `-` 和 `!` 开头的是可选项**（`docs/TRIAL.md`「检查环境」）：没装 NSIS、没有 Developer ID、没有完整的 Xcode、没有 Android SDK，都不影响做桌面应用。新手看到感叹号会慌，要先说。
- **编译报错是好事，而且在开窗口之前就能拦住。** `docs/TRIAL.md` 记了智能体写倒数日时遇到的两个真实报错，原文都在。讲「报错了怎么办」时用它们，不要另编。
- **窗口的图不是截屏。** 测试里 `tt.Image()` 画出来的；测试器里日期是美式写法，真实窗口跟随系统的地区格式（`docs/TRIAL.md`）。图的说明里要讲这一点，免得读者以为自己的窗口不对。
- **中文名字的后果**（`docs/TRIAL.md`）：`-name "倒数日"` 以后，标识符被转成拼音（`com.example.daoshuri`），Go 模块名是 `dao-shu-ri`，`.dmg` 的文件名也是拼音，`.app` 和 `.exe` 是中文名。读者会在文件夹里看到这些名字，要提前说。
- **门禁。** 官方原话的意思：默认的临时签名（ad hoc）在打包它的那台 Mac 上能跑，到了别的 Mac 上被 Gatekeeper 拦住；要发给别人，用 Apple Developer Program 的 Developer ID 签名并公证（`distribution.md`「Signing and notarization」）。实测印证了前一半。Developer ID 签名、公证本站都没有测过，只讲是什么、指到官方文档；价格不写。任何绕过办法都不写。
- **Windows 版**：在 Mac 上能打出 `.exe`；没装 NSIS 时不出安装包，会打印一行提示（原文在 `docs/TRIAL.md`）。这个 `.exe` 没有在 Windows 上运行过，页面要照实说。
- **网页版**：`go tool mygo build -platform web` 出一个静态网站的文件夹；实测在 Chrome 里能显示界面，没有测数据能不能保存。官方 `ui/browsers.md`「What does not」列了浏览器里没有的东西（菜单、托盘、通知、文件对话框……）。看网页版要用一个本地静态服务器：页面里只说「让智能体起一个本地静态服务器，看完让它关掉」，不指定某个工具，除非官方文档里有。
- **数字都要带限定。** 57 秒、14 秒、28 秒、9.9 MB、108 MB 这些都是一台 Apple 芯片的 Mac 上量的，有的只量了一次。写成「在我们那台 Mac 上大约……，你的会不一样」。
- **没有测的**（`docs/TRIAL.md` 末尾）：长时间开着 `mygo dev`、网页前端模板、Windows 和 Linux 上的任何步骤、iOS 和 Android、Developer ID 签名、公证、自动更新、别的智能体读技能。这些只能引官方文档，不能写成「你会看到」。

## 和本站的对应

本站每一页链了哪些官方文档页。`node scripts/source-map.mjs --write` 从页面里的链接重新数一遍，写在下面两行标记之间；`sync-docs` 说哪几页官方文档改了，到这里找本站哪几页要跟着看。骨架阶段页面还没写，所以都是空的。

<!-- source-map:start -->
| 本站 | 链到的官方页面 |
| --- | --- |
| 第 1 课 让智能体开出第一个窗口 | （没有） |
| 第 2 课 把它改成你的倒数日 | （没有） |
| 第 3 课 打包，再想清楚怎么发给别人 | （没有） |
| 0 MyGo 是什么，适不适合你 | （没有） |
| 1 装好三样东西：Go、智能体、MyGo | （没有） |
| 2 两种窗口：网页，还是原生界面 | （没有） |
| 3 怎么跟智能体说清楚你要什么 | （没有） |
| 4 让它自己检查：测试、vet 和出图 | （没有） |
| 5 桌面应用能要什么：菜单、托盘、对话框、通知 | （没有） |
| 6 打包、签名和分发 | （没有） |
| 7 beta 期间怎么跟版本 | （没有） |
| How-to 装 Go，并确认装对了 | （没有） |
| How-to 为什么 @latest 装到的是旧版 | （没有） |
| How-to 升级 MyGo | （没有） |
| How-to 第一句话怎么说 | （没有） |
| How-to 让智能体读 MyGo 自带的技能 | （没有） |
| How-to 编译报错了怎么办 | （没有） |
| How-to 不开窗口也能看到界面 | （没有） |
| How-to 让应用记住东西 | （没有） |
| How-to 改名字、图标和版本号 | （没有） |
| How-to 发给另一台 Mac：为什么会被拦 | （没有） |
| How-to 在 Mac 上打出 Windows 版 | （没有） |
| How-to 打成网页版 | （没有） |
| Wiki Go | （没有） |
| Wiki 模块（go.mod） | （没有） |
| Wiki 智能体 | （没有） |
| Wiki MyGo | （没有） |
| Wiki beta 版本 | （没有） |
| Wiki 原生界面 | （没有） |
| Wiki webview（网页窗口） | （没有） |
| Wiki 视图 | （没有） |
| Wiki 信号 | （没有） |
| Wiki 绑定（网页调用 Go） | （没有） |
| Wiki 热重载（mygo dev） | （没有） |
| Wiki 测试器（不开窗口的测试） | （没有） |
| Wiki vet（体检） | （没有） |
| Wiki doctor（查环境） | （没有） |
| Wiki 智能体技能 | （没有） |
| Wiki mygo.json（应用的名片） | （没有） |
| Wiki 用户数据目录 | （没有） |
| Wiki 打包（mygo build） | （没有） |
| Wiki .app 和 .dmg | （没有） |
| Wiki 签名 | （没有） |
| Wiki 公证 | （没有） |
| Wiki 门禁（Gatekeeper） | （没有） |
| Wiki 跨平台编译 | （没有） |
| Wiki 网页版（WebAssembly） | （没有） |
| 常见问题 | （没有） |
<!-- source-map:end -->
