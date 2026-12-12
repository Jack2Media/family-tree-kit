# Installing the tools

Install only what the owner needs, when they first need it. The research and the page need nothing extra. The photo tools need about 25 GB of disk if every one goes in.

This file is for agents running on the owner's Mac (Claude Code, Codex and similar tools that can run commands). Chat-only agents can skip it: they can't install anything, so they give the owner a plain list of what would help and leave the photo restoring to tools the owner already uses.

These are the exact versions that worked on the first tree's Mac (an M2 Max with 32 GB) in November 2026.

## Licences: family use only

FLUX.1 Kontext dev and CodeFormer are **non-commercial**. They're fine for the owner's own family photos and must never be used for client work, product images or anything sold. DiffBIR, DDColor and SadTalker are Apache-2.0, LivePortrait is MIT, Real-ESRGAN is BSD-3 and GFPGAN Apache-2.0 (check each repo's own licence file when you vet it).

## 0. Check the Mac first

```bash
uname -m                                  # must say arm64 (Apple Silicon); the photo models need it
sysctl -n hw.memsize | awk '{print $1/1073741824 " GB"}'
df -h ~ | tail -1                          # free disk
```

- Kontext needs about 9 GB of memory on its own. It ran on 32 GB, and even that failed with many agent chats open until ` `--low-ram --mlx-cache-limit-gb 2`. Below 32 GB it's untested: try one photo at night with everything else closed, and if it won't run, skip colour rather than pay for a cloud service without the owner's yes on the cost.
- If disk is short, install in this order and stop where it's enough: photo-restore, mflux, DiffBIR.

## 1. Basics

- Homebrew, then `brew install uv ffmpeg`. Use a separate `uv` virtual environment for every tool. uv environments have no `pip`; list packages with `uv pip list --python <venv>/bin/python`.
- Node 20 or newer (the pack setup already checks it).
- Xcode command line tools (`xcode-select --install`) for compiling the Apple Vision text reader.
- Chrome, with View > Developer > Allow JavaScript from Apple Events ticked.
- Playwright with its headless Chromium shell, for page checks.

## 2. Vet every repo before it goes on the Mac

Vet each repo before it runs:

1. Clone it into an empty quarantine folder, never into the project or a tools folder.
2. Read the code before running any of it: setup scripts, install hooks, anything that fetches or executes something, and anything that touches the network or your files.
3. Pin the commit (the versions below name the ones that worked).
4. Copy only the files you need into the tools folder as plain files (no `.git`, no setup script run on the Mac), and check the installed copy matches what you read.
5. Load every weights file with `torch.load(..., weights_only=True)` before first use, so a weights file can't run code.

The commits listed below are the ones the first tree vetted.

## 3. photo-restore (the main Python for most scripts)

Real-ESRGAN for sharpening, plus GFPGAN's face detector. Most of the scripts in `scripts/photos/` run on this environment.

```bash
mkdir -p ~/tools/photo-restore && cd ~/tools/photo-restore
uv venv venv --python 3.12
VIRTUAL_ENV=$PWD/venv uv pip install torch==2.5.1 torchvision==0.20.1 "numpy==1.26.4" opencv-python==4.10.0.84 \
  basicsr==1.4.2 facexlib==0.3.0 gfpgan==1.3.8 realesrgan==0.3.0 scipy
```

- **The one patch it needs:** basicsr 1.4.2 imports a torchvision module that newer torchvision removed. In `venv/lib/python3.12/site-packages/basicsr/data/degradations.py`, change line 8 to `from torchvision.transforms.functional import rgb_to_grayscale`. Without it, `import realesrgan` fails.
- A warning that scipy wants numpy 2 is harmless here.
- Weights into `~/tools/photo-restore/weights/`: `RealESRGAN_x4plus.pth` (Real-ESRGAN release v0.1.0) and `RealESRGAN_x2plus.pth` (Real-ESRGAN release v0.2.1). GFPGAN's `GFPGANv1.4.pth` (release v1.3.0) only if you want to try it; the first tree dropped it.
- The face detector `detection_Resnet50_Final.pth` and `parsing_parsenet.pth` go in `~/tools/photo-restore/gfpgan/weights/`. The first tree took both, and `RealESRGAN_x2plus.pth`, from CodeFormer's GitHub release v0.1.0 (checked 26 Nov 2026).

## 4. mflux and FLUX.1 Kontext (damage removal and colour)

```bash
mkdir -p ~/tools/mflux && cd ~/tools/mflux
uv venv venv --python 3.12
VIRTUAL_ENV=$PWD/venv uv pip install mflux==0.24.0 opencv-python
```

- Model: `akx/FLUX.1-Kontext-dev-mflux-4bit` on Hugging Face, about 9.6 GB, safetensors only. Download the whole repo into `~/tools/mflux/models/kontext-4bit` with Hugging Face's download command from the venv (`hf download akx/FLUX.1-Kontext-dev-mflux-4bit --local-dir ~/tools/mflux/models/kontext-4bit`). If Hugging Face asks for the FLUX.1 dev licence to be accepted, the owner does that themselves.
- Call:

```bash
~/tools/mflux/venv/bin/mflux-generate-kontext --model ~/tools/mflux/models/kontext-4bit --base-model dev-kontext \
  --image-path <in.png> --prompt "<damage named first, then what to keep>" \
  --width <W> --height <H> --steps 28 --guidance 2.5 --seed 7 --output <out.png> [--low-ram --mlx-cache-limit-gb 2]
```

- Width and height: about 1 megapixel, each rounded down to a multiple of 16.
- About 12 to 14 minutes a photo. macOS kills it while the screen's in use, so run it from the night queue.

## 5. DiffBIR (faces only)

Upstream: https://github.com/XPixelGroup/DiffBIR at commit `5c2d6c1`, copied as plain files into `~/tools/diffbir`.

```bash
cd ~/tools/diffbir
uv venv venv --python 3.12
VIRTUAL_ENV=$PWD/venv uv pip install torch==2.2.2 torchvision==0.17.2 "numpy==1.26.4" "pandas==2.2.3" scipy \
  opencv-python==4.10.0.84 facexlib==0.3.0 omegaconf einops accelerate ftfy regex timm "pytorch-lightning==2.2.1" \
  lpips packaging tqdm transformers open-clip-torch torchmetrics torchsde setuptools
```

- torch 2.2.2, not newer: newer torch lacks `torch.Tuple`, which this code uses. Keep numpy under 2 and pandas under 2.3. Leave out xformers, triton, bitsandbytes, gradio and the captioners; the v2.1 inference path doesn't need them.
- Weights into `~/tools/diffbir/weights/` (6 files, 6.9 GB):
  - from `https://huggingface.co/lxq007/DiffBIR-v2/resolve/main/`: `DiffBIR_v2.1.pt`, `sd2.1-base-zsnr-laionaes5.ckpt`, `realesrgan_s4_swinir_100k.pth`, `codeformer_swinir.ckpt`
  - from `https://huggingface.co/lxq007/DiffBIR/resolve/main/`: `face_swinir_v1.ckpt`
  - `https://github.com/cszn/KAIR/releases/download/v1.0/BSRNet.pth`
  - copy facexlib's detector weights in from photo-restore.
- **Run it through `scripts/photos/diffbir_run_mac.py`** (copy it to `~/tools/diffbir/run_mac.py`). The 2025 code calls Nvidia-only memory functions even on a Mac, and torch 2.2 has no autocast on the Mac's graphics chip. The wrapper turns those into no-ops and sets `PYTORCH_ENABLE_MPS_FALLBACK=1`. The first overnight runs failed without it.
- The call the scripts use:

```bash
~/tools/diffbir/venv/bin/python -u ~/tools/diffbir/run_mac.py --task unaligned_face --upscale 2 --version v2.1 \
  --captioner none --pos_prompt "<what it is>" --neg_prompt "<what to avoid>" --cfg_scale 6 --noise_aug 0 \
  --cldm_tiled --cleaner_tiled --vae_encoder_tiled --vae_decoder_tiled --device mps --precision fp32 \
  --input <dir> --output <dir>
```

- Output is named `<name>_0.png`. 2 to 3 minutes a photo with few chats open, up to 16 when memory is tight.

## 6. Optional tools

| Tool | Install | Notes |
|---|---|---|
| CodeFormer | https://github.com/sczhou/CodeFormer at `b33cc7d`; Python 3.12 (3.10's scipy wouldn't load), torch 2.5.1, torchvision 0.20.1; weights from its v0.1.0 release (4 files) | Write `basicsr/version.py` by hand (`__version__ = '1.3.2'`, `__gitsha__ = 'b33cc7d'`) instead of running its setup. About 20 seconds a photo with `-w 0.8`. The first tree didn't keep it. |
| LivePortrait | https://github.com/KlingAIResearch/LivePortrait at `9b294b3`; Python 3.10, torch 2.3.0, onnxruntime 1.16.3 (the official one, not onnxruntime-silicon); humans-only weights (628 MB) from Hugging Face `KlingTeam/LivePortrait` | Runs on the Mac's graphics chip. No gradio, no animal models. |
| SadTalker | https://github.com/OpenTalker/SadTalker at `cd4c046`; Python 3.10; pin torch 2.1.2, torchaudio 2.1.2, torchvision 0.16.2, setuptools 69.5.1 (librosa needs `pkg_resources`) | CPU only. A later unpinned install silently upgraded torch and broke it, so pin everything. |
| DDColor | https://github.com/piddnad/DDColor at `2adb63f` | Rejected on the first tree. Skip it. |
| Apple Vision text reader | `swiftc -O scripts/research/ocr_words.swift -o my-family-tree/tools/bin/ocr_words` | Free and offline. Good on print, poor on handwriting. |
| TrOCR | Microsoft's `trocr-base-handwritten` through transformers | A second opinion on handwriting. It couldn't read the hardest scan. |

## 7. Voice (Fish Audio)

- The owner makes their own account at fish.audio and an API key, and saves the key themselves: `mkdir -p ~/.config/fish-audio && chmod 700 ~/.config/fish-audio`, then paste the key into `~/.config/fish-audio/key` with an editor and `chmod 600` it. Never in the chat, the project or the pack.
- The free model `s2.1-pro-free` cost nothing for all of the first tree's stories. Pick a voice from their library by listening to two or three samples with the owner.

## 8. Night jobs

- `caffeinate -i` keeps the Mac awake for a run.
- The first tree's nightly story-voice job is a LaunchAgent at 03:15. Install one only on the owner's yes, and tell them how to stop it (`launchctl bootout gui/$(id -u)/<label>`).
