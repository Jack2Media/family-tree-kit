# Stories, Listen and voices

## Their story (one per person)

The first tree's owner wanted it "interesting when read or heard, never a list".

- **Open with how they connect to the reader** ("Your great-great-grandfather on your mum's side..."), then their life in time order, most distinctive facts first, naming the record behind each fact.
- **Weave in, once each:** what the surname means (a general meaning, not proof of origin), the expected DNA share (an average from the tree, not a test), journeys abroad, surviving photos, at most two world events that mattered at their age, then what's still unknown.
- **No repetition:** full name once, then first name or he, she or they. Every fact, date, meaning and DNA figure once. A couple's shared events are told once. No repeated commentary ("unusually", "remarkably").
- **Keep the certainty words exactly** (probably, possibly, family information) and keep who confirmed what.
- **Make the writer ask itself questions before answering:** is every name, date, place, number and quote in the sources? Is anything said twice? Is the uncertainty kept? Do the connections name the right people in order? Is the most interesting fact in? Does it read as one story in time order? The original page puts that check in the prompt itself.
- **The short "play the family story" slideshow and the full story come from the same facts.** Save what's written, rewrite only when that person's facts change (fingerprint the facts), and queue requests rather than rewriting the whole family on every play. Bump an "edition" key when the rules change so every saved story rewrites once.
- **Their story opens by itself at the top of a person's card.** Listen stays a button people press; nothing reads aloud on its own.
- **When no death is known,** the story stops ten years after the last record and ends "What happened to X after Y hasn't been found yet."

## Retold stories: a storyteller, not a list (12 December 2026)

The first owner, 12 Dec 2026, about stories that were accurate but hard going: "There are no paragraphs in the text, and there are no bold titles and summaries. It's a bit AI slop and dates ... Try and make it read like a human would read it, almost like a storyteller, like a novel ... Don't lose information ... people like emojis, bold titles, and short paragraphs."

- **Shape:** a bold summary on its own line (who they were and the one thing to remember), then short chapters, each headed `## <one emoji> <title>` with a title of two to six words specific to that life (never "Early life", "Later years" or "Legacy"), then one or two paragraphs of one to three sentences. Three to six chapters for a full life, one or two for a little, only the summary and a paragraph for almost nothing. The last chapter is the open question, only when there is one.
- **Few dates.** The card already shows birth and death and the facts list holds every exact date, so the story uses a year only where it helps (about one a chapter) and otherwise ages, seasons or "two years later" when the dates prove it.
- **Retell from the old story plus its sources,** never from memory. Use the strongest model for the writing: on the first tree Opus told the stories clearly better than Sonnet, but it embroidered now and then.
- **So check every answer in code** and send it back with the reasons, up to three times: any name or capitalised word that isn't in what it was given, any number that isn't (census years are allowed, so a story may name the next census to search), and the shape (summary, headings, paragraph sizes). A rule that rejects a true sentence every night is a bug: The first tree's census-year check threw out the same 20 stories night after night until it was fixed.
- **Then a second reader** compares each retold story with what it was written from and mends anything that isn't there, listing each fix. Only checked stories go on the page.
- **Then read them yourself.** The checks missed office language ("the sources say", "no date is given"), how-it-reached-us wording ("sent photographs", "corrected the labels"), filler about the times (lockdowns, wars) the record doesn't tie to the person, and a few facts that drifted (a grandfather called a great-grandfather). Fix those by exact replacements, keyed by person, so a rerun can't undo them.
- **Bump the story edition** when the rules change, so every saved story is retold once. Work that changes facts or photos changes the fingerprints too: take fresh fingerprints from the final page before building, or good new stories are hidden as out of date.
- **Recordings catch up.** Until a retold story has its own recording, play the person's last recording (same facts, older words): keep a small map from the new story's spoken-words key to the old file. Record the new ones nearest family first (count steps out from the owner), short couple chapters and slide shorts before full stories, and only as many as fit the room left in the page's file store. Deleting old recordings to make room needs the page owner's own click.
- **Tidy the facts and the research too:** the facts under a story in a few labelled groups, and research entries joined into threads (one thread per question, newest first), with routine page checks folded away.

## Life story (the full year-by-year view)

The first tree's owner valued this one most. A full-screen scroll, one year at a time: birth with the parents' ages, brothers and sisters born, each home with its record picture and old map, marriages, children, parents' deaths, world events with their age, dated photos, death, then "What the records say". A map beside it moves to each place as you scroll, and Listen reads it aloud, scrolling as it goes.

- Its button is called **Life story** and sits in the top row of every card. On the original page someone renamed it "Timeline" and moved it down, and the owner thought it had vanished.

## Reading dates aloud

Say years the British way: 1680 as "sixteen eighty", 1905 as "nineteen oh five". Full dates should sound natural ("the twelfth of January, nineteen twenty"). The page shows the numbers; only the spoken words change.

## Voices

The owner, after the Listen button picked a joke voice on an iPhone: "Don't put a ... robot voice on there."

- **Block the novelty voices** that phones and Macs include: Eddy, Flo, Grandma, Grandpa, Reed, Rocko, Sandy, Shelley, Fred, Zarvox, Albert, Bad News, Bells, Boing, Bubbles, Cellos, Good News, Jester, Organ, Superstar, Trinoids, Whisper, Wobble, Junior, Ralph, Kathy.
- **Rank the rest:** Premium or Siri voices, then Natural or Neural, then Enhanced, then warm male voices (Daniel, Arthur, Oliver).
- **Give a small voice menu beside Listen,** with French accents in it (the first owner liked one), and remember the choice in the browser.
- **Test with a fake voice list that puts the junk voices first.**
- **No celebrity sound-alikes.** Offer a deep, warm voice instead.

### On a Claude page, the Claude voice only reaches the page owner's account

This section applies if the page is a Claude page. A Claude page can speak with Claude's own voice (the first owner loved the one called "rounded"). But it only plays for viewers signed in to the account that owns the page. The original page belonged to one of the owner's two logins, so their other login and every relative heard the phone's own voice. Nobody in the family had ever heard the good one. Check who owns the page before promising the voice to anyone. On any other page, the fix below works the same way: pre-recorded files play for everyone.

### The fix: write each story once, record it once, play the file everywhere

- **Write the stories headless** with the page's own story code, answering its model calls headless (the first tree used a lean `claude -p` on Sonnet; any agent or model API that can run non-interactively does the same job). On the first tree the first 21 stories cost about $2 of plan usage, and the nightly run for the remaining 331 people and 92 couple chapters used about $50.
- **Record each one in a hosted voice.** The first owner chose Fish Audio's "Voice A" (an elegant female voice with a French accent) on the free model `s2.1-pro-free`, which cost nothing. Send the text in pieces of about 900 letters and join them.
- **Save the audio as a sound-only MP4** (a tiny black 16 by 16 video) because the Claude page's file store takes video, not audio. On a page that can hold audio files, save plain audio instead.
- **Key each recording by a fingerprint of the exact spoken words,** so only changed stories are re-recorded. Life stories are recorded section by section, joined with 0.6 second pauses, with each section's start time saved so the page's highlight follows the voice. All of the first tree's Life stories (277 people, 2,489 sections) came to about 2.7 hours at 40 kbps, free.
- **When a person's facts change,** keep playing the last recording until the night job re-records it.
- **Run it nightly** (the first tree's ran at 03:15 under launchd, with `caffeinate`, a lock file and a log), and do a dry run first: read, write one story, record it, no upload.
- **On a Claude page, a full asset store breaks the recordings without any error** (see page.md): when a voice suddenly sounds robotic again, check the store's size before anything else.
- **On a Claude page, the night job can publish unattended only through a guard hook** that lets it read, upload audio and publish two named files on that one page, and nothing else.
- **Check playback in a real browser,** not just a headless one: play, jump to section four, press Stop.
- **The Fish Audio key lives in a private file** (`~/.config/fish-audio/key`), never in the project or the pack. The owner makes their own account.
