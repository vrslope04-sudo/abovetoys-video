# Looks at each brand logo PNG and picks a plate colour that makes it readable on the dark video.
import json
import numpy as np
from PIL import Image

names = ['maisto', 'bruder', 'bburago', 'carrera', 'solido', 'bbjunior']
meta = {}
for n in names:
    im = Image.open(f'public/img/brand-{n}.png').convert('RGBA')
    a = np.asarray(im).astype(float)
    alpha = a[..., 3]
    if (alpha < 250).mean() > 0.05:                      # logo with transparent background
        px = a[alpha > 128][:, :3]
        lum = float((0.299 * px[:, 0] + 0.587 * px[:, 1] + 0.114 * px[:, 2]).mean()) if len(px) else 0.0
        meta[n] = '#F4EFE6' if lum < 140 else '#1A1A20'   # dark logo -> light plate, light logo -> dark plate
        print(f'{n:9s} transparent, logo brightness {lum:5.0f} -> plate {meta[n]}')
    else:                                                 # logo already sits on its own background
        c = a[2, 2, :3].astype(int)
        meta[n] = '#%02X%02X%02X' % tuple(c)
        print(f'{n:9s} opaque, plate = corner colour {meta[n]}')
json.dump(meta, open('src/v2/brandMeta.json', 'w'), indent=1)
