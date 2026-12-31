"""Extract model notes and page citations only. Run from the repository root."""
import csv
import json
import re
from pathlib import Path


def rows(name):
    with Path('docs', name + '.csv').open(newline='') as source:
        yield from csv.DictReader(source)


def document(name):
    return Path('docs', name + '.md').read_text()


pages = {}
for image in json.loads(Path('reference/sources.json').read_text()):
    pages.setdefault(str(image['id']), {}).setdefault(image['page'], image['name'])
for row in rows('base-character-likeness'):
    if row['Reference'].startswith('https://'):
        pages[row['Base key']] = {row['Reference']: row['Character']}
for name, url in re.findall(r'\[([^\]]+)\]\((https://onepiecewiki.org/ships/[^)]+)\)', document('ship-audit')):
    pages['ship-' + name.lower().replace(' ', '-').replace('.', '')] = {url: name}
pages['ship-moby-dick']['https://one-piece.com/figure/o695/index.html'] = 'Moby Dick'

moves = {}
for row in rows('move-shape-audit'):
    if row['Decision'] in ('A', 'B'):
        moves.setdefault(row['Character'], {})[row['Move or state']] = row['Shape direction']
moves['Roronoa Zoro']['Enma • Withered arm'] = 'Enma drains Haki from Zoro’s sword arm during the Wano test cut.'
moves['Tony Tony Chopper']['Baby Geezer'] = 'After prolonged Monster Point use, Chopper shrinks beneath his hat and his muzzle wrinkles.'

data = dict(pages=pages, moves=moves)
Path('src/catalog/wiki-notes.json').write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
