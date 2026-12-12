# Starter scripts

These are working scripts from the first tree, with that family's names, paths and colour hints taken out and the logic left as it ran. Copy what you need into `my-family-tree/tools/`, read it, and adapt it. Each one says at the top how to call it.

| Script | What it does | Needs |
|---|---|---|
| `photos/safe_luma.py` | The faithful sharp version: Real-ESRGAN everywhere, DiffBIR only inside face ovals, optional "plain" boxes from the original scan | photo-restore environment, a DiffBIR output for the same photo |
| `photos/light_keep_colour.py` | Lays an AI colour version over the faithful version's own light, so faces can't change | photo-restore environment (OpenCV) |
| `photos/night_colour_queue.sh` | The guarded night run: Kontext colour on grey copies, then `light_keep_colour.py`, with the night, idle and memory guards | mflux, photo-restore; run under `caffeinate -i`; try `DRYRUN=1` first |
| `photos/diffbir_run_mac.py` | Lets DiffBIR run on a Mac without editing its files | copy to `~/tools/diffbir/run_mac.py` |
| `research/gro_run.applescript` + `gro_search_template.js` | Searches the GRO's free index inside the owner's signed-in GRO tab and returns the results as JSON | Chrome with Allow JavaScript from Apple Events; the owner signed in |
| `research/ocr_words.swift` | Reads the words on a record picture with Apple Vision, with their positions, for highlighting names | Xcode command line tools to compile |
| `chrome/chrome_tab.applescript` | Gives each research helper its own Chrome tab in a work window behind the owner's windows | Chrome with Allow JavaScript from Apple Events |
| `chrome/chrome_tab_pid.js` | Does the work for chrome_tab.applescript: finds the real Chrome by process id (headless copies can't take it over), loads pages quietly, keeps the work window minimised | macOS JXA (osascript -l JavaScript) |
| `page/build_gedcom.py` | Writes a GEDCOM file from `data.json`, with each parent link's evidence level in a note | Python 3 only |
| `page/family-chat/` | The family chat for everyone: Cloudflare worker, chat page, and the build that runs the live page headless to make its data | Node, wrangler, a Cloudflare account, the owner's model API key (Claude's in the first build) |

Not included, because they're tied to the original page code or family: the page itself, the data build scripts, the story-voice night job, the map builders and the whole-page audit. The guides in `guide/` describe what each does, so build the owner's own.

Scripts that worked on the first tree but aren't here, and how to rebuild them:

- **Damage removal ("like new"):** the same mflux call as the night queue, with the prompt "<the damage, named> Restore it as a clean, sharp <black-and-white | sepia-toned | colour> photograph like a fresh print." followed by the same "keep every face..." sentence. Skip photos already done, so it can resume.
- **Spot fixes:** recolour a box to a colour measured from the photo itself, calm orange skin, put the original's light back on a face, OpenCV `inpaint` for a small spot, a plain frame for a stained border. Each fix takes boxes from a JSON file and keeps the rest of the photo untouched.
- **Face thumbnails and face boxes:** RetinaFace (facexlib) finds faces; SIFT matching carries a crop or a name tag from the original to a restored version.
- **Contact sheets:** original and versions side by side, numbered, with zoomed faces, so the owner can reply with numbers.
