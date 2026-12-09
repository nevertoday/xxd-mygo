# 实测记录

本站每一个「你会看到什么」都要有出处：官方文档（`docs/sources/raw/mygo/docs`，英文为准）或这里的实测。
写页面时引用这里的数字，要带上「在一台 Apple 芯片的 Mac 上实测」这样的限定，不要写成所有电脑都一样。

## 2026-12-09，MyGo v1.0.0-beta.10

机器：Apple 芯片 Mac，16 GB 内存，macOS 27.2，Go 1.27.4，Bun 1.4.2，只装了 Xcode 命令行工具（没有完整 Xcode），没有 Apple 开发者证书。

### 版本

- `go list -m github.com/egoist/mygo@latest` 得到 **v0.11.1**，不是 1.0 beta。Go 的 `@latest` 不选预发布版本，所以官方文档的每条命令都写死了 `@v1.0.0-beta.10`。新手照别处抄来的 `@latest` 会装到旧版，接口不一样。
- npm 上 `mygo-cli` 的 `latest` 标签当时是 1.0.0-beta.9，比 Go 模块晚一个版本。
- npm 上另有一个叫 `mygo` 的包，描述是「Compatibility package for mygo-cli」；官方 CLI 文档写的是「npm has an unrelated package named `mygo`」，两处说法不一致，页面里只说「在项目外用 `bunx mygo-cli` 或 `npx mygo-cli`」。
- 三天里（12-07 到 12-09）发了 beta.1 到 beta.10。

### 建项目（原生 UI 模板）

```sh
go run github.com/egoist/mygo/cmd/mygo@v1.0.0-beta.10 init -template native -name "倒数日" days-until
```

- 第一次运行约 57 秒（要下载并编译 CLI）；第二次约 4 秒。
- 结束时打印：

  ```
  Created 倒数日. Next steps:

    cd days-until
    go tool mygo dev      # develop with live reload
    go tool mygo dev -platform ios      # on the iOS simulator (needs Xcode)
    go tool mygo dev -platform android  # on an Android device or emulator (needs Android Studio)
    go test               # test the view without a window
    go tool mygo build    # package the app
  ```

- 建出来的文件：`main.go`、`main_test.go`、`go.mod`、`go.sum`、`mygo.json`、`.gitignore`、`resources/icon.png`，还有 `.agents/skills/mygo-maintenance/` 和 `.agents/skills/mygo-native-modules/` 两个智能体技能（各一个 `SKILL.md` 和 `agents/` 目录）。官方 CLI 文档只提到了 `mygo-maintenance`。
- `mygo.json` 里：`"name": "倒数日"`，`"identifier": "com.example.daoshuri"`（中文名被转成拼音），`"version": "0.1.0"`。Go 模块名是 `dao-shu-ri`。
- 模板的窗口：标题、一个「Your name」输入框、一行「Hello!」、一个带 − 和 + 的计数器。图：`public/img/days-until/template.png`。

### 检查环境

`go tool mygo doctor` 在这台机器上的输出（节选）：

```
✓ go         go version go1.27.4 darwin/arm64
✓ bun        1.4.2
✓ macOS      27.2.1 (WKWebView; macOS 12 or later is required)
- makensis   not found (optional: the Windows installer, https://nsis.sourceforge.io)
- codesign   not found (optional: a Developer ID to sign apps for other Macs)
! xcode      only the command line tools ... (iOS apps need Xcode)
! android    no SDK (needed for Android apps)
```

带 `-` 和 `!` 的都是可选项，不影响做桌面应用。

### 测试

- 模板自带 `main_test.go`：`go test ./...` 通过，第一次约 8 秒（编译），测试本身 0.5 秒。它不开窗口，用 `ui.NewTester` 像用户一样点按钮、打字。
- `go tool mygo vet .` 通过时没有输出。

### 把模板改成「倒数日」

练手应用的源码在 `examples/days-until/`（`main.go` 约 170 行，`main_test.go` 约 90 行）：写一件事、选一天、点「添加」，列表按日期排，显示「还有 N 天 / 就是今天 / 已过 N 天」，可以删除，数据存成 JSON。

这一版是 Claude 照 MyGo 文档写的，过程中编译报了两次错，都被 `go vet` / `go test` 在开窗口之前挡住：

1. `ui.TextInput(...).Label(...).Style(...).OnSubmit undefined (type ui.Element has no field or method OnSubmit)`：`OnSubmit` 是输入框自己的方法，要写在 `.Label()`、`.Style()` 之前。
2. `cannot use func(string) {…} as func() value in argument to ...OnSubmit`：`OnSubmit` 的回调不带参数。

改完以后 `go test ./...` 通过（3 个测试），`go tool mygo vet .` 无输出。

- 窗口的图不是截屏，是测试里 `tt.Image()` 画出来的：`SHOTS=<目录> go test -run TestShots ./...` 生成 `days.png`（`public/img/days-until/days.png`）。中文显示正常。测试器里日期显示成 `12/9/2026`（美式），真实窗口跟随系统的地区格式。
- 数据存在 `mygo.App.Path(mygo.PathUserData)` 下的 `days.json`。macOS 上是 `~/Library/Application Support/倒数日/`。打包后的应用第一次打开会在那里写一个 `window-state.json`（记窗口位置）。

### 打包

```sh
go tool mygo build
```

- 模板应用：约 14 秒，产物 `build/darwin-arm64/tip-jar.app`（9.9 MB）和 `tip-jar-0.1.0-arm64.dmg`（3.2 MB）。
- 倒数日，同时出三种：

  ```sh
  go tool mygo build -platform darwin/universal,windows/amd64,web
  ```

  约 28 秒。产物：

  | 目录 | 文件 | 大小 |
  |---|---|---|
  | `build/darwin-universal/` | `倒数日.app` | 21.3 MB |
  | | `dao-shu-ri-0.1.0.dmg` | 7.2 MB |
  | `build/windows-amd64/` | `倒数日.exe` | 11.2 MB |
  | `build/web/` | `index.html`、`wasm_exec.js`、`icon.png`、`dao-shu-ri.<哈希>.wasm` | wasm 13.0 MB |

  Windows 那一步打印 `Skipping the Windows installer: install NSIS (makensis), or build with -skip-installer`：没装 NSIS 时只出 `.exe`，不出安装包。`.exe` 没有在 Windows 上运行过。

- 签名：`codesign -dv` 显示 `Signature=adhoc`、`TeamIdentifier=not set`；`spctl -a -vv` 对这个 `.app` 的结论是 `rejected`。和官方文档一致：默认的临时签名在打包它的这台 Mac 上能跑，别的 Mac 上会被门禁（Gatekeeper）拦住；要发给别人，需要 Apple Developer Program 的 Developer ID 签名加公证。
- 在本机用 `open` 打开打包好的 `倒数日.app`：能启动，4 秒后占用内存约 108 MB（`ps` 的 RSS，只量了一次）。
- 浏览器版：把 `build/web/` 用本地静态服务器打开，Chrome 里能显示界面（标题、输入框、日期、添加按钮）。没有测在浏览器里数据能不能保存；官方的 notes 示例注明在浏览器里只存在内存里。

### 没有测的

- `go tool mygo dev`（带热重载的开发窗口）：没有长时间开着测；「存盘后自动重建、重启」出自官方文档。
- 网页前端模板（`mygo init` 默认的那种，需要 Bun）：没有建。
- Windows、Linux 上的任何步骤；iOS、Android。
- Developer ID 签名、公证、自动更新。
- 让 Codex、Cursor 等别的智能体读 `.agents/skills/`：只确认了文件存在。

### 开发模式（同一天补测）

在模板项目里运行 `go tool mygo dev -background`（`-background` 让窗口出现时不抢焦点）：

```
  MyGo!!!!! v1.0.0-beta.10  dev

  ○ Finding the signing identity
  ▲ Signing the development app ad hoc: macOS asks again for its permissions and Keychain items after each build. An Apple Development certificate keeps them; Xcode makes one for an Apple ID, free, in Settings > Accounts > Manage Certificates
  ○ Building 倒数日 Dev
  ✓ Built 倒数日 Dev  7.0s

  ➜ Watching for changes
```

- 开发版应用叫「倒数日 Dev」，放在项目的 `.mygo/dev/darwin-arm64/` 里，数据在 `~/Library/Application Support/倒数日 Dev/`，和正式版分开。
- 那条 ▲ 是提示，不是错误：没有 Apple Development 证书时用临时签名，照样能开发。
- 改了 `main.go` 里的一个词并存盘：约 2 秒后打印 `✓ Rebuilt 倒数日 Dev (main.go changed)  2.1s`，应用自动重启。
- 故意改错一处再存盘：

  ```
  ✗ Rebuilding 倒数日 Dev (main.go changed)  465ms
    # dao-shu-ri
    ./main.go:40:70: a.count.Oops undefined (type *ui.Signal[int] has no field or method Oops)
  The previous build keeps running: save a fix to try again.
  ```

  旧窗口还开着，没有被关掉。改回去存盘后，打印 `✓ No change to 倒数日 Dev`（内容和上一次编译成功的一样，所以不重启）。
- 按 Ctrl+C（发 SIGINT）后打印 `○ Stopping 倒数日 Dev`，应用和 `mygo dev` 都退出。

### 写手复测补充（2026-12-09，同一台机器，v1.0.0-beta.10）

- 倒数日单独跑 `go tool mygo build`（只打本机）：

  ```
    ○ Compiling darwin/arm64
    ✓ Compiled darwin/arm64  3.0s
    ○ Signing 倒数日.app
    ✓ Signed 倒数日.app  104ms
    ○ Creating dao-shu-ri-0.1.0-arm64.dmg
    ✓ Created dao-shu-ri-0.1.0-arm64.dmg  7.6s

    ✓ Built 倒数日 0.1.0 in 11.2s

      build/darwin-arm64/
        倒数日.app                       10.3 MB
        dao-shu-ri-0.1.0-arm64.dmg     3.4 MB
  ```

- 用英文名建项目（`-name "Days Until" days-until`）：identifier 是 `com.example.daysuntil`，模块名 `days-until`，init 打印 `Created Days Until. Next steps:`，打包得到 `Days Until.app`（9.9 MB）和 `days-until-0.1.0-arm64.dmg`（3.2 MB）。英文页的练手应用用这个名字和英文按钮；图和引用的终端输出仍是中文那次运行的。
- 编译失败时 `go test` 的最后一行是 `FAIL	dao-shu-ri [build failed]`。
- 只打 `-platform windows/amd64`：`倒数日.exe` 11.2 MB，同样有跳过 NSIS 的那一行。只打 `-platform web`：同样四个文件。
- 没有测：在另一台装了 Go 的 Mac 上重新打包（只是从官方「在打包它的那台 Mac 上能运行」推出来的）；别的 Mac 上门禁弹窗的原文。

### 检查能拦住什么（写手实测，2026-12-09，同一台机器，v1.0.0-beta.10）

在倒数日的副本里故意改错，看哪一样检查会报：

| 改错的地方 | `go test` | `go tool mygo vet .` |
|---|---|---|
| 编译不过（`OnSubmit` 写在 `.Label().Style()` 后面） | `./main.go:122:92: … OnSubmit undefined (type ui.Element has no field or method OnSubmit)`，末行 `FAIL	dao-shu-ri [build failed]` | 停在同一行，退出码 1 |
| 天数算错一天 | `--- FAIL: TestLeft … = "还有 17 天", want "还有 16 天"` | 没有输出 |
| 在界面函数体里直接读了一次信号 | 练手应用测试里的 `tt.Untracked()` 检查失败 | `main.go:120:52: a.days.Get() reads a signal in a view's body, which runs once: …`，`error: 1 native UI issue(s)`，退出码 1 |
| `save()` 里不写文件 | `--- FAIL: TestAddSaveRemove … saved []` | 没有输出 |

- 没改东西再跑一次，`go test` 打印 `ok  	dao-shu-ri	(cached)`。
- `tt.SetDark(true)` 后 `tt.Image()` 得到深色的图；同样的测试跑两次，两张 PNG 逐字节相同。编译好以后出两张图不到一秒。图里没有标题栏和窗口边框。
- `public/img/window-picture/{light,dark}.png` 是另一个小应用（浇花日程，源码在 `examples/watering/`）用同样办法画出来的。

### 版本陷阱和技能（写手实测，2026-12-09，同一台机器）

- 在临时目录里用 `@latest` 建项目（`go run …/cmd/mygo@latest init -template native my-app`）：不报错，打印同样的 Created / Next steps，文件名也一样（两个技能都有），但 `go.mod` 钉的是 v0.11.1。唯一看得出来的是那一行 `go: added github.com/egoist/mygo v0.11.1`。模板的 `main.go` 是 1.0 之前的写法（`ui.Context`、`Clicked()`），1.0 用的是信号。
- `go tool mygo version` 打印 `mygo 1.0.0-beta.10`；`go.mod` 里是 `require github.com/egoist/mygo v1.0.0-beta.10`。
- `go run github.com/egoist/mygo/cmd/mygo@v1.0.0-beta.10 doctor` 在空文件夹里也能跑，不创建任何东西。doctor 的完整输出还有 osslsign、gh、cargo、zig 几行，各人机器不同；xcode 那一行的后半句带一条 sudo 命令，站内不引用。
- `go tool mygo install-skills` 打印 `Installed skills in .agents/skills`。往自带的 `SKILL.md` 里加的一行会被覆盖掉；自己另建的技能文件夹和额外文件保留。
- 用中文名「单词卡片盒」建项目：identifier `com.example.dancikapianhe`，模块名 `dan-ci-ka-pian-he`。

### 改名、Windows、网页版和升级（写手实测，2026-12-09，同一台机器）

- **改名和图标**：把倒数日的副本改成名字「跑步记录」、identifier `com.example.runlog`、版本 0.2.0，换一张 1024×1024 的 PNG。`go tool mygo build` 得到 `build/darwin-arm64/跑步记录.app`（10.0 MB）和 `pao-bu-ji-lu-0.2.0-arm64.dmg`（3.2 MB）；Info.plist 里是新的 identifier 和版本，应用里的 `.icns` 是新图。`go.mod` 的模块名没改，不影响文件名。在 `mygo.json` 里加 `"slug": "run-log"` 后，dmg 叫 `run-log-0.2.0-arm64.dmg`，`.app` 仍是中文名。没有测：改名以后还找不找得到旧数据。
- **Windows**：`-platform windows/amd64` 得到 `跑步记录.exe`（11.1 MB，PE32+ GUI 可执行文件），还打印 `• Copied 1 resources next to the executable`，文件夹里另有 `icon.png` 和一个隐藏的 `.mygo-files`，所以要交给别人的是整个文件夹。
- **网页版**：`-platform web` 得到 `index.html`、`wasm_exec.js`、`icon.png`、`pao-bu-ji-lu.<哈希>.wasm`（13.0 MB）。`go tool mygo dev -web`（不自动开浏览器）打印 `Serving at http://localhost:5174/`，页面返回 200，wasm 的类型是 `application/wasm`；SIGINT 能停掉。
- **升级**：用 `@v1.0.0-beta.8` 建的项目（`go tool mygo version` 打印 `mygo 1.0.0-beta.8`，测试通过）升到 beta.10：
  - `go get -tool github.com/egoist/mygo/cmd/mygo@v1.0.0-beta.10` 打印 `go: upgraded github.com/egoist/mygo v1.0.0-beta.8 => v1.0.0-beta.10`，`go.mod` 只改了 `require` 那一行；
  - `go tool mygo install-skills` 打印 `• Installed skills in .agents/skills`（这两版的技能文件完全一样）；
  - `go tool mygo migrate-ui` 打印 `nothing to migrate`；`go tool mygo vet .` 无输出；测试通过。
  - 用同一条命令换回 beta.8 打印 `go: downgraded …`，测试也通过。
- 没有测：在第二台 Mac 上打开被拦的样子；在要用它的那台 Mac 上重新打包。

### 复核后更正（2026-12-09）

- **数据文件夹和 `SetName`**：练手应用最早的一版在 `main()` 里写了 `mygo.App.SetName("倒数日")`。带着这一行时，开发版（`go tool mygo dev`）和打包版用的是同一个文件夹 `~/Library/Application Support/倒数日/`（实测）；官方 `docs/app.md` 也写明调用 `SetName` 会把两边绑回一起。把这一行删掉以后再测：开发版写到 `倒数日 Dev/`，打包版写到 `倒数日/`，两边分开。`examples/` 里的三个应用现在都不调用 `SetName`，名字只来自 `mygo.json`。
- **名字写在哪**：`mygo.json` 的 `name` 决定 `.app` / `.dmg` / `.exe` 的文件名和系统里显示的名字。窗口标题（`Title:`）和界面上的大字是 init 时写进 `main.go` 的，改 `mygo.json` 不会跟着变。
- **init 要空文件夹**：往一个只有 `.DS_Store` 或 `.claude/` 的文件夹里 `init … .` 会直接报 `error: <路径> is not empty` 并以 1 退出，不会询问。建在一个新的子文件夹里没有这个问题。
- **doctor**：`go` 那一行的 ✓ 只表示找得到 Go，不比较版本（`cmd/mygo/doctor.go`）；只有 macOS 查版本（≥ 12）。缺了必需的东西时那一行是红色的 ✗，最后打印 `some checks failed`。
- **`go tool mygo version`** 打印的版本不带 `v`：`mygo 1.0.0-beta.10`；`@latest` 建的项目打印 `mygo 0.11.1`。
- **模块名**来自应用的名字（「倒数日」→ `dao-shu-ri`），不是文件夹名；官方 `cli.md` 写的是默认取文件夹名。
- **dmg 的名字**：只打本机是 `dao-shu-ri-0.1.0-arm64.dmg`；`darwin/universal` 才是不带架构的 `dao-shu-ri-0.1.0.dmg`。
- **日期**：图里只有日期输入框显示成 `12/9/2026`；列表每一行的 `2026-12-14` 是代码里写死的格式，不跟系统地区走。
- `go test` 的用时每次不同（见过 0.3 到 0.85 秒）；页面上带具体秒数的输出框只是那一次的样子。
- 「三天」指的是发布日期（12-07 到 12-09 发了 beta.1 到 beta.10），本站的实测都在 12-09 一天里。
- 门禁：`spctl` 在打包它的这台 Mac 上对这个应用的结论也是 `rejected`，可它在本机能打开。所以「临时签名只在本机有效」是 MyGo 官方文档的说法，不是机制；Apple 的说明是门禁检查从网上下载来的软件。

- 第一个编译错误，`go test` 的完整输出（`FAIL` 和 `dao-shu-ri` 之间是一个制表符）：

  ```
  # dao-shu-ri [dao-shu-ri.test]
  ./main.go:122:92: ui.TextInput(a.name).Placeholder("比如：交报告").Label("事情").Style(s.Grow(1)).OnSubmit undefined (type ui.Element has no field or method OnSubmit)
  FAIL	dao-shu-ri [build failed]
  FAIL
  ```
- `spctl -a -vv` 那一行的原样是 `build/darwin-universal/倒数日.app: rejected`（路径是打包产物的路径，后面跟结论）。
- 改名那次打包输出的末尾三行（缩进已减少）：

  ```
  build/darwin-arm64/
    跑步记录.app                        10.0 MB
    pao-bu-ji-lu-0.2.0-arm64.dmg     3.2 MB
  ```
- `go tool mygo dev -web` 会自动打开浏览器，是官方文档的说法；实测那次关掉了自动打开。

### 英文名那一遍的输出（写手实测，2026-12-09，同一台机器，`-name "Days Until" days-until`）

- `go tool mygo dev -background`：

  ```
    MyGo!!!!! v1.0.0-beta.10  dev

    ○ Finding the signing identity
    ▲ Signing the development app ad hoc: macOS asks again for its permissions and Keychain items after each build. An Apple Development certificate keeps them; Xcode makes one for an Apple ID, free, in Settings > Accounts > Manage Certificates
    ○ Building Days Until Dev
    ✓ Built Days Until Dev  1.0s

    ➜ Watching for changes
  ```

  运行中替换 `main.go` 打印 `✓ Rebuilt Days Until Dev (main.go changed)  647ms`；SIGINT 打印 `○ Stopping Days Until Dev`；留下 `~/Library/Application Support/Days Until Dev/window-state.json`。
- 用 `examples/days-until-en` 的源码 `go tool mygo build`：

  ```
    MyGo!!!!! v1.0.0-beta.10  build

    ○ Compiling darwin/arm64
    ✓ Compiled darwin/arm64  1.2s
    ○ Signing Days Until.app
    ✓ Signed Days Until.app  28ms
    ○ Creating days-until-0.1.0-arm64.dmg
    ✓ Created days-until-0.1.0-arm64.dmg  3.9s

    ✓ Built Days Until 0.1.0 in 5.4s

      build/darwin-arm64/
        Days Until.app                10.3 MB
        days-until-0.1.0-arm64.dmg     3.3 MB
  ```
- 第一个编译错误在英文示例里重现：`./main.go:126:95: ui.TextInput(a.name).Placeholder("e.g. Hand in the report").Label("What").Style(s.Grow(1)).OnSubmit undefined (type ui.Element has no field or method OnSubmit)`。
- 第二个编译错误的完整一行：`./main.go:122:68: cannot use func(v string) {…} (value of type func(v string)) as func() value in argument to ui.TextInput(a.name).Placeholder("比如：交报告").OnSubmit`。
- 英文名下 `go test` 打印 `PASS` 再 `ok  	days-until	…`，`go tool mygo vet .` 无输出。
- Claude Code 的安装和第一次运行步骤不是实测，是 2026-12-09 读它官方 quickstart 页面后的转述。
