"""Laver et billede af en peptidkæde i sitets farver.

Brug:  python3 tools/render.py public/img/<navn>.jpg <frø> [bredde højde]
Samme frø giver samme billede. Kræver: pip install numpy opencv-python-headless
"""
import math
import sys

import cv2
import numpy as np

PAL = {
    'green': (0x1C, 0x52, 0x40), 'yellow': (0xFF, 0xD2, 0x4A), 'pink': (0xFF, 0x7F, 0xB4),
    'cream': (0xF6, 0xF0, 0xE2), 'lilac': (0xA8, 0x8C, 0xFF),
}
BACKDROPS = [
    ((0xC2, 0xAD, 0xFF), (0xA9, 0x90, 0xFF), ['yellow', 'cream', 'green', 'pink', 'cream']),
    ((0xFF, 0xE9, 0x94), (0xFF, 0xE2, 0x7A), ['pink', 'cream', 'lilac', 'green', 'pink']),
    ((0xFF, 0xA9, 0xCB), (0xFF, 0x9C, 0xC2), ['green', 'lilac', 'yellow', 'cream', 'green']),
    ((0x1F, 0x4A, 0x3A), (0x16, 0x33, 0x2A), ['lilac', 'yellow', 'pink', 'cream', 'lilac']),
]


def render(path, W, H, spheres, top, bot, focus=60.0, seed=1):
    S = 2
    w, h = W * S, H * S
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    t = (yy / h)[..., None]
    img = np.array(top, np.float32) * (1 - t) + np.array(bot, np.float32) * t
    img = img * (1 - 0.48 * (((xx - w * 0.5) / w) ** 2 + ((yy - h * 0.45) / h) ** 2)[..., None])
    sh = np.zeros((h, w), np.float32)
    for (x, y, z, r, c) in spheres:
        cv2.circle(sh, (int((x + r * 0.55) * S), int((y + r * 0.75) * S)), int(r * 0.95 * S), 1.0, -1, cv2.LINE_AA)
    k = int(60 * S) | 1
    img = img * (1 - 0.26 * np.clip(cv2.GaussianBlur(sh, (k, k), 0), 0, 1))[..., None]
    zbuf = np.full((h, w), -1e9, np.float32)
    depth = np.full((h, w), -1e9, np.float32)
    col = img.copy()
    L = np.array([-0.45, -0.65, 0.62], np.float32)
    L /= np.linalg.norm(L)
    Hv = L + np.array([0, 0, 1], np.float32)
    Hv /= np.linalg.norm(Hv)
    for (x, y, z, r, c) in sorted(spheres, key=lambda s: s[2]):
        x, y, z, r = x * S, y * S, z * S, r * S
        x0, x1 = max(0, int(x - r - 2)), min(w, int(x + r + 2))
        y0, y1 = max(0, int(y - r - 2)), min(h, int(y + r + 2))
        if x0 >= x1 or y0 >= y1:
            continue
        dx = xx[y0:y1, x0:x1] - x
        dy = yy[y0:y1, x0:x1] - y
        d2 = dx * dx + dy * dy
        nz = np.sqrt(np.clip(r * r - d2, 0, None))
        zz = z + nz
        n = np.stack([dx / r, dy / r, nz / r], -1)
        diff = np.clip(n @ L, 0, 1)
        spec = np.clip(n @ Hv, 0, 1) ** 48
        rim = (1 - np.clip(n[..., 2], 0, 1)) ** 3
        shade = (0.30 + 0.78 * diff)[..., None] * np.array(PAL[c], np.float32) + spec[..., None] * 150
        shade += rim[..., None] * np.array(top, np.float32) * 0.30
        shade *= (1 - 0.18 * np.clip(n[..., 1], 0, 1))[..., None]
        edge = np.clip(r - np.sqrt(d2), 0, 1)[..., None]
        sub, zs = col[y0:y1, x0:x1], zbuf[y0:y1, x0:x1]
        vis = (d2 < r * r) & (zz > zs)
        sub[vis] = (shade * edge + sub * (1 - edge))[vis]
        zs[vis] = zz[vis]
        depth[y0:y1, x0:x1][vis] = z
    col = np.clip(col, 0, 255)
    coc = np.clip(np.abs(np.where(depth > -1e8, depth, focus * S) - focus * S) / (260.0 * S), 0, 1)
    k2 = int(22 * S) | 1
    coc = cv2.GaussianBlur(coc, (k2, k2), 0)[..., None]
    col = col * (1 - coc) + cv2.GaussianBlur(col, (k2, k2), 0) * coc
    out = cv2.resize(col, (W, H), interpolation=cv2.INTER_AREA)
    out += np.random.default_rng(seed).normal(0, 2.2, out.shape).astype(np.float32)
    cv2.imwrite(path, np.clip(out, 0, 255).astype(np.uint8)[..., ::-1], [cv2.IMWRITE_JPEG_QUALITY, 88])


def scene(W, H, rng, cols):
    kind = rng.integers(0, 3)
    if kind == 0:  # kæde
        n = int(rng.integers(7, 13))
        amp, turns, ph = H * rng.uniform(0.18, 0.26), rng.uniform(0.8, 1.6), rng.uniform(0, 6.28)
        tilt, r0 = rng.uniform(-0.4, 0.4), H * rng.uniform(0.09, 0.12)
        out = []
        for i in range(n):
            t = i / (n - 1)
            a = ph + t * turns * 2 * math.pi
            out.append((W * (0.06 + 0.88 * t), H * (0.52 + tilt * (t - 0.5)) + amp * math.sin(a),
                        amp * 1.3 * math.cos(a), r0 * (0.78 + 0.34 * ((i * 37) % 5) / 4), cols[i % len(cols)]))
        return out
    if kind == 1:  # ring
        n, R = int(rng.integers(8, 12)), H * 0.3
        out = [(W / 2 + R * math.cos(i * 2 * math.pi / n), H / 2 + R * math.sin(i * 2 * math.pi / n),
                40 * math.sin(i * 1.3), H * (0.08 + 0.012 * (i % 3)), cols[i % len(cols)]) for i in range(n)]
        return out + [(W / 2, H / 2, 90, H * 0.15, cols[0])]
    cx, odd = 5, int(rng.integers(0, 10))  # rækker
    out = []
    for j in range(2):
        for i in range(cx):
            big = (j * cx + i) == odd
            out.append((W * (0.19 + 0.155 * i), H * (0.34 + 0.31 * j), 110 if big else -30 + 20 * ((i + j) % 3),
                        H * (0.12 if big else 0.09), cols[0] if big else cols[1]))
    return out


if __name__ == '__main__':
    path, seed = sys.argv[1], int(sys.argv[2])
    W = int(sys.argv[3]) if len(sys.argv) > 3 else 1200
    H = int(sys.argv[4]) if len(sys.argv) > 4 else 800
    rng = np.random.default_rng(seed)
    top, bot, cols = BACKDROPS[int(rng.integers(0, len(BACKDROPS)))]
    render(path, W, H, scene(W, H, rng, cols), top, bot, seed=seed)
    print('skrev', path)
