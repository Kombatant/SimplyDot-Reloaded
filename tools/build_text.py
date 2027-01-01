#!/usr/bin/env python3
"""Build the weather-line text assets for SimplyDot Reloaded (v1.4.1+).

- src/assets/tx_*.png   city-name letters (a-z, 0-9, - ') in the Doto dot font, styled like the
                        weekday/month labels; one 25 x 38 cell per letter
- src/assets/tx_degf.png  "°f" in the style of the existing "°c" (89.png)
- src/assets/tx_minus.png minus sign for negative temperatures
- src/assets/w_total.png  "total" for the battery popup, cropped to its ink like w_left.png
- src/assets/bat_1.png … bat_4.png  dotted battery after the battery level, 1-4 inner rows lit by level
                        (the bolt 178.png while charging); bat_gap.png is the blank the level leaves for it
- src/assets/bt_off.png   dotted bluetooth sign with a small red x: the phone isn't connected
- Makes the images drawn over the globe transparent where they were black, by changing only their
  palettes (premultiplied: colour kept, alpha = brightness), so text no longer cuts black boxes out of
  the globe and looks the same over black. Safe to rerun.

Usage: python3 tools/build_text.py
"""
import os
import struct
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_globe import ASSETS, write_tga  # noqa: E402

FONT = os.path.join(ASSETS, 'fonts', 'Doto-VariableFont_ROND,wght.ttf')
# Matches the existing lbl_*.png / w_*.png labels (fitted against lbl_sat.png)
FONT_SIZE, ROUND, WEIGHT, DX, DY = 42, 100, 800, 0.25, -10.5
CELL_W, CELL_H = 25, 38
CHARS = {c: c for c in 'abcdefghijklmnopqrstuvwxyz0123456789'}
CHARS.update({'-': 'dash', "'": 'apos'})
POPUP_WORDS = ['total']        # w_total.png for the battery popup ("total 17d 6h")

# images drawn on the bottom three lines, over the globe
OVER_GLOBE = (['%d.png' % n for n in range(55, 65)] +      # BioCharge / heart rate digits (also the day)
              ['%d.png' % n for n in range(65, 76)] +      # step digits and "steps"
              ['%d.png' % n for n in range(76, 86)] +      # temperature (and battery) digits
              ['87.png', '88.png', '89.png', '178.png', '179.png', 'heart_red.png'] +
              ['%d.png' % n for n in range(134, 163)])     # weather icons


def read_tga(path):
    b = open(path, 'rb').read()
    idlen = b[0]
    return b, 18 + idlen


def premultiply_palette(path):
    """Make black transparent without changing how the image looks over black: each palette colour
    keeps its RGB and gets alpha = its brightest channel, which is premultiplied form (see write_tga).
    Entries that already are (alpha == brightest channel) are left alone, so this is safe to rerun."""
    b, off = read_tga(path)
    pal = np.frombuffer(b[off:off + 1024], np.uint8).reshape(256, 4).astype(int).copy()
    for e in pal:
        if e[3] == 0:
            e[:] = 0
            continue
        m = max(e[0], e[1], e[2])
        if m == e[3]:
            continue
        c = [(v * e[3] + 127) // 255 for v in e[:3]]      # colour as it looked over black
        e[:3] = c
        e[3] = max(c)
    pal[pal[:, 3] == 0] = 0
    with open(path, 'wb') as f:
        f.write(b[:off] + pal.astype(np.uint8).tobytes() + b[off + 1024:])


def visible_lum(rgba):
    """Brightness over black, whether or not the palette was already premultiplied."""
    rgba = rgba.astype(float)
    m = rgba[..., :3].max(axis=-1)
    return np.where(np.abs(m - rgba[..., 3]) < 1, m, m * rgba[..., 3] / 255.0)


def glyph(ch, ss=4):
    f = ImageFont.truetype(FONT, FONT_SIZE * ss)
    f.set_variation_by_axes([ROUND, WEIGHT])
    im = Image.new('L', (CELL_W * ss, CELL_H * ss), 0)
    ImageDraw.Draw(im).text((DX * ss, DY * ss), ch, font=f, fill=255)
    a = np.asarray(im.resize((CELL_W, CELL_H), Image.BOX)).astype(float) / 255.0
    out = np.zeros((CELL_H, CELL_W, 4), np.uint8)
    out[..., :3] = 255
    out[..., 3] = np.round(np.round(a * 16) / 16 * 255).astype(np.uint8)
    out[out[..., 3] == 0] = 0
    return out


def deg_f():
    """89.png is "°c" on a ~4 px dot grid; keep the degree sign and stamp an "f" in place of the c."""
    b, off = read_tga(os.path.join(ASSETS, '89.png'))
    pw, h = struct.unpack('<HH', b[12:16])
    w = struct.unpack('<H', b[22:24])[0]
    pal = np.frombuffer(b[off:off + 1024], np.uint8).reshape(256, 4)
    px = np.frombuffer(b[off + 1024:off + 1024 + pw * h], np.uint8).reshape(h, pw)[:, :w]
    lum = visible_lum(pal[px])
    dot = lum[15:20, 22:27].copy()          # one dot of the c's top row, centred at (24, 17)
    out = lum.copy()
    out[:, 10:] = 0                          # drop the c, keep the degree sign
    cols = [12, 16, 20, 24]
    rows = [5.75, 9.5, 13.25, 17, 21, 25, 28.5, 32]
    pattern = ['..XX',
               '.X..',
               '.X..',
               'XXXX',
               '.X..',
               '.X..',
               '.X..',
               '.X..']
    for r, line in zip(rows, pattern):
        for c, on in zip(cols, line):
            if on == 'X':
                y0, x0 = int(round(r)) - 2, c - 2
                out[y0:y0 + 5, x0:x0 + 5] = np.maximum(out[y0:y0 + 5, x0:x0 + 5], dot)
    img = np.zeros((h, w, 4), np.uint8)
    img[..., :3] = 255
    img[..., 3] = np.round(np.round(out / 255.0 * 32) / 32 * 255).astype(np.uint8)
    img[img[..., 3] == 0] = 0
    return img


def minus():
    """88.png's dash without the faint unlit dots around it, for negative temperatures."""
    b, off = read_tga(os.path.join(ASSETS, '88.png'))
    pw, h = struct.unpack('<HH', b[12:16])
    w = struct.unpack('<H', b[22:24])[0]
    pal = np.frombuffer(b[off:off + 1024], np.uint8).reshape(256, 4)
    px = np.frombuffer(b[off + 1024:off + 1024 + pw * h], np.uint8).reshape(h, pw)[:, :w]
    lum = visible_lum(pal[px])
    lum[lum < 90] = 0
    img = np.zeros((h, w, 4), np.uint8)
    img[..., :3] = 255
    img[..., 3] = np.round(np.round(lum / 255.0 * 32) / 32 * 255).astype(np.uint8)
    img[img[..., 3] == 0] = 0
    return img


def battery_icon(fill):
    """bat_<fill>.png: a dotted battery (cap on top) on the battery digits' 4 px dot grid with its
    bottom `fill` of 4 inner rows lit, the same size as the charging bolt 178.png it swaps with.
    fill 0 is the blank bat_gap.png that the system battery number keeps free for it."""
    b, off = read_tga(os.path.join(ASSETS, '76.png'))
    pw, h = struct.unpack('<HH', b[12:16])
    pal = np.frombuffer(b[off:off + 1024], np.uint8).reshape(256, 4)
    px = np.frombuffer(b[off + 1024:off + 1024 + pw * h], np.uint8).reshape(h, pw)
    dot = visible_lum(pal[px])[12:17, 4:9]   # one dot of the 0's left side, centred at (6.5, 14)
    w = struct.unpack('<H', read_tga(os.path.join(ASSETS, '178.png'))[0][22:24])[0]
    out = np.zeros((h, w))
    cols = [3, 7, 11, 15, 19]
    rows = [5.5, 9.5, 13.5, 18, 22, 26, 30]  # the digits' rows
    pattern = ['.XXX.',
               'XXXXX',
               'X...X',
               'X...X',
               'X...X',
               'X...X',
               'XXXXX']
    pattern[6 - fill:6] = ['XXXXX'] * fill
    for r, line in zip(rows, pattern):
        for c, on in zip(cols, line):
            if on == 'X' and fill > 0:
                y0, x0 = int(round(r)) - 2, c - 2
                out[y0:y0 + 5, x0:x0 + 5] = np.maximum(out[y0:y0 + 5, x0:x0 + 5], dot)
    img = np.zeros((h, w, 4), np.uint8)
    img[..., :3] = 255
    img[..., 3] = np.round(np.round(out / 255.0 * 32) / 32 * 255).astype(np.uint8)
    img[img[..., 3] == 0] = 0
    return img


def bluetooth_off():
    """bt_off.png: a white bluetooth sign and a small red x on the battery digits' dot grid."""
    b, off = read_tga(os.path.join(ASSETS, '76.png'))
    pw, h = struct.unpack('<HH', b[12:16])
    pal = np.frombuffer(b[off:off + 1024], np.uint8).reshape(256, 4)
    px = np.frombuffer(b[off + 1024:off + 1024 + pw * h], np.uint8).reshape(h, pw)
    dot = visible_lum(pal[px])[12:17, 4:9]   # the same dot as battery_icon
    rows = [5.5, 9.5, 13.5, 18, 22, 26, 30]
    pattern = ['..X......',
               '..XX.....',
               'X.X.X....',
               '.XXX.....',
               'X.X.X.r.r',
               '..XX...r.',
               '..X...r.r']
    img = np.zeros((h, 40, 4), np.uint8)
    for key, colour in (('X', (255, 255, 255)), ('r', (226, 52, 40))):
        out = np.zeros((h, 40))
        for r, line in zip(rows, pattern):
            for i, ch in enumerate(line):
                if ch == key:
                    y0, x0 = int(round(r)) - 2, 1 + 4 * i
                    out[y0:y0 + 5, x0:x0 + 5] = np.maximum(out[y0:y0 + 5, x0:x0 + 5], dot)
        a = np.round(np.round(out / 255.0 * 32) / 32 * 255).astype(np.uint8)
        on = a > img[..., 3]
        img[on, :3] = colour
        img[on, 3] = a[on]
    return img


def word(text, ss=4):
    """A whole word for the battery popup (w_*.png), cropped to its ink like w_left.png."""
    f = ImageFont.truetype(FONT, FONT_SIZE * ss)
    f.set_variation_by_axes([ROUND, WEIGHT])
    w = CELL_W * len(text) + 8
    im = Image.new('L', (w * ss, CELL_H * ss), 0)
    ImageDraw.Draw(im).text((DX * ss, DY * ss), text, font=f, fill=255)
    a = np.round(np.asarray(im.resize((w, CELL_H), Image.BOX)).astype(float) / 255.0 * 16) / 16
    cols = np.where(a.max(axis=0) > 0)[0]
    a = a[:, cols.min():cols.max() + 1]
    out = np.zeros(a.shape + (4,), np.uint8)
    out[..., :3] = 255
    out[..., 3] = np.round(a * 255).astype(np.uint8)
    out[out[..., 3] == 0] = 0
    return out


def build_words():
    for t in POPUP_WORDS:
        img = word(t)
        write_tga(os.path.join(ASSETS, 'w_%s.png' % t), img)
        print('w_%s.png  width %d' % (t, img.shape[1]))


def main():
    for ch, name in CHARS.items():
        write_tga(os.path.join(ASSETS, 'tx_%s.png' % name), glyph(ch))
    for n in OVER_GLOBE:
        premultiply_palette(os.path.join(ASSETS, n))
    write_tga(os.path.join(ASSETS, 'tx_degf.png'), deg_f())
    write_tga(os.path.join(ASSETS, 'tx_minus.png'), minus())
    for fill in range(5):
        write_tga(os.path.join(ASSETS, 'bat_%d.png' % fill if fill else 'bat_gap.png'), battery_icon(fill))
    write_tga(os.path.join(ASSETS, 'bt_off.png'), bluetooth_off())
    print('%d letters, %d images made transparent, tx_degf.png, tx_minus.png, bat_gap.png, bat_1-4.png, bt_off.png' % (len(CHARS), len(OVER_GLOBE)))
    build_words()


if __name__ == '__main__':
    main()
