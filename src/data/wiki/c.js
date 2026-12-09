// Wiki 条目（第 c 部分）。结构和写法见 ../wiki.js 开头的说明。英文在 c.en.js，slug 和顺序要一样。
export const WIKI_C = [
  // ---------- 打包和分发 ----------
  {
    slug: "build", title: "打包（mygo build）", group: "打包和分发",
    one: "打包是把项目变成一个能双击打开、能交到别人手里的应用。在 MyGo 里是一条命令 `mygo build`：它编译代码，再按系统把产物装好，放进项目的 `build/` 文件夹。",
    like: "像把厨房里做好的菜装盒。菜在锅里也能吃，可是端不出门；装进盒子、盖好、贴上名字，才是一份能带走的饭。项目文件夹里的代码就是锅里的菜，打包出来的应用才是那个盒子。",
    here: [
      "在原生界面的项目里，命令是 `go tool mygo build`。官方文档说它做这几件事：编译出正式版的应用，把配置里的名字、标识符、版本写进去，按系统放进 `build/<系统>-<架构>/`，再把能签的名签上（[构建与分发](https://mygo.run/zh/docs/distribution)）。不加选项时，它只给你正在用的这台电脑的系统打包：在 Mac 上得到一个 `.app` 和一个 `.dmg`，在 Windows 上是一个 `.exe` 和一个安装包，在 Linux 上是可执行文件和几种安装包。名字和版本来自 [mygo.json](/wiki/mygo-json/)。",
      "我们在一台 Apple 芯片的 Mac 上实测过：模板应用打包大约 14 秒，得到的 `.app` 是 9.9 MB，`.dmg` 是 3.2 MB；给倒数日同时打 Mac 通用版、Windows 版和网页版，大约 28 秒。这些数只是那台机器上的，你的会不一样。打出来的 `.app` 在这台 Mac 上双击就能开。==打包只是「做出来了」，「别人能不能打开」是另一件事==：默认用的是临时[签名](/wiki/code-signing/)，官方文档说这样的应用在打包它的那台 Mac 上能运行，到了别的 Mac 上会被[门禁](/wiki/gatekeeper/)拦住。两件事怎么分开想，见[完整教程第 6 步](/guide/6-ship/)。",
    ],
    myths: [
      "「打包成功，就可以发给任何人了。」还不行。在你自己的 Mac 上它能开；直接发到别人的 Mac 上会被门禁拦住。有哪几条路，先看[发给另一台 Mac：为什么会被拦](/howto/share-mac/)。",
      "「打包会动我的代码，万一打坏了怎么办？」产物都放在 `build/` 这个文件夹里，和代码分开。对结果不满意，让智能体改了代码再打一次就是了。",
    ],
    step: 6, see: ["dmg","code-signing","cross-compile"],
  },
  {
    slug: "dmg", title: ".app 和 .dmg", group: "打包和分发",
    one: "在 macOS 上打包会得到两样东西：`.app` 是应用本身，双击就运行；`.dmg` 是一个磁盘映像，里面装着这个 `.app`，是拿来交给别人安装用的。",
    like: "`.app` 像一件组装好的家具，摆在那儿就能用。`.dmg` 像运这件家具的纸箱：收到的人打开箱子，把家具搬进屋里，箱子就可以收起来了。你要的是家具，可是搬运的时候，一个封好的箱子比裸着的家具方便。",
    here: [
      "官方文档的说法是：`mygo build` 做出一个应用包（app bundle），给它签名，再把它放进一个磁盘映像，映像打开后的窗口会请用户把应用拖到「应用程序」文件夹里（[构建与分发](https://mygo.run/zh/docs/distribution)）。在访达里，`.app` 看起来是一个图标，其实是一个包：程序、图标和应用带着的资源文件都在里面。",
      "在一台 Apple 芯片的 Mac 上实测，只给本机打包时，产物在 `build/darwin-arm64/` 下：`倒数日.app` 是 10.3 MB，`dao-shu-ri-0.1.0-arm64.dmg` 是 3.4 MB。打 Mac 通用版的话在 `build/darwin-universal/` 下，`.dmg` 的名字不带 `-arm64`。`.dmg` 的名字是拼音加版本号，原因在 [mygo.json](/wiki/mygo-json/) 那一条。自己用的话，双击 `.app` 就行，或者把它拖进「应用程序」。要交给别人，递过去的通常是 `.dmg`。可是装在什么里面，并不决定对方打不打得开，那要看[签名](/wiki/code-signing/)和[公证](/wiki/notarization/)。",
    ],
    myths: [
      "「.dmg 就是应用，双击它就是在运行应用。」不是。双击 `.dmg` 只是打开箱子，里面的 `.app` 才是应用。把 `.app` 拖进「应用程序」以后，`.dmg` 就用不着了。",
      "「装进 .dmg 再发，就不会被系统拦了。」不会因为这个放行。系统看的是里面的应用是谁签的名、有没有公证，和它装在什么里面没有关系。",
    ],
    step: 6, see: ["build","gatekeeper"],
  },
  {
    slug: "code-signing", title: "签名", group: "打包和分发",
    one: "签名是给应用盖一个章，说明它是谁做的、做好以后有没有被人改过。系统靠这个章决定放不放行。MyGo 默认盖的是临时签名（ad hoc），上面没有查得到的开发者身份。",
    like: "像包裹上的封条和寄件人签名。封条完好，说明路上没人拆过；签名查得到是谁，出了问题找得到人。临时签名像你自己在封条上写了「本人」两个字：你自己当然认得，可是到了别人手里，没人查得到「本人」是谁。",
    here: [
      "Apple 的说明是：代码签名由开发者用 Apple 签发的 Developer ID 证书来做，验证这个签名，可以向用户证明软件从签好以后没有被改动过；不走 App Store 分发的应用，要有 Developer ID 签名并经过 Apple [公证](/wiki/notarization/)，才能在默认的门禁设置下运行（[macOS 中的 App 代码签名进程](https://support.apple.com/zh-cn/guide/security/sec3ad8e6e53/web)）。Developer ID 证书要加入 [Apple Developer Program](https://developer.apple.com/cn/programs/) 才能申请，费用以 Apple 官网为准，本站不写数字。",
      "MyGo 这一边，官方文档写得很直接：默认用临时签名（ad hoc）的应用，在打包它的那台 Mac 上能运行，到了别的 Mac 上会被[门禁](/wiki/gatekeeper/)拦住；要发给别人，就用 Developer ID 签名并让 Apple 公证（[构建与分发](https://mygo.run/zh/docs/distribution)）。实测里，打出来的倒数日签名一栏显示的是 `adhoc`，开发团队那一栏是空的，在打包它的那台 Mac 上能正常打开。有意思的是，用系统自带的工具评估它，在这台 Mac 上得到的结论也是 `rejected`。所以「只在打包它的那台 Mac 上能运行」是 MyGo 文档的说法，不是说签名认得机器：按 Apple 的说明，门禁检查的是从外面来的软件，本机做出来的不在此列。Developer ID 签名和公证本站没有实测过。别的几条路，见[发给另一台 Mac：为什么会被拦](/howto/share-mac/)。",
    ],
    myths: [
      "「签了名，就是 Apple 检查过、认可过这个应用。」不是。签名是开发者自己盖的章，说的是「这是我做的，没被改过」。Apple 来检查的那一步叫公证，是另一件事。",
      "「临时签名等于没签，所以我自己也用不了。」用得了。官方文档这么写，实测也是：在打包它的那台 Mac 上，它正常运行。只做给自己用的小工具，到这一步就够了。",
    ],
    step: 6, howto: "share-mac", see: ["notarization","gatekeeper"],
  },
  {
    slug: "notarization", title: "公证", group: "打包和分发",
    one: "公证是把签好名的应用提交给 Apple，由它的自动系统检查里面有没有恶意内容。通过以后应用带上一张凭证，别的 Mac 上的门禁认这张凭证。",
    like: "像机场的行李安检。箱子过一遍机器，没查出违禁品，就贴一张「已检」的标签，后面的关口看到标签就放行。安检员不关心你箱子里的衣服好不好看，他只查有没有不该带的东西。",
    here: [
      "Apple 的文档这样讲：公证服务是一套自动系统，扫描软件里有没有恶意内容、检查代码签名有没有问题，很快把结果还给你；没有问题，就生成一张凭证让你附在软件上。它还特意写了一句，公证不是 App Review，也就是说和上架 App Store 的审核不是一回事。要公证，应用得先用 Developer ID 证书签好名，临时签名不行（[分发前对 macOS 软件进行公证](https://developer.apple.com/cn/documentation/security/notarizing-macos-software-before-distribution)）。",
      "在 MyGo 里，官方文档说在配置里写上签名用的身份和公证的设置以后，`mygo build` 会给应用签名、提交给公证服务、把凭证附到应用上，再对磁盘映像做同样的事（[构建与分发](https://mygo.run/zh/docs/distribution)）。这一步本站没有实测过，因为它需要 Apple Developer Program 的账号。所以这里只讲它是什么，具体怎么配，请看官方那一页的「Signing and notarization」一节，让智能体照着做，并且先读它提议的每一步。费用以 [Apple 官网](https://developer.apple.com/cn/programs/)为准。",
    ],
    myths: [
      "「公证就是上架 App Store。」不是。公证过的应用仍然是你自己分发的，Apple 的文档明说它不是 App Review。",
      "「公证通过，说明 Apple 觉得这个应用不错。」它只说明自动检查没有发现已知的恶意内容。应用好不好用、有没有 bug，公证不管。",
      "「我没有 Developer ID，先公证一下总比没有强。」做不到。Apple 的文档要求公证的软件必须是 Developer ID 签名的，临时签名的不收。",
    ],
    step: 6, howto: "share-mac", see: ["code-signing","gatekeeper"],
  },
  {
    slug: "gatekeeper", title: "门禁（Gatekeeper）", group: "打包和分发",
    one: "门禁是 macOS 自带的一道安全检查，英文叫 Gatekeeper：下载来的、别人发来的应用第一次打开时，它要确认这个应用出自查得到身份的开发者、经过了 Apple 公证、而且没被改动过。",
    like: "像小区门口的门卫。住户进出他不拦；来了一位他不认识、又拿不出登记的访客，他会先拦下来。门卫不是说这位访客是坏人，他只是没办法确认对方是谁。你做的应用到了朋友的 Mac 上，就是这样一位「没登记的访客」。",
    here: [
      "Apple 的说明是：用户下载并打开 App Store 以外的应用时，门禁会验证软件来自已认证的开发者、经过 Apple 公证确认不含已知的恶意内容、并且没有被改动（[门禁和运行时保护](https://support.apple.com/zh-cn/guide/security/sec5599b66df/web)）。你用 MyGo 打包出来的应用，默认只有临时[签名](/wiki/code-signing/)：既没有查得到身份的开发者签名，也没有公证。MyGo 的官方文档说，这样的应用在打包它的那台 Mac 上能运行，到了别的 Mac 上会被门禁拦住。前一半我们实测过；它在本机能开，是因为本机做出来的东西不算「从外面来的」。",
      "正路有四条。第一，就在自己的 Mac 上用；要用它的是另一台 Mac 的话，照官方文档那句话推，可以在那台 Mac 上装好 Go，把项目文件夹拷过去，自己运行一次 `go tool mygo build`，不用装智能体（这一条我们没有在第二台 Mac 上试过，数据也不会跟着项目过去）。第二，打成[网页版](/wiki/wasm/)，发一个网址。第三，对方用 Windows，就打一个 Windows 版，见[跨平台编译](/wiki/cross-compile/)。第四，Developer ID 签名加[公证](/wiki/notarization/)，这是把 Mac 应用正经交给别人的路，要加入 Apple 的付费开发者计划，费用见 Apple 官网。最常见的情况是朋友也用 Mac、你又不想加入开发者计划：先试网页版。每条路要准备什么，在[发给另一台 Mac：为什么会被拦](/howto/share-mac/)。另外，macOS 给使用者本人留了放行的入口，Apple 的[说明页](https://support.apple.com/zh-cn/102445)上有。那是收到应用的人自己的决定，本站不带着做。",
    ],
    myths: [
      "「被拦住，说明我的应用有问题，或者智能体写了什么不好的东西。」不能这么推。门禁拦它，只是因为它没有可查证的签名和公证。应用本身做得对不对，要看测试，不看门禁。",
      "「在我的 Mac 上能打开，说明到哪台 Mac 上都能打开。」不是。MyGo 的官方文档写的就是：临时签名的应用在打包它的那台 Mac 上能运行，到了别的 Mac 上会被拦住。",
    ],
    step: 6, howto: "share-mac", see: ["code-signing","notarization","wasm"],
  },
  {
    slug: "cross-compile", title: "跨平台编译", group: "打包和分发",
    one: "跨平台编译是在一台电脑上，给另一种系统做出应用：比如在 Mac 上打出 Windows 用的 `.exe`，不用另找一台 Windows 电脑。",
    like: "像一家工厂给同一款台灯配不同国家的插头。灯是同一盏，出厂时按要去的地方换上对应的插头，工厂不用搬到那个国家去。你的应用是那盏灯，系统是插头，你的电脑就是那家工厂。",
    here: [
      "官方文档给的理由是 MyGo 是纯 Go 写的，不需要 cgo，所以任何一台机器都能给每个平台编译。做法是给打包命令加一个 `-platform`，后面列出要的目标，用逗号隔开，比如 `go tool mygo build -platform darwin/universal,windows/amd64`，其中 `darwin/universal` 是把 Apple 芯片和 Intel 两种 Mac 合在一个应用里。文档同时说了限制：有些步骤要用到那个平台自己的工具，在别的系统上会跳过并打印一行说明，比如 macOS 应用的签名和磁盘映像只能在 macOS 上做，Windows 的安装包在别的系统上要装了 NSIS 才做（[构建与分发](https://mygo.run/zh/docs/distribution)）。",
      "在一台 Apple 芯片的 Mac 上实测：同时打 Mac 通用版、Windows 版和网页版，大约 28 秒，`build/windows-amd64/` 下得到一个 11.2 MB 的 `倒数日.exe`。那台 Mac 没装 NSIS，所以终端里有一行以 `Skipping the Windows installer` 开头的话，意思是只出 `.exe`、不出安装包，这不是出错。有一件事必须照实说：==这个 `.exe` 我们没有在 Windows 上运行过==，Windows 和 Linux 上的任何步骤本站都没有测。打出来以后，请先在一台真的 Windows 电脑上试过，再交给别人，见[在 Mac 上打出 Windows 版](/howto/windows-build/)。",
    ],
    myths: [
      "「要打 Windows 版，得先有一台 Windows 电脑。」打包不用，官方文档说任何机器都能给每个平台编译。可是试一试它能不能用，还是得有一台。",
      "「终端里出现 Skipping，说明 Windows 版打失败了。」没有失败。那一行说的是跳过了安装包这一步，`.exe` 照样出来了。想要安装包，官方文档说要装 NSIS。",
    ],
    step: 6, howto: "windows-build", see: ["build"],
  },
  {
    slug: "wasm", title: "网页版（WebAssembly）", group: "打包和分发",
    one: "网页版是把原生界面的应用编成能在浏览器里运行的样子。靠的是 WebAssembly，一种浏览器能直接运行的程序格式。产物是一个静态网站的文件夹。",
    like: "像把同一出戏搬到另一个剧场去演。剧本、演员都没换，可是这个剧场没有吊杆、没有升降台，要用到这些机关的几场戏就演不了。浏览器就是那个新剧场：界面照样画得出来，可是托盘、通知这些桌面上才有的东西，这里没有。",
    here: [
      "WebAssembly 的官网说它是一种给编程语言当编译目标的格式，为的是让程序能部署到网页上（[webassembly.org](https://webassembly.org/)）。MyGo 的官方文档说，原生界面的应用不用改就能编成 WebAssembly 在浏览器里运行，窗口画在页面的画布上（[浏览器](https://mygo.run/zh/docs/ui/browsers)）。命令是 `go tool mygo build -platform web`，产物在 `build/web/` 里。实测里这个文件夹有 `index.html`、`wasm_exec.js`、图标和一个 `.wasm` 文件，倒数日的 `.wasm` 是 13.0 MB（一台 Apple 芯片的 Mac 上打的）。把这个文件夹放到一个本地的静态服务器上，Chrome 里看得到界面：标题、输入框、日期、添加按钮都在。",
      "它是把应用交给别人的一条路：把这个文件夹交给一个静态网页托管服务（替你把一个文件夹放到网上、给你一个网址的服务）以后，对方收到的是一个网址，用浏览器打开就行，不经过下载和安装这一步。托管这一步我们没有实测。还要知道网页版少了什么。官方文档列了在浏览器里没有的东西：网页窗口、应用菜单和程序坞菜单、托盘、通知、全局快捷键、文件对话框。还有一件事我们没有测：在浏览器里，数据能不能保存下来。你的应用要记东西的话，先让智能体在网页版里验证这一点。怎么打、怎么看，见[打成网页版](/howto/web-build/)。",
    ],
    myths: [
      "「打出来以后，双击 index.html 就能看。」官方文档说的是要通过 HTTP 来提供这个文件夹。在自己电脑上看，官方的办法是 `go tool mygo dev -web`：它在本机起一个地址并用浏览器打开，实测打印的是 `Serving at http://localhost:5174/`，看完按 Ctrl+C 停掉。",
      "「网页版和桌面版功能一模一样。」界面一样，桌面才有的那些没有：菜单、托盘、通知、文件对话框这些，官方文档写明在浏览器里没有对应的东西。",
    ],
    step: 6, howto: "web-build", see: ["build","native-ui"],
  },
];
