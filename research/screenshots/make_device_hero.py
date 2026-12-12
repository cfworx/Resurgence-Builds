#!/usr/bin/env python3
"""Make a featured image (1600 x 840) that shows the game on a device: a frame of the recording inside a drawn tablet,
the post's title, and a second, real crop from the same recording beside it (for the Xiaomi Pad 8 guide, Xiaomi's
Game Turbo panel reading 60 FPS).

Every picture inside is a frame of the recording as captured (CLAUDE.md: in-game pictures only). The tablet is a plain
drawn frame (dark bezel, rounded corners, a camera dot on the long edge, the way the Xiaomi Pad 8 holds it in
landscape); nothing in the game frames is changed apart from scaling. The background is the same game frame, blurred
and darkened.

  python3 research/screenshots/make_device_hero.py
  node scripts/build-post-images.mjs

Edit SPEC below to make another one.
"""

import os
import subprocess

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
VIDEO_DIRS = ['/mnt/user-data/uploads', '/mnt/user-data/attachments']
FONT_BOLD = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'
ORANGE = (241, 105, 32)
W, H = 1600, 840

SPEC = {
    'out': 'research/screenshots/masters/guides/division-resurgence-xiaomi-pad-8-tablet-game-turbo-hero.webp',
    'video': 'Xiaomi_Pad_8_Gaming_Test_After_Hyper_os_4_Ft_The__Division_Resurgence__jEaExLmkw_M___1_.mp4',
    'screen_t': 97.0,            # the frame on the tablet: Liberty Island, touch controls, the Statue of Liberty
    'inset_t': 2.6,              # the frame the inset is cut from: Game Turbo open over the opening cutscene
    'inset_box': [125, 355, 520, 640],  # Game Turbo's header, Performance switch, graph and "60 FPS" (source pixels)
    'title': 'Xiaomi Pad 8',
    'subtitle': 'The Division Resurgence',
}


def find_video(name):
    for d in VIDEO_DIRS:
        for root, _, files in os.walk(d):
            if name in files:
                return os.path.join(root, name)
    raise SystemExit(f'recording not found: {name}')


def grab(video, t):
    png = subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-ss', f'{t:.2f}', '-i', video, '-frames:v', '1',
                          '-f', 'image2pipe', '-vcodec', 'png', '-'], capture_output=True, check=True).stdout
    from io import BytesIO
    return Image.open(BytesIO(png)).convert('RGB')


def rounded_mask(size, radius):
    m = Image.new('L', size, 0)
    ImageDraw.Draw(m).rounded_rectangle([0, 0, size[0] - 1, size[1] - 1], radius=radius, fill=255)
    return m


def main():
    video = find_video(SPEC['video'])
    screen = grab(video, SPEC['screen_t'])
    inset_src = grab(video, SPEC['inset_t'])

    # background: the screen frame, covering the canvas, blurred and darkened
    sw, sh = screen.size
    scale = max(W / sw, H / sh)
    bg = screen.resize((int(sw * scale) + 1, int(sh * scale) + 1), Image.LANCZOS)
    bg = bg.crop(((bg.width - W) // 2, (bg.height - H) // 2, (bg.width - W) // 2 + W, (bg.height - H) // 2 + H))
    bg = bg.filter(ImageFilter.GaussianBlur(22))
    bg = Image.blend(bg, Image.new('RGB', (W, H), (8, 10, 12)), 0.62).convert('RGBA')

    # the tablet: 3:2 screen, even bezel, rounded corners, camera dot on the top long edge
    scr_w, scr_h = 930, 620
    bezel = 24
    dev_w, dev_h = scr_w + 2 * bezel, scr_h + 2 * bezel
    dx, dy = 64, (H - dev_h) // 2
    shadow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle([dx + 10, dy + 22, dx + dev_w + 10, dy + dev_h + 22], radius=48,
                                             fill=(0, 0, 0, 190))
    bg = Image.alpha_composite(bg, shadow.filter(ImageFilter.GaussianBlur(26)))
    body = Image.new('RGBA', (dev_w, dev_h), (17, 18, 21, 255))
    bd = ImageDraw.Draw(body)
    bd.rounded_rectangle([0, 0, dev_w - 1, dev_h - 1], radius=46, outline=(78, 80, 88, 255), width=3)
    bd.rounded_rectangle([4, 4, dev_w - 5, dev_h - 5], radius=43, outline=(38, 39, 44, 255), width=2)
    cam_x, cam_y = dev_w // 2, bezel // 2
    bd.ellipse([cam_x - 5, cam_y - 5, cam_x + 5, cam_y + 5], fill=(34, 36, 44, 255), outline=(58, 60, 70, 255))
    shot = screen.resize((scr_w, scr_h), Image.LANCZOS).convert('RGBA')
    body.paste(shot, (bezel, bezel), rounded_mask((scr_w, scr_h), 18))
    bg.paste(body, (dx, dy), rounded_mask((dev_w, dev_h), 46))

    # the title block, to the right of the tablet
    d = ImageDraw.Draw(bg)
    tx = dx + dev_w + 56
    col_w = W - tx - 48
    size = 84
    font = ImageFont.truetype(FONT_BOLD, size)
    title = SPEC['title'].upper()
    while d.textlength(title, font=font) > col_w and size > 48:
        size -= 2
        font = ImageFont.truetype(FONT_BOLD, size)
    sub_font = ImageFont.truetype(FONT_BOLD, 30)
    ty = 150
    layer = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ld = ImageDraw.Draw(layer)
    ld.text((tx, ty), title, font=font, fill=(255, 255, 255, 255))
    bar_y = ty + int(size * 1.12)
    ld.rectangle([tx, bar_y, tx + 120, bar_y + 9], fill=ORANGE + (255,))
    ld.text((tx, bar_y + 26), SPEC['subtitle'], font=sub_font, fill=(232, 234, 236, 255))
    sh_l = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    sh_l.putalpha(layer.split()[3].filter(ImageFilter.GaussianBlur(7)).point(lambda v: int(v * 0.8)))
    bg = Image.alpha_composite(bg, Image.alpha_composite(sh_l, layer))

    # the inset: a real crop of Game Turbo from the same recording, with a thin frame
    x0, y0, x1, y1 = SPEC['inset_box']
    ins = inset_src.crop((x0, y0, x1, y1))
    iw = col_w
    ih = int(ins.height * iw / ins.width)
    ins = ins.resize((iw, ih), Image.LANCZOS).convert('RGBA')
    iy = bar_y + 92
    frame = Image.new('RGBA', (iw + 8, ih + 8), (0, 0, 0, 0))
    ImageDraw.Draw(frame).rounded_rectangle([0, 0, iw + 7, ih + 7], radius=20, fill=(78, 80, 88, 255))
    frame.paste(ins, (4, 4), rounded_mask((iw, ih), 16))
    glow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(glow).rounded_rectangle([tx + 6, iy + 14, tx + iw + 14, iy + ih + 22], radius=22, fill=(0, 0, 0, 170))
    bg = Image.alpha_composite(bg, glow.filter(ImageFilter.GaussianBlur(18)))
    bg.paste(frame, (tx, iy), frame)

    out = os.path.join(ROOT, SPEC['out'])
    bg.convert('RGB').save(out, 'WEBP', quality=90, method=6)
    print(out, bg.size, f'inset {iw}x{ih} at y {iy}')


if __name__ == '__main__':
    main()
