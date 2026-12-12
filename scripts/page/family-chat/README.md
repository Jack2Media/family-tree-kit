# Family chat for everyone (from the first tree, 1 Dec 2026)

The page's own "Ask about the family" uses Claude's `sample` capability, and Claude only gives that to viewers signed in to the
page owner's organisation (the same wall as the Claude voice). Everyone else, including the owner on a second login, never sees
the Ask button. The first tree's owner wanted the family to talk to the tree, so this runs the same chat outside claude.ai, on the
owner's own API key. If your page isn't a Claude page, you don't have that wall, but this is still the way to give the whole family a chat without logins. The worker calls Claude Haiku 5.5; swapping in another model API means changing the request and the stream parsing in `worker.js`.

What it is: a Cloudflare worker (free plan is enough) that serves a small chat page and streams answers from Claude Haiku 5.5.

- `build.mjs <folder with the live page files>` runs the live page headless with Claude switched off and saves what the page's
  own code makes: the tree brief it sends Claude (`fitContext()`), every person's details (`personBrief`), what everyone is to
  everyone (`relText` and `relate` for every pair: 501 people took 8 seconds), the research log, and the suggested questions.
  So the hosted chat gives the same answers as the page, half and full relations included, with no second copy of the logic.
- `worker.js` gives Claude the same five tools as the page (relationship, person_details, search_people, research_log,
  send_to_claude). send_to_claude saves to the worker's KV store as `inbox:<time>`; check it alongside the family drop box.
- `public/chat.html` uses the tree's colours and fonts, light and dark, phone first, with Listen (the device's best natural
  English voice, never the novelty ones) and a microphone where the browser has one. Names in answers link to their card.

## Rules that made it safe and cheap

- **Everything behind a random token path** (`/t/<TOKEN>/`), `noindex`, `robots.txt` disallow, no referrer. The tree data in
  `public/data` is read only by the worker (`run_worker_first`), never served, because it lists living relatives.
- **Caps:** 150 questions a day in all, 30 per visitor (a hashed IP), counted in KV. Tell the owner to set a monthly spend limit
  in the Claude Console too, as the hard stop.
- **Cost:** the tree brief (about 110 KB) is sent with `cache_control`, so follow-up questions within five minutes read it from
  cache at a tenth of the price. Haiku 5.5 is $0.10 in and $0.50 out per million tokens (prompts up to 100K). Expect well under
  a cent a question; the worker keeps a running estimate per day in KV (`n:<date>`).
- **Haiku 5.5 settings:** `thinking: {type: "disabled"}`, no temperature (it returns 400), no assistant prefill.
- **"Me" follows Line to:** the tree's Ask button sends the page's Line to person as `?as=<id>`, so "how was X related to me?"
  answers for whoever is reading.
- **The owner makes the API key themselves** (platform.claude.com/settings/keys) and runs `wrangler secret put ANTHROPIC_API_KEY`
  in this folder. The agent never types or pastes a key. Without a key the chat says it isn't switched on yet.
- **Keep it fresh:** run `build.mjs` and `wrangler deploy` from the night job after it reads the live page; deploy only when the
  build prints `changed`.
- **Test before the key exists:** point `API_URL` at a small local stand-in that streams one `tool_use` and then text, and run
  `wrangler dev --local`. That proves the tool loop, the stream and the caps without spending anything.

## On the tree page

Show the Ask button when `claude.use("sample")` resolves null, and open the chat in a new tab on click (capture-phase listener,
so the page's own chat still opens for the owner). `window.open(url, "familychat")`, then set `opener = null`; don't pass
`"noopener"`, because then `window.open` returns null and a fallback link would open a second tab.
