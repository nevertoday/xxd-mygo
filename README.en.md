<div align="center">

# MyGo for beginners (unofficial)

[中文](./README.md) · **English**

### You don't need to know Go to build an app

[MyGo](https://github.com/egoist/mygo) is an open-source framework for building desktop apps in Go. This guide is for people who don't write Go:<br>you bring the idea and have an AI agent such as Claude Code or Codex write it with MyGo, from installing Go and wording the first request to packaging an app that opens with a double-click.

<sub>Unofficial · free · open source · Chinese and English</sub>

</div>

## What this is, and what it isn't

- **It is** a beginner's path: three lessons that build one practice app, Days Until (name a thing, pick a date, see how many days are left). The agent writes all the Go code.
- **It is not** MyGo's official documentation. It is not affiliated with MyGo's author and does not speak for the project. For APIs, commands and platform details, the [official docs](https://mygo.run/docs) ([Chinese](https://mygo.run/zh/docs)) and the [repository](https://github.com/egoist/mygo) are the source of truth.
- **Status**: a skeleton. The site structure, shell and check scripts are in place, the pages are still being written, and nothing is deployed. The planned address is mygo.xiaoxiaodong.ai.

## Content rules

- Every statement about MyGo comes either from a copy of the official docs at a pinned tag, or from this repository's hands-on log, [docs/TRIAL.md](./docs/TRIAL.md), which records the date, machine and version. If it is in neither, it isn't written.
- MyGo is in beta and ships often. The version this guide was checked on is in [src/data/mygo.js](./src/data/mygo.js) and under every page title. `npm run check` compares every command on the site with the official CLI reference.
- The reader doesn't write Go. Pages teach what to say to the agent, what it should run, what you will see, and how to tell that it worked.
- Nothing that weakens the operating system's security, and no prices.

The full rules are in [docs/MAINTAINING.md](./docs/MAINTAINING.md) (in Chinese).

## Run it locally

```bash
npm install
node scripts/sync-docs.mjs   # fetch the copy of MyGo's official docs into docs/sources/raw/ (the checks need it; not committed)
npm run dev                  # http://localhost:4481 ; stop it when you're done
npm run build                # output in dist/
npm run check                # after a build: whole site, commands and versions, official links, examples
```

## Layout

| Where | What |
| --- | --- |
| `src/pages/` | Beginner track (`start/`), full guide (`guide/`), how-tos (`howto/`); Chinese at the root, English under `en/` |
| `src/data/` | Site structure (`nav.js`), MyGo's version and addresses (`mygo.js`), wiki, FAQ, interface text |
| `examples/days-until/` | Go source of the practice app, Days Until |
| `docs/` | Maintenance notes, the writers' brief, the hands-on log, the example library |
| `scripts/` | Check and sync scripts |

## Disclaimer

This is an unofficial guide to MyGo, not affiliated with MyGo's author. MyGo is open-source software from [egoist/mygo](https://github.com/egoist/mygo) under the MIT License.

The text and code of this guide are released under the MIT License. The interface uses [xxd-ui-kit](https://github.com/nevertoday/xxd-ui-kit) (the files under `public/xxd/` are not covered by MIT; see the LICENSE there). If something no longer matches, please open an issue at [nevertoday/xxd-mygo](https://github.com/nevertoday/xxd-mygo).
