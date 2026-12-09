# Fact-check brief (xxd-mygo)

The site in this folder is an unofficial beginner's tutorial for MyGo (github.com/egoist/mygo). Chinese is at the root and English is under /en/. Its rule: every factual statement about MyGo comes from the official docs at the pinned tag or from the site's own hands-on log. You check that, independently of the writers.

## Sources (local copies; read the ones your pages cite in full)
- Official docs: `docs/sources/raw/mygo/docs/<path>.md` (a link `https://mygo.run/docs/<path>` or `https://mygo.run/zh/docs/<path>` maps to that file; `/docs` is `README.md`, `/docs/ui` is `ui/README.md`). The English files are authoritative. `docs/sources/official.json` lists every page with both URLs.
- Repo README: `docs/sources/raw/mygo/README.md`.
- Hands-on log: `docs/TRIAL.md` (date, machine, MyGo version, what was and was not tested). Practice app source: `examples/days-until/`.
- The pinned version: `VERSION` in `src/data/mygo.js`.

## What to check, sentence by sentence
1. **Supported.** Each claim about MyGo (what a command does, what files appear, what gets printed, options, platforms, limits) is stated or clearly implied by the official page it links or a nearby one, or recorded in TRIAL.md. Plain-language explanation and the writer's own clearly marked examples are fine. Invented options, output or numbers are not.
2. **Qualified.** A TRIAL.md fact says it was a test and on what machine. Something TRIAL.md lists under 「没有测的」 is never written as "you will see".
3. **The reader never writes Go.** No Go syntax lessons, no "open main.go and change…". Code appears only as what the agent wrote, short.
4. **Forbidden content absent.** No `sudo`, nothing that deletes, no advice that weakens OS security (no ways around Gatekeeper, no `xattr`, no `spctl --master-disable`), no prices, no performance claims beyond the README/docs or TRIAL.md, no agent-vendor specifics beyond naming Claude Code and Codex.
5. **Commands and versions.** `node scripts/check-commands.mjs <files>` passes. Beyond that, each command is one the official docs show, used for what the docs say it does.
6. **Links.** Each official link points at a page in `official.json` that supports the sentence, in the page's language. An `#anchor` exists on the live page.
7. **Bold** marks only words visible on screen.
8. **zh and en agree** on every fact.
9. **No copying** of official paragraphs. At most one short quote per page.
10. **Beginner safety.** A reader who has never used a terminal could follow the steps, and is told to read what the agent proposes before approving it.
11. **The page delivers its `sum`** in `src/data/nav.js`.

## What to do
- Fix problems directly in your files only, with the smallest edit: correct, soften to what the source says, or delete. Keep the voice and the rules in `docs/MAINTAINING.md`. Edit zh and en together.
- Don't run `npm run build` or any server. Don't run git commands that change state. Don't touch files outside your list.
- Report: each change (file:line, old claim, what the source says with file and a few words, new text), borderline claims you kept, and counts (claims checked, changed, deleted).
