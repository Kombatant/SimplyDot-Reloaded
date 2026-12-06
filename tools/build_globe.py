#!/usr/bin/env python3
"""Build the dotted-globe assets for SimplyDot Reloaded (v1.4.0+).

Inputs (download them first, see tools/README.md):
  ne_50m_land.geojson   Natural Earth 1:50m land polygons (public domain)
  cities5000.txt        GeoNames cities with population >= 5000 (CC BY 4.0)
  timeZones.txt         GeoNames time zones with their January and July UTC offsets (CC BY 4.0)

Outputs:
  src/assets/gl_*.png        globe images in Zepp's palette TGA format
  src/assets/geo_NNN.txt     city -> latitude/longitude (+ time zone offsets) lookup, split into buckets
  src/watchface/index.js     the GEO_MASK line is replaced with the 1-degree land mask

Usage: python3 tools/build_globe.py ne_50m_land.geojson cities5000.txt timeZones.txt
"""
import base64
import json
import math
import os
import re
import struct
import sys

import numpy as np
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS = os.path.join(ROOT, 'src', 'assets')
INDEX_JS = os.path.join(ROOT, 'src', 'watchface', 'index.js')

# Must match GLOBE in index.js
CX, CY, R = 150, 520, 234          # globe disk on screen (px)
CELL = 7                           # dot pitch (px)
ROW0, ROW1 = 41, 72                # dot rows inside the disk
COLS = 55                          # dot columns inside the disk (x = 7*i + 3.5)
SCREEN_H = 514

GEO_BUCKETS = 128
ALT_NAME_MIN_POP = 1000000         # also index alternate (foreign-language) names of big cities
GREEK_COUNTRIES = {'GR'}           # ...and the Greek-script names of every town in these countries
GREEK = re.compile('[\u0370-\u03ff\u1f00-\u1fff]')
GREEK_PLAIN = str.maketrans('άέήίόύώϊΐϋΰ', 'αεηιουωιιυυ')

SEA = (0x15, 0x15, 0x15)
GREYS = [(0x42, 0x42, 0x42), (0x36, 0x36, 0x36), (0x2a, 0x2a, 0x2a)]
# Minute colours (same order as the c0..c6 digit sets): white, red, blue, YInMn blue, amber, yellow, purple
MINUTE = [(0xff, 0xff, 0xff), (0xff, 0x3b, 0x30), (0x2f, 0x80, 0xff), (0x2e, 0x50, 0x90),
          (0xff, 0xbf, 0x00), (0xff, 0xe6, 0x00), (0x9d, 0x4d, 0xff)]
SHADE = [1.0, 0.84, 0.69]          # front, middle, near the rim


def scale_to(c, top):
    m = max(c)
    return tuple(min(255, round(v * top / m)) for v in c)


def mix(c, d, t):
    return tuple(round(a + (b - a) * t) for a, b in zip(c, d))


# ---------- Zepp palette TGA ----------
def write_tga(path, rgba):
    """rgba: HxWx4 uint8 array. Writes 8-bit palette TGA with Zepp's SOMH id block."""
    h, w = rgba.shape[:2]
    pw = (w + 15) // 16 * 16
    flat = rgba.reshape(-1, 4).astype(np.uint32)
    # The watch blends palette colours as premultiplied alpha (out = rgb + background * (1 - a)),
    # so store each colour already multiplied by its alpha. Over black this looks the same however
    # the watch blends; straight colours with partial alpha come out too bright (boxes, bold edges).
    flat[:, :3] = (flat[:, :3] * flat[:, 3:4] + 127) // 255
    flat = np.where(flat[:, 3:4] == 0, 0, flat).astype(np.uint8)   # all transparent pixels -> one entry
    colours, idx = np.unique(flat, axis=0, return_inverse=True)
    if len(colours) > 256:
        raise SystemExit('%s: %d colours, palette holds 256' % (path, len(colours)))
    order = np.argsort([0 if c[3] == 0 else 1 for c in colours], kind='stable')   # transparent first
    remap = np.empty(len(colours), np.int64)
    remap[order] = np.arange(len(colours))
    colours = colours[order]
    pix = np.zeros((h, pw), np.uint8)
    pix[:, :w] = remap[idx.reshape(-1)].reshape(h, w)
    pal = np.zeros((256, 4), np.uint8)
    pal[:len(colours)] = colours                             # stored as R, G, B, A like the other assets
    ident = b'SOMH' + struct.pack('<H', w) + bytes(40)
    hdr = struct.pack('<BBBHHBHHHHBB', len(ident), 1, 1, 0, 256, 32, 0, 0, pw, h, 8, 0x20)
    with open(path, 'wb') as f:
        f.write(hdr + ident + pal.tobytes() + pix.tobytes())


def dot_alpha(size_w, size_h, centres, diameter, ss=8):
    """Anti-aliased coverage (0..1) of filled circles."""
    yy, xx = np.mgrid[0:size_h * ss, 0:size_w * ss]
    xx = (xx + 0.5) / ss
    yy = (yy + 0.5) / ss
    cov = np.zeros((size_h * ss, size_w * ss), bool)
    r2 = (diameter / 2) ** 2
    for cx, cy in centres:
        cov |= (xx - cx) ** 2 + (yy - cy) ** 2 <= r2
    return cov.reshape(size_h, ss, size_w, ss).mean(axis=(1, 3))


def rgba_from(alpha, colour, levels=16):
    a = np.round(alpha * levels) / levels
    out = np.zeros(alpha.shape + (4,), np.uint8)
    out[..., 0], out[..., 1], out[..., 2] = colour
    out[..., 3] = np.round(a * 255).astype(np.uint8)
    out[out[..., 3] == 0] = 0
    return out


def build_images():
    # land strips: one row of 55 dots, 7 px cells; the watch shows the first n cells of it
    strip_alpha = dot_alpha(COLS * CELL, CELL, [(i * CELL + 3.5, 3.5) for i in range(COLS)], 2.7)
    for s, g in enumerate(GREYS):
        write_tga(os.path.join(ASSETS, 'gl_g%d.png' % s), rgba_from(strip_alpha, g))
    for c, m in enumerate(MINUTE):
        bright = scale_to(m, 0xb8)
        for s, k in enumerate(SHADE):
            write_tga(os.path.join(ASSETS, 'gl_a%d_%d.png' % (c, s)),
                      rgba_from(strip_alpha, tuple(round(v * k) for v in bright)))

    # sea: every dot of the disk, drawn once under the land strips
    top = ROW0 * CELL
    h = SCREEN_H - top
    centres = []
    for j in range(ROW0, ROW1 + 1):
        for i in range(COLS):
            x, y = i * CELL + 3.5, j * CELL + 3.5
            if (x - CX) ** 2 + (y - CY) ** 2 <= R * R:
                centres.append((x, y - top))
    write_tga(os.path.join(ASSETS, 'gl_sea.png'), rgba_from(dot_alpha(COLS * CELL, h, centres, 2.2), SEA))

    # location marker: dashed ring + centre dot, 18x18, centre at (9, 9)
    ss = 8
    n = 18
    yy, xx = np.mgrid[0:n * ss, 0:n * ss]
    xx = (xx + 0.5) / ss - 9
    yy = (yy + 0.5) / ss - 9
    rr = np.hypot(xx, yy)
    ang = (np.arctan2(yy, xx) + math.pi) * 7.0                 # arc length along r = 7
    ring = (np.abs(rr - 7) <= 0.7) & ((ang % 4.2) < 1.6)
    dot = rr <= 2.8
    ring_a = ring.reshape(n, ss, n, ss).mean(axis=(1, 3))
    dot_a = dot.reshape(n, ss, n, ss).mean(axis=(1, 3))
    for c, m in enumerate(MINUTE):
        ring_c = scale_to(m, 0xc4)
        dot_c = mix(scale_to(m, 0xea), (255, 255, 255), 0.25)
        img = rgba_from(ring_a, ring_c)
        d = rgba_from(dot_a, dot_c)
        img[d[..., 3] > 0] = d[d[..., 3] > 0]
        write_tga(os.path.join(ASSETS, 'gl_pin%d.png' % c), img)


# ---------- 1-degree land mask ----------
def build_mask(geojson):
    res = 0.25
    w, h = int(360 / res), int(180 / res)
    im = Image.new('L', (w, h), 0)
    d = ImageDraw.Draw(im)

    def ring(r):
        return [((lon + 180) / res, (90 - lat) / res) for lon, lat in r]

    for f in json.load(open(geojson))['features']:
        g = f['geometry']
        polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
        for p in polys:
            d.polygon(ring(p[0]), fill=255)
            for hole in p[1:]:
                d.polygon(ring(hole), fill=0)
    fine = np.array(im) > 127
    k = int(1 / res)
    land = fine.reshape(180, k, 360, k).mean(axis=(1, 3)) >= 0.5   # row 0 = 89..90 N, col 0 = 180..179 W
    bits = np.packbits(land.reshape(-1))                            # MSB first
    return base64.b64encode(bits.tobytes()).decode('ascii'), land


# ---------- city lookup ----------
def fnv1a(b):
    h = 0x811c9dc5
    for x in b:
        h = ((h ^ x) * 0x01000193) & 0xffffffff
    return h


def norm(s):
    return re.sub(r'\s+', ' ', s.strip()).lower()


def build_geo(cities, timezones):
    """Per name, the most populous place in each distinct time zone (by its January and July UTC
    offsets, in quarter hours), most populous first. The watch takes the first one whose offset
    matches its own, else the first one. Names with a single place leave the offsets out."""
    tz = {}
    for line in open(timezones, encoding='utf-8'):
        f = line.rstrip('\n').split('\t')
        if len(f) >= 4 and f[0] != 'CountryCode':
            tz[f[1]] = (round(float(f[2]) * 4), round(float(f[3]) * 4))   # quarter hours
    places = {}                       # name -> {(jan, jul): (key, lat, lon)}

    def add(name, key, lat, lon, zone):
        n = norm(name)
        if not n or len(n) > 60 or '\t' in n:
            return
        d = places.setdefault(n, {})
        if zone not in d or key > d[zone][0]:
            d[zone] = (key, lat, lon)

    for line in open(cities, encoding='utf-8'):
        f = line.rstrip('\n').split('\t')
        name, ascii_name, alt = f[1], f[2], f[3]
        lat, lon, pop = float(f[4]), float(f[5]), int(f[14] or 0)
        zone = tz.get(f[17], (99, 99))
        add(name, (2, pop), lat, lon, zone)
        add(ascii_name, (2, pop), lat, lon, zone)
        if pop >= ALT_NAME_MIN_POP:
            for a in alt.split(','):
                if not a or (a.isupper() and len(a) <= 4) or 'http' in a or any(ch.isdigit() for ch in a):
                    continue
                add(a, (1, pop), lat, lon, zone)
        if f[8] in GREEK_COUNTRIES:
            for a in alt.split(','):
                if a and GREEK.search(a) and not any(ch.isdigit() for ch in a):
                    add(a, (1, pop), lat, lon, zone)
                    add(norm(a).translate(GREEK_PLAIN), (1, pop), lat, lon, zone)   # without accents

    buckets = [[] for _ in range(GEO_BUCKETS)]
    rows = 0
    for n in sorted(places):
        b = n.encode('utf-8')
        bk = buckets[fnv1a(b) % GEO_BUCKETS]
        entries = sorted(places[n].items(), key=lambda kv: kv[1][0], reverse=True)
        for zone, (_, lat, lon) in entries:
            if len(entries) == 1:        # unique name: no time zone needed
                bk.append(b'%s\t%d\t%d' % (b, round(lat * 10), round(lon * 10)))
            else:
                bk.append(b'%s\t%d\t%d\t%d\t%d' % (b, round(lat * 10), round(lon * 10), zone[0], zone[1]))
            rows += 1
    for old in os.listdir(ASSETS):
        if re.fullmatch(r'geo_\d{3}\.txt', old):
            os.remove(os.path.join(ASSETS, old))
    for i, bk in enumerate(buckets):
        with open(os.path.join(ASSETS, 'geo_%03d.txt' % i), 'wb') as f:
            f.write(b'\n'.join(bk) + b'\n')
    return len(places), rows, max(sum(len(x) + 1 for x in bk) for bk in buckets), sum(sum(len(x) + 1 for x in bk) for bk in buckets)


def main():
    if len(sys.argv) != 4:
        raise SystemExit(__doc__)
    build_images()
    mask, land = build_mask(sys.argv[1])
    src = open(INDEX_JS, encoding='utf-8').read()
    src, n = re.subn(r"const GEO_MASK = '[^']*';", "const GEO_MASK = '%s';" % mask, src)
    if n != 1:
        raise SystemExit('GEO_MASK line not found in index.js')
    open(INDEX_JS, 'w', encoding='utf-8').write(src)
    names, rows, biggest, total = build_geo(sys.argv[2], sys.argv[3])
    print('land cells: %.1f%%, mask %d chars, %d city names in %d time-zone entries, %d bytes, largest bucket %d bytes'
          % (land.mean() * 100, len(mask), names, rows, total, biggest))


if __name__ == '__main__':
    main()
