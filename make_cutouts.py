# Turns the white-background product photos into transparent PNGs (public/cut/*.png)
# and writes a contact sheet on a dark background: out/cutouts-check.png
# Usage: python make_cutouts.py [threshold]   (default 238; lower = treats darker greys as background too)
import sys, glob, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

TH = int(sys.argv[1]) if len(sys.argv) > 1 else 238
SAT = 18      # max spread between R, G and B for a pixel to count as "white-ish"
MARGIN = 6    # trim this many px off every side first (removes thin frames / edge noise)
ERODE = 3     # 3 = shave ~1px off the cut edge to remove the white halo

os.makedirs('public/cut', exist_ok=True)
os.makedirs('out', exist_ok=True)

def border_connected(cand):
    """White-ish pixels that are connected to the image border (pure numpy flood fill)."""
    reach = np.zeros_like(cand)
    reach[0, :] = cand[0, :]
    reach[-1, :] = cand[-1, :]
    reach[:, 0] = cand[:, 0]
    reach[:, -1] = cand[:, -1]
    n = int(reach.sum())
    while True:
        nxt = reach.copy()
        nxt[1:, :] |= reach[:-1, :]
        nxt[:-1, :] |= reach[1:, :]
        nxt[:, 1:] |= reach[:, :-1]
        nxt[:, :-1] |= reach[:, 1:]
        nxt &= cand
        m = int(nxt.sum())
        if m == n:
            return nxt
        reach, n = nxt, m

def cutout(path):
    im = Image.open(path).convert('RGB')
    w, h = im.size
    im = im.crop((MARGIN, MARGIN, w - MARGIN, h - MARGIN))
    w, h = im.size
    a = np.asarray(im).astype(np.int16)
    mn, mx = a.min(axis=2), a.max(axis=2)
    cand = (mn >= TH) & ((mx - mn) <= SAT)
    bg = border_connected(cand)
    frac = float(bg.mean())
    border_min = int(np.concatenate([mn[0], mn[-1], mn[:, 0], mn[:, -1]]).min())
    alpha = Image.fromarray((~bg).astype(np.uint8) * 255)
    alpha = alpha.filter(ImageFilter.MinFilter(ERODE)).filter(ImageFilter.GaussianBlur(1.0))
    out = im.convert('RGBA')
    out.putalpha(alpha)
    box = alpha.point(lambda v: 255 if v > 12 else 0).getbbox()
    if box:
        pad = 6
        box = (max(box[0] - pad, 0), max(box[1] - pad, 0), min(box[2] + pad, w), min(box[3] + pad, h))
        out = out.crop(box)
    return out, frac, border_min

files = sorted(glob.glob('public/img/*.jpg'))
cells = []
for f in files:
    name = os.path.splitext(os.path.basename(f))[0]
    im, frac, border_min = cutout(f)
    im.save(f'public/cut/{name}.png')
    cells.append((name, im))
    warn = '   <-- WARNING: very little background removed' if frac < 0.2 else ''
    print(f'{name:22s} size={im.size} background removed={frac:.0%} border_min_brightness={border_min}{warn}')

cols, cw, ch = 5, 380, 300
rows = (len(cells) + cols - 1) // cols
sheet = Image.new('RGB', (cols * cw, rows * ch), (14, 14, 18))
draw = ImageDraw.Draw(sheet)
for i, (name, im) in enumerate(cells):
    t = im.copy()
    t.thumbnail((cw - 30, ch - 50))
    cx, cy = (i % cols) * cw, (i // cols) * ch
    sheet.paste(t, (cx + (cw - t.width) // 2, cy + 10), t)
    draw.text((cx + 10, cy + ch - 28), name, fill=(200, 200, 200))
sheet.save('out/cutouts-check.png')
print('contact sheet -> out/cutouts-check.png')
