// MyGo 的版本和官方地址：全站只在这里定一次。
// MyGo 还在 beta，几乎每天发版。页面里的命令照官方文档写死版本号（`…/cmd/mygo@v1.0.0-beta.10`），
// 因为 Go 的 @latest 不选预发布版本，会装到旧的 0.x（见 docs/TRIAL.md「版本」）。
// scripts/check-commands.mjs 查页面里的每个版本号都等于这里的 VERSION；
// 换版本：node scripts/sync-docs.mjs --latest，再 node scripts/bump-version.mjs <新版本>（见 docs/MAINTAINING.md「同步」）。

/** 本站核对到的 MyGo 版本（Git 标签，带 v） */
export const VERSION = "v1.0.0-beta.10";
/** 这个标签对应的提交（docs/sources/raw/mygo 检出的就是它） */
export const COMMIT = "b2e5baedde779048793d37941b22182e50256828";
/** MyGo 的仓库（MIT 许可，作者 egoist） */
export const MYGO_REPO = "https://github.com/egoist/mygo";
/** Go 模块路径和命令行工具的路径 */
export const MODULE = "github.com/egoist/mygo";
export const CLI_MODULE = `${MODULE}/cmd/mygo`;
/** 官方文档：英文和中文各一套，路径一样（docs/sources/official.json 里有每一页的地址） */
export const MYGO_DOCS = { en: "https://mygo.run/docs", zh: "https://mygo.run/zh/docs" };
/** 这种语言的页面该链哪一套官方文档：中文页链中文版，其他语言链英文版 */
export const docsFor = (lang) => (lang === "zh" ? MYGO_DOCS.zh : MYGO_DOCS.en);
