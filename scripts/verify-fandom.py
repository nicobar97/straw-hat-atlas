"""Re-read the exact Fandom revisions behind the atlas. Never rewrite a fact on refresh."""
import argparse
import datetime
import json
import re
import subprocess
import time
import urllib.parse
from pathlib import Path

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--cache', type=Path, help='optional private directory for raw API responses')
parser.add_argument('--latest', action='store_true', help='also fail on upstream revision drift')
args = parser.parse_args()
records = json.loads(Path('src/catalog/fandom.json').read_text())
galleries = json.loads(Path('src/catalog/haki-sources.json').read_text())
stories = json.loads(Path('src/catalog/story-sources.json').read_text())
expected = {rev: title for title, rev in stories.items()}
for row in [*records.values(), *galleries.values()]:
    if expected.get(row['revision'], row['title']) != row['title']:
        raise ValueError(f"Conflicting source revision {row['revision']}")
    expected[row['revision']] = row['title']
    if 'boxRevision' in row:
        expected[row['boxRevision']] = row['infobox']


def fetch(ids, latest=False):
    params = dict(action='query', format='json', formatversion=2, prop='revisions', rvprop='ids')
    if latest:
        params['titles'] = '|'.join(expected[i] for i in ids)
    else:
        params.update(revids='|'.join(map(str, ids)), rvslots='main', rvprop='ids|content')
    url = 'https://onepiece.fandom.com/api.php?' + urllib.parse.urlencode(params)
    raw = subprocess.check_output(['curl', '-fsS', '--max-time', '60', '--retry', '3', url])
    time.sleep(.4)
    return json.loads(raw)['query']['pages']


def field(text, key):
    pattern = r'^[ \t]*\|[ \t]*' + key + r'[ \t]*=(.*?)(?=\n\s*\|\s*[^|=\n]{1,28}=|\n\s*}}|\Z)'
    value = re.search(pattern, text, re.I | re.S | re.M)
    return re.sub(r'<ref\b[^>]*(?:/>|>.*?</ref>)|{{(?:Qref|Ref|Cite|Vivre Card)[^{}]*}}',
                  '', value[1], flags=re.I | re.S).strip() if value else ''


pages = {}
if args.cache:
    args.cache.mkdir(parents=True, exist_ok=True)
    for rev in expected:
        path = args.cache / str(rev)
        if path.exists():
            pages[rev] = json.loads(path.read_text())
pending = sorted(set(expected) - pages.keys())
errors = []
for i in range(0, len(pending), 25):
    for page in fetch(pending[i:i+25]):
        for revision in page['revisions']:
            rev = revision['revid']
            pages[rev] = [page['title'], revision['slots']['main']['content']]
            if args.cache:
                (args.cache / str(rev)).write_text(json.dumps(pages[rev]))
if args.latest:
    for i in range(0, len(expected), 25):
        ids = list(expected)[i:i+25]
        current = {p['title']: p.get('revisions', [{}])[0].get('revid') for p in fetch(ids, True)}
        for rev in ids:
            if current.get(expected[rev]) != rev:
                errors.append(f'Review newer or moved page: {expected[rev]}')
for rev, title in expected.items():
    if rev not in pages or pages[rev][0] != title:
        errors.append(f'Missing or mismatched revision {rev} for {title}')
for key, row in records.items():
    if row.get('context'):
        continue
    text = pages.get(row.get('boxRevision', row['revision']), ['', ''])[1]
    chapter = re.search(r'\[\[Chapter (\d+)\b', field(text, 'first'))
    if (int(chapter[1]) if chapter else None) != row.get('chapter'):
        errors.append(f'{key}: check chapter')
    if key.startswith(('person-', 'animal-')):
        birth = field(text, 'birth')
        if row['title'] == 'Mozu and Kiwi':
            birth = next(s.strip() for s in birth.split(';') if '('+key.split('-')[1]+')' in s.lower())
        match = re.match(r'(\w+ \d+)', birth)
        birthday = datetime.datetime.strptime(match[1]+' 2000', '%B %d %Y').strftime('%m-%d') if match else None
        if birthday != row.get('birthday'):
            errors.append(f'{key}: check birthday')

# Match documented measurements and amounts, including multi-era fields.
stats = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', """
import {cast} from './src/catalog/index.js'
import {characterHeight} from './src/data/character-heights.js'
import {crewAt} from './src/data/crew.js'
import {journey,places} from './src/data/places.js'
import {islandCast} from './src/data/island-cast.js'
const locals=places.flatMap(p=>islandCast(p))
const visits=journey.flatMap(stop=>crewAt(stop.id))
console.log(JSON.stringify([...cast.values()].map(({id,name,stats})=>[
  id,characterHeight(name),stats.bounty,stats.haki.types,stats.crossGuild,
  visits.filter(m=>m.name===name).map(({height,age,birthday,bounty})=>[height,age,birthday,bounty]),
  locals.filter(m=>m.name===name).map(m=>m.bounty.amount).filter(Boolean)
])))
"""]))
users = {}
for kind, gallery in galleries.items():
    text = pages.get(gallery['revision'], ['', ''])[1]
    # The first column holds the canonical title, followed by optional art
    # and display names. Ignore non-canon entries and template parameters.
    users[kind] = {line[1:].split('{')[0].split('\\')[0].strip()
                   for line in text.splitlines() if line.startswith('|')
                   and '=' not in line and 'noncanon' not in line.lower()}
for key, height, bounty, types, guild, visits, local_amounts in stats:
    row = records[key]
    text = pages.get(row.get('boxRevision', row['revision']), ['', ''])[1]
    for kind, names in users.items():
        if (row['title'] in names) != (kind in types):
            errors.append(f'{key}: check {kind} Haki')
    h = field(text, 'height')
    b = field(text, 'bounty')
    measures = {round(float(n) * (100 if unit == 'm' else 1))
                for n, unit in re.findall(r'([\d.]+)\s*(cm|m)\b', h.replace(',', ''))}
    amounts = {int(n) for n in re.findall(r'\b\d+\b', b.replace(',', ''))}
    if height and not height['estimated'] and height['cm'] not in measures:
        errors.append(f"{key}: check {height['cm']} cm against {h[:60]}")
    # Rewards from the two issuers appear together for former pirates.
    rewards = [int(n) for n in re.findall(r'\b\d+\b', re.sub(r'{{C\|\d+}}', '', b).replace(',', ''))]
    if guild and (not rewards or rewards.pop(0) != guild['amount']):
        errors.append(f'{key}: check Cross Guild amount')
    if not set(local_amounts).issubset(amounts):
        errors.append(f'{key}: check local bounty history')
    if not guild:
        if ('at least' in b.split('<br')[0].lower()) != bool(bounty.get('minimum')):
            errors.append(f'{key}: check bounty lower bound')
        if bool(b) != (bounty['status'] != 'unconfirmed'):
            errors.append(f'{key}: check bounty status')
    last = bounty.get('minimum') or bounty.get('amount') or bounty.get('previousAmount')
    if (rewards[0] if rewards else None) != last:
        errors.append(f'{key}: check latest poster against {b[:60]}')
    ages = set(map(int, re.findall(r'\b\d+\b', field(text, 'age'))))
    for cm, age, birth, reward in set(map(tuple, visits)):
        if cm not in measures or age not in ages or birth != row.get('birthday') or reward and reward not in amounts:
            errors.append(f'{key}: check crew record {cm}, {age}, {birth}, {reward}')

# Current, former and artificial users are separate facts. Compare canonical
# page titles so a localized alias cannot accidentally identify a namesake.
equipment = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', """
import {cast,groups} from './src/catalog/index.js'
import {wikiRecord} from './src/catalog/wiki.js'
console.log(JSON.stringify([...groups.fruits.items,...groups.swords.items].map(({id,kind,relations,study})=>[
  id,kind,study.split(' · ')[0],relations.map(({owner,relation})=>[
    cast.has(owner)?wikiRecord(cast.get(owner)).title:owner,relation
  ])
])))
"""]))


def linked_titles(raw):
    return re.findall(r'\[\[([^\]|]+)', raw)


for key, kind, classification, relations in equipment:
    row = records[key]
    if row.get('context'):
        continue
    text = pages.get(row['revision'], ['', ''])[1]
    if kind == 'sword':
        grade = field(text, 'grade')
        if 'Grade' in grade and classification not in grade:
            errors.append(f'{key}: check grade')
        owners = field(text, 'owner')
        if owners:
            for owner, role in relations:
                if role != 'Temporary use' and owner not in linked_titles(owners):
                    errors.append(f'{key}: check {owner} against {owners[:95]}')
        continue
    raw_type = field(text, 'type')
    fruit_type = next((name for name in ['Mythical Zoan', 'Ancient Zoan', 'Zoan', 'Logia', 'Paramecia']
                       if name in raw_type), 'Unknown type')
    if fruit_type != classification:
        errors.append(f'{key}: check type {classification} against {raw_type[:60]}')
    previous = field(text, 'previous')
    former = [] if 'noncanon' in previous else linked_titles(previous)
    users = {(name if name != 'doctor' else 'Unnamed doctor', 'Past holders') for name in former}
    for line in re.split(r'<br\s*/?>', field(text, 'user')):
        role = 'Artificial copy' if 'Artificial' in line else 'Current holders'
        users.update((name, role) for name in linked_titles(line))
    actual = {(name, 'Current holders' if role == 'Last known user' else role) for name, role in relations}
    if users != actual:
        errors.append(f'{key}: check users {users ^ actual}')

print(f'{len(records)} records, {len(expected)} pinned revisions, {len(errors)} issues')
if errors:
    raise SystemExit('\n'.join(errors))
