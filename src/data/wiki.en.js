// English Wiki entries: same slugs and structure as wiki.js. Only the text fields; slug/see/step/howto come from the Chinese files.
// The entries live in wiki/a.en.js, b.en.js and c.en.js; this file joins them.
// Same voice as the Chinese (docs/MAINTAINING.md): a friend who knows the thing, explaining it plainly. `like` is a picture the reader recognizes,
// `here` is connected sentences, and each myth quotes what the reader might think, then answers it. At most one ==highlight== per entry.
// Site links point at /en/…; official links point at the English docs (mygo.run/docs, addresses in docs/sources/official.json). **Bold** only for words the reader sees on screen.
import { WIKI_A_EN } from "./wiki/a.en.js";
import { WIKI_B_EN } from "./wiki/b.en.js";
import { WIKI_C_EN } from "./wiki/c.en.js";

export const WIKI_GROUPS_EN = {
  "先认识这几样": "Meet these first",
  "窗口里是什么": "What's in the window",
  "做和查": "Building and checking",
  "打包和分发": "Packaging and sharing",
};

export const WIKI_EN = { ...WIKI_A_EN, ...WIKI_B_EN, ...WIKI_C_EN };
