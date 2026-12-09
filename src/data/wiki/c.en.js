// English Wiki entries (part c): same slugs and order as c.js. Only the text fields. See ../wiki.en.js for the rules.
export const WIKI_C_EN = {
  "build": {
    title: "Packaging (mygo build)", group: "Packaging and sharing",
    one: "Packaging turns the project into an app that opens with a double-click and can be handed to someone else. In MyGo it's one command, `mygo build`: it compiles the code, then puts together the output for each system in the project's `build/` folder.",
    like: "Think of boxing up a dish you cooked. You can eat it straight from the pan, but you can't carry the pan out the door. Put it in a box, close the lid, write the name on it, and now it's a meal that travels. The code in the project folder is the food in the pan, and the packaged app is the box.",
    here: [
      "In a native UI project the command is `go tool mygo build`. The docs say it does these things: compiles a production version of the app, links in the name, identifier and version from the configuration, places the result in `build/<os>-<arch>/`, and signs what it can ([Building and distributing](https://mygo.run/docs/distribution)). With no options it packages only for the system of the computer you're on: an `.app` and a `.dmg` on a Mac, an `.exe` and an installer on Windows, an executable and several kinds of package on Linux. The name and version come from [mygo.json](/en/wiki/mygo-json/).",
      "We tested this on an Apple-silicon Mac. Packaging the template app took about 14 seconds and gave an `.app` of 9.9 MB and a `.dmg` of 3.2 MB. Building Days Until for universal Mac, Windows and the browser in one go took about 28 seconds. Those numbers are from that one machine, and yours will differ. The `.app` opens with a double-click on that Mac. ==Packaging only means the app has been made. Whether someone else can open it is a separate question==: the default is an ad hoc [signature](/en/wiki/code-signing/), and the docs say such an app runs on the Mac that built it while [Gatekeeper](/en/wiki/gatekeeper/) blocks it on others. [Step 6 of the full guide](/en/guide/6-ship/) shows how to think about the two separately.",
    ],
    myths: [
      "\"It packaged without errors, so I can send it to anyone.\" Not yet. It opens on your own Mac. Sent straight to someone else's, Gatekeeper blocks it. For the routes that work, read [Sending it to another Mac: why it gets blocked](/en/howto/share-mac/) first.",
      "\"Packaging touches my code. What if it breaks something?\" The output all goes into the `build/` folder, apart from the code. If you don't like the result, have the agent change the code and package again.",
    ],
  },
  "dmg": {
    title: ".app and .dmg", group: "Packaging and sharing",
    one: "Packaging on macOS gives you two things. The `.app` is the app itself and runs when you double-click it. The `.dmg` is a disk image with that `.app` inside, meant for handing to someone else to install.",
    like: "The `.app` is like a piece of furniture that's already assembled: put it down and use it. The `.dmg` is like the carton it ships in: the person who receives it opens the carton, carries the furniture indoors, and can put the carton away. The furniture is what you want, but for moving it, a sealed carton is handier than bare furniture.",
    here: [
      "The docs put it this way: `mygo build` makes an app bundle, signs it, and puts it in a disk image whose window invites users to drag the app to Applications ([Building and distributing](https://mygo.run/docs/distribution)). In the Finder an `.app` looks like a single icon, but it's a bundle: the program, the icon and the resource files the app ships with are all inside.",
      "In our test on an Apple-silicon Mac, packaging for that machine alone put the output in `build/darwin-arm64/`: `倒数日.app` at 10.3 MB and `dao-shu-ri-0.1.0-arm64.dmg` at 3.4 MB. A universal Mac build goes to `build/darwin-universal/`, and its `.dmg` name has no `-arm64`. The `.dmg` is named in pinyin plus the version, for the reason given in the [mygo.json](/en/wiki/mygo-json/) entry. For your own use, double-click the `.app`, or drag it into Applications. To give it to someone else, the `.dmg` is usually what you pass along. But what it's wrapped in doesn't decide whether they can open it. That depends on the [signature](/en/wiki/code-signing/) and on [notarization](/en/wiki/notarization/).",
    ],
    myths: [
      "\"The .dmg is the app, and double-clicking it runs the app.\" It isn't. Double-clicking a `.dmg` only opens the carton, and the `.app` inside is the app. Once the `.app` is in Applications, the `.dmg` is no longer needed.",
      "\"If I send it inside a .dmg, the system won't block it.\" That isn't what lets it through. The system looks at who signed the app inside and whether it was notarized, and the wrapping has nothing to do with it.",
    ],
  },
  "code-signing": {
    title: "Code signing", group: "Packaging and sharing",
    one: "Code signing puts a stamp on an app that says who made it and whether anyone changed it afterwards. The system uses that stamp to decide whether to let it run. MyGo's default is an ad hoc signature, which carries no developer identity anyone can look up.",
    like: "Think of the seal and the sender's signature on a parcel. An unbroken seal means nobody opened it on the way, and a signature that can be traced means there's someone to go to if something's wrong. An ad hoc signature is like writing \"me\" on the seal yourself: you recognize it, of course, but once the parcel is in someone else's hands, nobody can look up who \"me\" is.",
    here: [
      "Apple's explanation: code signing is performed by the developer with a Developer ID certificate issued by Apple, and verifying that signature proves to the user that the software hasn't been tampered with since it was signed. Apps distributed outside the App Store need a Developer ID signature and Apple's [notarization](/en/wiki/notarization/) to run under the default Gatekeeper settings ([App code signing process in macOS](https://support.apple.com/guide/security/app-code-signing-process-sec3ad8e6e53/web)). A Developer ID certificate requires membership in the [Apple Developer Program](https://developer.apple.com/programs/). For what that costs, see Apple's site. This site doesn't quote numbers.",
      "On MyGo's side the docs are direct: apps signed ad hoc, the default, run on the Mac that built them, but [Gatekeeper](/en/wiki/gatekeeper/) blocks them on others, and to ship an app you sign it with a Developer ID and have Apple notarize it ([Building and distributing](https://mygo.run/docs/distribution)). In our test the packaged Days Until showed `adhoc` as its signature and nothing for the developer team, and it opened normally on the Mac that built it. Interestingly, the system's own assessment tool said `rejected` for it on that same Mac. So \"runs on the Mac that built it\" is the MyGo docs' wording, and it doesn't mean the signature knows the machine: by Apple's explanation, Gatekeeper checks software that arrives from outside, and something built on this Mac isn't that. This site has not tested Developer ID signing or notarization. For the other routes, see [Sending it to another Mac: why it gets blocked](/en/howto/share-mac/).",
    ],
    myths: [
      "\"A signed app is one Apple has checked and approved.\" It isn't. A signature is the developer's own stamp, and it says \"I made this and it hasn't been changed\". The step where Apple checks is notarization, a separate thing.",
      "\"An ad hoc signature is as good as none, so I can't use the app myself either.\" You can. The docs say so and our test agrees: on the Mac that built it, it runs normally. For a small tool that's only for you, this is as far as you need to go.",
    ],
  },
  "notarization": {
    title: "Notarization", group: "Packaging and sharing",
    one: "Notarization means submitting a signed app to Apple, where an automated system checks it for malicious content. A passing app gets a ticket, and Gatekeeper on other Macs recognizes that ticket.",
    like: "Think of baggage screening at an airport. The suitcase goes through the machine, nothing prohibited turns up, and it gets a \"screened\" sticker that later checkpoints accept. The screener doesn't care whether the clothes in your suitcase look good. They only check for things that shouldn't be there.",
    here: [
      "Apple's documentation describes it like this: the notary service is an automated system that scans your software for malicious content, checks for code-signing issues and returns the results quickly, and if there are no issues it generates a ticket for you to staple to the software. It also makes a point of saying notarization is not App Review, so it isn't the review for getting into the App Store. To be notarized, an app first has to be signed with a Developer ID certificate, and an ad hoc signature won't do ([Notarizing macOS software before distribution](https://developer.apple.com/documentation/security/notarizing-macos-software-before-distribution)).",
      "In MyGo, the docs say that once the configuration names the signing identity and the notarization settings, `mygo build` signs the app, submits it to the notary service, staples the ticket to it, and then does the same for the disk image ([Building and distributing](https://mygo.run/docs/distribution)). This site has not tested this step, because it needs an Apple Developer Program account. So this entry only explains what it is. For how to set it up, read the \"Signing and notarization\" section of that official page, have the agent follow it, and read each step it proposes first. For the cost, see [Apple's site](https://developer.apple.com/programs/).",
    ],
    myths: [
      "\"Notarization means publishing on the App Store.\" It doesn't. A notarized app is still one you distribute yourself, and Apple's documentation says plainly that it is not App Review.",
      "\"Passing notarization means Apple thinks the app is good.\" It only means the automated check found no known malicious content. Whether the app is useful or has bugs is not notarization's business.",
      "\"I don't have a Developer ID, but notarizing is better than nothing.\" It can't be done. Apple's documentation requires notarized software to be signed with a Developer ID, and it doesn't accept ad hoc signatures.",
    ],
  },
  "gatekeeper": {
    title: "Gatekeeper", group: "Packaging and sharing",
    one: "Gatekeeper is a security check built into macOS. When an app that was downloaded or sent to you is opened for the first time, it wants to confirm that the app comes from an identified developer, has been notarized by Apple and hasn't been altered.",
    like: "Think of the guard at the entrance to an apartment complex. Residents come and go freely. When a visitor arrives whom the guard doesn't know and who isn't on any list, the guard stops them first. The guard isn't saying the visitor is a bad person, only that there's no way to confirm who they are. On a friend's Mac, the app you made is exactly that kind of unlisted visitor.",
    here: [
      "Apple's explanation: when a user downloads and opens an app from outside the App Store, Gatekeeper verifies that the software is from an identified developer, is notarized by Apple to be free of known malicious content, and hasn't been altered ([Gatekeeper and runtime protection in macOS](https://support.apple.com/guide/security/gatekeeper-and-runtime-protection-sec5599b66df/web)). An app you package with MyGo has only an ad hoc [signature](/en/wiki/code-signing/) by default: no signature from an identified developer and no notarization. MyGo's docs say such an app runs on the Mac that built it, and Gatekeeper blocks it on others. We tested the first half. It opens on the building Mac because something made there doesn't count as arriving from outside.",
      "There are four routes that work. One: use it on your own Mac. If it's for a different Mac, the docs' sentence suggests you can install Go on that Mac, copy the project folder over and run `go tool mygo build` there yourself, with no agent needed (we haven't tried this on a second Mac, and your data doesn't travel with the project). Two: build the [browser version](/en/wiki/wasm/) and send an address. Three: if the other person uses Windows, build a Windows version. See [cross-compiling](/en/wiki/cross-compile/). Four: a Developer ID signature plus [notarization](/en/wiki/notarization/), the route for properly giving a Mac app to other people. It needs Apple's paid developer programme, and Apple's site has the cost. In the most common case, a friend with a Mac and no wish on your part to join the programme, try the browser version first. What each route needs is in [Sending it to another Mac: why it gets blocked](/en/howto/share-mac/). Separately, macOS leaves the person using the Mac a way to let an app through, described on Apple's [support page](https://support.apple.com/en-us/102445). That's a decision for the person who received the app, and this site doesn't walk through it.",
    ],
    myths: [
      "\"It was blocked, so something is wrong with my app, or the agent wrote something bad.\" That doesn't follow. Gatekeeper blocks it only because it has no verifiable signature and no notarization. Whether the app itself is right is a question for the tests, not for Gatekeeper.",
      "\"It opens on my Mac, so it will open on any Mac.\" It won't. The MyGo docs say exactly this: an app signed ad hoc runs on the Mac that built it and gets blocked on others.",
    ],
  },
  "cross-compile": {
    title: "Cross-compiling", group: "Packaging and sharing",
    one: "Cross-compiling means making an app for a different system on the computer you have. For example, you build a Windows `.exe` on a Mac without finding a Windows computer.",
    like: "Think of a factory fitting the same lamp with plugs for different countries. It's one lamp, and as it leaves the factory it gets the plug for where it's going. The factory doesn't have to move to that country. Your app is the lamp, the system is the plug, and your computer is the factory.",
    here: [
      "The reason the docs give is that MyGo is pure Go and needs no cgo, so any machine compiles for every platform. You do it by adding `-platform` to the packaging command, followed by the targets you want separated by commas, for example `go tool mygo build -platform darwin/universal,windows/amd64`. Here `darwin/universal` combines Apple-silicon and Intel Macs in one app. The docs also state the limits: some steps need a platform's own tools and are skipped elsewhere with a note. macOS apps are signed and put in disk images on macOS only, and Windows installers are made on other systems only where NSIS is installed ([Building and distributing](https://mygo.run/docs/distribution)).",
      "In our test on an Apple-silicon Mac, building universal Mac, Windows and the browser version together took about 28 seconds, and `build/windows-amd64/` held an 11.2 MB `倒数日.exe`. That Mac had no NSIS, so the terminal showed a line starting `Skipping the Windows installer`, meaning it produced the `.exe` without an installer. That isn't an error. One thing has to be said plainly: ==we have not run this `.exe` on Windows==, and this site hasn't tested any step on Windows or Linux. After you build it, try it on a real Windows computer before you hand it to anyone. See [Build the Windows version on a Mac](/en/howto/windows-build/).",
    ],
    myths: [
      "\"To build the Windows version I need a Windows computer.\" Not for packaging. The docs say any machine compiles for every platform. To try whether it works, though, you still need one.",
      "\"The terminal says Skipping, so the Windows build failed.\" It didn't fail. That line says the installer step was skipped, and the `.exe` was still produced. If you want the installer, the docs say to install NSIS.",
    ],
  },
  "wasm": {
    title: "Browser version (WebAssembly)", group: "Packaging and sharing",
    one: "The browser version is a native UI app compiled so that it runs in a browser. It relies on WebAssembly, a program format browsers can run directly. The output is a folder that is a static website.",
    like: "Think of taking the same play to a different theatre. The script and the cast are unchanged, but this theatre has no fly bars and no stage lift, so the few scenes that need that machinery can't be staged. The browser is the new theatre: the interface draws just the same, but things only a desktop has, like a tray icon and notifications, aren't there.",
    here: [
      "WebAssembly's own site describes it as a format designed as a compilation target for programming languages, enabling deployment on the web ([webassembly.org](https://webassembly.org/)). The MyGo docs say a native UI app also runs in a browser, compiled to WebAssembly with nothing changed in the app, and its windows show on canvases of a page ([Native UI in browsers](https://mygo.run/docs/ui/browsers)). The command is `go tool mygo build -platform web`, and the output goes to `build/web/`. In our test that folder held `index.html`, `wasm_exec.js`, the icon and one `.wasm` file, and the `.wasm` for Days Until was 13.0 MB (built on an Apple-silicon Mac). Served from a local static server, the interface showed up in Chrome: the title, the input box, the date and the add button were all there.",
      "It's one way of getting an app to other people: once you hand the folder to a static hosting service (one that puts a folder online and gives you an address), what they receive is an address they open in a browser, with no download or install step. We didn't test the hosting part. Also know what the browser version lacks. The docs list what has nothing to stand for it in a browser: windows of web pages, application and Dock menus, trays, notifications, global shortcuts and file dialogs. And there's one thing we didn't test: whether data is kept in the browser. If your app needs to remember things, have the agent verify that in the browser version first. For building and viewing it, see [Build a version that runs in a browser](/en/howto/web-build/).",
    ],
    myths: [
      "\"Once it's built, I can double-click index.html to see it.\" The docs say to serve the folder over HTTP. To look at it on your own computer, the official way is `go tool mygo dev -web`: it serves the app at a local address and opens it in the browser. In our test it printed `Serving at http://localhost:5174/`. Press Ctrl+C when you're done.",
      "\"The browser version does everything the desktop version does.\" The interface is the same, but the desktop-only things are missing: the docs state that menus, trays, notifications and file dialogs have nothing in a browser to stand for them.",
    ],
  },
};
