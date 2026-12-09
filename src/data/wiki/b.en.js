// English Wiki entries (part b): same slugs and order as b.js. Only the text fields. See ../wiki.en.js for the rules.
export const WIKI_B_EN = {
  "live-reload": {
    title: "Live reload (mygo dev)", group: "Building and checking",
    one: "Live reload means keeping the app open while it's being developed: when the code is saved, MyGo rebuilds and restarts it, and if the new build fails to compile, the previous window keeps running.",
    like: "Picture a tailor who keeps you standing at the mirror during a fitting. Every stitch they change, you see in the mirror right away, without taking the garment off, packing it up and trying it at home each time. And if one stitch goes wrong, you're still wearing the previous version. You're never suddenly left with nothing on.",
    here: [
      "In a native UI project the command is `go tool mygo dev`. The docs say it builds a development version of the app and starts it, then rebuilds and restarts it whenever you (really, the agent) edit the Go code, the configuration, the icon or a resource. A build that fails to compile keeps the previous one running, and quitting the app or pressing Ctrl+C in the terminal stops it ([Getting started](https://mygo.run/docs/getting-started)). We tried it for a short while on an Apple-silicon Mac. The first build took about 7 seconds. After changing one word and saving, a line starting `✓ Rebuilt` appeared about 2 seconds later and the window replaced itself. After a deliberate mistake, the terminal printed the failing line and said \"The previous build keeps running\", and the old window was still there.",
      "Three things are worth recognizing in advance so they don't alarm you. The development app has \"Dev\" after its name, \"倒数日 Dev\" in our test, and it keeps its data apart from the real app, so whatever you type while developing never ends up in the real one. At startup you may see a line marked ▲ saying it signed the development app with an ad hoc [signature](/en/wiki/code-signing/). That's a note, not an error. And `mygo dev` holds on to the terminal it runs in. So you run this command yourself in a second terminal window, which leaves the agent's window free for you to keep talking to it, and you press Ctrl+C when you've seen enough. If all you want is to know what the interface looks like, you don't have to start it at all. See [tester](/en/wiki/tester/).",
    ],
    myths: [
      "\"If the code is wrong, the window crashes and what I typed is gone.\" Not because of a compile error. When the new build doesn't compile, both the docs and our test show the previous one staying open, waiting for a save that does compile.",
      "\"Live reload means no restart.\" MyGo's way is in fact a restart: the old build quits, then the new one starts, and the docs say this keeps the two from holding the same files at once. It just does this for you, and the new window comes back where the old one was.",
    ],
  },
  "tester": {
    title: "Tester (tests without a window)", group: "Building and checking",
    one: "The tester is MyGo's testing tool for native UI. Without opening a window it clicks buttons, types and reads the text on screen the way a user would, and it can draw the interface as a picture.",
    like: "Think of a rehearsal with no audience. The curtain stays down and the seats are empty, yet the actors walk through every move: come in, sit down, hand something over. If a step doesn't work, you find out in rehearsal and not in front of an audience on opening night.",
    here: [
      "In code it's called `ui.NewTester`. The docs say it runs a [view](/en/wiki/view/) without a window, as fast as a unit test: it lays out and paints frames in memory, finds elements by their text or label, and clicks, types, scrolls and presses keys ([Testing](https://mygo.run/docs/ui/testing)). A project made from the native UI template comes with one such test file, `main_test.go`, and `go test` runs it. In our test the template's own test passed: on an Apple-silicon Mac the first run took about 8 seconds because it had to compile, and the test itself took under a second. The practice app, Days Until, has three tests: one checks that the days are counted right, one uses the tester to click add and delete, and one uses the tester only to draw pictures and is skipped unless you ask for them.",
      "For someone who doesn't read code it's the most useful thing here, for two reasons. First, ==the agent can prove by itself that clicking add really put a new row in the list==, and you only check that the terminal ends with ok. Second, it can render the last frame as an image. Every picture of an app window on this site was made that way, and none is a screenshot. One small difference to know when you look at such a picture: in our test the date in the picture's date input was in the US style, like `12/9/2026`, while in a real window that input follows your system's region format. So a difference between the two is normal. For getting the agent to hand you a picture, see [See the interface without opening a window](/en/howto/window-picture/).",
    ],
    myths: [
      "\"The tests passed, so the app is fine.\" A test proves only the things it tests. If the agent wrote a test that clicking add gives one more row, that much is right. What it didn't test, such as what happens when you pick a date in the past, is still unknown. Whatever you care about, say so and have it tested too.",
      "\"This kind of test opens a window and clicks around by itself.\" It doesn't open one. Everything happens in memory and nothing pops up on screen, so the agent can run it again and again.",
    ],
  },
  "vet": {
    title: "vet (a health check)", group: "Building and checking",
    one: "vet is a checking command in MyGo: it runs Go's own vet, then looks for common mistakes in native UI code. When there's nothing wrong, it prints nothing.",
    like: "Think of running through a list before you leave the house: keys, phone, windows, stove. It doesn't check how well today's errands will go, only the few things everyone tends to forget. If all is well the list doesn't praise you. You just walk out the door.",
    here: [
      "The command is `go tool mygo vet .`. The docs say it runs Go vet and then checks native UI code for the common mistakes of the 1.0 model, such as reading a [signal](/en/wiki/signal/) directly in the body of a [view](/en/wiki/view/), or making elements outside a view. When it finds something, the command ends with a failure status ([The mygo CLI](https://mygo.run/docs/cli)). In our test both the template and Days Until passed, and passing looks like no output at all.",
      "It isn't the same thing as the tests, so run both. Tests check whether the feature works: you clicked add, did a row appear? vet checks whether the code is written in a way that will bite later: some code compiles, yet the interface doesn't change when it should. In our test the agent hit two compile errors while writing Days Until, and these two checks stopped both before any window opened. Have the agent run them after every change. [Step 4 of the full guide](/en/guide/4-check/) shows how.",
    ],
    myths: [
      "\"I ran vet and the terminal shows nothing. Did it even run?\" It did. No output is its way of passing. For extra confidence, have the agent tell you the status the command ended with.",
      "\"vet passed, so I can skip the tests.\" You can't. vet knows a fixed set of common mistakes and has no idea what your app is supposed to do. If \"3 days left\" comes out as \"4 days left\", only a test will catch it.",
    ],
  },
  "doctor": {
    title: "doctor (check the machine)", group: "Building and checking",
    one: "doctor is a MyGo command that checks whether this computer has what MyGo needs, and lists the optional tools as well.",
    like: "Think of going through a packing list before a long trip, a list with two columns: \"must bring\" and \"bring if useful\". Without your documents you can't leave. Without an umbrella you still go on a sunny day. What doctor prints is a list split the same way, and the main thing is to see which column a line is in.",
    here: [
      "The docs say it checks the development machine: Go, Bun and the platform's webview (the last two are needed only by projects with a web frontend), plus the tools of optional features, such as NSIS for Windows installers and Developer ID identities for signing macOS apps ([The mygo CLI](https://mygo.run/docs/cli)). Inside a project you run `go tool mygo doctor`, and [step 1 of the full guide](/en/guide/1-setup/) shows how to run it before you have a project. It checks, and it doesn't install anything for you.",
      "It scares beginners more than anything else because the output has exclamation marks. The table below shows the marks we saw in our test on an Apple-silicon Mac. That machine had Go and Bun, only the Xcode command line tools and not the full Xcode, no Android developer tools and no Apple developer certificate, so there were two `-` lines and two `!` lines. Building and packaging desktop apps worked all the same. So look first for any line starting with `✗`: that is the mark for something really missing. Leave the `-` and `!` lines until you need that feature, for example distributing to other Macs. And know the limit of a check mark: on the Go line it only means Go was found, not that the version is new enough. For that, use `go version`.",
    ],
    list: [
      ["`✓`", "Found. The check mark on the Go line doesn't compare versions, so use `go version` for that"],
      ["`✗`", "Something required is missing, and the output ends with a line saying `some checks failed`. Hand that line to the agent as it is. It never appeared on our test machine"],
      ["`-`", "Not found, but optional. In our test these were `makensis` (for the Windows installer) and the `codesign` line (which says there is no Developer ID)"],
      ["`!`", "A note, also optional. In our test these were `xcode` (needed only for iOS apps) and `android` (needed only for Android apps)"],
    ],
    listTitle: "The four marks in the output", listHead: ["Mark", "Meaning"],
    myths: [
      "\"There are exclamation marks, so my setup is broken and I have to clear them all.\" You don't. In our test all four lines marked `-` or `!` were optional, and none of them affects making a desktop app. The only lines that need action start with `✗`.",
      "\"doctor will install what's missing.\" It won't. It only checks and reports. If Go is missing, install it yourself with [Install Go and confirm it works](/en/howto/install-go/).",
    ],
  },
  "agent-skill": {
    title: "Agent skills", group: "Building and checking",
    one: "Agent skills are notes MyGo puts in the project for the agent to read: where it's easy to go wrong when maintaining this app, and how to test. They live in the project's `.agents/skills/` folder.",
    like: "Picture the \"how we do things here\" booklet left on the bench for a new hire's first day: which machine has which quirks, which step goes wrong most often, how to check your own work at the end. The booklet isn't for customers, but whether the new hire has read it makes a big difference to what they produce.",
    here: [
      "The docs say projects from both templates include a skill called `mygo-maintenance`, in `.agents/skills/mygo-maintenance/`, with guidance on element lifetimes, stable identity, threading and testing when maintaining the app ([The mygo CLI](https://mygo.run/docs/cli)). When we created a project from the native UI template, the folder held two skills, `mygo-maintenance` and `mygo-native-modules`, each with a `SKILL.md`. You don't need to understand those terms. They're written for the agent.",
      "Two things to know. First, the files being there doesn't mean your agent will read them: we only confirmed the files exist, and we haven't tested whether each agent reads this folder by itself. The safe move is to say so before work starts and have it read the notes in that folder first. [Have your agent read MyGo's bundled skills](/en/howto/agent-skills/) has the wording. Second, the skills follow MyGo's version. After an upgrade, `go tool mygo install-skills` replaces the project's skills with the ones bundled in the new version. The docs state that it overwrites the bundled files, including any edits you made to them, while other skills and extra files of your own are kept.",
    ],
    myths: [
      "\"Skills are a tutorial for me, and I have to understand them first.\" They aren't. They're written for the agent and are full of things to watch for when writing code. Your part is only to remind the agent to read them.",
      "\"Anything I want the agent to remember, I'll write into `SKILL.md`.\" Don't put it in MyGo's bundled files, because the next `install-skills` overwrites them. Have the agent save your requirements in a separate file. The docs say other skills and extra files are preserved.",
    ],
  },
  "mygo-json": {
    title: "mygo.json (the app's business card)", group: "Building and checking",
    one: "mygo.json is the configuration file in a native UI project. It records the app's name, identifier and version, and when you package, MyGo names the app and the install files from it.",
    like: "Think of a business card: it says what you're called and how to find you. The card isn't you, but it's what people use to recognize you and save your details. mygo.json is the card the app hands to the system.",
    here: [
      "Three fields matter most, and the docs explain them like this. `name` is the name of the app's files and the name the system shows, on the app itself, in menus and on the installer. `identifier` is a label shaped like a domain name written backwards. Systems use it to key the app's preferences and permissions, so don't change it once the app is released. `version` is the version number ([Building and distributing](https://mygo.run/docs/distribution)). The icon by default is `resources/icon.png` in the project, a square PNG, ideally 1024×1024. All the fields are on the official [Configuration](https://mygo.run/docs/configuration) page.",
      "We tested what happens with a Chinese name. Creating the project with `-name \"倒数日\"` gave a `name` of \"倒数日\", an `identifier` converted to pinyin, `com.example.daoshuri`, and version `0.1.0`. After packaging, the `.app` and the `.exe` carried the Chinese name \"倒数日\", while the `.dmg` file was named in pinyin, `dao-shu-ri-0.1.0-arm64.dmg`. Seeing those pinyin names in the folder doesn't mean something went wrong: the docs say that where a file name has to be plain ASCII, Chinese characters are converted by their reading. To change the name, icon or version, tell the agent. See [Change the name, icon and version](/en/howto/name-icon/).",
    ],
    myths: [
      "\"Once I change the name in mygo.json, it changes everywhere in the app.\" Not everywhere. The file names and the name the system shows come from mygo.json, and in our test the `.app` and `.dmg` were renamed after packaging again. But the window title and the large heading in the interface were written into the code when the project was created, and they don't follow. Have the agent change them too.",
      "\"A rename only changes the sign over the door, and nothing else is affected.\" Your data may be. The docs say the folder where the app keeps its data follows the app's name, and if the code sets a name of its own, it follows that one. We haven't tested whether old data is still found after a rename, so before you rename, have the agent say which case your project is and what it plans to do with the old data. See [user data directory](/en/wiki/user-data/).",
    ],
  },
  "user-data": {
    title: "User data directory", group: "Building and checking",
    one: "The user data directory is the folder the system gives each app to keep its own data in. Your app still has your entries after you quit and reopen it because it wrote them here.",
    like: "Think of the row of mailboxes in the lobby of an apartment building. Each household has one, sorted by door number, so letters don't go astray. You don't nail up your own when you move in, because the building already reserved a slot. The app is the tenant, and its data goes in its own box without getting mixed up with another app's.",
    here: [
      "The docs list where this folder is on each of the three systems, shown in the table below. The folder is named after the app and is created on first use ([The application](https://mygo.run/docs/app)). An app doesn't store anything there automatically: for it to remember something, the agent has to write the part that saves it. [Make the app remember things](/en/howto/save-data/) has the wording.",
      "Take the practice app, Days Until. In our test it saved the things you added in a file called `days.json`, which on macOS is in `~/Library/Application Support/倒数日/`. The first time the packaged app opened, it also wrote a `window-state.json` in the same folder, which records the window's position. The development version, \"倒数日 Dev\", uses a different folder, `倒数日 Dev`. In our test the two were separate, so the packaged app opens with an empty list the first time. The docs name one exception: if the code sets the app's name itself, the development and packaged versions share a folder. One more case needs its own mention: once the app is built as a [browser version](/en/wiki/wasm/), we haven't tested whether data is kept in the browser.",
    ],
    list: [
      ["macOS", "`~/Library/Application Support/<app name>`"],
      ["Windows", "`%AppData%\\<app name>`"],
      ["Linux", "`~/.config/<app name>` (under `$XDG_CONFIG_HOME` if that's set)"],
    ],
    listTitle: "Where it is on each system (official docs)", listHead: ["System", "Location"],
    myths: [
      "\"The data is inside the app, so if I send the .app to my family, my entries go with it.\" They don't. The data is in this folder outside the app, and what you send is only the app itself, which opens empty for them. It works the other way too: package again and swap in a new .app, and your existing data is still there.",
      "\"The test entries I typed while developing will show up in the real app.\" Not for the practice app: the development version has \"Dev\" added to its name and a data folder of its own, and in our test the two stayed apart. The exception is a project whose code sets the app's name itself, where the two share a folder.",
    ],
  },
};
