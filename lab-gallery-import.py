"""Import approved images; preserves source files. Requires Pillow.
Run from repo root: python lab-gallery-import.py SOURCE_JSON --keep 1,2 --expected-current 36 --expected-new 33 --date 2026-12-05
SOURCE_JSON: UTF-8 array of approved image paths. Regenerate with node 05_prepare_lab.cjs afterwards.
"""
import argparse,json,re
from pathlib import Path
from PIL import Image,ImageOps
p=argparse.ArgumentParser();p.add_argument('sources');p.add_argument('--keep',required=True);p.add_argument('--expected-current',type=int,required=True);p.add_argument('--expected-new',type=int,required=True);p.add_argument('--date',required=True);a=p.parse_args()
assert re.fullmatch(r'\d{4}-\d{2}-\d{2}',a.date)
photos=json.loads(Path('lab-gallery.json').read_text(encoding='utf-8'))
sources=[Path(x) for x in json.loads(Path(a.sources).read_text(encoding='utf-8-sig'))]
keep={int(x) for x in a.keep.split(',')}
assert len(photos)==a.expected_current and len(sources)==a.expected_new
assert all(x['displayNumber']==i+1 for i,x in enumerate(photos))
assert keep and min(keep)>0 and max(keep)<=len(photos)
assert len(set(sources))==len(sources)
for src in sources:
    with Image.open(src) as im: im.verify()
ids=[int(f.stem.rsplit('-',1)[1]) for f in Path('.').glob('*lab-field-*.webp')]
start=max(ids+[x['id'] for x in photos])+1
prefix=a.date[:4]+'_'+a.date[5:].replace('-','')
targets=[Path(f'{prefix}_lab-field-{start+i:02d}.webp') for i in range(len(sources))]
assert not any(x.exists() for x in targets)
added=[]
for i,(src,target) in enumerate(zip(sources,targets)):
    with Image.open(src) as raw:
        im=ImageOps.exif_transpose(raw).convert('RGB');im.thumbnail((1600,1600),Image.Resampling.LANCZOS);im.save(target,'WEBP',quality=86,method=6)
    added.append(dict(id=start+i,src=target.name,sourceFile=src.name,alt='Research and fieldwork photo',category='User-selected downloads',fit='contain'))
removed=[x.copy() for x in photos if x['displayNumber'] not in keep]
result=[x for x in photos if x['displayNumber'] in keep]+added
for i,x in enumerate(result):x['displayNumber']=i+1
ex=json.loads(Path('lab-gallery-exclusions.json').read_text(encoding='utf-8'))
ex.extend(dict(src=x['src'],sourceFile=x['sourceFile'],formerDisplayNumber=x['displayNumber'],formerGallerySize=len(photos),reason='User retained only specified display numbers',excludedOn=a.date) for x in removed)
for filename,value in [('lab-gallery.json',result),('lab-gallery-exclusions.json',ex)]:Path(filename).write_text(json.dumps(value,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(f'Retained {len(result)-len(added)}, added {len(added)}, total {len(result)}. New assets: {sum(x.stat().st_size for x in targets)} bytes')
