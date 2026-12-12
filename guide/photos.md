# Photos: restore, colour and check

The family loved the restored and coloured photos more than anything else on the first tree. They're also where the agent made the most mistakes: faces redrawn, ages changed, a pale glove turned into a swollen pink hand, pearls turned into a gold chain, an RAF uniform coloured royal blue. The pipeline below is what survived. Install the tools first (`install.md`). The pipeline runs local models on an Apple Silicon Mac, so it needs an agent that can run commands there (Claude Code, Codex and similar). A chat-only agent can't run it, but the checks below still apply to any restored photo the owner brings back from another tool, and it can still label, caption and file photos.

## What the family wants

- **Restored and in colour, shown first,** with the original one tap away. The first tree's owner: "by default, I think all images should be on coloured AI guess restored ... they can always go back to the original". The best version becomes the person's display picture.
- **Fix the flaw, keep the photo.** The same owner: "If I spot something that looks terrible, we can just fix that thing ... We don't have to ruin the whole image." Drop a version only when the person's face or age is wrong and can't be put back from the original.
- **Restore as much as possible, in colour.** Don't plan a restore-only night when colour can run.
- **Every AI colour version is labelled** "colour guessed by AI". Partly invented faces carry a warning and don't become the default.
- **Documents never get coloured** (certificates, passes, service papers). A cracked document gets a clean-up only, and a full redraw only when the owner asks, keeping the original beside it.
- **No printing.** The owner: "just crisp images online". The page takes pictures at 2400 px on the long side, JPEG quality 90.
- **Skip what doesn't need it:** clear modern photos, a photo with no face, a tiny cut-out.

## The seven checks (before any version goes up)

### Display pictures and context (10 December 2026)

- A real, identified portrait wins over every contextual image. Keep the chosen best version and its face crop. A photo containing the person can qualify without a face box; missing crop coordinates do not make the identity disputed.
- With no portrait, a verified photograph of their grave or an image of the particular ship, aircraft or equipment they operated can distinguish their card. Use only an established association. A generic aircraft of a guessed squadron does not qualify.
- A certificate, register, newspaper page, plan or other document stays in Evidence. Never rely on the first gallery item to choose a display picture. A separately identified portrait extracted from a newspaper may qualify as a portrait; the whole newspaper page does not.
- Store the display role explicitly: portrait, context, or avatar. Contextual pictures keep their own captions and source credits, and must not create face boxes, personal name tags or Likeness matches. A later painting remains labelled as a reconstruction.
- Preserve a previously approved disputed portrait with its warning unless the user changes that decision or a better identified portrait is available. Do not promote a new unidentified image just to fill a circle.
- Check the same choice across Lineage, Family tree, the person card, People, maps and exports. Keep the original image in its proper Evidence category even when its display role changes.

### Photo checks

Look at full size, with zoomed crops beside the original, and answer each one. Write the questions down for the batch before starting, and note what you learn so the next photo uses it. The owner: "ask yourself questions before each one".

1. **Who is it, and who said so?** The owner or a relative, never a guess.
2. **Their age then.** A child stays a child; no adult features from other photos.
3. **Same face:** eye shape and colour, nose, mouth, ears, hairline.
4. **Nothing added or lost:** marks, text, badges, medals, rings, gloves, fingers, objects, signpost lettering.
5. **Known colours match** what the family said (uniforms, hair, a jumper), and no scan tint on skin.
6. **Crop is right and name tags still line up.**
7. **Does it need restoring at all?**

One fail and it stays off the page, with the original as the default. A morning check like this follows every night run.

## The pipeline that worked

Picture three layers. The **light and shade** must come from the real photo, so faces can't change. The **damage** gets painted out. The **colour** is laid on top like a tint.

1. **Faithful sharp version (`safe_luma.py`).** Real-ESRGAN x2plus sharpens the whole photo (it invents very little). DiffBIR v2.1 is used only inside soft ovals around each face found by RetinaFace, blended in with matched brightness. Boxes marked "plain" take the original scan's own pixels instead (honest blur beats made-up detail). If DiffBIR changes a face (it aged one man), turn it off for that photo (`diffbir_faces: false`). If the face in the original is only a blur, DiffBIR invents a face: don't use it there at all.
2. **Damage removal ("like new").** FLUX.1 Kontext dev, 4-bit, through mflux on the Mac. A per-photo prompt that names the damage first ("vertical scratch lines and a brown stain across the left side") cleared what a general prompt didn't. Settings that worked: 28 steps, guidance 2.5, seed 7, about 1 megapixel, width and height rounded to multiples of 16. About 12 to 14 minutes a photo on an M2 Max with 32 GB.
3. **Colour.** Kontext again, with a hint per photo built from what the family remembers and what history says (khaki service dress in 1917, RAF blue-grey, a wooden ship's rail, pale cream gloves). Feed black-and-white and sepia photos in as plain grey: blue-tinted scans fooled it into sky-blue uniforms and red faces. Crop phone photos of prints to the print first: an album edge and glare left one barely coloured. A weak result often comes good on a second try with a different seed.
4. **Keep the face (`light_keep_colour.py`).** Kontext redraws faces even when told not to. So take only its colour: line the colour version up with the faithful one by feature matching, then keep the faithful version's light and detail and borrow just the colour, slightly blurred. Faces, eyes and texture can't change. This is the most important step in the whole pipeline.
5. **Spot fixes, on the CPU, no AI.** Recolour one region with a colour measured from the photo itself (a man's face matched to the tan of his own knees; blue puttees and boots made brown). Calm orange or red skin. Put the original's light back over a face or badge that got redrawn. Fill a small damage spot with OpenCV inpaint (a dark spot under an ear had been "restored" into an earring). Fill a white crack with a mask that changes only the crack's pixels.
6. **Strong colours the model keeps getting wrong get pulled back in code.** A `recolour_uniform` step pulled saturated blues to RAF blue-grey (hue 214, saturation times 0.42).
7. **Contact sheets for the owner:** original beside each version, numbered, with zoomed faces. They reply with numbers.

## Tools tried and what they're for

| Tool | Verdict |
|---|---|
| Real-ESRGAN | Kept. Sharpens everywhere and invents little. x2plus inside the safe step, x4plus for big copies. |
| DiffBIR v2.1 | Kept, faces only. Over the whole photo it invents texture on anything soft: fur on a rail, straps on shoes, mesh on a glove, a rug turned to grass. |
| FLUX.1 Kontext dev 4-bit (mflux) | Kept, for damage and colour, never trusted on faces. |
| GFPGAN | Dropped. It only sharpens faces and cleans grain; it doesn't remove pen marks, scratches or tears, and it lightened one woman's eyes. |
| CodeFormer | Tested, not used in the end. Sharp faces, but it generates eyes, teeth and skin texture. |
| DDColor | Rejected. Two seconds a photo and faces untouched, but it can't take colour hints and got the colours wrong (magenta trousers, a rainbow wash). |
| SUPIR | Ruled out: needs a 16 to 24 GB Nvidia card. |
| "old-photo-restore" style sites | Paid wrappers, not models. Free local tools did the job. |
| LivePortrait, SadTalker | Installed and tested for moving and talking photos. Parked as ideas on the page; anything animated is labelled AI and goes up only with the owner's OK. |
| EchoMimic V3, Hallo3, FramePack, Wan 2.2 | Need an Nvidia graphics card, so not on a Mac. |

## Night runs and memory

The big models need about 9 GB of memory and the Mac's graphics chip. macOS kills them while someone's using the screen ("Impacting Interactivity"). On 20 Nov, with about 24 agent chats open, loading Kontext took free memory from 40% to 1% and the Mac hung and restarted. Two nights later, with 36 chats open and swap at 23 GB, DiffBIR slowed from 2 or 3 minutes a photo to 9 to 16.

The guards the first runs ended up with (`scripts/photos/night_colour_queue.sh` is a working copy):

- Nights only, 22:30 to 07:30 UK time.
- Ten minutes with nobody at the Mac before each photo. If someone starts using it, pause the job; two minutes of use stops it.
- Start a photo only with 35 to 45% memory free. Check every 2 seconds and kill it under 9 to 12% free. Two or three memory stops end the night.
- mflux with `--low-ram --mlx-cache-limit-gb 2` made Kontext run when it otherwise failed at once.
- Run under `caffeinate -i`, with a log and a lock file so two runs can't overlap.
- Close idle agent chats before bed. It made the difference between a night that ran and one that didn't.
- Every step skips work that already exists, so a stopped night picks up where it left off.
- A morning check (the seven questions) before anything goes on the page.

## After a new version goes up

Several parts of the page hold their own copy of each photo. When a better version goes live, update all of them:

- the round face thumbnail on the person's card (recut from the best version by feature matching, or the old scan stays),
- the face boxes used by any likeness feature,
- the name tags (moved to the new crop by feature matching, kept inside the picture),
- the banner or "what's new" pictures,
- the "what's new" list, with the date of the change.

## Photos from other families

- **Check a photo against the dates before putting it on a card.** One family named a cased portrait as a farm labourer born about 1795, but the man looked far younger, wore spectacles and a full beard (rare in England before the mid-1850s), and a cased photo then cost more than a week's wages.
- **Disputed photos can still go up with a red ring:** a plain reason on hover, a card fact saying who named it and what the records say, the name tag marked "possibly", and kept out of likeness comparisons. The owner: "At least we fill a picture for now."
- **Check whether a photo is already on the tree under another name** before saying it's missing or unrestored.
- **An ancestor's own artwork** (an embroidery, a painting, a drawing of the family) goes up like a photo: a caption saying who made it and who is in it, by whose word; name tags for the people the family names, marked sure only when they say so plainly; no face boxes, so stitched or painted faces stay out of likeness comparisons; and an audit exemption with that reason. If the only copy is a small photo of it, put that up as it is: an AI upscale would invent stitches or brushwork. Ask whoever holds the piece for a straight-on daylight photo or a flatbed scan and swap it in under the same file name. It counts as a big find when it shows ancestors (6 Dec 2026).
- **Some archives need written permission before their images go on a page.** Keep those private.
- **Phone shots of prints are the weakest starting point.** A flatbed scan of the actual print beats any restore.
