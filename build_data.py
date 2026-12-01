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
# Seuls ces champs partent en ligne (le dépôt est public) : jamais de téléphone,
# d'e-mail, d'adresse, de notes ni de prochaine action pour les fiches clients.
CLIENT_FIELDS = ['Nom', 'Statut', 'Type', 'Ville', 'Code postal', 'Responsable', 'url']
ZONE_FIELDS = ['Zone', 'Type de zone', 'Code', 'Ville', 'Enjeu', 'Associé', 'Notes', 'url']

def load(files, fields):
    out = []
    for f in files:
        d = json.load(open(f, encoding='utf-8'))
        rows = d.get('results', d) if isinstance(d, dict) else d
        for r in rows:
            src = r.get('properties', r) if isinstance(r, dict) else {}
            keep = {k: src.get(k, r.get(k)) for k in fields if (src.get(k) is not None or r.get(k) is not None)}
            out.append(keep)
    return out
data = {
    'generated': datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds'),
    'clients': load(args[:i], CLIENT_FIELDS),
    'zones': load(args[i+1:], ZONE_FIELDS),
}
json.dump(data, open('data.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print(f"data.json : {len(data['clients'])} fiches, {len(data['zones'])} zones")
