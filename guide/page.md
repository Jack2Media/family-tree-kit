# The page

The first tree is one private page: `index.html` plus a `data.json` built from the research, record pictures, and a few helper files. Any agent can build that.

- **If you are Claude with the Artifact tool,** the page is a private Claude page (an artifact), published with that tool. Load the artifact-design and artifact-capabilities skills before writing it, and see "Publishing" below for the platform's limits.
- **In ChatGPT,** hand the owner the page as a canvas or a downloadable HTML file.
- **On a computer,** write a local `index.html` next to `data.json` in `my-family-tree/` and open it in the browser. This is the simplest option and has none of the hosting limits below.
- **In any chat-only agent,** give the owner one self-contained HTML file with the data inside it (or beside it), and have them save it and re-upload it next session.

## The data (copy the shape, not the people)

Build `data.json` from scripts in the project folder, never by hand-editing the published file. The fields that earned their place:

- `people[]`: `id`, `name`, `knownAs` (a current name, such as a married woman's), `sex`, `born`, `bornIn`, `died`, `parents`, `spouses`, `children`, `parentStatus` (one level per parent: record, probable, possible or family), `status`, `side` (dad's or mum's), `relation` (worked out from the parent links, half or full done by code), `blood`, `adopted`, `facts`, `sources`, `photos` (in age order, baby first), `main` (the best photo), `thumb` (a round face crop), `badges`, `lead` and `leadLinks` (what we're still looking for, with record links), `socials`, `addresses` (`year`, `place`, `source`, `lat`, `lon`), `marriedNames`, `faith` (dead people only).
- `families[]`: parents, children, kind ("married 1924", "partners").
- `sources{KEY}`: `kind` (census, baptism, marriage, burial, grave, newspaper, military, probate, index, testimony, tree), `text`, `link`, and either `file` (the record picture) or `noimage` (one sentence saying why there's no picture).
- `research.entries[]`: `date`, `what`, `where`, `how`, `result`, `outcome` (found, partly, nothing, waiting), `people`, `links`. Append only. The page shows newest first. Fold page checks and raw queries under a summary entry.
- `next[]`: open steps only, each pointing at a record. Paid ones carry the cost, what they'd confirm and what they could unlock. When a result comes in, the step comes off the same day (a found record isn't a next step any more).
- `setAside`: lines ruled out, with the reason.
- `gallery[]`: photos with caption, date, people, and an optional `disputed` reason.
- Sizes: about 3 KB a person. 300 more people is about 1 MB.

Married women show as "Birth surname (Married surname)", so brackets always mean a married name.

## Features worth copying

The first tree grew these over time. Start with the first four.

- **Family tree** on a strict column grid: couples side by side over their own children, missing parents as dashed "not found yet" boxes, lines solid, dashed or dotted by certainty, a "Find anyone" search, filters for relatives only, leads and missing people, tap someone to light up their lines and the route back to the reader.
- **Person card:** best photo, birthplace flag, family graph, facts each with the record that backs it as a labelled picture button, "Their story", Life story, Listen, research about this person only, record a memory.
- **Evidence tab:** every record as a picture you can zoom, with family names highlighted in yellow (Apple's Vision text reader finds printed names; handwriting needs boxes marked by hand), typed copies tagged "typed copy only" with the reason.
- **Research tab:** the log, newest first, with found, partly, nothing and waiting chips.
- **Lineage:** the direct line, Dad's side on the left and Mum's on the right. The owner chose that over Ancestry's layout.
- **Wheel:** a fan chart of every ancestor, faded by the weakest link.
- **People finder** and "how are these two related?" with a small drawn chart from the shared ancestor couple.
- **Homes map:** a year slider with census years, a pin per home, old Ordnance Survey maps under them, and with a person's card open, only their homes, numbered in date order.
- **Journeys abroad** on a world map, dashed where uncertain.
- **Likeness:** faces from different generations side by side at similar ages.
- **A photo reel right under the lineage chart** (27 Nov 2026): the oldest and most interesting photos (military, the funny ones, the ones the family loves) drifting slowly across, two rows going opposite ways on a computer and one row on a phone. No title. Photos packed edge to edge with no gaps, each one filling its tile (zoomed in a little, so wide photos lose their sides; keep faces by anchoring the crop towards the top). Hovering or a finger holds it still, a tap opens the photo in the viewer, and it stands still for anyone whose device asks for less motion. Use small copies of each photo's best version (about 280 px tall, under 70 KB each) so it stays light on phones, and label tiles with names, never "Dad" or "Nan", in case someone else is reading.
- **DNA reach on every card** (asked for by the owner, 27 Nov 2026): one line in each card's DNA box, such as "DNA reach: strong (third cousins)", worked out from how far back the nearest shared ancestor is (great-grandparents: second cousins, very strong; 2x great: third cousins, strong; 3x: fourth, medium; 4x: fifth, weak; further: very weak; close family: certain), with the published chance of a DNA test detecting that cousin in a hover. It follows whoever the page is reading for.
- **DNA lines: Y, mt and X marks** (asked for by the owner, 2 Dec 2026). Check the science with the person first: the Y comes down the dad's male line (never the mum's), the mother's line is mitochondrial DNA (mt), and a man's only X comes from his mum, so X never passes father to son. Three small coloured chips with a letter in them: **Y** on the straight father-to-son line up from a male reader, the reader, and every man whose own male line joins it (they carry the same Y almost unchanged); a female reader gets none. **mt** on the straight mother-to-daughter line, the reader (a man's stops with him), and everyone whose own mother line joins it, with "passes it to all her children" or "as a man he can't pass it on". **X** on every ancestor who can have passed down part of the reader's X: walk up from the reader, a man hands his whole share to his mum, a woman splits hers half to each parent, add up the shares, and show the average in the hover ("your only X chromosome came from her" for a man's mum, then 50%, 25% and so on). Work them out on every load from parent links and sex, store nothing, and fade a chip when any link on the way is less than proven. On the tree boxes the chips sit on the box's top edge above the name (top left, so a "new find" pill can keep top right) and never take room from the years or story badges; the card lists each as a badge row with the full sentence; the key gets three entries (Y-DNA line, Mother's line (mitochondrial DNA), X-DNA ancestors). They follow the page's centre person like the lineage chart; when the page is set to read for someone else, keep the marks and name the centre person in the wording ("the owner's only X chromosome came from her") instead of "your". Test the expected carriers by hand: a half-sister through the mum shares the mt, one through the dad shares neither the Y nor the reader's X.
- **Every child named in a record gets a card** (asked for by the owner, 27 Nov 2026). A card's family section can only draw children who have cards, so brothers and sisters along the direct line need cards, not just a line in the facts. A child goes on only when a record names them; children known only from a list or a doubtful entry stay in the facts until a record turns up.
- **Tree boxes always show their badges** (asked for by the owner, 27 Nov 2026). Long dates had pushed the badges off a clipped line, hiding 46 people's RAF roundels, poppies and ships. Boxes show years only (full dates in the hover), badges never shrink, and extra badges collapse to "+N".
- **Evidence in the right groups:** pictures of graves, headstones, war graves and plaques go with the wills and graves, not with family photos; newspaper prints go with the newspapers; and family photos run oldest first (the year in the photo's date, else in its caption, else the youngest person's birth year, plus about 50 when the caption says later life).
- **Military shows people in uniform,** not just their papers. The owner asked why a father in military uniform wasn't shown.
- **Use the empty space:** on a computer, Journeys abroad sits in the blank space under the Homes map instead of below everything (the tab got about 990 px shorter).
- **Likeness opens on the saved matches,** with "Make your own match" underneath (27 Nov 2026).
- **Coincidences:** only strong ones that rest on records (both sides of the family in the RAF, two people dying on the same anniversary). The first owner cut the weak ones ("a bit weak, I wouldn't bother"). A family tradition isn't a coincidence.
- **Big find banner** in gold above the tabs, with a gold "New find" mark on that person's card and tree box, for 30 days. A "What's new" list of finds, research and photo changes, each dated.
- **"Line to" picker:** defaults to the owner, and any relative can type their own name to see every relation worked out to them.
- **Unlocks:** paid certificates on their way, and parked ones with what they'd prove, and a spending tally.
- **Origins** with birthplace flags (the country the place is in today, never heritage), family symbols (none without proof) and surname meanings in a quiet line.
- **Military** cards inside Evidence, with what each document proves and what it only fits.
- **Downloads:** a GEDCOM file for Ancestry or MyHeritage (wrapped in a zip, because the page's download tool refused a bare `.ged`), a family book PDF, a poster.
- **Ask about the family:** a chat over the tree. On a Claude page the model call takes at most 256 KiB a question, so send the tree trimmed to about 120 KB and give it a tool to search the research log rather than pasting the log in.
- **Ask about the family for everyone:** on a Claude page, Claude only gives the page its chat for viewers in the owner's organisation, so the family never saw it. A small Cloudflare worker on the owner's own API key runs the same chat for anyone with the link (Claude Haiku 5.5 in the first build, with daily caps; any model API works the same way), with its data made by the page's own code each night. See `scripts/page/family-chat/README.md`.
- **Notes from the family** on every card, and an **Ideas** board for what's parked.
- **Evidence stacks** (the first owner, 12 Dec 2026: "if you've got multiple papers talking about the same thing, they can be put together"): records about one event (the same people, the same kind of record, the same year) show as one tile listing them, on cards and on the Evidence tab. Tap it and the records spread out; each opens big; "Put them back" closes it.
- **Charts on phones get the whole screen** (the first owner, 13 Dec 2026: "give like the tree or lineage or wheel like as much space as possible, instead of having a tiny little window to view it through and pan it through"). First, let the phone Lineage show whole instead of in a short scroll box (the first tree's was a 220 px window over a 372 px chart). Then give the Lineage (phones), Family tree and Wheel a Full screen button: the chart goes fixed under a slim bar (name, a short hint, minus, plus, Close) and fills the rest of the screen. What made it work:
  - Pan and zoom with a CSS transform on the chart (`transform-origin: 0 0`) driven by pointer events: one finger drags, two pinch, the mouse wheel zooms on a computer. A move under 7 px is a tap, so tapping a person still opens their card, and a drag never does.
  - Full screen Lineage draws four generations and opens with the person and both parents in view (zoomed out to fit on a phone); the reader pinches in or drags out to the grandparents.
  - An svg has no `offsetWidth`: measure it with `clientWidth`, or the zoom maths turns to NaN and nothing moves.
  - Put the button after the chart, not before it, if other code finds the chart as "the first svg" in its box.
  - Push a history entry on open, so the phone's Back button closes full screen instead of leaving the page.
  - Listen for Escape in the capture phase, so one press closes the full screen or the card on top of it, not both.
  - Note the page's scroll position on open and put it back on close. The page gets shorter while a chart is fixed, so the browser saves "top of the page" and jumps there on Back: set `history.scrollRestoration = "manual"` while full screen is open and hand it back after.
  - Hide floating buttons (the ask button, other Full screen buttons) while it's open, and keep the card above it.

## Design rules the first owner set

- Keep screens minimal; details open on a tap. Hover notes instead of paragraphs.
- One width per page. Tabs compact, each with a small illustration, within the page width.
- Certainty keys are simple solid, dashed or dotted lines, never boxes.
- Dad's side blue, Mum's side green. Half and full relations always labelled right.
- Align shared edges, centres, button heights and gaps. Keep related buttons together when they wrap on a phone. Text never smaller than 12 px.
- When adding anything, think about where it belongs and how much space it takes. No lone chip on its own row.
- Toggles and filters keep the reader's place and zoom. Only "find" and badge buttons jump to someone.
- Never leave anyone looking at a blank map; show "loading" and load the area under the view first.
- The photo viewer: a Close button always visible on phones, swipe to the next photo, swipe down to close, who is in the photo and how they're related shown first, captions second.
- **Never crop a head off.** A photo tile that crops its picture to fill the box (`object-fit: cover`) keeps the middle by default, which cuts the heads off tall photos. Line every cropped tile up on the faces in it: the photo's face boxes, else its name tags; whole heads first, faces a little above the middle so a uniform shows below; a sliver may go on a big close-up; when the faces can't all fit, show the whole photo instead (`contain`). So every photo needs face boxes or name tags. On the first tree this took tiles that cut a face from 25 to 2, and faces hidden completely from 12 to 0.
- **Tile captions stay short:** two lines of caption and one of names, the full caption in the hover and the photo viewer. One long caption otherwise stretches its whole grid row; on the first tree, one 100-word caption made a row of eight tiles 673 px tall instead of 212.
- **One grid per section, one grid size per tab.** Don't stack a photo grid and a record-card grid with different column widths under one heading: the columns and right edges never line up. Put both kinds of tile in one grid, give every grid on the tab the same columns, and build record cards like photo tiles (picture edge to edge at the same height, two lines of text, the rest on hover and tap). A record with no picture gets no empty placeholder box: its "typed copy only" label sits beside the record type. When the same picture is both a photo and a record card, show it once, as the record card.
- **A make-up bar can sit in empty header space** (the strip right of the title, above the buttons, placed so nothing moves; beside the "line to" chip on phones). Work it out from the tree: each parent half, each grandparent a quarter, by birth country; where a line stops or a birthplace was never written down, the nearest birthplace further down that line stands in (without that, old parish-register people with no birthplace made half the tree look "not traced"). Label it an estimate, never DNA, and replace it with the DNA results when they come.
- A close button must stay on top while a card scrolls: it needs its own z-index, or see-through layers catch the tap. Test the tap at every scroll position.
- Cards show only research about that person and close family. The rule: make the text earn its place everywhere.
- No tool talk on the page: no tool names, file names, ISO dates, checker notes, or how a photo reached us.
- Tidy cards, nothing lost: fold long lists ("Show all"), never delete.

## Find me across views (10 December 2026)

Keep one selected-person target across the page, with their name beside a compact Find me action and the same action in every person card. A click selects that person; Find me must visibly reveal, centre and highlight them in the current view where possible. Reveal an ancestor beyond the depth limit, clear a hiding filter, select the correct birthplace or home, and wait for layout or map rendering before centring. On a wheel, preserve a way to return to the full wheel. If a person has no mapped home or does not belong in an ancestry-only view, explain briefly and reveal them in Family tree instead. Never invent coordinates or silently jump to a different person. Ordinary tab browsing, panning and filter changes retain position until an explicit find action. Test direct and indirect relatives, deep ancestors, missing places, repeated finds and keyboard activation on phone and desktop.

Put one shared person search in the same navigation area on every page. Reuse it for person filtering on People and Evidence; remove competing name searches across every view. Keep the two-person relationship form collapsed behind a clear Compare two people button until requested. Record-content filters can remain where they serve a different purpose. Use available width and consistent margins and padding, with a deliberate phone layout rather than squeezing controls together. Match names and known aliases, support keyboard and touch, and keep the selected person when switching views. Check the visible input count as well as behaviour on every view. Check actual target visibility in screenshots: changing selection state alone does not prove the person is visible. A small wheel abbreviation needs a readable full-name callout pointing to its segment.

Give stacked sticky navigation, search and filters measured offsets so none covers another or an anchor heading. Compact wrapping filter chips into a swipeable row on phones when necessary, keeping every option keyboard-accessible and giving a visible cue that more options exist. Keep cards, dialogs and image viewers above the shared controls; test real clicks where layers overlap.

Add a compact Around their time section when a historical event closely connects to the person's documented dates, location, occupation, ship or unit. Give the connection and its certainty in a few sentences, with sources and a useful authentic image where available. Keep historical context distinct from the person's recorded events. Omit the section when no close connection has been found. See the research guidance for judging relevance.

## Publishing (where the original page bit back)

The rules from here to the end of this section are for a page hosted on Claude's page platform. On a local `index.html` or a downloaded file, the lessons that still apply are: patch the newest copy and keep what other sessions added, make every change a small script you can run again, keep copies of anything you replace, and test the real file before saying it works.

- **Always publish to the same address.** Never start a new page for a new version.
- **Read the live page first, patch it, then read it back** and check it's byte-identical to what you sent. Many chats work on the same page; build on the newest live version and keep what another chat added.
- **Recheck the live version immediately before publishing.** Stop if it changed and integrate the new head. Only one worker owns publication. Keep real upload receipts and verify returned image bytes as well as page files. Save the patch, expected hashes, readback and rebuild order in durable storage outside folders being evicted by cloud sync. A launched publisher is not a completed update.
- **Make every change a small script you can run again safely,** and keep a list of them in order. A full rebuild from an old copy drops them all, so re-run the list after any rebuild.
- **The page holds at most 512 files a version.** Put record pictures, restored photos and audio in the page's asset store (on a Claude page: Artifact publish with the page's `url` and `asset: true`; on a local page, a folder beside `index.html`), keep a map of name to asset address in `assetmap.json`, and have the page look names up there. Read the live map before publishing it, or other chats' layers vanish. Replace a file in place rather than adding a new slot.
- **The asset store holds about 1 GB.** On 27 Nov 2026 the first page's filled up (2,331 files), and the night job managed only 55 of 841 new story recordings; every other story quietly fell back to the robot voice, with no error on the page. Check the store's size before a big upload. To make room, delete only files that no live file names (check every live file first), largest first, keep the copies on the Mac, log what went, and only on the owner's yes. Smaller audio files help.
- **Never insert anything before the first `</head>`, and never edit line 1.** The host wraps the page, and twice on the original page it ended up wrapped two times over.
- **Don't pass `capabilities` when republishing:** leaving it out keeps them, and `{}` switches them off.
- **Declared capabilities can still be missing when the page runs.** Test speech, downloads and storage on the live page before saying they work.
- **Describe sharing honestly.** The host does not pass card destinations into the embedded tree. A fresh check on 10 December found the outer page retained the person fragment while the embedded tree received no fragment and opened its default view. Copy the person's name, the stable tree link and accurate search instructions; label this as a message about the person, not a direct-card link. Do not replace the shared page or give a version-pinned frame address as a permanent fix.
- **Only the owner and editors can save shared data.** Everyone else's choices are remembered per browser only.
- **Big files:** each text file can be up to 16 MB, but a 15 MB map file fetched on every open made the page slow. Split it per place and load on demand.

## Maps

- **Old maps:** the National Library of Scotland's Ordnance Survey tiles (25-inch about 1880s, six-inch about 1888 to 1913, one-inch), CC-BY, credited on the page. Pick the edition nearest the year in the record, and keep the record date and the map's survey date separate.
- **Today's map:** OpenStreetMap data (the first page used Protomaps tiles) with MapLibre GL, which replaced Leaflet when smooth 3D was wanted.
- **Outlines** for small maps: Natural Earth (public domain).
- **Homes need coordinates:** town or district level from the address, three decimal places, checked by eye (one village pin sat 600 m off).
- **Old buildings in 3D:** traced from the pink-wash 1880s map, typical heights labelled as typical, never claimed as measured. A 3D model of a particular house only when a period photo of that house exists.
- **Say "nearby",** never promise the exact house or Street View imagery.
- **One pin for two families in one village** gets marked "area only", with both families and their years.

## Checks before saying a change is done

- **Whole-page audit** (the first tree's `audit_page.py`): every person in every place fed by hand (links both ways, photos, name tags, face boxes, military cards and badges, homes and old-map crops, job badges, next steps, research and big-find ids, family confirmations, the GEDCOM count, the header date, the Ideas board, story recordings). Fix until it says 0. Things that are right on purpose go in an exemptions file with the reason.
- **Headless checks at desktop and phone width** (1440 and 390 px): no sideways scroll, no console errors. Wrap a local copy in the page skeleton (charset and viewport meta) or the phone view zooms out and the dots turn into odd characters.
- **A real-browser check** for anything that plays sound or touches the page frame. Don't change state in the owner's own browser while testing.
- **Say LIVE or NOT LIVE,** with the version, every time.
