#!/usr/bin/env python3
"""Assemble data.json pour la carte hébergée.
Usage : python3 build_data.py clients_*.json -- zones_*.json
Chaque fichier = la réponse brute d'une requête Notion {"results":[...], "has_more":...}.
"""
import json, sys, datetime
args = sys.argv[1:]
if '--' not in args:
    sys.exit('Séparer les fichiers clients et zones par --')
i = args.index('--')
def load(files):
    out = []
    for f in files:
        d = json.load(open(f, encoding='utf-8'))
        rows = d.get('results', d) if isinstance(d, dict) else d
        out.extend(rows)
    return out
data = {
    'generated': datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds'),
    'clients': load(args[:i]),
    'zones': load(args[i+1:]),
}
json.dump(data, open('data.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print(f"data.json : {len(data['clients'])} fiches, {len(data['zones'])} zones")
