#!/usr/bin/env python3
"""Draw the numbered encrypted crate maps for the safe codes guide.

Each picture is the game's own map (public/images/map/manhattan-base.jpg, the base of the interactive map) with
one numbered marker per encrypted crate, placed from src/data/pois.json, plus the safe houses, the settlement and
the Base of Operations as small labels so readers can find their way. One overview of all 21, and one close-up per
area with markers big enough to read on a phone. Rerun it whenever the crate list or a code changes:

  python3 research/screenshots/make_crate_map.py
  node scripts/build-post-images.mjs

Marker colours: orange = one code for everyone, blue = the code differs per player (the crate's `code` starts with
"Randomized"), grey = we list no verified code (`codeNote` instead of `code`). Markers that would overlap are pushed
apart and joined to their real spot by a thin line.
"""
import json
import math
import os

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
BASE = os.path.join(ROOT, 'public/images/map/manhattan-base.jpg')
POIS = os.path.join(ROOT, 'src/data/pois.json')
OUT_DIR = os.path.join(ROOT, 'research/screenshots/masters/guides')
BOLD = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'
REG = '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf'

ORANGE, BLUE, GREY = (241, 105, 32), (64, 156, 255), (150, 150, 160)
SS = 2          # draw at twice the size, then scale down, for smooth circles and text
OUT_W = 1600

data = json.load(open(POIS))
W0, H0 = data['image']['width'], data['image']['height']          # the coordinate space of the pins
base = Image.open(BASE).convert('RGB')
bw, bh = base.size
sx, sy = bw / W0, bh / H0
crates = sorted((p for p in data['pois'] if p['category'] == 'encrypted_crate'), key=lambda p: p['crateNumber'])
hubs = [p for p in data['pois'] if p['category'] in ('safe_house', 'base', 'settlement', 'landmark') and not p['name'].startswith('Dark Zone')]
HUB_NAMES = {'NYC Base of Operations': 'Base of Operations', 'South Entrance of Times Square': 'Times Square south entrance'}


def colour(c):
    code = c.get('code', '')
    return GREY if not code else BLUE if code.startswith('Randomized') else ORANGE


def spread(points, r, rounds=400):
    """Push marker centres apart until none overlap. points: [(x, y)]; returns new centres."""
    pos = [list(p) for p in points]
    gap = 2 * r + 6
    for _ in range(rounds):
        moved = False
        for i in range(len(pos)):
            for j in range(i + 1, len(pos)):
                dx, dy = pos[j][0] - pos[i][0], pos[j][1] - pos[i][1]
                d = math.hypot(dx, dy)
                if d < gap:
                    if d < 1e-6:
                        dx, dy, d = 1.0, 0.0, 1.0
                    push = (gap - d) / 2 + 0.5
                    ux, uy = dx / d, dy / d
                    pos[i][0] -= ux * push; pos[i][1] -= uy * push
                    pos[j][0] += ux * push; pos[j][1] += uy * push
                    moved = True
        if not moved:
            break
    return pos


def draw(name, numbers=None, margin=(150, 110, 110, 120), r=15, num_size=19, hub_size=15, key=True, title=None, aspect=16 / 10, lift=None):
    """numbers: the crates the picture is about (None = all). The crop is their bounding box plus a margin
    (left, top, right, bottom, in base-map pixels); every crate and hub that falls inside the crop is drawn."""
    sel = [c for c in crates if numbers is None or c['crateNumber'] in numbers]
    xs = [c['x'] * sx for c in sel]
    ys = [c['y'] * sy for c in sel]
    x0, y0, x1, y1 = min(xs) - margin[0], min(ys) - margin[1], max(xs) + margin[2], max(ys) + margin[3]
    cw, ch = x1 - x0, y1 - y0
    if cw / ch < aspect:
        extra = ch * aspect - cw
        x0, x1 = x0 - extra / 2, x1 + extra / 2
    else:
        extra = cw / aspect - ch
        y0, y1 = y0 - extra / 2, y1 + extra / 2
    # keep the crop on the map without changing its shape
    if x0 < 0: x1 -= x0; x0 = 0
    if y0 < 0: y1 -= y0; y0 = 0
    if x1 > bw: x0 -= x1 - bw; x1 = bw
    if y1 > bh: y0 -= y1 - bh; y1 = bh
    # a crop wider or taller than the whole map (the overview) simply takes the map's full width or height
    x0, y0 = max(0, x0), max(0, y0)
    crop = base.crop((int(x0), int(y0), int(x1), int(y1)))
    scale = OUT_W / crop.size[0]
    img = crop.resize((OUT_W * SS, int(round(crop.size[1] * scale)) * SS), Image.LANCZOS)
    d = ImageDraw.Draw(img)
    k = scale * SS
    W, H = img.size

    def at(p):
        return ((p['x'] * sx - x0) * k, (p['y'] * sy - y0) * k)

    inside = lambda pt: -20 * SS < pt[0] < W + 20 * SS and -20 * SS < pt[1] < H + 20 * SS
    f_hub = ImageFont.truetype(REG, hub_size * SS)
    f_num = ImageFont.truetype(BOLD, num_size * SS)
    R = r * SS

    # A crate at the very edge of a close-up, whose marker would be cut in half, is left to its own close-up.
    whole = lambda pt: R * 1.2 < pt[0] < W - R * 1.2 and R * 2.6 < pt[1] < H - R * 0.6
    shown = [c for c in crates if (inside(at(c)) if numbers is None else (c['crateNumber'] in numbers or whole(at(c))))]
    real = [at(c) for c in shown]
    # Start every marker a little above its spot (or where `lift` says), so the spot itself stays visible.
    start = []
    for c, (x, y) in zip(shown, real):
        dx, dy = (lift or {}).get(c['crateNumber'], (0, -1.25))
        start.append((x + dx * R, y + dy * R))
    centres = spread(start, R)

    # Hubs: a small diamond and the name, on the side with more room.
    for h in hubs:
        x, y = at(h)
        if not inside((x, y)):
            continue
        rr = max(6, hub_size * 0.42) * SS
        d.polygon([(x, y - rr), (x + rr, y), (x, y + rr), (x - rr, y)], fill=(245, 245, 245), outline=(20, 20, 24))
        label = HUB_NAMES.get(h['name'], h['name'])
        tw = d.textlength(label, font=f_hub)
        th = hub_size * SS * 1.3
        spots = [
            (x + rr + 6 * SS, y - th * 0.48),            # right of the diamond
            (x - rr - 6 * SS - tw, y - th * 0.48),       # left
            (x - tw / 2, y + rr + 4 * SS),               # below
            (x - tw / 2, y - rr - 4 * SS - th),          # above
            (x + R * 1.15 + 8 * SS, y - th * 0.48),      # right, clear of a marker standing on the same spot
            (x - R * 1.15 - 8 * SS - tw, y - th * 0.48), # left, the same
        ]

        def clashes(pos):
            bx0, by0, bx1, by1 = pos[0], pos[1], pos[0] + tw, pos[1] + th
            n = sum(1 for cx, cy in centres if bx0 - R < cx < bx1 + R and by0 - R < cy < by1 + R)
            n += sum(1 for px, py in real if bx0 - 8 * SS < px < bx1 + 8 * SS and by0 - 8 * SS < py < by1 + 8 * SS)
            # the line from each marker down to its spot
            for (cx, cy), (px, py) in zip(centres, real):
                for t in (0.25, 0.5, 0.75):
                    lx, ly = cx + (px - cx) * t, cy + (py - cy) * t
                    if bx0 < lx < bx1 and by0 < ly < by1:
                        n += 1
                        break
            off = bx1 > W - 6 * SS or bx0 < 6 * SS or by0 < 6 * SS or by1 > H - 6 * SS
            return n + (5 if off else 0)
        pos = min(spots, key=clashes)
        d.text(pos, label, font=f_hub, fill=(235, 235, 240), stroke_width=3 * SS, stroke_fill=(16, 16, 20))

    for c, (x, y), (mx, my) in zip(shown, real, centres):
        col = colour(c)
        d.line([(x, y), (mx, my)], fill=(250, 250, 250), width=max(2, r // 7) * SS)
        dot = max(4, r // 4) * SS
        d.ellipse([x - dot, y - dot, x + dot, y + dot], fill=(250, 250, 250), outline=(16, 16, 20))
        d.ellipse([mx - R - 2 * SS, my - R - 2 * SS, mx + R + 2 * SS, my + R + 2 * SS], fill=(16, 16, 20))
        d.ellipse([mx - R, my - R, mx + R, my + R], fill=col)
        t = str(c['crateNumber'])
        box = d.textbbox((0, 0), t, font=f_num)
        d.text((mx - (box[0] + box[2]) / 2, my - (box[1] + box[3]) / 2), t, font=f_num, fill=(255, 255, 255) if col != GREY else (20, 20, 24))

    if key:
        f_key = ImageFont.truetype(BOLD, 17 * SS)
        f_title = ImageFont.truetype(BOLD, 26 * SS)
        pad = 18 * SS
        kx, ky = pad, H - 150 * SS
        d.rounded_rectangle([kx - 10 * SS, ky - 12 * SS, kx + 420 * SS, ky + 132 * SS], radius=10 * SS, fill=(12, 12, 16))
        d.text((kx, ky - 4 * SS), title or 'Encrypted crates 1 to 21', font=f_title, fill=(255, 255, 255))
        rows = [(ORANGE, 'Same code for everyone'), (BLUE, 'Code differs per player'), (GREY, 'Code not verified yet')]
        for i, (col, text) in enumerate(rows):
            yy = ky + 42 * SS + i * 28 * SS
            d.ellipse([kx, yy, kx + 20 * SS, yy + 20 * SS], fill=col)
            d.text((kx + 30 * SS, yy - 1 * SS), text, font=f_key, fill=(235, 235, 240))

    out = img.resize((W // SS, H // SS), Image.LANCZOS)
    path = os.path.join(OUT_DIR, name + '.webp')
    os.makedirs(OUT_DIR, exist_ok=True)
    out.save(path, 'WEBP', quality=90, method=6)
    print(os.path.relpath(path, ROOT), out.size, 'crates shown:', [c['crateNumber'] for c in shown])


# The overview of all 21.
draw('division-resurgence-safe-codes-crate-map-numbered')
# Close-ups, one per area of the guide: markers and names sized to be read at phone width.
BIG = dict(r=40, num_size=50, hub_size=34, key=False)
draw('division-resurgence-safe-codes-map-base-of-operations', {14, 15, 16, 17, 18, 19, 20}, margin=(90, 90, 70, 60), **BIG)
draw('division-resurgence-safe-codes-map-clinton-autumns-hope', {1, 2, 3, 4, 5}, margin=(80, 80, 90, 60), **BIG)
draw('division-resurgence-safe-codes-map-dantes-run-kerman-spring-blossom', {6, 8, 9, 11, 13}, margin=(80, 80, 90, 70), **BIG)
draw('division-resurgence-safe-codes-map-times-square-the-cavern', {7, 10, 12}, margin=(110, 90, 110, 70), **BIG)
