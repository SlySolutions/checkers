#!/usr/bin/env python3
"""SlyCheckers share image (1200x630) for link previews: writes ../site/checkers/og-image.png.
Drawn with the site's own fonts and the pixel pieces from app.js, so it needs no other assets."""
import os, re
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(H, 'app.js'), encoding='utf-8').read()
grid = lambda name: re.findall(r"'([.#]{12})'", src[src.index('const ' + name):src.index(';', src.index('const ' + name))])
MAN, CROWN = grid('MAN_BITS'), grid('CROWN_BITS')
assert len(MAN) == 12 and len(CROWN) == 12, 'pixel pieces not found in app.js'
def font(name, size, weight=None):
    f = ImageFont.truetype(os.path.join(H, 'fonts', name), size)
    if weight: f.set_variation_by_axes([weight])
    return f
BG, INK, MUTED, ORANGE, LIGHT, DARK = '#14171B', '#E7E9EC', '#A6AEB8', '#F68712', '#8C97A4', '#4B5562'
S = 2                                    # supersample for smooth text and edges
im = Image.new('RGB', (1200 * S, 630 * S), BG); d = ImageDraw.Draw(im)

# board: a middle game with a white king, Black (orange) has just played 14-20. Squares are numbered 1 to 50.
WHITE = [27, 28, 32, 33, 35, 38, 39, 42, 43, 44, 45, 48, 49, 50]
BLACK = [1, 2, 3, 6, 7, 8, 9, 12, 13, 16, 18, 19, 20, 23]
WKING, LAST = [5], (14, 20)
def rc(n):
    r = (n - 1) // 5; i = (n - 1) % 5
    return r, 2 * i + (1 if r % 2 == 0 else 0)
bx, by, sq = 651 * S, 70 * S, 49 * S
hot = {rc(n) for n in LAST}
for r in range(10):
    for f in range(10):
        col = DARK if (r + f) % 2 else LIGHT
        if (r, f) in hot: col = '#A8672A'
        d.rectangle([bx + f * sq, by + r * sq, bx + (f + 1) * sq - 1, by + (r + 1) * sq - 1], fill=col)
d.rectangle([bx - 3 * S, by - 3 * S, bx + 10 * sq + 3 * S - 1, by + 10 * sq + 3 * S - 1], outline=INK, width=3 * S)
u = sq / 15.0
def piece(n, fill, king):
    r, f = rc(n); ox, oy = bx + f * sq + 1.5 * u, by + r * sq + 1.5 * u
    for pad, colr in ((u * 0.45, BG), (0, fill)):
        for y, line in enumerate(MAN):
            for x, c in enumerate(line):
                if c == '#' and not (pad == 0 and king and CROWN[y][x] == '#'):
                    d.rectangle([ox + x * u - pad, oy + y * u - pad, ox + (x + 1) * u + pad, oy + (y + 1) * u + pad], fill=colr)
for n in WHITE: piece(n, '#FAFAFA', False)
for n in WKING: piece(n, '#FAFAFA', True)
for n in BLACK: piece(n, ORANGE, False)

# text
x0 = 72 * S
mono = font('spacemono700.woff2', 20 * S)
tx = x0
for ch in 'CHECKERS · PRIVATE · IN YOUR BROWSER':
    d.text((tx, 150 * S), ch, font=mono, fill=MUTED); tx += d.textlength(ch, font=mono) + 2 * S
big = font('manrope.woff2', 88 * S, 800)      # eleven letters: smaller than the SlyChess title, so it stays clear of the board
d.text((x0 - 3 * S, 192 * S), 'Sly', font=big, fill=ORANGE)
d.text((x0 - 3 * S + d.textlength('Sly', font=big), 192 * S), 'Checkers', font=big, fill=INK)
d.text((x0, 326 * S), 'Play checkers against the computer', font=font('manrope.woff2', 31 * S, 700), fill=INK)
small = font('manrope.woff2', 27 * S, 500)
d.text((x0, 384 * S), 'No account · no cookies', font=small, fill=MUTED)
d.text((x0, 422 * S), 'Nothing leaves your browser', font=small, fill=MUTED)
url = 'slysolutions.nl/checkers'; um = font('spacemono700.woff2', 24 * S)
d.text((x0, 520 * S), url, font=um, fill=INK)
d.rectangle([x0, 556 * S, x0 + d.textlength(url, font=um), 559 * S], fill=ORANGE)
out = os.path.join(H, '..', 'site', 'checkers', 'og-image.png')
im.resize((1200, 630), Image.LANCZOS).quantize(colors=128, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).save(out, optimize=True)
print('written', os.path.relpath(out, os.path.join(H, '..')), round(os.path.getsize(out) / 1024), 'KB')
