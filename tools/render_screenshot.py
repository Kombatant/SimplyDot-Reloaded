#!/usr/bin/env python3
"""Render docs/screenshot.png: the face in a few scenes, side by side.

Each scene runs the real watch face code through tools/render_scene.js (a mock of the Zepp OS API), then
the images it would draw are composited here the way the Bip Max does it: palette colours are
premultiplied (out = colour + background * (1 - alpha)) and an image is cut to its own width or to the
w/h its widget gives.

Usage: python3 tools/render_screenshot.py   (needs node, numpy, Pillow)
"""
import json
import os
import subprocess

import numpy as np
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
ASSETS = os.path.join(ROOT, 'src', 'assets')
OUT = os.path.join(ROOT, 'docs', 'screenshot.png')
W, H = 432, 514                     # Bip Max screen
SCALE = 1.5
RADIUS = 72                         # screen corner radius, in screen pixels
GAP, MARGIN, TOP, BOTTOM = 40, 30, 62, 26
LABEL_FONT = '/usr/share/fonts/TTF/DejaVuSans.ttf'

# battery history for the popup scenes: 100% at the last charge 83 hours ago, 80% now
BAT = {'last': 80, 'seg': 100, 'sinceH': 83}


def version():
    with open(os.path.join(ROOT, 'src', 'app.json')) as f:
        return json.load(f)['app']['version']['name']


SCENES = [
    ('v%s · weather city: Toronto' % version(), 'America/Toronto',
     {'city': 'Toronto', 'colour': 3, 'date': [2026, 1, 3], 'time': [21, 51, 45], 'battery': 64}),
    ('Tokyo, amber minutes, charging', 'Asia/Tokyo',
     {'city': 'Tokyo', 'colour': 4, 'date': [2026, 1, 4], 'time': [11, 51, 45],
      'bat': {'last': 76, 'seg': 76, 'sinceH': 0, 'riseMin': 2}}),
    ('phone not connected', 'America/Toronto',
     {'city': 'Toronto', 'colour': 3, 'date': [2026, 1, 3], 'time': [21, 51, 45], 'battery': 64, 'btOff': True}),
    ('after tapping battery and weather', 'America/Los_Angeles',
     {'city': 'Oakland', 'colour': 3, 'unit': 1, 'watchF': True, 'temp': 63, 'bat': BAT, 'taps': ['battery', 'weather']}),
    ('5 s later: the whole charge', 'America/Los_Angeles',
     {'city': 'Oakland', 'colour': 3, 'watchF': True, 'temp': 63, 'bat': BAT, 'taps': ['battery'], 'wait': 5}),
    ('always-on', 'America/Toronto',
     {'city': 'Toronto', 'colour': 3, 'aod': True}),
]

_cache = {}


def asset(src):
    if src not in _cache:
        # the palette is stored R, G, B, A (see write_tga); Pillow reads TGA palettes as B, G, R, A
        _cache[src] = np.asarray(Image.open(os.path.join(ASSETS, src)).convert('RGBA'))[..., [2, 1, 0, 3]].astype(np.float32)
    return _cache[src]


def render(tz, scene):
    env = dict(os.environ, TZ=tz)
    items = json.loads(subprocess.run(['node', os.path.join(HERE, 'render_scene.js'), json.dumps(scene)],
                                      env=env, check=True, capture_output=True, text=True).stdout)
    screen = np.zeros((H, W, 3), np.float32)
    for it in items:
        img = asset(it['src'])
        w = min(it['w'], img.shape[1])
        h = min(it['h'] or img.shape[0], img.shape[0])
        img = img[:h, :w]
        x, y = int(it['x']), int(it['y'])
        x0, y0, x1, y1 = max(x, 0), max(y, 0), min(x + w, W), min(y + h, H)
        if x0 >= x1 or y0 >= y1:
            continue
        src = img[y0 - y:y1 - y, x0 - x:x1 - x]
        a = src[..., 3:4] / 255.0
        dst = screen[y0:y1, x0:x1]
        screen[y0:y1, x0:x1] = np.clip(src[..., :3] + dst * (1 - a), 0, 255)
    return Image.fromarray(screen.astype(np.uint8), 'RGB')


def main():
    pw, ph = int(W * SCALE), int(H * SCALE)
    sheet = Image.new('RGB', (MARGIN * 2 + len(SCENES) * pw + (len(SCENES) - 1) * GAP, TOP + ph + BOTTOM), 'white')
    draw = ImageDraw.Draw(sheet)
    font = ImageFont.truetype(LABEL_FONT, 26)
    mask = Image.new('L', (pw * 4, ph * 4), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, pw * 4 - 1, ph * 4 - 1), RADIUS * SCALE * 4, fill=255)
    mask = mask.resize((pw, ph), Image.LANCZOS)
    for k, (label, tz, scene) in enumerate(SCENES):
        x = MARGIN + k * (pw + GAP)
        shot = render(tz, scene).resize((pw, ph), Image.LANCZOS)
        sheet.paste(shot, (x, TOP), mask)
        draw.text((x + 8, 16), label, font=font, fill=(60, 60, 60))
    sheet.save(OUT, optimize=True)
    print('%s  %dx%d' % (OUT, sheet.width, sheet.height))


if __name__ == '__main__':
    main()
