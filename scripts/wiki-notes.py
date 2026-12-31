"""Extract model notes. Run from the repository root."""
import csv
import json
from pathlib import Path


def rows(name):
    with Path('docs', name + '.csv').open(newline='') as source:
        yield from csv.DictReader(source)


moves = {}
for row in rows('move-shape-audit'):
    if row['Decision'] in ('A', 'B'):
        moves.setdefault(row['Character'], {})[row['Move or state']] = row['Shape direction']
moves['Roronoa Zoro']['Enma • Withered arm'] = 'Enma drains Haki from Zoro’s sword arm during the Wano test cut.'
moves['Tony Tony Chopper']['Baby Geezer'] = 'After prolonged Monster Point use, Chopper shrinks beneath his hat and his muzzle wrinkles.'

data = dict(moves=moves)
Path('src/catalog/wiki-notes.json').write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
