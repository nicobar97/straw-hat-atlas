"""Publish complete local before/after pairs atomically."""
import csv,json
from pathlib import Path
work=Path('reference/.work')
cast=work/'cast'
out=Path('docs/character-review-data.js')
changes=Path('docs/character-review-notes.json')
notes=json.loads(changes.read_text()) if changes.exists() else {}
items=[]
for row in list(csv.reader(open('docs/base-character-likeness.csv')))[1:]:
    i,name,key,url,status,*detail=row
    if status=='accepted by user' or not (detail[-1] or name in notes):continue
    stem=name.replace(' ','-')
    paths=[cast/d/(stem+'.jpg') for d in ['v2-before','v2-after','v2-before-face','v2-after-face']]
    if not all(p.is_file() for p in paths[:2]):continue
    outfits=sorted((cast/'v2-after').glob(stem+'-look-*.jpg'))
    folder='online' if 369<=int(i)<=374 else 'wiki'
    ref=work/f'likeness-v1/{folder}/{i}.jpg'
    stamp=max(p.stat().st_mtime_ns for p in paths+outfits if p.exists())//1000000
    items.append(dict(id=i,name=name,key=key,source=url,ref=str(ref),stamp=stamp,
        note=notes.get(name) or ' · '.join(detail[:-1]),record=detail[-1],
        images=[str(p) if p.is_file() else '' for p in paths],outfits=[str(p) for p in outfits]))
items.sort(key=lambda r:r['stamp'],reverse=True)
tmp=out.with_suffix('.tmp')
tmp.write_text('updateReview('+json.dumps(items,ensure_ascii=False).replace('</','<\\/')+');\n')
tmp.replace(out)
print(len(items),'ready for review')
