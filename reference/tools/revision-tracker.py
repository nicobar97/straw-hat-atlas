"""Run from the atlas root after updating likeness and wardrobe records."""
import csv, json, subprocess, sys
from pathlib import Path
from collections import Counter


docs=Path('docs')
work=Path('reference/.work')
def read(name):
    with (docs/name).open() as f:
        return list(csv.reader(f))[1:]
def run(name):
    return subprocess.check_output(['node','reference/tools/'+name+'.mjs'],text=True)

run('wardrobe-audit')
cast=json.loads(run('revision-cast'))
outfits={r[0]:r for r in read('character-outfits.csv')}
history=work/'likeness-v1/notes.json'
target=docs/'character-revision-queue.csv'
previous={r[1]:r for r in read(target.name)} if target.exists() else {}
old=json.loads(history.read_text()) if history.exists() else {}
sheets=json.loads(Path('models/previews/index.json').read_text())
slots={key:(sheet,j) for sheet,keys in enumerate(sheets) for j,key in enumerate(keys)}
assert len(slots)==sum(map(len,sheets)), 'Duplicate preview key'
gallery={}
inventory=[]
for name,entries in cast['gallery'].items():
    gallery[name]=[]
    for key,label,form,category in entries:
        sheet,slot=slots[key]
        assert Path(f'models/previews/{sheet}.webp').exists(), key
        kind=category or ('Standard' if form=='base' else 'Outfit or outfit variant' if form.startswith('look-') else 'Form')
        gallery[name].append([key,label,sheet,slot])
        inventory.append([name,kind,label,form,'/models/#'+key,sheet,slot])
assert set(gallery)==set(outfits)=={r[1] for r in read('base-character-likeness.csv')}
with (docs/'character-gallery.csv').open('w') as f:
    w=csv.writer(f,lineterminator='\n')
    w.writerow(['Character','Type','Title','Appearance','Gallery path','Preview sheet','Slot (zero based)'])
    w.writerows(inventory)
triage={i:(name,level,check) for i,name,level,check in read('character-visual-triage.csv')}
rows=[]
for i,n,key,url,status,*detail in read('base-character-likeness.csv'):
    if status in ('accepted by user','verified'):continue
    crews=[c for c,names in cast['crews'].items() if n in names]
    seen=cast['seen'].get(n,[])
    scenes=[v for v in seen if v.startswith(('story/','fight/'))]
    visits=[cast['places'][int(v.split('/')[1])] for v in seen if v.startswith('island/')]
    kept=old.get(i,'').startswith('=') if i in old else previous.get(n,[None]*6)[5]=='Retained'
    leads=[cast['places'][int(v.split('/')[1])] for v in seen if v.startswith('lead/')]
    group='Scene' if scenes else 'Island lead' if leads else 'Crew' if crews else 'Other'
    step='Correct' if status=='needs correction' else 'Review'
    folder='online' if 369<=int(i)<=374 else 'wiki'
    image=f'likeness-v1/{folder}/{i}.jpg'
    model='cast/'+('v2-after' if detail[-1] else 'body-after')+'/'+n.replace(' ','-')+'.jpg'
    route=outfits[n][2]
    single=len(visits)>1 and not outfits[n][3] and not outfits[n][4]
    checklist='Compare clothing and equipment across '+', '.join(visits) if single else 'Compare the earlier notes with the reference and check proportions, pose and equipment'
    follow=detail[-2] or outfits[n][-1] or checklist
    if detail[-2] and outfits[n][-1]:follow+=' / '+outfits[n][-1]
    row=[int(i),n,group,step,status,'Retained' if kept else 'Reviewed',', '.join(crews),len(scenes),', '.join(scenes),len(visits),', '.join(visits),outfits[n][3],outfits[n][4],len(cast['gallery'][n]),follow,url,'../reference/.work/'+image,'../reference/.work/'+model,detail[-1],'/models/#'+key,', '.join(leads)]
    history_note=old.get(i,'').lstrip('= ').strip() or (previous.get(n,[])[21:] or [''])[0]
    subject,level,check=triage.get(i,(n,'Unscreened',''))
    assert subject==n,(subject,n)
    if step=='Correct':
        level,check='Correction',''
    elif check:
        row[14]=check+(' / '+follow if single or outfits[n][-1] else '')
    rows.append(row+[history_note,route,single,level])
rows.sort(key=lambda r:({'Scene':0,'Island lead':1,'Crew':2,'Other':3}[r[2]],r[3]!='Review',r[24]!='Major',r[5]!='Retained',-r[7],-r[9],r[0]))
assert len(set(r[1] for r in rows))==len(rows)
with target.open('w') as f:
    w=csv.writer(f,lineterminator='\n')
    w.writerow(['ID','Character','Priority','Next step','Current review','Earlier pass','Pirate groups','Scene count','Story and fight keys','Island count','Locations','Outfits besides standard','Story variants','Gallery entries','Challenge','Source','Reference image','Model comparison','Review notes','Gallery path','Featured on island','Earlier review notes','Island appearance keys','Multiple islands with no alternate outfit or scene look','Front view priority'])
    w.writerows(rows)

def count(group,step):
    return sum(r[2]==group and r[3]==step for r in rows)
lines=['# Character revision queue','',
    '[Before and after](character-before-after.html) · [Filter the full list](character-revision-queue.csv) · [Visual comparison](character-revision-queue.html) · [Review criteria](base-character-likeness.md) · [Wardrobe audit](character-outfits.csv)','',
    f'[Complete gallery inventory](character-gallery.csv) · {len(gallery)} characters · {len(inventory)} selectable appearances including the accepted crew. Run `node reference/tools/revision-geometry.mjs` to check the meshes for every entry. This check cannot establish visual likeness.','',
    f'**Outfit check** · {sum(r[23] for r in rows)} open characters appear at multiple islands with no alternate outfit or story look listed. Filter the visual comparison by “Multiple islands, standard outfit only” to review them. Some characters keep the same clothes across visits.','',
    'The ten accepted Straw Hats are excluded. Scene means a named actor in a scripted story beat or fight. Island lead means a named priority actor on a location model who is absent from scripted scenes. Crew covers every pirate group in the atlas, including former members. Scene and island lead take priority over crew, so each open character appears once. Island appearances are counted separately.','',
    'Retained means the earlier review kept the model. It does not prove that the model was never edited. Major front-view differences come first within each pending group, followed by earlier retained models. A correction has an existing review record and a known mismatch.','',
    '| Priority | Pending | Corrections |','|---|---:|---:|']
for group in ['Scene','Island lead','Crew','Other']:
    lines.append(f'| {group} | {count(group,"Review")} | {count(group,"Correct")} |')
major=[r for r in rows if r[24]=='Major']
lines+=['',f'## Largest front-view differences ({len(major)})','',
    'The [front-view screening](character-visual-triage.csv) compares the earlier model with one reference at thumbnail size. Major means a substantial discrepancy in silhouette, visible anatomy, equipment or clothing. A different story era may account for the difference. Detail means a closer inspection is still required. Neither rating establishes visual approval.','',
    '| Group | Major | Other pending |','|---|---:|---:|']
for group in ['Scene','Island lead','Crew','Other']:
    total=sum(r[2]==group for r in major)
    lines.append(f'| {group} | {total} | {count(group,"Review")-total} |')
lines+=['','| Character | Group | Compare next |','|---|---|---|']
for r in major:
    lines.append(f'| [{r[1]}](character-revision-queue.html#{r[0]}) | {r[2]} | {triage[str(r[0])][2]} |')
priority=[r for r in rows if r[2]!='Other' and r[3]=='Review' and r[5]=='Retained']
lines+=['',f'## Previously retained priority models ({len(priority)})','',
    'The earlier pass retained these models and the current pass has no review record yet. Compare the source and render before deciding which changes are necessary.','']
for group in ['Scene','Island lead','Crew']:
    names=[f'[{r[1]}](character-revision-queue.html#{r[0]})' for r in priority if r[2]==group]
    lines+=['**'+group+' ('+str(len(names))+')**', ', '.join(names),'']
lines+=['', '## Crew coverage','',
    'Counts include scene participants and overlap across crews. Click a name in the lists below to see the image comparison.','',
    '| Pirate group | Pending | Corrections | Pending members |','|---|---:|---:|---|']
for crew,names in cast['crews'].items():
    members=[r for r in rows if r[1] in names]
    pending=[r[1] for r in members if r[3]=='Review']
    lines.append(f'| {crew} | {len(pending)} | {len(members)-len(pending)} | {", ".join(pending) or "—"} |')
for group in ['Scene','Island lead','Crew','Other']:
    for step in ['Review','Correct']:
        lines+=['',f'## {group} · {step} ({count(group,step)})','',
            '| Character | Earlier pass | Scenes | Islands | Evidence |','|---|---|---:|---:|---|']
        for r in rows:
            if (r[2],r[3])!=(group,step):continue
            evidence=f'[Reference]({r[15]})'
            if r[18]:evidence+=f' · [Notes]({r[18]})'
            lines.append(f'| [{r[1]}](character-revision-queue.html#{r[0]}) | {r[5]} | {r[7]} | {r[9]} | {evidence} |')
lines+=['','Regenerate from the project root with `python3 reference/tools/revision-tracker.py`. Images in the visual comparison use the local study archive. The reference links work without that archive.']
(docs/'character-revision-queue.md').write_text('\n'.join(lines)+'\n')
template=Path('reference/tools/revision-template.html').read_text()
(docs/'character-revision-queue.html').write_text(template.replace('/*DATA*/',json.dumps(rows,ensure_ascii=False)).replace('/*GALLERY*/',json.dumps({r[1]:gallery[r[1]] for r in rows},ensure_ascii=False)))
print(Counter((r[2],r[3]) for r in rows))
print(len(priority),'previously retained priority characters')

# Optional portable copy with the local source studies and all preview sheets.
if __name__=='__main__' and '--archive' in sys.argv:
    import zipfile
    files=set(docs.glob('likeness-*.md'))
    for pattern in ['character-before-after.html','character-review-*','character-revision-queue.*','base-character-likeness.*','character-outfits.csv','character-visual-triage.csv','character-gallery.csv','base-character-priority.md']:
        files.update(docs.glob(pattern))
    for pattern in ['cast/v2-*/*.jpg','cast/body-after/*.jpg','likeness-v1/wiki/*.jpg']:
        files.update(work.glob(pattern))
    files.update(work/f'likeness-v1/online/{i}.jpg' for i in range(369,375))
    for name in ['Trafalgar-Law','Bepo','Gol-D.-Roger','Hannyabal','King','Loki']:
        files.update([work/f'cast/evidence/{name}.webp.txt',work/f'cast/{name}.webp'])
    files.update(Path('models/previews').glob('*.webp'))
    files.update([work/'cast/Blueno.webp',work/'cast/Jabra.webp',work/'cast/evidence/Blueno.webp.txt'])
    for row in rows:
        for index in (16,17):
            assert (docs/row[index]).is_file(),row[1]
    with zipfile.ZipFile(work/'Character-revision-queue.zip','w',zipfile.ZIP_DEFLATED,compresslevel=1) as archive:
        for path in sorted(files):
            archive.write(path)
        archive.writestr('Open first.txt','Extract the entire archive and open docs/character-revision-queue.html. Studies and thumbnails work offline. Gallery links require the atlas running at http://127.0.0.1:4187/.')
