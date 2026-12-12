"""Faithful sharp photo (from the first tree built this way, 18 Nov 2026).

Why: DiffBIR is good on faces but invents texture wherever the photo is soft. On the first tree it gave a ship's rail fur,
a man's shoes straps and white trim, and a pale glove a mesh. The owner said: "check for things like that and make sure you fix
stuff before you pass it off".

So the light and detail come from Real-ESRGAN x2plus (sharpens what's there, invents little) everywhere except the
faces, which come from DiffBIR, blended in with soft oval masks around each face found by RetinaFace (facexlib).
Boxes marked "plain" can take the original scan's own pixels instead (honest blur beats made-up detail).

Usage:
  ~/tools/photo-restore/venv/bin/python -I safe_luma.py <input the restore started from> <DiffBIR output> <out.png> [--show-mask m.png]
Env: SAFE_DEVICE=cpu|mps (default mps when there is one). ESRGAN_X2 and DET_DIR override the weight locations below.
Faces need a detection score of 0.9 or more. Pass use_faces=False for a photo where DiffBIR changed the person.
"""
import os, sys
import cv2, numpy as np

ESRGAN = os.environ.get("ESRGAN_X2", os.path.expanduser("~/tools/photo-restore/weights/RealESRGAN_x2plus.pth"))
DET_DIR = os.environ.get("DET_DIR", os.path.expanduser("~/tools/photo-restore/gfpgan/weights"))   # detection_Resnet50_Final.pth


def _device():
    import torch
    d = os.environ.get("SAFE_DEVICE")
    if d: return torch.device(d)
    return torch.device("mps" if torch.backends.mps.is_available() else "cpu")


def esrgan2x(im, dev):
    from basicsr.archs.rrdbnet_arch import RRDBNet
    from realesrgan import RealESRGANer
    up = RealESRGANer(scale=2, model_path=ESRGAN, model=RRDBNet(num_in_ch=3, num_out_ch=3, num_feat=64, num_block=23, num_grow_ch=32, scale=2),
                      tile=400, tile_pad=10, pre_pad=0, half=False, device=dev)
    out, _ = up.enhance(im, outscale=2)
    return out


def faces(im, dev):
    from facexlib.detection import init_detection_model
    try:
        det = init_detection_model("retinaface_resnet50", half=False, device=dev, model_rootpath=DET_DIR)
    except TypeError:   # older facexlib without model_rootpath
        det = init_detection_model("retinaface_resnet50", half=False, device=dev)
    import torch
    with torch.no_grad():
        b = det.detect_faces(im, 0.9)
    return [] if b is None else [tuple(map(float, x[:5])) for x in b]


def face_mask(shape, boxes):
    h, w = shape[:2]; m = np.zeros((h, w), np.float32)
    for x0, y0, x1, y1, _ in boxes:
        cx, cy, bw, bh = (x0 + x1) / 2, (y0 + y1) / 2 - (y1 - y0) * 0.08, x1 - x0, y1 - y0
        cv2.ellipse(m, (int(cx), int(cy)), (int(bw * 0.78), int(bh * 0.92)), 0, 0, 360, 1.0, -1)   # face plus a little hair
    if m.any():
        k = max(3, int(min(h, w) / 90) | 1)
        m = cv2.GaussianBlur(m, (0, 0), k)
    return np.clip(m, 0, 1)


def plain_from_original(B, orig_path, boxes):
    """Spots where even the cleaned photo invents detail: use the original scan there instead, upscaled and lined up
    with the base (ECC affine), brightness matched, soft edges. Honest blur beats made-up detail.
    boxes = [(x0, y0, x1, y1), ...] as fractions of the picture."""
    O = cv2.imread(orig_path); h, w = B.shape[:2]
    O = cv2.resize(O, (w, h), interpolation=cv2.INTER_CUBIC)
    gB = cv2.cvtColor(B, cv2.COLOR_BGR2GRAY).astype(np.float32); gO = cv2.cvtColor(O, cv2.COLOR_BGR2GRAY).astype(np.float32)
    s = 800 / max(h, w); sm = lambda g: cv2.resize(g, None, fx=s, fy=s, interpolation=cv2.INTER_AREA)
    M = np.eye(2, 3, dtype=np.float32)
    try:
        _, M = cv2.findTransformECC(sm(gB), sm(gO), M, cv2.MOTION_AFFINE, (cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 200, 1e-5), None, 5)
        M[:, 2] /= s
    except cv2.error:
        pass
    O = cv2.warpAffine(O, M, (w, h), flags=cv2.INTER_CUBIC | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REFLECT)
    O = cv2.fastNlMeansDenoisingColored(O, None, 4, 4, 7, 21)
    m = np.zeros((h, w), np.float32)
    for x0, y0, x1, y1 in boxes: m[int(y0 * h):int(y1 * h), int(x0 * w):int(x1 * w)] = 1
    m = cv2.GaussianBlur(m, (0, 0), max(3, min(h, w) / 120))[..., None]
    # take the base's broad light and the original's shapes: no visible patch edge
    sig = max(6, min(h, w) / 45)
    Of, Bf = O.astype(np.float32), B.astype(np.float32)
    O = np.clip(Of - cv2.GaussianBlur(Of, (0, 0), sig) + cv2.GaussianBlur(Bf, (0, 0), sig), 0, 255)
    return (O.astype(np.float32) * m + B.astype(np.float32) * (1 - m)).round().clip(0, 255).astype(np.uint8)


def safe_luma(src_path, diffbir_path, out_path, mask_out=None, orig_path=None, plain=(), use_faces=True):
    dev = _device()
    D = cv2.imread(diffbir_path); S = cv2.imread(src_path)
    h0, w0 = S.shape[:2]; sc = min(1.0, (1_050_000 / (w0 * h0)) ** 0.5)   # same start size as the DiffBIR step
    if sc < 1: S = cv2.resize(S, (int(w0 * sc), int(h0 * sc)), interpolation=cv2.INTER_AREA)
    B = esrgan2x(S, dev)
    B = cv2.resize(B, (D.shape[1], D.shape[0]), interpolation=cv2.INTER_CUBIC)
    fb = faces(B, dev) if use_faces else []   # use_faces=False when DiffBIR's face changed the person (it aged one man)
    m = face_mask(B.shape, fb)[..., None]
    # DiffBIR's face may sit a pixel or two off and differ in brightness: match its mean and spread to the base inside the mask
    if fb:
        w = m[..., 0] > 0.5
        if w.sum() > 50:
            dm, ds = D[w].mean(0), D[w].std(0) + 1e-3; bm, bs = B[w].mean(0), B[w].std(0) + 1e-3
            D = np.clip((D.astype(np.float32) - dm) / ds * bs + bm, 0, 255)
    out = (D.astype(np.float32) * m + B.astype(np.float32) * (1 - m)).round().clip(0, 255).astype(np.uint8)
    if plain and orig_path: out = plain_from_original(out, orig_path, plain)
    cv2.imwrite(out_path, out)
    if mask_out: cv2.imwrite(mask_out, (m[..., 0] * 255).astype(np.uint8))
    return len(fb)


if __name__ == "__main__":
    a = sys.argv[1:]; mo = None
    if "--show-mask" in a: i = a.index("--show-mask"); mo = a[i + 1]; a = a[:i] + a[i + 2:]
    n = safe_luma(a[0], a[1], a[2], mo); print(f"faces {n} -> {a[2]}")
