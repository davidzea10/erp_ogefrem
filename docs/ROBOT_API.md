# API Robot BERNICE — `/api/v1/robot/`

Endpoints dédiés au Raspberry Pi (function calling OpenAI). Réponses JSON concises, adaptées à la synthèse vocale.

## Authentification (mode développement)

JWT retiré pour simplifier Postman. Deux modes :

| Mode | Header | Usage |
|------|--------|-------|
| Dev libre | *(aucun)* | Tous les endpoints accessibles |
| Compte robot | `X-Username: bernice_api` | Simule le compte service BERNICE |

**Rate limiting :** 60 requêtes/minute par identifiant.

**Données exposées :** uniquement les entités au statut `validated` (sauf activités et tableau de bord).

---

## Mapping function calling OpenAI

| Outil OpenAI | Endpoint | Paramètres |
|--------------|----------|------------|
| `lister_directions()` | `GET /api/v1/robot/directions/` | — |
| `obtenir_direction(code)` | `GET /api/v1/robot/directions/{code}/` | `periode` (opt., défaut 2026-06) |
| `obtenir_rapport(direction, periode)` | `GET /api/v1/robot/rapports/` | `direction`, `periode` |
| `obtenir_statistiques(direction, indicateur)` | `GET /api/v1/robot/statistiques/` | `direction`, `indicateur`, `periode` (opt.) |
| `obtenir_comptes_rendus(direction)` | `GET /api/v1/robot/comptes-rendus/` | `direction` |
| `obtenir_documents(direction)` | `GET /api/v1/robot/documents/` | `direction`, `q`, `type` (opt.) |
| `synthese_direction(direction)` | `GET /api/v1/robot/synthese/` | `direction`, `periode` (opt.) |
| `rechercher(mot_cle)` | `GET /api/v1/robot/recherche/` | `q` (rapports, documents, CR, activités) |
| `tableau_de_bord()` | `GET /api/v1/robot/dashboard/` | — |
| `obtenir_activites(direction)` | `GET /api/v1/robot/activites/` | `direction`, `statut`, `priorite` (opt.) |

---

## Exemples Postman

Base URL : `http://127.0.0.1:8000`

### 1. Lister les directions

```
GET /api/v1/robot/directions/
Header: X-Username: bernice_api
```

```json
{
  "count": 12,
  "directions": [
    {
      "code": "DRH",
      "nom": "Direction des Ressources Humaines",
      "mission": "...",
      "directeur": "Directeur DRH"
    }
  ]
}
```

### 2. Obtenir un rapport validé

```
GET /api/v1/robot/rapports/?direction=DRH&periode=2026-06
```

```json
{
  "direction": "DRH",
  "direction_nom": "Direction des Ressources Humaines",
  "periode": "2026-06",
  "rapport": {
    "titre": "Rapport mensuel DRH — Juin 2026",
    "statut": "validated",
    "resume": "Activités du mois de juin pour la Direction des Ressources Humaines. Situation stable. Trois actions prioritaires en cours.",
    "date_validation": "2026-06-21T..."
  },
  "statistiques_cles": [
    {"indicateur": "effectif_total", "valeur": 142.0, "unite": "agents"},
    {"indicateur": "recrutements", "valeur": 3.0, "unite": "agents"}
  ]
}
```

Période inexistante → `404` avec message clair.

### 3. Statistiques

```
GET /api/v1/robot/statistiques/?direction=DFIN&indicateur=budget
```

```json
{
  "direction": "DFIN",
  "direction_nom": "Direction Financière",
  "data": [
    {
      "indicateur": "budget_execute",
      "libelle": "Budget exécuté",
      "valeur": 68.5,
      "unite": "%",
      "periode": "2026-06",
      "commentaire": "Donnée de démonstration — DFIN."
    }
  ]
}
```

### 4. Recherche transversale

```
GET /api/v1/robot/recherche/?q=recrutement
```

```json
{
  "q": "recrutement",
  "count": 0,
  "data": []
}
```

Mot-clé absent → tableau vide, pas d'erreur 500.

### 5. Activités

```
GET /api/v1/robot/activites/?direction=DANTIC&statut=en_cours
```

### 6. Tableau de bord DG

```
GET /api/v1/robot/dashboard/
```

```json
{
  "total_directions": 12,
  "rapports_valides": 12,
  "rapports_en_retard": 0,
  "directions_sans_soumission": 12,
  "activites_urgentes": 2,
  "synthese_vocale": "L'OGEFREM compte 12 directions actives. 12 rapports validés sont disponibles...",
  "directions": [...]
}
```

---

## Scénario Postman « Robot Demo »

Enchaîner ces 5 requêtes (Collection Runner) :

1. `GET /api/v1/robot/directions/`
2. `GET /api/v1/robot/rapports/?direction=DRH&periode=2026-06`
3. `GET /api/v1/robot/statistiques/?direction=DFIN&indicateur=budget`
4. `GET /api/v1/robot/recherche/?q=juin`
5. `GET /api/v1/robot/dashboard/`

Header recommandé : `X-Username: bernice_api`

---

## Variables d'environnement (Raspberry Pi)

```bash
OGEFREM_API_URL=http://192.168.x.x:8000/api/v1/robot
OGEFREM_API_USERNAME=bernice_api
```

Le module Python du robot enverra le header `X-Username` (JWT à réintroduire en production si nécessaire).
