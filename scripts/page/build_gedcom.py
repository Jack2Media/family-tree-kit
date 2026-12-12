#!/usr/bin/env python3
"""Write a GEDCOM 5.5.1 file from the tree's data.json, for importing into Ancestry or MyHeritage, or attaching to DNA
results. From the first tree built this way (16 to 18 Nov 2026), made general.

Usage:
  python3 -I build_gedcom.py <data.json> <out.ged> [--title "Smith family tree"] [--confirmations confirmations.json]

data.json shape (see references/page.md): people[] with id, name, sex, born, died, knownAs, status, facts, sources,
parents, parentStatus {parentId: record|probable|possible|family}; families[] with parents, children, kind, status;
sources {KEY: {text, ...}}; index {KEY: {event, quarter, year, name, ref}}.
confirmations.json (optional): {"<childId>:<parentId>": {"attributedTo": "Mum", "basis": "she knew him", "sourceStatus":
"probable", "sourceKeys": ["T-MUM-2026"]}} for parent links that a named relative confirmed.
Dates are converted where they parse (exact, quarter, about, year); anything else goes in a note.
Run it after every data build, and keep living people's addresses out of data.json in the first place.
"""
import json, re, sys

args = sys.argv[1:]
def opt(name, default=None):
    if name in args:
        i = args.index(name); v = args[i + 1]; del args[i:i + 2]; return v
    return default
TITLE = opt('--title', 'Family tree')
CONF = opt('--confirmations')
if len(args) != 2:
    sys.exit(__doc__)
DATA, OUT = args
d = json.load(open(DATA, encoding='utf-8'))
confirmed = json.load(open(CONF, encoding='utf-8')) if CONF else {}

MON = {m: m.upper()[:3] for m in ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']}
MON.update({m[:3]: m.upper()[:3] for m in list(MON)})
MON['Sept'] = 'SEP'


def gdate(txt):
    """Return (event tag, GEDCOM date, place, note) from strings like 'Jan-Mar 1920, Thornbury' or 'about 1869, Aspenden'."""
    if not txt:
        return None
    t = txt.strip()
    note = []
    tag = 'BIRT'
    m = re.match(r'^(probably|possibly|very probably)\s+', t, re.I)
    if m:
        note.append(m.group(1).capitalize() + ' (not confirmed)')
        t = t[m.end():]
    m = re.match(r'^(baptised|christened)\s+', t, re.I)
    if m:
        tag = 'BAPM'
        t = t[m.end():]
    date = None
    pats = [
        (r'^(\d{1,2}) (\w+) (\d{4})', lambda g: f"{int(g[0])} {MON.get(g[1], g[1][:3].upper())} {g[2]}"),
        (r'^(\w{3,4})-(\w{3,4}) (\d{4})', lambda g: f"BET {MON.get(g[0], g[0][:3].upper())} {g[2]} AND {MON.get(g[1], g[1][:3].upper())} {g[2]}"),
        (r'^about (\w+) (\d{4})', lambda g: f"ABT {MON.get(g[0], g[0][:3].upper())} {g[1]}"),
        (r'^about (\d{4})', lambda g: f"ABT {g[0]}"),
        (r'^(\d{4})', lambda g: g[0]),
    ]
    rest = t
    for pat, fn in pats:
        m = re.match(pat, t, re.I)
        if m:
            try:
                date = fn(m.groups())
            except Exception:
                date = None
            rest = t[m.end():]
            break
    place = ''
    if rest.startswith(','):
        place = rest[1:].strip()
        place = re.sub(r',?\s*aged [\w\s]+$', '', place)
        place = re.sub(r'\s*\((registered|later|as)[^)]*\)', '', place).strip(' ,')
    if not date:
        note.append(txt)
    return tag, date, place, '; '.join(note)


def split_name(p):
    n = p['name']
    m = re.match(r'^(.*?)\s*\((first name|surname|maiden name) not known\)\s*$', n)
    if m:
        base, kind = m.group(1).strip(), m.group(2)
        return (base, '') if kind != 'first name' else ('', base)
    parts = n.split()
    if len(parts) == 1:
        return n, ''
    return ' '.join(parts[:-1]), parts[-1]


def wrap(level, tag, text):
    """Long text goes out as CONC lines under 200 characters."""
    out = []
    text = str(text).replace('\n', ' ')
    first, rest = text[:200], text[200:]
    out.append(f"{level} {tag} {first}")
    while rest:
        out.append(f"{level + 1} CONC {rest[:200]}")
        rest = rest[200:]
    return out


people = d['people']
byid = {p['id']: p for p in people}


def parent_link_note(person, parent_id):
    """Each child-parent link carries its own evidence level, never a blanket family status."""
    parent = byid.get(parent_id, {})
    status = (person.get('parentStatus') or {}).get(parent_id, 'unknown')
    entry = confirmed.get(person['id'] + ':' + parent_id)
    label, detail = status, ''
    if status != 'record' and entry and status == entry.get('sourceStatus', status):
        label = 'Confirmed by family'
        detail = '; ' + entry.get('attributedTo', '') + ': ' + entry.get('basis', '')
        if entry.get('sourceKeys'):
            detail += ' Sources: ' + ', '.join(entry['sourceKeys'])
    elif status == 'family':
        label = 'Family information'
    return 'Parent link to ' + parent.get('name', parent_id) + ': ' + label + detail


ids = {p['id']: f"@I{i + 1}@" for i, p in enumerate(people)}
fams = [f for f in d.get('families', []) if f.get('parents')]
famid = {i: f"@F{i + 1}@" for i in range(len(fams))}
famc, fams_of = {}, {}
for i, f in enumerate(fams):
    for c in f.get('children', []):
        famc.setdefault(c, []).append(famid[i])
    for par in f['parents']:
        fams_of.setdefault(par, []).append(famid[i])
fam_by_id = {famid[i]: fams[i] for i in famid}

src = d.get('sources', {})
L = ["0 HEAD", "1 SOUR FamilyTreePage", f"2 NAME {TITLE}", "1 GEDC", "2 VERS 5.5.1", "2 FORM LINEAGE-LINKED",
     "1 CHAR UTF-8", "1 SUBM @SUB1@", f"1 NOTE Exported {d.get('built', '')} from the family tree page. Probable and possible links are marked in notes.",
     "0 @SUB1@ SUBM", f"1 NAME {TITLE}"]
for p in people:
    given, surname = split_name(p)
    L.append(f"0 {ids[p['id']]} INDI")
    L.append(f"1 NAME {given} /{surname}/".replace('  ', ' '))
    if given:
        L.append(f"2 GIVN {given}")
    if surname:
        L.append(f"2 SURN {surname}")
    if p.get('knownAs'):
        L.append(f"2 NICK {p['knownAs']}")
    if p.get('sex') in ('M', 'F'):
        L.append(f"1 SEX {p['sex']}")
    for field in ('born', 'died'):
        r = gdate(p.get(field, ''))
        if not r:
            continue
        tag, date, place, note = r
        tag = tag if field == 'born' else 'DEAT'
        L.append(f"1 {tag}")
        if date:
            L.append(f"2 DATE {date}")
        if place:
            L += wrap(2, 'PLAC', place)
        if note:
            L += wrap(2, 'NOTE', note)
    if p.get('status'):
        L.append(f"1 NOTE Evidence level: {p['status']}")
    for f in p.get('facts') or []:
        L += wrap(1, 'NOTE', f)
    titles = []
    for s in p.get('sources') or []:
        key = s if isinstance(s, str) else s.get('key') or s.get('id')
        info = src.get(key) if isinstance(src, dict) else None
        ix = d.get('index', {}).get(key)
        if isinstance(ix, dict):
            titles.append(f"{ix.get('event', '')} index {ix.get('quarter', '')} {ix.get('year', '')}: {ix.get('name', '')} ({ix.get('ref', '')})".replace('  ', ' '))
        elif isinstance(info, dict):
            titles.append(info.get('text') or info.get('title') or key)
        elif isinstance(s, dict):
            titles.append(s.get('text') or s.get('title') or str(key))
        else:
            titles.append(str(key))
    if titles:
        L += wrap(1, 'NOTE', 'Sources: ' + ' | '.join(t for t in titles if t))
    for fid in famc.get(p['id'], []):
        L.append(f"1 FAMC {fid}")
        for parent in fam_by_id[fid].get('parents', []):
            if parent in (p.get('parents') or []):
                L += wrap(2, 'NOTE', parent_link_note(p, parent))
    for fid in fams_of.get(p['id'], []):
        L.append(f"1 FAMS {fid}")
for i, f in enumerate(fams):
    L.append(f"0 {famid[i]} FAM")
    for par in f['parents']:
        if par not in ids:
            continue
        sex = byid.get(par, {}).get('sex')
        L.append(f"1 {'WIFE' if sex == 'F' else 'HUSB'} {ids[par]}")
    for c in f.get('children', []):
        if c in ids:
            L.append(f"1 CHIL {ids[c]}")
    kind = f.get('kind', '') or ''
    m = re.search(r'married (\d{4})', kind)
    if m:
        L += ["1 MARR", f"2 DATE {m.group(1)}"]
    if f.get('status') and f['status'] != 'record':
        L.append(f"1 NOTE Family group evidence: {f['status']}; individual parent links are noted on each child.")
L.append("0 TRLR")
open(OUT, 'w', encoding='utf-8').write('\n'.join(L) + '\n')
print('gedcom ok', len(people), 'people', len(fams), 'families', OUT)
