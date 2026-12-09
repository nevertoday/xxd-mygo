<div align="center">

# MyGo 新手教程（非官方）

**中文** · [English](./README.en.md)

### 不会 Go，也能做出应用

[MyGo](https://github.com/egoist/mygo) 是一个用 Go 做桌面应用的开源框架。这个教程写给不会 Go 的人：<br>你出主意，让 Claude Code、Codex 这类 AI 智能体用 MyGo 来写，从装好 Go、说出第一句话，到打包出一个能双击打开的应用。

<sub>非官方 · 免费 · 开源 · 中文和英文</sub>

</div>

## 这是什么，不是什么

- **是**一条新手路：三节课做同一个练手应用「倒数日」（写一件事、选一天，看还剩几天），Go 代码全由智能体来写。
- **不是** MyGo 的官方文档，和 MyGo 的作者没有关系，不代表官方。MyGo 的接口、命令、平台细节，以[官方文档](https://mygo.run/zh/docs)（[英文](https://mygo.run/docs)）和[仓库](https://github.com/egoist/mygo)为准。
- **现在的状态**：骨架。站点结构、外壳和检查脚本都在，页面还在写，没有上线。计划的地址是 mygo.xiaoxiaodong.ai。

## 内容的规矩

- 关于 MyGo 的每一句话，要么出自官方文档在某个标签上的副本，要么出自本仓库的实测记录 [docs/TRIAL.md](./docs/TRIAL.md)（写明日期、机器和版本）。两边都没有的，不写。
- MyGo 还在 beta，更新很勤。教程核对到的版本写在 [src/data/mygo.js](./src/data/mygo.js)，每页标题下面也有；`npm run check` 会把页面里的每条命令和官方的命令行文档比一遍。
- 读者不写 Go。页面教的是跟智能体说什么、它应该运行什么、你会看到什么、怎么知道成了。
- 不教削弱系统安全的做法，不写价格。

完整的规矩在 [docs/MAINTAINING.md](./docs/MAINTAINING.md)。

## 本地运行

```bash
npm install
node scripts/sync-docs.mjs   # 把 MyGo 官方文档的副本拉到 docs/sources/raw/（检查要用，不进仓库）
npm run dev                  # http://localhost:4481 ，用完关掉
npm run build                # 输出到 dist/
npm run check                # 构建以后跑：整站、命令和版本、官方链接、例子
```

## 目录

| 在哪 | 是什么 |
| --- | --- |
| `src/pages/` | 新手入门（`start/`）、完整教程（`guide/`）、How-to（`howto/`），中文在根、英文在 `en/` |
| `src/data/` | 站点结构（`nav.js`）、MyGo 的版本和地址（`mygo.js`）、Wiki、常见问题、界面文字 |
| `examples/days-until/` | 练手应用「倒数日」的 Go 源码 |
| `docs/` | 维护说明、写手须知、实测记录、例子场景库 |
| `scripts/` | 检查和同步脚本 |

## 声明

本站是 MyGo 的非官方教程，和 MyGo 的作者没有关系。MyGo 是 [egoist/mygo](https://github.com/egoist/mygo) 的开源软件（MIT 许可）。

本教程的文字和代码以 MIT 许可发布。界面用 [xxd-ui-kit](https://github.com/nevertoday/xxd-ui-kit)（`public/xxd/` 下的文件不在 MIT 范围内，见其中的 LICENSE）。发现哪里对不上了，欢迎到 [nevertoday/xxd-mygo](https://github.com/nevertoday/xxd-mygo) 提 issue。
