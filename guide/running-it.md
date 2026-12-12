# Running it on the owner's Mac

This file is for agents running on the owner's Mac (Claude Code, Codex and similar tools that can run commands and drive apps). Chat-only agents can skip it, apart from "Write down the truth about state", "Split the work into lanes" and the sign-in rules, which apply anywhere.

The first tree ran on many agent chats at once, plus helpers, plus night jobs, on one Mac. These are the things that went wrong and the rule each one left.

## Keep everything in the project folder

- A Mac restart wipes the session scratchpad (it happened at least three times) and signs sites out (FamilySearch and GRO did). Scripts, outputs and live copies go in `my-family-tree/`, never only in the scratchpad.
- iCloud Desktop and Documents folders evicted files when the disk filled, and this Mac couldn't download them back. Keep the project out of iCloud.
- Keep dated backups before big changes (`data.before-<change>.json`).

## Split the work into lanes

- **One chat owns the data** (the build scripts, `data.json`, the record pictures). **One owns the page code** (`index.html`). Either can publish, but each leaves the other's files alone and says in the project log what's live.
- **Helpers do one job each** (one line of the family, one site, one sweep), with a written brief, a list of allowed sites, and a findings file (JSON, plus pictures saved into `sources/`). The main session checks every finding before it goes on the tree. Cheaper models are fine for helpers; the checking stays in the main chat.
- **Hold a data file while a sweep runs on it,** and tell the other chats.
- **Overnight helpers** each took one site (newspapers, one county's registers, a death index), read every page by eye, and put small batches on the page with the research log, each published on top of the newest live version. In the morning a short summary said what changed and what was still in doubt.
- **Two helpers built page features as local copies** and the main session merged them after checking their screenshots. Helpers never publish.

## Driving Chrome without getting in the owner's way

- Research tabs live in their own **minimised "agent work window"** (`scripts/chrome/chrome_tab.applescript`). Pages still load and JavaScript still runs in a minimised window. Never bring Chrome to the front.
- **Load pages with `nav`, never by setting a tab's URL in AppleScript.** Chrome un-minimises a window every time AppleScript sets a tab's URL, so a helper loading pages every few seconds pulls the window onto the screen every few seconds (9 Dec 2026). `nav` loads by JavaScript (`location.href`), which leaves the window minimised, and only falls back to setting the URL (then re-minimises) on pages that refuse scripts. Making a new tab un-minimises it too, so helpers open their tab once and reuse it.
- **Keep the work window out of macOS full screen.** A full-screen window can't be minimised and lives in its own Space, so every raise swipes the display over to it. New Chrome windows copy full screen from the window in front, which is how it happened. Fix: System Events `set value of attribute "AXFullScreen" of <window> to false`, then minimise. Check with `value of attribute "AXFullScreen"`.
- Turn on **View > Developer > Allow JavaScript from Apple Events** in Chrome. It was off once and blocked every helper.
- **Never use a tab a helper is working in.**
- **A dialog stuck in a tab blocks every AppleScript call.** Close that tab and open a new one.
- **Don't run a plain headless Chrome while AppleScript is driving Chrome:** the AppleScript calls hit the headless copy. Use Playwright's separate headless shell for page tests.
- **Reach the real Chrome by process id.** Other jobs on the Mac can start a headless Chrome copy at any time, and while it runs `tell application "Google Chrome"` talks to the copy, so helpers decide the work window has vanished (9 Dec 2026). `scripts/chrome/chrome_tab.applescript` now hands everything to `chrome_tab_pid.js`, which finds the one Chrome process without `--headless` and uses JXA `Application(<pid>)`. Load checks go through it too (`chrome_tab.applescript loading <tab>`); never hand-write `tell application "Google Chrome"` in helper scripts.
- **When a screenshot fails, it's missing Screen Recording permission,** not a locked screen. One agent got that wrong once and told the owner their Mac was locked while they were using it.
- **Sign-ins:** open the page in the owner's own front Chrome window and let them sign in. A background watch can then fetch what's needed once they're in. Never type or accept a password, and if one is pasted into the chat, don't use it and ask them to change it.
- **Download ready records straight away** from a tab that's already signed in, and check the live order page, not the email's estimate (two "despatch on the 23rd" certificates had gone out days earlier).

## Usage limits and handovers

- When usage runs low, stop helpers cleanly and write a `HANDOVER.md`: what's live, the rules, the next research in order, what's waiting on replies, account renewal dates. Then resume.
- A helper that hits its limit can be resumed later from where it stopped; you don't need a new one.

## Write down the truth about state

- **Times from the clock,** never estimates. One log once had 49 entries dated a day wrong.
- **Every change gets LIVE or NOT LIVE,** the version, and what was checked.
- **Write down the order the data tools run in.** A tool that stores whole person records (a list of brothers and sisters did) puts back its old copies when it runs, so running it after later tools quietly undoes them (found 10 Dec 2026). Keep such tools early in the rebuild, note the order in the project file, and have each new tool check its starting text and stop with nothing written if it has moved.
- **Notes like "the morning check" scheduled inside a chat only run while that chat stays open.** Say so in the log.

## Permissions

- The first owner added a few narrow allow rules (`osascript` on the named research scripts, `python3 -I` on the named search scripts) so research didn't stop for a prompt every minute. Use the literal script paths in commands so the rules match.
- Some steps are refused by the safety checks (sending a family's certificates, names and causes of death to a shared page; an email to an address found only in a listing). Don't work around a refusal. Ask the owner to approve that step themselves.

## Email and files

- Many email connectors can't attach files (one agent's Gmail connector couldn't); on a Mac, Apple Mail through AppleScript can. If you can't send attachments, draft the email and let the owner attach and send. A variable named `sender` inside a `tell Mail` block clashes with Mail's own property, and attachments need a short delay before saving.
- Check Downloads directly when a download seems to have failed. Two files did arrive that a listener missed.
