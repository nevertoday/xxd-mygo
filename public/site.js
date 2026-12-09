// 整站的交互：搜索、目录抽屉、学习进度、检查点、猜一猜、可以改的空、贴给智能体的那段话。
// 单独一个文件（带内容指纹，浏览器缓存），不再每页内嵌一份。页面上要用的文字都从 DOM 的 data-* 里读。
(() => {
  const X = window.Xxd;
  if (!X) return;
  // 外观面板：直接挂 UI Kit 的外观设置组。改了就写进同一份设置，下次打开首帧就是这个样子
  const pop = document.getElementById("site-look-pop");
  X.mountAppearance(pop, JSON.parse(pop.dataset.opts || "{}"));
  X.init(document);

  // 搜索：⌘K / 点按钮，用 xxd 的命令面板
  const pages = JSON.parse(document.getElementById("site-search-index").textContent);
  const items = pages.map((p) => ({ label: p.label, hint: p.hint, keywords: p.keywords, run: () => { location.href = p.href; } }));
  const opts = JSON.parse(document.getElementById("site-search-index").dataset.opts);
  const btn = document.getElementById("site-search");
  btn.addEventListener("click", () => X.openCommandPalette({ items, ...opts }));
  X.bindCommandPalette(items, opts);
  // 全文：各篇正文按小节切好的搜索数据（构建时生成），空闲时或要搜索时加载一次，加进同一个列表
  const idx = document.getElementById("site-search-index");
  let sections = null;
  const loadSections = () => {
    if (sections) return;
    sections = fetch(idx.dataset.sections).then((r) => (r.ok ? r.json() : [])).then((list) => {
      const base = idx.dataset.base.replace(/\/$/, "");
      for (const p of list) items.push({ label: p.label, hint: p.hint, keywords: p.keywords, run: () => { location.href = base + p.href; } });
    }).catch(() => { sections = null; });
  };
  btn.addEventListener("pointerenter", loadSections);
  btn.addEventListener("focus", loadSections);
  addEventListener("keydown", (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") loadSections(); }, true);
  (window.requestIdleCallback || ((f) => setTimeout(f, 1500)))(loadSections);

  // 常见问题：从搜索或链接跳到 #某个问题 时，自动展开它
  const openHash = () => {
    const el = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el && el.tagName === "DETAILS") { el.open = true; el.scrollIntoView({ block: "center" }); }
  };
  openHash();
  addEventListener("hashchange", openHash);

  // 窄屏目录抽屉
  const nav = document.getElementById("site-nav"), scrim = document.getElementById("site-nav-scrim"), menu = document.getElementById("site-menu");
  const toggle = (on) => {
    nav.toggleAttribute("data-open", on); scrim.toggleAttribute("data-open", on);
    menu.setAttribute("aria-expanded", String(on));
    if (on) (nav.querySelector('[aria-current="page"]') || nav.querySelector("a"))?.focus();
    else if (nav.contains(document.activeElement)) menu.focus();
  };
  menu.addEventListener("click", () => toggle(!nav.hasAttribute("data-open")));
  scrim.addEventListener("click", () => toggle(false));
  nav.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.hasAttribute("data-open")) { e.preventDefault(); toggle(false); } });

  // 学习进度。只有一份数据：每个检查点勾了哪几条（xxd-mygo-check:<id>），只存在这个浏览器里。
  // 「这一页做完了」是从它算出来的（全勾上），不另存一份。存不了（无痕、禁用存储）也照常能勾。
  const CK = "xxd-mygo-check:", LAST = "xxd-mygo-last:" + document.documentElement.lang;
  const get = (k) => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch { return null; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const isDone = (id) => { const s = get(CK + id); return Array.isArray(s) && s.length > 0 && s.every(Boolean); };
  // 侧栏里的三课和八步，按顺序：{ id, href, title, el }
  const track = [...nav.querySelectorAll("a[data-check]")].map((el) => ({ id: el.dataset.check, href: el.getAttribute("href"), title: [...el.children].map((c) => c.textContent.trim()).filter(Boolean).join(". "), el }));
  // 侧栏和首页路线上的「做完了」
  const markDone = () => {
    for (const el of document.querySelectorAll("[data-check], [data-lesson-check]")) {
      const ok = isDone(el.dataset.check || el.dataset.lessonCheck);
      el.toggleAttribute("data-done", ok);
      if (el.closest("#site-nav")) {
        let sr = el.querySelector(".site-nav__done");
        if (ok && !sr) { sr = document.createElement("span"); sr.className = "xxd-sr-only site-nav__done"; sr.textContent = nav.dataset.doneLabel; el.append(sr); }
        if (!ok && sr) sr.remove();
      }
    }
    const lessons = [...document.querySelectorAll("[data-lesson-check]")];
    const all = document.querySelector(".roadmap__all");
    if (all) all.hidden = !lessons.length || !lessons.every((li) => li.hasAttribute("data-done"));
  };
  // 记下最后打开的是哪一课、哪一步（首页的按钮用它）
  const here = track.find((p) => p.el.getAttribute("aria-current") === "page");
  if (here) put(LAST, { id: here.id });

  // 检查点：勾选、记住；读者亲手勾完最后一条时，出「去下一步」的按钮，侧栏同时打上勾
  for (const box of document.querySelectorAll("[data-checkpoint]")) {
    const key = CK + box.dataset.checkpoint;
    const inputs = [...box.querySelectorAll("input[type=checkbox]")];
    const done = box.querySelector(".checkpoint__done");
    const saved = get(key) || [];
    inputs.forEach((el, i) => { el.checked = !!saved[i]; });
    const next = document.querySelector('.prevnext a[data-dir="next"]');
    if (done && next && !done.querySelector("a")) {
      const a = document.createElement("a");
      a.className = "xxd-btn checkpoint__next"; a.dataset.variant = "primary"; a.dataset.size = "sm"; a.href = next.getAttribute("href");
      a.textContent = [...next.childNodes].map((n) => n.textContent.trim()).filter(Boolean).join(" ");
      done.append(a);
    }
    const update = (byUser) => {
      const all = inputs.every((el) => el.checked);
      if (done) { done.hidden = !all; done.toggleAttribute("data-fresh", all && byUser === true); }
      if (byUser === true) { put(key, inputs.map((el) => el.checked)); markDone(); }
    };
    inputs.forEach((el) => el.addEventListener("change", () => update(true)));
    update(false);
  }
  markDone();

  // 首页的大按钮：来过的人不再从第 1 课开始。上次那一页没做完就接着它；做完了就给它后面第一个没做完的
  const cta = document.getElementById("home-cta");
  const last = get(LAST);
  if (cta && last) {
    const i = track.findIndex((p) => p.id === last.id);
    const to = i < 0 ? null : !isDone(track[i].id) ? track[i] : track.slice(i + 1).find((p) => !isDone(p.id));
    if (to) {
      cta.href = to.href;
      cta.querySelector("span").textContent = (to === track[i] ? cta.dataset.resume : cta.dataset.next).replace("{title}", to.title);
    }
  }

  // 首页：清掉学习记录。有记录才显示；点两次才清（不弹对话框）
  const reset = document.getElementById("progress-reset");
  if (reset) {
    const mine = () => { try { return Object.keys(localStorage).filter((k) => /^xxd-mygo-(check|last|slot):/.test(k)); } catch { return []; } };
    reset.hidden = !mine().length;
    let armed = false;
    reset.addEventListener("click", () => {
      if (!armed) { armed = true; reset.textContent = reset.dataset.sure; return; }
      for (const k of mine()) { try { localStorage.removeItem(k); } catch {} }
      reset.textContent = reset.dataset.cleared; reset.disabled = true;
      markDone();
      if (cta) { cta.href = cta.dataset.href; cta.querySelector("span").textContent = cta.dataset.label; }
    });
    reset.addEventListener("blur", () => { if (armed && !reset.disabled) { armed = false; reset.textContent = reset.dataset.label; } });
  }

  // 卡住了贴给智能体的那段话：这一页有检查点，就把每一条接进去（放在最后一句前面）。
  // 智能体常常打不开网页，有了这几条它不用看教程也能对照
  const ask = document.querySelector("#askagent-text code"), cp = document.querySelector("[data-checkpoint]");
  if (ask && cp) {
    const lines = ask.textContent.split("\n");
    const items = [...cp.querySelectorAll("li")].map((li, i) => `${i + 1}. ${li.textContent.trim()}`);
    lines.splice(lines.length - 1, 0, ask.closest(".askagent").dataset.checks, ...items);
    ask.textContent = lines.join("\n");
  }

  // 要复制的话里的「空」：读者改成自己的话，记住；清空了就放回例子里的字；回车不换行
  for (const el of document.querySelectorAll(".copy-slot")) {
    const key = "xxd-mygo-slot:" + document.documentElement.lang + ":" + el.dataset.slot;
    // 不认 contenteditable="plaintext-only" 的浏览器（老版本 Firefox）：退回普通可编辑，粘贴时只留文字
    if (!el.isContentEditable) {
      el.contentEditable = "true";
      el.addEventListener("paste", (e) => { e.preventDefault(); document.execCommand("insertText", false, (e.clipboardData?.getData("text/plain") || "").replace(/\s*\n\s*/g, " ")); });
    }
    const mine = get(key);
    if (typeof mine === "string" && mine) el.textContent = mine;
    const sync = () => { el.toggleAttribute("data-edited", el.textContent !== el.dataset.default); };
    sync();
    el.addEventListener("input", () => { const v = el.textContent.replace(/\n/g, " "); if (v.trim() && v !== el.dataset.default) put(key, v); else { try { localStorage.removeItem(key); } catch {} } sync(); });
    el.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); el.blur(); } });
    el.addEventListener("blur", () => { if (!el.textContent.trim()) { el.textContent = el.dataset.default; sync(); } });
  }

  // 猜一猜：点对了显示解释，点错的那个划掉，可以接着选
  for (const box of document.querySelectorAll("[data-quiz]")) {
    const fb = box.querySelector(".quiz__fb"), verdict = box.querySelector(".quiz__verdict"), why = box.querySelector(".quiz__why");
    const opts = [...box.querySelectorAll(".quiz__opt")];
    opts.forEach((b) => b.addEventListener("click", () => {
      const ok = b.dataset.n === box.dataset.quiz;
      b.dataset.state = ok ? "right" : "wrong";
      if (ok) opts.forEach((x) => { x.disabled = true; }); else b.disabled = true;
      fb.hidden = false; fb.dataset.state = ok ? "right" : "wrong";
      verdict.textContent = ok ? box.dataset.right : box.dataset.wrong;
      why.hidden = !ok;
    }));
  }

})();
