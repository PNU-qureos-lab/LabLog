"""Restore gallery assets at source resolution without lossy recompression.
Usage: python lab-gallery-restore.py SOURCE_MAP_JSON
Source map is a private JSON array of {id, sourcePath}. Requires Pillow.
Preserves originals, verifies decoded pixel equality, updates manifest URLs.
"""
import json,sys
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageOps,ImageChops
photos=json.loads(Path('lab-gallery.json').read_text(encoding='utf-8'))
sources={r['id']:Path(r['sourcePath']) for r in json.loads(Path(sys.argv[1]).read_text(encoding='utf-8'))}
def restore(p):
    target=Path('2026_1205_lab-original-{}.webp'.format(p['id']))
    with Image.open(sources[p['id']]) as raw:
        im=ImageOps.exif_transpose(raw).convert('RGB')
        im.save(target,'WEBP',lossless=True,method=3)
        with Image.open(target) as check:
            assert check.size==im.size
            assert ImageChops.difference(im,check.convert('RGB')).getbbox() is None
        result=dict(p,src=target.name,sourceWidth=im.width,sourceHeight=im.height)
    print('Verified {}: {}x{}, {} bytes'.format(p['displayNumber'],im.width,im.height,target.stat().st_size),flush=True)
    return result
with ThreadPoolExecutor(max_workers=4) as pool: result=list(pool.map(restore,photos))
Path('lab-gallery.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
