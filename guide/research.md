# Research: finding people and proving links

The original lessons here were learned between 15 and 26 November 2026. The archive-copying notes below were checked on 27 November 2026. Prices are dated: check current prices before quoting them.

This guide is UK-focused. Outside the UK, use the equivalent national indexes and archives (FamilySearch covers most countries free) and log which ones you searched. Where it says "Chrome tab", it assumes an agent that can drive the owner's browser on their Mac. A chat-only agent can't: give the owner the exact search to run, and ask them to paste or upload what they find.

## How a line gets pushed back

Think of it as a ladder. Each rung is a record that hands you the next name.

1. **Start from a family memory, then test it against an index.** On the first tree, the owner's mum remembered that a grandfather (adopted, brought up under another name) "should have been" a different surname. The GRO birth index found a boy of that surname whose mother's maiden name matched, and a whole line opened from there.
2. **The GRO birth index gives the mother's maiden name** on every birth from 1837 to 1934. Use it as the matching test: if only one birth in the window has that maiden name, it's a strong match. A "-" in that column means the mother wasn't married, and it moved one couple a generation up on the first tree.
3. **Find the parents' marriage** in FreeBMD (the same district and roughly the right years before the first child).
4. **Find the household in the censuses** (1921, 1911, then every ten years back to 1841): ages, birthplaces, jobs and other children. The 1939 Register gives exact birth dates, which settled several people on the first tree.
5. **Before 1837, use parish registers:** baptisms, marriages by banns and burials (FreeREG, FamilySearch images, Ancestry's register collections, county record offices).
6. **Work one line at a time, generation by generation,** and put each step on the page as it's proved. One line on the first tree went from 1819 to the 1770s to a probable 1743 baptism over one day, a step at a time.
7. **Send helpers on one line each,** with a named list of people, a list of allowed sites and a findings JSON file to write. The main session checks every finding before anything goes on the tree.
8. **When asked to keep going "until truly exhausted",** the helpers swept every direct line in rounds (pre-1800 east, west and north, then round two) and wrote down exactly which sources were used up and which archive holds the rest.

## Proving a match

- **Name, age, place and family must all fit.** Otherwise it's "possible" or ruled out, and the reason goes in the research log.
- **The same-name trap.** A helper matched the wrong man on the owner's dad's side: same name, same part of London, born two years apart. The marriage certificate named the real father and the 1911 household showed the real family. By then two certificates (£25) had been bought for a stranger's family. Before buying anything on a new line, confirm it with a record that names the parent, such as a marriage entry or a census household.
- **The shared-page trap.** A marriage index page lists several weddings. Two names on one page don't prove those two married each other. GRO refunded one certificate with "the persons requested are on this page, but not married to each other".
- **Read the picture, not the typed index.** Indexes misread and misfile: FamilySearch put a 1911 home in the wrong district, a typed copy paired a death with the wrong line, a register read as "Taylor" was really a different surname's burial, FreeBMD typed "Robert O" for "Robert C", and Ancestry typed "Hanley" for a faint "Henley".
- **After any misread, sweep.** One night two index lines were misread, so every direct-line death was re-read on the index page images, with the lines above and below each one. All 13 were right, and each now has its picture attached. Read the neighbouring lines whenever you read an index page.
- **A doubt about a direct-line parent is flagged loudly and held:** nothing changes on that line until the owner decides, then the change is made with the evidence written down.
- **Search every spelling.** One marriage was never found because it was indexed under a variant spelling. Keep a "Spelling:" line on the card for every variant the records use.
- **Run a control search when a search comes back empty.** Search for a birth you know exists with the same settings. If the known one doesn't show, the search is broken, not the family.
- **Zero results isn't absence.** Write the status on every source and log entry: index only, catalogue only, or original read. Never say an archive is exhausted when only its index was searched.
- **Count distinct records, not copies.** Two indexes of one register entry are one piece of evidence.
- **When two candidates fit, check ages at burial and marriage, birthplaces and distance.** A baptism 40 miles from the family stayed a lead. A christening that made a man 69 at burial instead of 79 was rejected.
- **Church wording matters.** "Received into church" is not a birth date.
- **A "daughter" in someone's census entry on another person's tree isn't proof of a father.**
- **Other people's trees are leads, never proof.** Label claims from trees as tree claims (the original page shows them dashed and muted, tagged "Family tree, not a record"), check their sources, and credit the outside researcher on the card when they turn out right.
- **When a family story and a record disagree, the record leads,** and the page says which won. A remembered "Desert Rats" soldier turned out to be RAF on his marriage certificate. "He was a farmer" had no record; the 1939 Register said flour miller.
- **Leave unknowns unknown.** If a birth entry leaves the father blank, show that on the card and list what could fill it (a marriage certificate, DNA).
- **Replace a wrong claim with the exact, smaller true one,** and add a correction entry to the log. Don't quietly edit history.
- **Two dates that differ by a few days both go on the card,** with each source named.
- **Same-name famous people need a paper link.** The family thought they were related to a painter; no record joins them, so it's a story, not a fact.
- **No coats of arms** unless descent from the man granted them is proven. Online "family crests" belong to one person and their line, not to everyone with the surname.
- **Faith is recorded, never guessed:** only for people who have died, "stated" only where a record asks, otherwise the church of their own baptism, marriage or burial. A parish register shows the church used, not what someone believed.
- **Dates keep the certainty they were given:** "c. 1978 (told by the owner)" stays exactly that.
- **From 1984 the GRO indexes are yearly** and FreeBMD files every entry under the March quarter, so never read "Mar" as Jan to Mar for 1984 onwards.
- **Double cousins** (two brothers marrying two sisters, for example) share about twice the usual DNA. Check the grandparent couples before calling anyone "double".

## The record sites (UK)

### Free online

| Site | Good for | Quirks learned |
|---|---|---|
| GRO index, gro.gov.uk (free account) | Births with mother's maiden name 1837 to 1934; deaths 1837 to 1957 and 1984 to 2019 | The owner signs in themselves in their own Chrome; an agent that can drive the browser searches inside that tab (`scripts/research/`), and a chat-only agent gives the owner the exact search to run. No father column, so it can't prove paternity. Up to 250 results a search. The members' page is `menu.asp`; `default.asp` shows the login page even when signed in. |
| FreeBMD | Marriages and index references; free scans of the index pages | It now puts an access check in front of searches, so plain fetches get bounced: search in a Chrome tab. Thin after 1995; deaths after 2007 are typed lists only. A search ending after its coverage pops an alert that freezes the tab and every script driving it, so keep end years at 1999 or earlier. |
| FreeREG | Parish baptisms, marriages, burials | Volunteer typed copies, coverage patchy (almost nothing for Gloucestershire). Mostly no pictures: mark them "typed copy only" with the reason. |
| FreeCEN | Census transcripts | Patchy coverage; check against the page image elsewhere. |
| FamilySearch (free account) | Register and census images, record indexes, film catalogue | Save with its own Download. Some images only open at a Family History Centre or affiliate library; some counties show "Image Unavailable". Its index can be wrong, so read the image. It signs out after a Mac restart. Use its normal search pages; reading its session cookie for the API was blocked, rightly. |
| FamilySearch Full-Text | Search inside handwritten wills and deeds | Machine reading: a lead, then read the page. |
| CWGC | War dead, graves, cemetery papers | A war grave isn't a service file. Its site sometimes blocks automation. |
| Find a Grave | Headstones and memorial photos | Credit the photographer. Community biographies need checking. |
| Lloyd's Register Foundation heritage site | Ship survey reports (master, owner) | Free pictures through its own Download. |
| The Gazette | Estates, honours, promotions | Search by text and date. |
| Welsh Newspapers Online | Welsh notices to about 1910 | Timed out on full text once; that item stayed "possible only". |
| Trove (Australia) | Australian papers to about 1954 | Needs Chrome; blocks automation at times. |
| Library and Archives Canada | Canadian censuses to 1931, Home Children records | A human check sits in front of the Home Children search: The owner does that search themselves. Never get round a human check. |
| Overseas cemetery boards | Burials and cremations abroad | Perth's board had a free name search; its funeral forms are releasable after 25 years, by post with payment. |
| Geneanet, WikiTree, Geni | Other researchers' trees | Leads only. WikiTree's API says "Limit exceeded" but its website search works. Geni profiles sit behind a bot check: leave them. |
| National Library of Scotland maps | Old Ordnance Survey maps of Britain, 25-inch, six-inch, one-inch | CC-BY: credit them on the page. No cover for Shetland or Aberdeen in their tool. |
| County record office catalogues | What the archive holds, with references | A catalogue entry isn't the record: email for it (below). |

### Paid sites the first tree used (the owner needs their own account)

| Site | What it gave | Lessons |
|---|---|---|
| Ancestry | Censuses, parish registers, 1939 Register, military, migration, member trees and photos, hints, messages, DNA | See "Ancestry rules" below. Some city collections of church marriage registers (1754 to about 1938) carry the same details as a GRO certificate for church weddings, so they're a cheaper route. Births, deaths and register office weddings after 1837 are GRO only. |
| British Newspaper Archive | Inquests, court cases, weddings, adverts, notices | 1 month cost £16.99 (the page said £14.99). Cancel renewal the same day. No page download: copy text with its own "copy article text", and the Clip tool needs Chrome in front. Cutting pictures only for papers before 1956 (copyright); later ones get a short typed summary and the citation. |

### Paid, only on the owner's yes

| Site | Price seen | When it's worth it |
|---|---|---|
| GRO certificates | PDF £8 (births and deaths where offered), paper £12.50 | A certificate that names a missing parent. A death certificate that only adds detail about someone whose parents are known isn't worth it. PDFs land in My Orders and are deleted three months later. Paper took about a week, second class. Check each against the order: one PDF was the wrong entry. GRO has no email; corrections go through the Home Office certificate-enquiries form, using the address on the GRO account's own My Details page. |
| Findmypast | £24.49 one month "Everything"; £13.99 "Explore" didn't clearly include the needed images | After Ancestry's free sweep is done, with a written list. One month took 1 hour 45 and found what Ancestry couldn't. Cancel at once. Its Catholic registers only cover some dioceses. |
| Essex Archives Online | £21.75 for 24 hours (starts at the next login, no renewal) | Prepare the exact parish and year list first; the first list had 50 rows. Some items are searchroom only. Watermarked images need the archive's written permission before going on a page. |
| ScotlandsPeople | 25p a credit, most entries £1.50 | Scottish births, marriages, deaths, church and census images. |
| The National Archives service records | £42.25 standard (since 2 Feb 2026), about 30 working days | RAF other ranks born before 1940 moved there from the MOD. Each man needs his death certificate. Squadron Operations Record Books (AIR 27) give each sortie and crew; prisoner of war cards are in WO 345. |
| Probate copy | £16 | Wills and the calendar entry (the calendar itself is free on Ancestry). |

### Free, but you go there

- **Library computers** give free Ancestry and Findmypast (the 1921 census too), but they hold the same records without trees, hints or messages. Plan that visit for after the home subscriptions end.
- **FamilySearch centres** open some restricted films. Confirm the exact film first.
- **Family history society research rooms** hold local transcripts.

## Ancestry rules

- One page at a time in the owner's own signed-in Chrome tab, at a human pace, with Ancestry's own Download button. No scripts that hammer it, no bulk downloads, no unofficial tools, and never two helpers on Ancestry at once.
- Don't use a tab a helper is working in.
- **Hints are a lead list.** The first tree had nearly 2,000 hints, and several were the wrong people (another Joseph in Ontario, another man with the same name). For each photo hint, open the sharer's tree and compare names, places and dates with ours first.
- **Photos in other people's trees:** use "Save to my tree", then download from your own gallery. When the viewer has no Download button for a member's photo, the full picture is already loaded in the page: fetch it inside the page as a file and click a temporary save link with a real click (Chrome blocks script-started downloads after the first). One photo per page. Save it with the sharer's name on the card, and queue it for restoring.
- Saved media shows "Saved by <your name>" publicly.
- **Don't accept a hint into the owner's Ancestry tree without asking them.** It's their account.
- **Uploading a GEDCOM** (built from the page) to Ancestry can make a private, search-hidden tree. DNA matching through ThruLines needs it searchable. Media can't be copied between Ancestry trees.
- **Messages to tree owners** go from the owner's account: thank them, say how they're related, offer free restored copies of their photos, ask for more photos and papers. Replies are rare (one in four on the first tree). Keep a log of who was messaged and when.
- **Never type or accept a password.** The owner signs in themselves. Once an owner pasted their Ancestry password into the chat; the agent didn't use it and asked them to change it. Open the sign-in page in the owner's own front Chrome window and let them sign in.

## Military

- **Separate the person's record from the unit's history.** A service certificate naming a ship across battle years supports a strong inference, but does not alone prove the person was physically aboard on each battle day. Use dated musters, pay books, hospital or absence entries and watch bills to narrow that gap. A ship being present in a battle is not always proof it exchanged fire. Label exact duty, wounds and personal kills unknown until the individual evidence supports them.
- **Pre-1853 Royal Navy research:** start from a named service or pension certificate, then search the ship's musters and pay books by its exact dates. Captain's and master's logs explain movements and actions; watch or quarter bills may name a sailor's station. Museum collections can preserve crew lists inside an officer's papers under an unrelated later ship title. Record the exact item reference, not just a search-result heading. A catalogue description is a lead until its original pages have been read.
- **Make every surface agree.** New findings belong on the person card, the Military summary, cited source, research log and next step where relevant. Recheck old narrative summaries against the actual facts: a guessed civilian occupation does not establish exemption from service. Correct transcription disagreements against the original image with an independent reading where possible. Preserve the distinction between confirmed service and a probable genealogical relationship.

- A service story in order: confirm the death in the GRO free index, buy the death certificate, ask The National Archives for the service record, read the squadron or unit records, then the man's own logbook or papers if the family has them. The estimate for one airman was about £55, nothing ordered until yes.
- A war grave page and a prisoner card prove service. A family story that a man flew in a certain aircraft stays "unproved" until a record says so. A pass or a photo that fits the dates doesn't prove someone was there.
- Medal rolls and the Soldiers' Effects registers (on Ancestry) name the next of kin, which proved one great-uncle's place in the family.
- **Older men who served at home** (a marriage or census says "supernumerary company", "National Reserve" or "Royal Defence Corps"): their service papers usually didn't survive and they earned no campaign medals, so look for the Silver War Badge roll (WO 329, on Ancestry), the Army Medal Office card for the badge (filed among the medal index cards) and the army pension ledgers (on Ancestry). On 9 Dec 2026 those three gave one great-great-grandfather's number, battalion, enlistment and discharge dates, age, year of birth, street and next of kin. Supernumerary companies became the Royal Defence Corps in 1916, so his unit name changes between records. National Reserve men had served before, so check militia attestations (WO 96) and Chelsea pensioner papers (WO 97) on Findmypast, and match them on birthplace and age before using them.
- **Ancestry search quirks (9 Dec 2026):** the military category is /search/categories/39/ (the 'mil' slug gives a 404); place and date parameters are silently dropped on single-collection searches, and keyword= only boosts, so filter results by hand.
- **Whole-tree service sweep (9 Dec 2026)**, for "was anyone a soldier, sailor or policeman, or at Waterloo?": list every man born before about 1900 (ancestors and their brothers) with birth year, place and job, then split it between two helpers, one on Ancestry and one on Findmypast plus the free National Archives catalogue (Ancestry's human pace means only one helper there). What found things:
  - **Royal Navy before 1873:** ADM 139 continuous service engagement books and ADM 29 certificates of service are indexed in the National Archives catalogue (Discovery) with full name, date of birth and birthplace, often down to the street, so they tie a man to a baptism. Findmypast has the same index; the page images are at Kew.
  - **Greenwich Hospital pensioners:** a baptism or burial calling the father a "collegeman" means a Greenwich Hospital pensioner. ADM 73 admission papers on Findmypast include the Navy Office certificate listing every ship, rating and date, sometimes 15 years of service, with a picture. The rows add up to a total in lunar months (13 a year), which tells you whether any row is missing.
  - **RAF 1918:** AIR 79 airmen's records on Findmypast give date of birth, birthplace, trade and the wife's name and wedding date; check the birth index to see the name is unique.
  - **Metropolitan Police:** MEPO 21 retirement records are in the catalogue with date and place of birth, and the pension registers themselves are on Ancestry (collection 61310, Metropolitan Police pension registers), with pictures (found 10 Dec 2026).
  - **Waterloo:** the Waterloo Medal Roll (Ancestry 1831, Findmypast) gives rank, regiment and troop but no age or birthplace, so a name match is only a lead until a discharge or pension paper (WO 97, WO 120/121) gives the birthplace. Trafalgar Ancestors (National Archives) blocks automated fetches; Findmypast holds a copy.
  - **Useful Ancestry collection numbers:** 1831 Waterloo Medal Roll, 1686 medal and award rolls 1793 to 1949, 61068 Chelsea pensioner service records (gives birthplace, best for matching), 60522 Royal Navy seamen's services 1848 to 1939, 63094 Navy Board prisoner of war registers, 3253 regimental registers, 1262 WWI medal cards, 1219 and 1114 WWI service and pension records (give addresses and birth years), 61588 pension ledgers, 2456 Silver War Badge. Single-collection searches list about 20 rows alphabetically, so common surnames fall off the first page.
  - **Common names** (Smith, Green, Nash, Turner) can't be matched from indexes alone; say so in the log rather than guess.
  - **The catalogue refuses plain fetches** (empty page): read it in the research Chrome tab.
- **Going back for the pages and the people (10 Dec 2026)**, for "any more on them, especially pictures? photos of the actual men would be even better": two helpers again (Ancestry; Findmypast plus the British Newspaper Archive), every picture checked by eye before it went on. What came back:
  - **No photographs of the men themselves.** Ordinary men of the 1790s to 1910s rarely left one, and none was in other researchers' trees or the papers. The nearest thing is the written description in their service papers (height, chest, hair, eyes, complexion, scars, tattoos), so put that on the card in plain words, and log the photo search as "nothing" so nobody repeats it.
  - **Police pension registers (MEPO 21, Ancestry 61310)** give the description, the divisions and dates, the pension, the parents' first names, the wife and the address, signed by the man. Compare the address with the census: it proved one constable was ours. They can also give a birth date and place that disagree with the baptism and census ages; show both and say which is likelier and why.
  - **Soldiers' documents (WO 97) and militia attestations (WO 96) on Findmypast:** read every page. The next-of-kin page (a mother's name and street that match the census) proves the man is yours, and it can show that another record's address was misread (a court name in a marriage register had been read wrongly). They also give the description, courts martial, postings abroad and discharge.
  - **RAF airmen (AIR 79) on Findmypast have two pages:** the first has the description and family, the second the service. Save both.
  - **Royal Navy:** ADM 29 certificate pages are on Findmypast (search.findmypast.co.uk/record?id=GBM%2FADM29%2F...). ADM 139 engagement book pages are digitised at The National Archives and free to download with an account: the person signs in themselves, never the agent.
  - **Greenwich Hospital:** the ADM 73 entry books and registers on Findmypast describe the pensioner (age, birthplace, trade, height, wounds, deafness, married or widowed) and give the day he died ("discharged dead"); RG 4 has the hospital's burial register. A baptism a few months after the death can mean a child born after the father died.
  - **First World War prisoners: the Red Cross archive** (grandeguerre.icrc.org, free). Search by name, nationality and military; the index card points to German camp lists that give the birth date and place, unit and number, where and when he was captured, each camp, and the next of kin. Full-size pictures come from media.grandeguerre.icrc.org/full-resolution/ with the same path as the small-resolution picture. The site's banner says it isn't answering enquiries; searching still works.
  - **Local papers (BNA)** add what no register has: military tribunal reports (1916 to 1918) describe a man's business and health grade, inquest reports describe a sudden death, and police court reports can quote a son saying his father was in the asylum. Mark each as sure, very probably or possible, and say why (for example, another couple of the same names married at the same church that month).
  - **Ruling a match out** belongs on the card with its reason, the way a find does: for example, a man's child was conceived at home while that regiment was still abroad.

## History around a person's life

- Look for interesting history closely connected to the person's documented place and dates, ship, unit or occupation. A shared century or country alone is too broad. State the actual connection so readers can judge it.
- Historical context can be worth including when personal involvement is possible or likely. Label that uncertainty plainly. A service period overlapping a ship's reported encounter is a useful connection; it does not make the person an eyewitness.
- Cite both the person's relevant record and a reliable historical source. If the event or identification is disputed, say what is disputed. Do not invent encounters, conversations, feelings, personal actions or numerical odds.
- Keep the context short and specific, under Around their time or an equivalent label. A famous local crime can explain the setting when residence and date closely match, but proximity cannot imply that a relative was a suspect, victim or witness.
- Add a useful authentic historical image, diagram or photograph of a replica when reuse is allowed. Credit it and identify later reconstructions and replicas. An image about an event stays separate from the person's portrait, face matches and equipment they personally operated.
- Apply this habit as each person is researched or revisited. Preserve the distinction between established family facts and the wider history; do not fill every card with generic events.

## Newspapers

- Each article gets its own log entry, linked only to its own people.
- Don't tie a stranger to the family by guesswork. Two court reports about a man "the same age" stayed off because the paper didn't name him. A guess that a "daughter's boyfriend" story was about a living relative came off everywhere.
- Summarise; don't copy whole articles about the dead. Medical details of living people stay off.

## Archives, record offices and museums by email

- **Email first** (the first tree's owner: "Always email first, it's easiest"): email an archive, library or centre before any visit, and visit only if the reply says it's worth it.
- Search the archive's online catalogue first, then email asking for exact references. Give the facts, search under every surname the person used, and ask what it will cost before any paid research starts.
- Ask the owner once whether the agent may email archives for records on their behalf. On the first tree it did, from the owner's own address, and logged each send.
- Say which address and tool each email goes from, and say "sent" or "drafted" exactly. Check Sent to confirm. Send from the mailbox you want the replies in.
- Expect auto-replies and three to four weeks. Quotes seen: £17.50 for a short enquiry, £25 a half day, from £50.
- If an archive publishes no email (one diocese archive didn't), write a letter the owner can sign and post.
- **Asylum patients:** the national register of patients (MH 94, on Ancestry as UK Lunacy Patients Admission Registers) gives only admission and discharge dates. The asylum's own admission registers and case books often survive at the local archive and are open after 100 years. A case book records the illness, its supposed cause, symptoms, habits, family medical history, height, weight and hair and eye colour, so it's the nearest thing to a description of an ancestor with no photo. A census gives no reason for an asylum stay; say so plainly on the card and list the possibilities of the time without guessing which.
- **Council catalogues that are single-page apps** (Bristol Archives was one, 9 Dec 2026): filling the search box by script does nothing; build the results URL directly and wait about 15 seconds before reading the page.

### Copying fees checked on 27 November 2026

- **Essex Record Office:** a formal copying quotation carries a non-refundable fee, credited against copies ordered. The public guidance doesn't give the fee amount. Ask for the current tariff and quotation fee before submitting a chargeable request. Give exact catalogue references and ask for all written sides and attachments; the number of items or sheets isn't necessarily the number of images. An online pass won't unlock an undigitised document. [Copying guidance](https://www.essexarchivesonline.co.uk/GetPage.aspx?ID=93), [reprographics](https://www.essexrecordoffice.co.uk/services/reprographics/).
- **Gwent Archives, 2026 to 2027:** advice on holdings is free. Limited lookups cost £18.96 an hour; detailed public research costs £37.93 an hour. Remote digitisation lists £30.38 an hour for multiple images. The single-image total is printed as £15.21, but its £12.68 charge plus £2.54 VAT adds to £15.22. Confirm the exact total, minimum charge and any search fee before ordering. These totals include VAT. Ask separately about permission and fees for showing supplied images on a personal website. [Official fees](https://www.gwentarchives.gov.uk/media/leznvf3b/feesandcharges2026-27.pdf).

## Sites that block automation

Trove, the National Archives of Australia's RecordSearch, Library and Archives Canada, Royal Navy PDFs, CWGC at times, some council archive sites, and Geni profiles all put up human checks. Never try to get past one. The owner does that step themselves, or it waits.

## DNA

- Test the oldest living generation first. For a missing father, test a living sibling of the person whose parentage is in question, then their children, then the owner. A closer relative's test doubles the signal.
- Y-DNA follows the direct male line only, so pick a man from the line in question.
- **When the results arrive, upload the raw file free to MyHeritage, FamilyTreeDNA, Living DNA and GEDmatch** for more matches (the first tree's plan, 27 Nov 2026). Turn police matching off on every site that has the setting, and link the test to the public tree so Ancestry's ThruLines works.
- Expected shared DNA from the tree is an average (50% for full siblings, 25% for half siblings or grandparents, 12.5% for first cousins). Label it as expected, never as a result.
- AncestryDNA: register the tube's code before posting it back; results come 6 to 8 weeks after the lab gets it. The first kit came with three months of Ancestry Worldwide, which renews: note the date and cancel two days before unless the owner wants it.
- A relative who tested long ago can recover their account through Ancestry support with their username, then share results with the owner's account.
- The first family were happy with surprises. Ask the owner's family before testing.

## Spending

- The first tree spent about £215 on certificates and passes in the first three days, then the owner said (22 Nov): "hold off on spending more money now unless it could potentially unlock a lot, like a whole tree".
- Park the next paid steps on the page with what each would confirm and what it could unlock (the original page draws a small before-and-after tree for each). Payment never means a link is proven.
- Keep a payer-by-payer tally, split by side of the family, with spending on ruled-out branches counted once.
- Never pay on the owner's account. Put items in the basket in their Chrome and let them pay. Subscriptions: one month, auto-renew off straight away.
- A paid site's free search or price page often shows whether it holds what you need. Check before buying.
