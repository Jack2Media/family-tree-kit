"""AI colour, original light (from the first tree built this way, 25 Nov 2026).

Takes the colour from a FLUX Kontext colour version and lays it over the faithful restore's own light and shade, so
faces, eyes and texture can't change (the seven checks: same face, nothing added). The colour picture is lined up with
the faithful one by feature matching first. No AI here; CPU only.

Usage: ~/tools/photo-restore/venv/bin/python -I light_keep_colour.py <faithful.png> <colour.png> <out.png>
"""
import sys
import cv2
import numpy as np

base, col, out = sys.argv[1:4]
A = cv2.imread(base)
B = cv2.imread(col)
ga, gb = [cv2.cvtColor(x, cv2.COLOR_BGR2GRAY) for x in (A, B)]
sa, sb = 1000 / max(ga.shape), 1000 / max(gb.shape)
sift = cv2.SIFT_create(5000)
ka, da = sift.detectAndCompute(cv2.resize(ga, None, fx=sa, fy=sa), None)
kb, db = sift.detectAndCompute(cv2.resize(gb, None, fx=sb, fy=sb), None)
pairs = cv2.BFMatcher().knnMatch(db, da, k=2)
good = [p[0] for p in pairs if len(p) == 2 and p[0].distance < .75 * p[1].distance]
pb = np.float32([kb[x.queryIdx].pt for x in good]) / sb
pa = np.float32([ka[x.trainIdx].pt for x in good]) / sa
M, inl = cv2.estimateAffinePartial2D(pb, pa, ransacReprojThreshold=6)
h, w = A.shape[:2]
if M is not None:
    Bw = cv2.warpAffine(B, M, (w, h), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
else:
    Bw = cv2.resize(B, (w, h), interpolation=cv2.INTER_CUBIC)
La = cv2.cvtColor(A, cv2.COLOR_BGR2LAB)
Lb = cv2.cvtColor(Bw, cv2.COLOR_BGR2LAB)
ab = cv2.GaussianBlur(Lb[..., 1:], (0, 0), 1.2)
cv2.imwrite(out, cv2.cvtColor(np.dstack([La[..., 0], ab]), cv2.COLOR_LAB2BGR))
print(f"ok {out} matches {len(good)} inliers {int(inl.sum()) if inl is not None else 0}")
