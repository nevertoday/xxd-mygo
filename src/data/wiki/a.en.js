// English Wiki entries (part a): same slugs and order as a.js. Only the text fields. See ../wiki.en.js for the rules.
export const WIKI_A_EN = {
  "go": {
    title: "Go", group: "Meet these first",
    one: "Go is a programming language, and also the set of tools that turns code into an app. MyGo apps are written in it and built with it, so your computer needs it installed, but you don't need to learn it.",
    like: "Think of the oven in your kitchen. You don't have to know how to knead dough or judge the heat: someone else prepares the dough, and all you need is an oven at home that you know is plugged in. On this route the agent prepares the dough and Go is the oven. It bakes the code the agent wrote into an app you can open with a double-click.",
    here: [
      "Go's own site calls it an open-source programming language supported by Google ([go.dev](https://go.dev/)). For you it's closer to a tool: once the agent has written the code, Go compiles it, which means translating it into a program the computer can run directly. MyGo's command line tool is a Go program too, and the docs say Go runs it without installing it ([Getting started](https://mygo.run/docs/getting-started)). So on this route ==Go is the only developer tool you install by hand==. The installers are at [go.dev/dl](https://go.dev/dl/), and [Install Go and confirm it works](/en/howto/install-go/) walks through it.",
      "The version has to be recent. The official install notes say Go 1.27 or later (the repository README says 1.27.3 or later), and if you install the current release from the Go site you don't have to think about the difference. A native UI app needs Go and nothing else, while an app with a web-page window also needs Bun. One more thing worth knowing in advance: the first MyGo command you run is slow, because Go has to download MyGo and compile it once. In our test on an Apple-silicon Mac the first run took about 57 seconds and the second about 4. Yours will differ.",
    ],
    myths: [
      "\"I have to learn Go before I can build anything with MyGo.\" You don't. The whole premise of this site is that you don't write Go: the agent writes the code, and you say clearly what you want, read what it proposes to run, and confirm the result is right. This site doesn't teach a single line of Go syntax.",
      "\"I installed Go a while ago, so I'm set.\" Check the version first: have the agent run `go version`, and the number should be 1.27 or later. An older one won't do. The check mark on the Go line of [doctor](/en/wiki/doctor/) only means Go was found. It doesn't compare versions.",
    ],
  },
  "module": {
    title: "Module (go.mod)", group: "Meet these first",
    one: "A module is Go's unit for one project: a folder plus a list called go.mod that records what the project is called and the exact version of everything it uses.",
    like: "Picture a recipe that's written out in detail. It doesn't just say flour and butter, it says how many grams of each and which kind. With that recipe, a different cook in a different kitchen still ends up with the same dish. go.mod is that ingredient list for a project, so on another computer, or six months from now, it still uses the same versions of everything.",
    here: [
      "Go's documentation says a module is identified by a module path, which is declared in a go.mod file together with information about the module's dependencies ([Go Modules Reference](https://go.dev/ref/mod#modules-overview)). A dependency is code someone else wrote that your project uses, and MyGo is one of your project's dependencies. In a project made from the native UI template, `mygo init` writes this list for you. Next to it sits go.sum, which holds checksums. Go's own commands maintain both files, so neither you nor the agent edits them by hand. In our test, creating the project with `-name \"倒数日\"` turned the module's name into the pinyin `dao-shu-ri`. If you see that name in an error later, it means your project.",
      "The part that matters most to you: a native UI project also records MyGo's command line tool in go.mod (Go calls this a [tool](https://go.dev/doc/modules/managing-dependencies#tools)). So when you run `go tool mygo dev` or `go tool mygo build` inside the project folder, you get the version the list pins, and it doesn't quietly change because MyGo shipped another release today ([The mygo CLI](https://mygo.run/docs/cli)). Changing the version takes an explicit request: the docs give a `go get` command with the new version spelled out, which you hand to the agent. The command and the steps are in [Upgrade MyGo](/en/howto/upgrade/).",
    ],
    myths: [
      "\"I have to write go.mod myself.\" You don't. It's there from the moment the project is created, and Go's commands change it when you upgrade. You only need to know what it's for, so that when the agent says it's going to change go.mod, you understand it's touching the project's ingredient list.",
      "\"Running `go tool mygo` in my project uses the newest MyGo.\" It doesn't. It uses the version pinned in go.mod. That's a good thing: a project that packaged fine last month still packages today. For when an upgrade is worth it, see [step 7 of the full guide](/en/guide/7-keep-up/).",
    ],
  },
  "agent": {
    title: "Agent", group: "Meet these first",
    one: "An agent is an AI helper that reads files, edits them and runs commands by itself, like Claude Code or Codex. On this route it writes the Go code, and you don't.",
    like: "Think of a tradesperson you've hired to work in your home. You say you'd like a row of shelves on this wall, and the measuring, drilling and fixing are their job. But before drilling they show you where the holes will go, and they start only once you nod. They do the work, it's your home, so you look at each step.",
    here: [
      "Compared with an AI in a chat window, what an agent adds is doing things. It creates and edits files in your project folder, runs commands in a terminal (the window where commands are typed), and reads the results to decide what to do next. When you build a small tool with MyGo, one round goes roughly like this: you say what you want in plain words, it creates the project, writes code and runs the tests, then tells you what it built and how to open it. One thing needs saying up front: ==those commands run on your own computer, so read what it proposes before you approve==. You don't have to understand every line. But if it wants to delete something, asks for your password, or wants to install something the tutorial never mentioned, stop and ask it why.",
      "MyGo doesn't include an agent. This site uses Claude Code and Codex as its examples: the practice app in our test was written by Claude from MyGo's docs, and we haven't tried other agents one by one. The subscription is your own, and for how to sign up and what it costs, see each vendor's site ([Claude Code](https://claude.com/product/claude-code), [Codex](https://openai.com/codex/)). This site doesn't quote numbers. A project created by MyGo carries notes written for agents, called [agent skills](/en/wiki/agent-skill/), and [How to word the first prompt](/en/howto/first-prompt/) covers how to open the conversation.",
    ],
    myths: [
      "\"Once MyGo is installed, I have an AI that writes for me.\" Not yet. MyGo is a framework for making apps, and there's no AI inside it. You install and sign in to an agent separately, on your own subscription.",
      "\"It said it's done, so it's done.\" Don't take its word alone. Have it run the tests and hand you a picture of the interface. You can read both without reading code, and [step 4 of the full guide](/en/guide/4-check/) shows how.",
    ],
  },
  "mygo": {
    title: "MyGo", group: "Meet these first",
    one: "MyGo is an open-source framework for making desktop apps in the Go language. A window can hold a web page, or native UI that MyGo draws itself.",
    like: "Think of a kit of prefabricated parts for a small house. The wall panels, door frames, windows and the plumbing and wiring hookups are already made, so the builder doesn't start by firing bricks. You tell the builder (here, the agent) what kind of cabin you want, and they put it together from the kit. What the kit saves is the work every app has to redo: how to open a window, add a menu, package the result.",
    here: [
      "The first line of the official README is \"Desktop apps in Go, with native UI or a web frontend\". Each window shows one of two kinds of interface: a web page in the system's own [webview](/en/wiki/webview/), or [native UI](/en/wiki/native-ui/) that MyGo draws on the GPU, and one app can use both. Beyond the window, it also handles the things only desktop apps have, such as menus, a tray icon, dialogs and notifications, and the packaging and code signing at the end ([official docs](https://mygo.run/docs)). The code lives at [github.com/egoist/mygo](https://github.com/egoist/mygo) under the MIT license.",
      "Two things are easy to mix up. First, MyGo isn't software you download and install with a double-click. Its command line tool is a Go program, and once Go is installed, one command with a version in it runs it directly. So \"installing\" on this site really means installing Go. Second, the official docs are an API reference written for developers who know Go. This site is an unofficial beginner tutorial with no connection to MyGo's author. It covers how someone who doesn't write Go has an agent build a small tool with it, and the three beginner lessons all take the native UI route. Whether it fits what you want to make is the subject of [step 0 of the full guide](/en/guide/0-what/).",
    ],
    myths: [
      "\"MyGo is an AI tool that generates apps automatically.\" It isn't. There's no AI in MyGo. It's the material and the tools in your [agent](/en/wiki/agent/)'s hands, and the automatic part is the agent you bring.",
      "\"This is MyGo's official site.\" It isn't. The official docs are at [mygo.run/docs](https://mygo.run/docs). This site only says what the docs state and what our own test showed, and it doesn't speak for the author. Questions about MyGo itself belong in MyGo's own repository.",
    ],
  },
  "beta-version": {
    title: "Beta version", group: "Meet these first",
    one: "A beta is a test release before the final one. MyGo 1.0 is still in beta and ships often, so commands and APIs may change. That's why the commands here that create or upgrade a project spell out a version, and every page says which version it was checked on.",
    like: "Picture a small restaurant during its soft opening. The food is already good to eat, but the menu changes every few days: one dish is renamed today, another is cooked differently tomorrow. Regulars cope by remembering which day's menu they ordered from, instead of asking for \"whatever's newest\".",
    here: [
      "This site is currently checked on `v1.0.0-beta.10`. In the three days from December 7 to 9, 2026, MyGo went from beta.1 to beta.10, so by the time you read this there's very likely a newer one. That's fine. The version a project uses is recorded in its [go.mod](/en/wiki/module/) and doesn't change by itself, and the \"Checked on MyGo …\" badge under each page title tells you which version that page's steps were run on. If a command from the tutorial behaves differently for you, compare those two versions first.",
      "The trap people hit most is `@latest`. Go's documentation says latest selects the highest available release version, and picks a pre-release only when there are no release versions at all ([Go Modules Reference](https://go.dev/ref/mod#version-queries)). A beta is a pre-release, so in our test asking for latest returned v0.11.1, an earlier version with different APIs, and not the 1.0 beta. Every command in the official docs spells out the version, and this site does the same. [Why @latest installs an old version](/en/howto/latest-trap/) shows how to tell whether you ended up on an old one.",
    ],
    myths: [
      "\"Beta means it doesn't work yet.\" That's not what it means. Beta says the commands and APIs may still change. In our test the whole route, from creating a project through running the tests to packaging, worked on an Apple-silicon Mac. It's just that what works today may need rewording a few versions on.",
      "\"Writing `@latest` is the easy option and always gets the newest.\" It's the opposite. While MyGo has no final 1.0 release, it takes you to an old 0.x. Write the full version, the way the official docs do.",
    ],
  },
  "native-ui": {
    title: "Native UI", group: "What's in the window",
    one: "Native UI is an interface that MyGo draws itself on the GPU, written in Go alone: no HTML, no JavaScript, and the window starts no webview.",
    like: "Say you want a picture on your wall. One way is to hang a television and show a photo of the picture on it. That's a web-page window: first you need the television, then the content. The other way is to paint straight onto the wall. That's native UI: there's no television in between, and the picture is simply on the wall.",
    here: [
      "The official docs say this kind of interface is written with MyGo's `ui` package and drawn by MyGo on the GPU, and because the window starts no webview it opens at once and uses little memory. It suits tools, settings, utilities and apps that must start instantly, while rich documents and existing web code belong in a [web-page window](/en/wiki/webview/) ([Native UI](https://mygo.run/docs/ui)). For someone who doesn't write code there's one more practical benefit: this kind of project needs Go and nothing else, with no Bun to install, so there's the least to set up. The three beginner lessons take this route.",
      "The first window of a project made from the native UI template has a title, an input box that says \"Your name\", a line that says \"Hello!\" and a counter with minus and plus buttons (from our test). The project comes with a test that runs without opening a window, so the agent can check its own work right after changing the interface. See [tester](/en/wiki/tester/). How the interface is put together and how it follows the data are the jobs of the [view](/en/wiki/view/) and of [signals](/en/wiki/signal/). For choosing between the two kinds of window, see [step 2 of the full guide](/en/guide/2-two-kinds/).",
    ],
    myths: [
      "\"Native UI means the system's own buttons and input boxes.\" It doesn't. \"Native\" here means it doesn't go through a web page: MyGo draws the interface, and the buttons and inputs are its own. So for what it really looks like, trust the picture the agent hands you and the window you open.",
      "\"If I choose native UI, this app can never show a web page.\" It can. The docs say one app can have windows of both kinds, so you can have the agent add a web-page window later.",
    ],
  },
  "webview": {
    title: "Webview (web-page window)", group: "What's in the window",
    one: "A webview is the part of the operating system that shows a web page inside an app's window. A MyGo web-page window uses it to put a web page in the window as the interface.",
    like: "Imagine a browser with no address bar and no tabs, set into a window. What you see is a web page, except it isn't in your browser, it's in your app's own window. You don't have to bring this \"browser\" along, because every computer's system already has one.",
    here: [
      "The official README lists which one each system uses: WKWebView on macOS, WebView2 on Windows and WebKitGTK on Linux. The page can be built with any web tools, and it calls Go code through a client that MyGo generates, which is called [bindings](/en/wiki/binding/). Run `mygo init` with no options and this is the kind of project you get, one with a web frontend. It needs a few more things than a native UI project: Bun, to run the frontend's tools; on Windows 10 the WebView2 Runtime (Windows 11 includes it); and on Linux, GTK and WebKitGTK ([Getting started](https://mygo.run/docs/getting-started)).",
      "To be clear, this site has not tried the web frontend template. Everything above comes from the official docs, and we haven't seen it with our own eyes. The beginner lessons chose [native UI](/en/wiki/native-ui/) because it needs the least installed. When is a web-page window the right choice? When you already have a web version of the thing, or when the interface is long illustrated text and other content a browser handles best. For choosing, see [step 2 of the full guide](/en/guide/2-two-kinds/), and for the details of web-page windows, read the official [frontend](https://mygo.run/docs/frontend) page.",
    ],
    myths: [
      "\"A web-page window needs an internet connection.\" It doesn't. The docs say packaging builds the frontend first and embeds it in the app. The window shows a page the app carries with it, not one fetched from the internet.",
      "\"With a web-page window, a whole browser gets stuffed into my app.\" It doesn't. MyGo uses the webview the system already has and doesn't bring another.",
    ],
  },
  "view": {
    title: "View", group: "What's in the window",
    one: "A view is a function (a named piece of code) in native UI. It runs once as the window opens and makes the elements in the window, such as the title, the input boxes and the buttons.",
    like: "Think of setting a stage before the show. Before the curtain goes up, the crew puts the table, the chairs and the scoreboard in place once. Nobody tears the stage down and rebuilds it every minute during the performance. The only thing that changes is the number on the scoreboard. The view is that one time the stage is set.",
    here: [
      "Here's how the official docs put it: a view is a plain function that runs once, as the window opens, and makes elements. The elements last as long as the window, and nothing runs again for every frame ([Native UI](https://mygo.run/docs/ui)). So how does the text on screen change? Through [signals](/en/wiki/signal/): the places that show a value follow that value, and everything else stays put.",
      "You don't need to know how to write a view, but you'll meet the word in three places. One is the project's `main.go`, which the docs say holds the app's state, its view and its window. Another is the agent's replies, such as \"I added a delete button to the view\", which means there's one more thing on screen. The third is the checking tool: among the common mistakes `mygo vet` looks for is making elements outside a view. When you see a note like that, paste it to the agent as it is. See [vet](/en/wiki/vet/). A view can also be tested without opening a window. See [tester](/en/wiki/tester/).",
    ],
    myths: [
      "\"Every time the interface changes, the view runs again from the top.\" It doesn't. It runs once when the window opens, and every later change is driven by signals. That's also why the docs list reading a signal directly in a view's body among the mistakes vet checks for.",
      "\"I have to understand the view's code to know whether the interface is right.\" You don't. Have the agent draw a picture of the interface from a test, and look at the picture. [See the interface without opening a window](/en/howto/window-picture/) shows how.",
    ],
  },
  "signal": {
    title: "Signal", group: "What's in the window",
    one: "A signal is a small box in native UI that holds a value that changes. When the value changes, the parts of the interface that show it update by themselves.",
    like: "Think of the electronic price tags on a supermarket shelf. Nobody walks around with a pen changing them one at a time: a number is changed in the back office, and every tag showing that price switches to the new one. The signal is the number in the back office, and the text on screen is the tags.",
    here: [
      "The official docs put it as \"state is signals\": a signal holds a value that can be read and changed. When a signal changes, only the places that read it run again, and only what they change is laid out and painted again ([Native UI](https://mygo.run/docs/ui)). Parts that edit a value, such as an input box or a checkbox, are attached straight to a signal: when you type in the box, that signal is what you change.",
      "Take the practice app, Days Until. Its code has three signals: the things in the list, the name being typed in the input box, and the chosen date. You click add, the list signal changes, and the list in the window gains a row. Nobody \"refreshes\" the interface. You won't write signals, but recognizing the word helps. The agent will say things like \"I added a signal to hold this value\", and build errors mention names like `ui.Signal`. We ran into one in our test. Paste it to the agent as it is, and see [What to do when the build fails](/en/howto/build-error/).",
    ],
    myths: [
      "\"A signal is a network signal, or a notification from the system.\" It's neither. It's only the box behind the interface that holds a value, and it has nothing to do with the network or with notifications.",
      "\"Putting a value in a signal saves it.\" It doesn't. A signal makes the interface follow the value while the window is open. Whether the value is still there after you quit and reopen the app is a separate matter: the app has to write its data to the [user data directory](/en/wiki/user-data/).",
    ],
  },
  "binding": {
    title: "Bindings (a page calling Go)", group: "What's in the window",
    one: "Bindings are the channel through which the page in a web-page window calls Go code: MyGo generates a TypeScript client from the Go code, and the page calls through it. Only projects with a web frontend have them.",
    like: "Think of the order slip between a restaurant's dining room and its kitchen. Guests order in the dining room (the web page), and the kitchen (Go) cooks. The menu is printed from what the kitchen can make today, and when the kitchen adds a dish, the menu is reprinted and the dish is on it. The dining room can't place an order for something that isn't on the menu.",
    here: [
      "The official docs say the frontend calls Go through bound services: you hand MyGo a Go value, and the page can call the methods it exposes. `mygo generate` turns them into a TypeScript client, so a wrong name or type on either side is caught when the code is compiled ([Calling Go from the frontend](https://mygo.run/docs/bindings)). In a project made from the default template that client is `src/mygo.ts`, and `mygo dev` keeps it up to date.",
      "The same page has a sentence that matters more to you: this is how web pages reach Go, while native UI is Go already, calls your code directly and needs none of this. So if you followed the beginner lessons and have a [native UI](/en/wiki/native-ui/) project, you can set this entry aside for now. Knowing it exists is enough. This site hasn't tried the web frontend template either, so everything here comes from the official docs.",
    ],
    myths: [
      "\"My native UI project has no `mygo.ts`. Did I miss an install step?\" You didn't. A native UI project has no web page, so it doesn't need this client.",
      "\"`src/mygo.ts` is an ordinary file I can edit by hand.\" It's generated. The docs mark it \"generated\" right next to its name, and the next generation overwrites it. If the page needs to call one more thing, have the agent change the Go side, and the client is regenerated to match.",
    ],
  },
};
