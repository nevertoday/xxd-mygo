# Shared brief for content writers (xxd-mygo)

## The operator's goal
An independent, unofficial tutorial site (planned at mygo.xiaoxiaodong.ai) about MyGo (github.com/egoist/mygo, "Desktop apps in Go, with native UI or a web frontend"). The positioning is **「不会 Go，也能做出应用」**: the reader does not write Go. They have an AI coding agent (Claude Code, Codex, …) build a small desktop tool with MyGo, from installing Go, to the first prompt, to a packaged app. The official docs (mygo.run/docs, fully translated at mygo.run/zh/docs) are API reference for Go developers. This site is the beginner path they don't cover. Chinese at the root, English under `/en/`.

The sister site in `/Volumes/T7-usb/js/xxd-orca` (read-only for you) is the model for tone and page shapes: it reads like a friend who knows the product explaining it (one core idea per page, a picture or small story first, connected sentences). Read 2 or 3 of its matching pages before you write: `src/pages/start/1-first-agent.mdx`, `src/pages/guide/1-workspaces.mdx`, `src/pages/howto/ask-first.mdx`, `src/data/wiki/a.js` (first two entries), `src/data/faq.js`, and their `/en/` twins. Copy the voice, not the subject.

## Read before writing
1. `docs/MAINTAINING.md` in this project: 「硬规矩」 (seven hard rules), 「核对到哪个版本」, 「让新手学得进去的三样东西」, 「写作规矩」 and 「怎么写」. Follow them exactly.
2. `docs/TRIAL.md`: the hands-on log. Every "what you'll see" that the official docs don't state comes from here, and it lists what was NOT tested.
3. `docs/sources/README.md`: where the official docs copy is, how file paths map to URLs, and notes worth remembering.
4. The official docs for your pages, in full, at the pinned tag: `docs/sources/raw/mygo/docs/**/*.md` (English, authoritative) and `docs/sources/raw/mygo/docs-zh/**/*.md` (Chinese). `docs/cli.md` is the CLI reference. `docs/sources/raw/mygo/README.md` is the repo README.
5. `examples/days-until/` (the practice app's source) and `public/img/days-until/` (real renders of its window).
6. `src/data/nav.js`: the page list, titles, one-line `sum` and the GLOSSARY (`<Term k="…" />` keys). **Your page must deliver what its `sum` promises**: it states what the reader can do after the page.
7. `docs/EXAMPLES.md`: the person and the small tool assigned to your page.
8. `src/components/*.astro`: each component's props are in its header comment.

## The seven hard rules (short form; MAINTAINING has the full text)
1. **Two fact sources only.** A statement about MyGo comes from the official docs copy at the pinned tag, or from `docs/TRIAL.md`. For TRIAL facts say 实测 / "in our test" and on what machine ("on an Apple-silicon Mac"). Not in either → don't write it.
2. **The reader does not write Go.** Never teach Go syntax, never ask the reader to edit code by hand. Teach what to say to the agent, what the agent should run, what the reader will see, and how to tell that it worked. Code is shown only as "what the agent wrote", ten lines at most, never explained line by line.
3. **Commands are ones the official docs show.** Never `sudo`, never anything that deletes, never telling readers to weaken OS security: no "right-click Open to get past Gatekeeper", no `xattr`, no `spctl --master-disable`. Explain what Gatekeeper does and the proper routes: use the app on your own Mac, Developer ID plus notarization, the browser build, the Windows build.
4. **No prices, no performance claims.** Apple Developer Program and agent subscriptions: "see the vendor's site" with a link. Speed, size and memory only as the official README/docs state them or as TRIAL.md measured them, with the machine qualifier.
5. **Agents: Claude Code and Codex as examples.** Nothing vendor-specific we haven't verified (TRIAL.md says whether other agents read `.agents/skills/` was not tested). The reader uses their own subscription. Say plainly that an agent runs commands on the reader's computer and that they should read what it proposes before approving. No scare tone, no shrugging it off.
6. **Unofficial.** Don't speak for MyGo's author. Say what the docs state and what the test showed.
7. **Verify by doing.** Run your steps in your own copy of the practice project under `$TMPDIR` (never inside this repo). Don't open GUI windows where a `ui.NewTester` test or a build shows the same thing. Close any server or app you start, and confirm it is gone.

## Versions and commands
- MyGo is in beta and ships almost daily. The pinned version is `VERSION` in `src/data/mygo.js`. Write commands with the literal version string exactly as the official docs do, e.g. `go run github.com/egoist/mygo/cmd/mygo@v1.0.0-beta.10 init -template native …`. **Never `@latest`** after the module path or `mygo-cli` (Go's latest skips prereleases and installs an old 0.x; see TRIAL.md). To talk about that trap, write `@latest` by itself.
- Every lesson, guide and how-to page has `checked: <VERSION>` in its frontmatter. The layout renders it as a small "Checked on MyGo vX" badge under the title. Keep it. It is your statement that you ran the page's steps on that version.
- Inside a native UI project the CLI is `go tool mygo <subcommand>`. Use subcommands and flags exactly as `docs/cli.md` has them, single dash (`-platform`, not `--platform`).
- `node scripts/check-commands.mjs <your files>` checks all of this against the local `cli.md`. It also runs as part of `check-page.mjs`.

## Wording
- **`**bold**` is only for words the reader sees on screen**: a button in the practice app (**添加**, **删除**), a macOS dialog button. The practice app's labels are Chinese, so an en page writes the label as the screen shows it and glosses it once: **添加** (Add). For emphasis use `<strong>` (in wiki/faq data strings, rephrase instead; `==highlight==` at most once per entry). Product names (MyGo, Go, Claude Code, Codex, Xcode) are not bold.
- Site vocabulary (zh / en): 智能体 / agent (first use on a page: 「能自己读文件、改文件、运行命令的 AI，比如 Claude Code、Codex」) · 原生界面 / native UI · 网页窗口 / a web-page window · 打包 / packaging · 签名 / code signing · 公证 / notarization · 门禁 / Gatekeeper · 终端 / terminal · 热重载 / live reload · 模块 / module · 练手应用「倒数日」 / the practice app, Days Until. First use on a page gets a `<Term>` and a one-clause explanation. The reader never learned programming, so "compile", "terminal" and "dependency" need a clause too.
- Official links: zh pages link the Chinese docs (`https://mygo.run/zh/docs/<path>`), en pages the English docs (`https://mygo.run/docs/<path>`). Take both addresses from `docs/sources/official.json`. Use an `#anchor` only when you have seen that id on the live page (Chinese pages use Chinese anchors such as `#安装`); when unsure, link the page without an anchor.

## Examples and prompts
- The three lessons build Days Until. Other pages use the person and tool `docs/EXAMPLES.md` assigns them: small personal tools that many kinds of people in any country might want. No brands, nothing country-specific, money as bare numbers without a currency. Pain first, then the fix. Don't reuse another page's person or tool.
- Prompts the reader gives an agent sound like talking to a capable friend, each one different in shape, and they go in `<Copy>`. A good one says what the reader wants, what counts as done, and how the agent should show the result (run the tests, hand over a picture, say how to open it). Use `[[…]]` slots for the few words a reader would change for their own tool.
- What an agent says back, or what a terminal prints, goes in `<Reply>` (its default title already says 示意 / Illustration). Terminal output is either quoted as TRIAL.md recorded it or clearly an illustration. Don't mix the two, and don't invent exact output.
- Pictures of the app window are renders from a test (`tt.Image()`, see TRIAL.md), placed in `public/img/` and shown with `<Shot>`. Say in the caption that it is not a screenshot.

## Files
- Write only the files your brief lists, zh and `/en/` twin together, same facts, same structure, same components in the same order. Don't edit `src/data/nav.js`, `src/data/mygo.js`, `src/data/figs.js`, `src/data/ui.js`, scripts, or files another writer owns. List needed changes in your report (new glossary terms, a `sum` that no longer fits, a figure you want and where: say what relation it should show).
- The skeleton pages contain one hidden comment (`{/* 待写：… */}` / `{/* TBD: … */}`) and a placeholder `tldr`: replace both. Frontmatter:
  - lesson: `layout, lesson, checked, tldr, description`
  - guide: `layout, step, need (optional), checked, tldr, description`
  - how-to: `layout, slug, step, time (optional), for (optional), checked, tldr, description`
  `tldr` says in one sentence what the reader can do after the page (zh ≤ 60 chars). Quote a frontmatter value that contains `: ` or starts with `[`.
- Wiki and FAQ are data (`src/data/wiki/*.js` + `.en.js`, `src/data/faq.js` + `faq.en.js`). A wiki skeleton entry has a `todo` saying what to cover: fill `one`, `like`, `here`, `myths`, then delete `todo` in both languages. FAQ groups list planned questions in `todo`: move each into `items` as you write it.
- Length: a lesson 900–1400 Chinese characters of prose plus components; a guide step 1000–1600; a how-to 500–900; a wiki entry like the sister site's. English about the same content, not longer.
- Site links go to pages only (`/guide/1-setup/`, `/en/guide/1-setup/`), never to another page's heading.

## Checks before you report
- `node scripts/check-page.mjs <all your mdx files>` passes (MDX compiles, placeholders gone, components imported, Term keys and links valid, zh/en component counts equal, commands and versions valid, `checked` present).
- For data files: `node scripts/check-commands.mjs <files>` passes and `node -e "import('./src/data/wiki.js')"` loads.
- **Do not run `npm run build`, `npm run dev`, or any server in this folder** (other writers share it; the maintainer builds). Don't run git commands that change state (no commit, no checkout, no stash).
- No bare `<`, `{`, `}` in MDX prose; one `<mark>` per page at most.

## Report
Files written; for each page its one core idea; the official pages and TRIAL.md sections each relies on; which steps you ran yourself, on what machine and MyGo version, and anything that differed from TRIAL.md; statements you couldn't source (and left out); commands the checker rejected that you believe are real; figures you'd like (page, place, what it shows); glossary or nav changes you need.
