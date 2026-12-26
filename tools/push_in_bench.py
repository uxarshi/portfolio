"""Move the camera in on her on the bench in the walk video, so the bag stays out of sight.

In the bench shot the laptop that comes out of the bag is bigger than the bag, and
the bag then shrinks. Here the camera eases in on her as soon as she has sat down,
until the bag is below the frame: she puts her glasses on, looks down, and lifts
the laptop up into the picture from below.

From the moment she lowers her hands from the glasses, the shot is also laid out
again from the clip it was made from (source/bench-glasses.mp4). That clip is about
12 drawings a second, and stretching it to fit had blended neighbours into
see-through doubles, which show more from close up. Only its clean drawings are used
now, each held for two or three frames, and the laptop comes up a little slower
(taken from the quiet moment after it, when it is already on her lap).

The clip was generated from a frame in which two versions of the scene were still
dissolving, so from frame 169 a faint second bench, with the edge of a sleeve across
it, lies over the real one. It never moves, so it is measured against the clean bench
just before it and taken off again (clean_bench). Nothing in front of the bench is touched.
The same leftovers drew two thin lines in the sky on either side of her head
(heal_line), and faded the glasses while she lifts them. There each frame of her gets the
nearest drawing with solid glasses (lift_glasses). Her timing must stay as it was,
including the short pause with the glasses near her chin; the sky, birds and balloons
around her keep their own frames.

    python3 tools/push_in_bench.py             # writes private/previews/intro-walk-push-in.mp4
    python3 tools/push_in_bench.py --apply     # replaces assets/video/intro-walk.mp4

Rebuilds from the high-bitrate master with the retiming of tools/smooth_motion.py,
so the video is only compressed once. Cuts, length and sound are unchanged.
"""
import argparse
import shutil
import sys
from pathlib import Path

import cv2
import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
import smooth_motion as sm
import splice_bench as sb

ROOT = Path(__file__).resolve().parents[1]
LIVE = ROOT / "assets/video/intro-walk.mp4"
BACKUP = ROOT / "private/originals/intro-walk-before-push-in.mp4"
PREVIEW = ROOT / "private/previews/intro-walk-push-in.mp4"
CLIP = ROOT / "source/bench-glasses.mp4"
W, H = 1920, 1080

SIT, CLIP_AT, LAP = 88, 172, 286   # first frames of: the bench shot, the clip in it, the laptop shot
EASE = (100, 172)             # the camera moves in: from sitting down to the glasses
ZOOM, DRIFT = 1.34, 0.035     # how far in, and how much further it creeps until the cut
TOP = 128                     # source row at the top of the frame once it is in
FACE, FACE_AT = 1125, 985     # her face: column in the source, and where the move brings it
SHARPEN = 0.35                # makes up for the enlargement

# From frame REDRAW on: (drawing in the clip, frames it is held).
REDRAW = 214
HOLDS = [(44, 2), (47, 3), (50, 2), (52, 2), (55, 3), (57, 2), (59, 3), (62, 2), (64, 2), (67, 2), (70, 3),   # hands down, into the bag
         (74, 3), (76, 3), (79, 3), (81, 3), (84, 4), (86, 4), (89, 3), (91, 3), (94, 3), (96, 3),            # the laptop comes up, and down
         (98, 3), (101, 2), (103, 3), (105, 3), (108, 3)]                                                     # on her lap
assert REDRAW + sum(n for _, n in HOLDS) == LAP, REDRAW + sum(n for _, n in HOLDS)
# From the start of the clip to there, for her only. Each drawing is held where the clip had it (120 drawings
# over 114 frames), except that the pause (drawings 0-5, faded rims) rests on 6: the same pose with solid ones.
LIFT = [(6, 7), (8, 2), (10, 2), (13, 2), (15, 3), (18, 2), (20, 3), (22, 2), (25, 2), (27, 3), (30, 2), (32, 2), (35, 2), (37, 3), (40, 2), (42, 3)]
assert CLIP_AT + sum(n for _, n in LIFT) == REDRAW, CLIP_AT + sum(n for _, n in LIFT)
# Stretches of rim that are only sketched in, in three of those drawings: gone over along the line that is there.
RIMS = {
    6: [[(954, 591), (962, 590.5), (975, 594), (987.5, 599.5), (996, 606), (1001, 613)],
        [(1029.5, 614), (1035, 624), (1045, 632), (1060, 637.5), (1075, 640.5), (1088, 636.5), (1096, 629), (1100, 619), (1102, 606)]],
    8: [[(956, 569), (972.5, 569.5), (987.5, 572.5), (999, 579.5), (1009, 588)],
        [(1039, 589), (1044, 580), (1052.5, 572.5), (1062.5, 568), (1075, 568)]],
    10: [[(975, 549.5), (987.5, 551), (1005, 557.5), (1018, 565), (1025, 572.5)],
         [(1052.5, 572.5), (1059, 583), (1066, 591), (1075, 596.5), (1087.5, 599.5)]],
}
# Before that, frames where smooth_motion.py had doubled her hands and glasses: the film's own frame in the same pose.
FILM = {157: 160, 158: 161, 159: 162, 160: 163, 161: 164, 162: 165, 163: 165, 164: 166, 165: 167, 166: 168, 167: 169, 168: 169, 169: 170, 170: 170, 171: 171}
HER = [(640, 1080), (640, 700), (780, 430), (900, 390), (945, 300), (1030, 205), (1100, 180), (1400, 180), (1420, 500), (1560, 720), (1600, 1080)]

# The bench: the part of the picture it is in, and how far left it is clear of her strap (x, y in that part).
BENCH = (slice(560, 1080), slice(1300, 1920))
BENCH_EDGE = [(166, 92), (190, 160), (272, 480), (290, 520), (620, 520), (620, 92)]
CLEAN, TRACE = (154, 166), (172, 214)      # frames with the clean bench, and with the trace and nothing moving over it
# The two thin lines in the sky, left and right of her scarf, and the frames they are there.
LINES = [([(988, 312), (997, 299), (1008, 284), (1022, 268), (1040, 250), (1060, 232), (1076, 217), (1098, 200), (1120, 187), (1135, 180), (1150, 175.5)], (169, 226)),
         ([(1410, 330), (1414, 341), (1421, 360), (1428, 379), (1434, 394), (1444, 424)], (169, LAP))]


def view(k):
    """The part of source frame k that fills the picture: zoom, left, top."""
    a, b = EASE
    t = min(1.0, max(0.0, (k - a) / (b - a)))
    e = t * t * t * (t * (6 * t - 15) + 10)
    z = 1 + (ZOOM - 1) * e + DRIFT * max(0.0, (k - a) / (LAP - a)) ** 2
    s = (z - 1) / (ZOOM - 1)                       # 0..1 (a little over, as it creeps on)
    x = (FACE - FACE_AT / ZOOM) * s
    y = TOP * min(1.0, s)
    return z, min(max(x, 0), W - W / z), min(max(y, 0), H - H / z)


def push_in(img, k):
    z, x, y = view(k)
    if z <= 1.0005:
        return img
    m = np.float32([[z, 0, -x * z], [0, z, -y * z]])
    big = cv2.warpAffine(img, m, (W, H), flags=cv2.INTER_LANCZOS4, borderMode=cv2.BORDER_REPLICATE)
    amount = SHARPEN * min(1.0, (z - 1) / (ZOOM - 1))
    return cv2.addWeighted(big, 1 + amount, cv2.GaussianBlur(big, (0, 0), 1.4), -amount, 0)


def draw(frames):
    """The clip's clean drawings, placed and coloured like the rest of the shot."""
    clip = sm.read_frames(CLIP)
    A = sb.align(clip[0], frames[CLIP_AT])
    clip = sb.color_match(clip, frames[CLIP_AT])
    return {i: cv2.warpAffine(clip[i], A, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT)
            for i, _ in LIFT + HOLDS}


def ink(img, lines, width=3.2, strength=0.8, colour=(26, 30, 58)):
    """Go over faint stretches of the glasses' rim, each a smooth curve through the given points."""
    x, y, w, h, z = 920, 530, 200, 130, 8
    a = np.zeros((h * z, w * z), np.uint8)
    for points in lines:
        p = np.float64(points)
        t = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]
        u = np.linspace(0, t[-1], 200)
        m = np.gradient(p, t, axis=0)
        i = np.clip(np.searchsorted(t, u, side="right") - 1, 0, len(t) - 2)
        d = (t[i + 1] - t[i])[:, None]
        s = (u - t[i])[:, None] / d
        c = ((2 * s**3 - 3 * s**2 + 1) * p[i] + (s**3 - 2 * s**2 + s) * d * m[i]
             + (3 * s**2 - 2 * s**3) * p[i + 1] + (s**3 - s**2) * d * m[i + 1])
        cv2.polylines(a, [np.int32((c - (x, y) + 0.5) * z)], False, 255, int(width * z), cv2.LINE_AA)
    a = (cv2.resize(a, (w, h), interpolation=cv2.INTER_AREA).astype(np.float32) / 255 * strength)[..., None]
    out = img.copy()
    part = out[y:y + h, x:x + w].astype(np.float32)
    out[y:y + h, x:x + w] = np.uint8(np.minimum(part, part * (1 - a) + np.float32(colour) * a) + 0.5)
    return out


def mend_rim(img):
    """Film frame 171: the top of the right rim had faded. The rest of the oval is there, so close it."""
    x, y, z = 1000, 590, 8
    big = cv2.resize(img[y:y + 100, x:x + 130], None, fx=z, fy=z, interpolation=cv2.INTER_CUBIC)
    middle, size = ((1065 - x) * z, (640 - y) * z), (46 * z, int(26.5 * z))
    cv2.ellipse(big, middle, size, 0, 184, 304, (38, 28, 48), 34, cv2.LINE_AA)
    cv2.ellipse(big, middle, size, 0, 190, 300, (48, 58, 104), 10, cv2.LINE_AA)
    out = img.copy()
    out[y:y + 100, x:x + 130] = cv2.resize(big, (130, 100), interpolation=cv2.INTER_AREA)
    return out


def lift_glasses(out, frames, drawings):
    """She lifts the glasses in solid drawings only; everything around her stays as it was."""
    her = np.zeros((H, W), np.uint8)
    cv2.fillPoly(her, [np.int32(HER)], 255)
    her = (cv2.GaussianBlur(cv2.erode(her, np.ones((25, 25), np.uint8)), (25, 25), 0).astype(np.float32) / 255)[..., None]
    put = lambda k, img: np.uint8(out[k] * (1 - her) + img * her + 0.5)
    for k, j in FILM.items():
        out[k] = put(k, mend_rim(frames[j]) if j == 171 else frames[j])
    k = CLIP_AT
    for i, held in LIFT:
        for k in range(k, k + held):
            out[k] = put(k, ink(drawings[i], RIMS[i]) if i in RIMS else drawings[i])
        k += 1


def heal_line(img, points):
    """Repaint one thin line in the sky with the sky right beside it; her scarf and the leaves are left alone."""
    x0, y0 = np.int32(np.min(points, 0)) - 30
    x1, y1 = np.int32(np.max(points, 0)) + 30
    sky = img[y0:y1, x0:x1].astype(np.float32)
    grey = sky.mean(2)
    # her scarf: what is blue, its outline (nearly black, much darker than the line), and the pale rim between them
    solid = ((grey < 88) | (sky[..., 0] > sky[..., 2] + 25)).astype(np.uint8)
    n, comp, stats, _ = cv2.connectedComponentsWithStats(solid)
    solid = np.isin(comp, [i for i in range(1, n) if stats[i, 4] > 25]).astype(np.uint8)
    m = 40
    solid = cv2.copyMakeBorder(solid, m, m, m, m, cv2.BORDER_REPLICATE)
    solid = cv2.morphologyEx(solid, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (41, 41)))[m:-m, m:-m]
    n, comp, stats, _ = cv2.connectedComponentsWithStats(solid)
    solid = np.uint8(comp == 1 + stats[1:, 4].argmax()) if n > 1 else solid
    solid = cv2.GaussianBlur(solid.astype(np.float32), (3, 3), 0)

    # a strip of sky along the line: one row per half pixel along it, one column per pixel across it
    pts = np.float32(points) - (x0, y0)
    seg = np.r_[0, np.cumsum(np.hypot(*np.diff(pts, axis=0).T))]
    at = np.arange(0, seg[-1], 0.5)
    smooth = lambda v, r: np.convolve(np.pad(v, r, mode="edge"), np.ones(2 * r + 1) / (2 * r + 1), "valid")
    line = np.stack([smooth(np.interp(at, seg, pts[:, i]), 10) for i in (0, 1)], 1)
    d = np.gradient(line, axis=0)
    away = np.stack([d[:, 1], -d[:, 0]], 1) / np.hypot(*d.T)[:, None]          # up, and away from her scarf
    R = 14
    across = np.arange(-R, R + 1)
    grid = np.float32(line[:, None] + across[None, :, None] * away[:, None])
    strip = cv2.remap(sky, grid[..., 0], grid[..., 1], cv2.INTER_LINEAR)
    wall = cv2.remap(solid, grid[..., 0], grid[..., 1], cv2.INTER_LINEAR) > 0.3
    edge = np.where(wall.any(1), 2 * R - wall[:, ::-1].argmax(1), -99).astype(np.float32)
    beside = cv2.blur(strip, (3, 7))                         # what to paint with: the sky, a little evened out
    g = strip.mean(2)
    # find the line itself: the darkest thin thing within 3 px of where it was traced, clear of the scarf
    dark = np.stack([(g[:, j - 3] + g[:, j + 3]) / 2 - g[:, j] for j in range(R - 3, R + 4)], 1)
    dark = np.where(np.arange(R - 3, R + 4)[None] > edge[:, None] + 2, dark, -50)
    at_j = np.where(dark.max(1) > 5, dark.argmax(1) + R - 3, R).astype(np.float32)
    at_j = np.maximum(smooth(at_j, 7), edge + 2)

    ys, xs = np.mgrid[0:sky.shape[0], 0:sky.shape[1]]
    far = (ys[..., None] - line[:, 1]) ** 2 + (xs[..., None] - line[:, 0]) ** 2
    q = far.argmin(2)
    side = (xs - line[q, 0]) * away[q, 0] + (ys - line[q, 1]) * away[q, 1] + R
    off = side - at_j[q]
    use = (np.sqrt(far.min(2)) < R - 2) & (np.abs(off) < 3.5) & (side > edge[q] + 1.2) & (q > 0) & (q < len(at) - 1)
    leaf = lambda c: c[2] - c[0] > 165                       # orange, much stronger than the sky
    for y, x in zip(*np.nonzero(use)):
        i, o = q[y, x], off[y, x]
        row = lambda c: beside[i, int(np.clip(round(float(c)), 0, 2 * R))]
        outer, inner = row(at_j[i] + 5), row(at_j[i] - 5)
        lone = at_j[i] - 7 < edge[i]                         # right by her scarf there is sky on one side only
        if leaf(outer) or (not lone and leaf(inner)):
            continue
        t = 1.0 if lone else np.clip((o + 4) / 8, 0, 1)
        fill = inner * (1 - t) + outer * t
        w = min(1.0, 3.5 - abs(o))
        img[y0 + y, x0 + x] = np.uint8(sky[y, x] * (1 - w) + fill * w + 0.5)


def clean_bench(out):
    """Take the faint second bench off the real one, frame by frame."""
    part = lambda k: out[k][BENCH].astype(np.float32)
    clean = np.median([part(k) for k in range(*CLEAN)], axis=0)
    marked = np.median([part(k) for k in range(*TRACE)], axis=0)
    trace = marked - clean
    area = np.zeros(trace.shape[:2], np.uint8)
    cv2.fillPoly(area, [np.int32(BENCH_EDGE)], 255)
    area = cv2.GaussianBlur(cv2.erode(area, np.ones((5, 5), np.uint8)), (5, 5), 0).astype(np.float32) / 255
    solid = area > 0.99
    for k in range(CLEAN[1], LAP):
        img = part(k)
        # how strong the trace is here: it fades in over a few frames
        t, d = trace[solid], (img - clean)[solid]
        calm = np.abs(d - t).max(axis=1) < 40
        a = 1.0 if k >= CLIP_AT else float(np.clip((t[calm] * d[calm]).sum() / (t[calm] ** 2).sum(), 0, 1))
        # what is in front of the bench: anything that doesn't look like it
        off = np.abs(cv2.GaussianBlur(img - clean - a * trace, (0, 0), 1.2)).max(axis=2) > 22
        front = cv2.morphologyEx(off.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
        front = cv2.morphologyEx(front, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15)))
        front = cv2.GaussianBlur(cv2.dilate(front, np.ones((3, 3), np.uint8)).astype(np.float32), (3, 3), 0)
        w = (area * (1 - front))[..., None]
        # before the clip starts it is the same film as the clean bench, so that can simply be put back
        extra = trace if k >= CLIP_AT else img - clean
        out[k] = out[k].copy()
        out[k][BENCH] = np.clip(img - w * extra + 0.5, 0, 255).astype(np.uint8)


def build():
    src = sm.MASTER if sm.MASTER.exists() else sm.BASE
    print("reading", src.relative_to(ROOT))
    frames = sm.read_frames(src)
    sm.bridge_outline(frames)
    out = list(frames)
    for a, b, limit, fast in sm.SEGMENTS:
        out[a:b] = sm.retime(frames, a, b, limit, fast)
    drawings = draw(frames)
    out[REDRAW:LAP] = [drawings[i] for i, held in HOLDS for _ in range(held)]
    lift_glasses(out, frames, drawings)
    clean_bench(out)
    for points, (a, b) in LINES:
        for k in range(a, b):
            out[k] = out[k].copy()
            heal_line(out[k], points)
    for k in range(SIT, LAP):
        out[k] = push_in(out[k], k)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--apply", action="store_true", help="replace the live video with the result")
    args = ap.parse_args()
    frames = build()
    sm.encode(frames, PREVIEW)
    print(len(frames), "frames ->", PREVIEW.relative_to(ROOT))
    if args.apply:
        if not BACKUP.exists():
            shutil.copy2(LIVE, BACKUP)
        shutil.copy2(PREVIEW, LIVE)
        print("applied ->", LIVE.relative_to(ROOT), "(previous kept at", BACKUP.relative_to(ROOT), ")")


if __name__ == "__main__":
    main()
