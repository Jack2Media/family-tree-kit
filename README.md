# Family tree kit

Build your own family tree with an AI helper. You talk about your family, it searches the free record sites straight away and pins every find to the record that proves it.

Works with ChatGPT, Claude, Gemini or any AI that can read a file. No GitHub account needed, no sign-up here, free.

## Start in 2 minutes

**1. Download the kit.**
Click this link: **[ALL-IN-ONE.md](https://raw.githubusercontent.com/Jack2Media/family-tree-kit/main/ALL-IN-ONE.md)**, then save the page (Cmd+S on a Mac, Ctrl+S on Windows). That one file holds everything.

**2. Give it to your AI.**

- **ChatGPT:** make a new Project called "Family tree", add `ALL-IN-ONE.md` to its files, then start a chat in that Project.
- **Claude (claude.ai or the app):** make a new Project called "Family tree", add `ALL-IN-ONE.md` to its knowledge, then start a chat in that Project.
- **Any other AI:** attach `ALL-IN-ONE.md` to the first message.

**3. Paste this as your first message:**

> Read ALL-IN-ONE.md and follow it exactly. Start my family tree now: ask me the first question.

That's it. It asks about you, your parents and grandparents one question at a time, and starts searching as soon as there's a name to look for.

**At the end of every session** it gives you two files, `tree.json` and `MY-TREE.md`. Save them and add them to the Project's files, replacing the old ones. That's how it remembers next time.

## If you use an AI on your computer

Claude Code, Codex and similar tools can do more: search inside your own signed-in browser tabs, save every record picture, restore and colour old photos, and read stories aloud.

Download the whole kit as a zip: **[family-tree-kit.zip](https://github.com/Jack2Media/family-tree-kit/archive/refs/heads/main.zip)**. Unzip it, open the folder in your tool and say "start my family tree". It reads `AGENTS.md` (Codex and most agents) or `CLAUDE.md` (Claude Code) by itself.

## Good to know

- **You sign in to record sites yourself.** Never give the AI a password.
- **Free first.** It only suggests paying for something that could open a whole branch, says the price first, and you pay yourself.
- **Living people stay private.** No addresses, and nobody living goes on the page without your say.
- **Things to have nearby:** old photos (front and back), certificates, funeral orders, letters, medals, any tree a relative drew. Ask the relative who remembers most.

## What's inside

| File | What it is |
|---|---|
| `ALL-IN-ONE.md` | Everything below in one file, for chat apps |
| `AGENTS.md` | The method and the rules (the AI reads this first) |
| `guide/` | The detail: first session questions, research, family, the page, photos, stories, running on a computer, installing tools |
| `templates/` | `MY-TREE.md` (your notes and rules) and `tree.json` (the shape of the tree data) |
| `scripts/` | Working scripts for computer agents (Mac): record search helpers, photo restore, GEDCOM export, a family chat |

Free to use for your own family. The photo models named in `guide/install.md` have their own licences; some are for non-commercial use only.
