# Consultation des données démo — SQL Server & Postman

Base : `ogefrem_erp` sur `localhost\SQLEXPRESS`

## Réinitialiser les données enrichies

```powershell
cd "C:\Users\DEBUZE DAVID\Documents\Memoire\erp-ogefrem"
.\venv\Scripts\Activate.ps1
python manage.py seed_ogefrem --reset
python manage.py seed_ogefrem
```

---

## SQL Server (SSMS)

Ouvrir `scripts/requetes_demo.sql` dans SSMS et exécuter section par section.

### Requêtes rapides

**Vue d'ensemble par direction :**
```sql
USE ogefrem_erp;
SELECT d.code, COUNT(r.id) AS rapports,
       SUM(CASE WHEN r.statut='validated' THEN 1 ELSE 0 END) AS valides
FROM directions d
LEFT JOIN rapports r ON r.direction_id = d.id AND r.is_deleted = 0
GROUP BY d.code ORDER BY d.code;
```

**DANTIC — rapport OGEFREM-FIN complet :**
```sql
SELECT titre, resume, contenu
FROM rapports r
JOIN directions d ON d.id = r.direction_id
WHERE d.code = 'DANTIC' AND r.statut = 'validated';
```

**DANTIC — statistiques (budget, postes, avancement) :**
```sql
SELECT indicateur, libelle, valeur, unite, commentaire
FROM statistiques s
JOIN directions d ON d.id = s.direction_id
WHERE d.code = 'DANTIC' AND s.periode = '2026-06';
```

**Toutes les statistiques juin 2026 :**
```sql
SELECT d.code, s.indicateur, s.valeur, s.unite, s.commentaire
FROM statistiques s
JOIN directions d ON d.id = s.direction_id
WHERE s.periode = '2026-06' AND s.statut = 'validated'
ORDER BY d.code;
```

**Activités urgentes / haute priorité :**
```sql
SELECT d.code, a.titre, a.priorite, a.statut
FROM activites a
JOIN directions d ON d.id = a.direction_id
WHERE a.statut = 'en_cours'
ORDER BY a.priorite;
```

---

## Postman — API administration

Base URL : `http://127.0.0.1:8000`

Démarrer le serveur : `python manage.py runserver`

### Sans filtre rôle (tout visible)

| Méthode | URL | Description |
|---------|-----|-------------|
| GET | `/api/v1/directions/` | 12 directions |
| GET | `/api/v1/rapports/?direction__code=DANTIC` | Rapports DANTIC |
| GET | `/api/v1/rapports/?statut=validated` | Rapports validés seuls |
| GET | `/api/v1/statistiques/?direction__code=DANTIC&periode=2026-06` | Stats DANTIC |
| GET | `/api/v1/activites/?direction__code=DANTIC` | Activités DANTIC |
| GET | `/api/v1/documents/?search=OGEFREM-FIN` | Documents projet FIN |
| GET | `/api/v1/comptes-rendus/?direction__code=DANTIC` | Comptes rendus DANTIC |
| GET | `/api/v1/dashboard/` | Tableau de bord DG |

### Avec simulation de rôle (header `X-Username`)

| Utilisateur | Header | Ce qu'il voit |
|-------------|--------|---------------|
| Directeur DANTIC | `X-Username: dir_dantic` | Uniquement données DANTIC |
| Sous-directeur DANTIC | `X-Username: sous_dir_dantic` | DANTIC + peut créer/soumettre |
| DG (lecture seule) | `X-Username: dg` | Toutes directions, lecture seule |
| DFIN | `X-Username: dir_dfin` | Données financières + projet FIN |

**Exemple — rapport DANTIC détaillé :**
```
GET http://127.0.0.1:8000/api/v1/rapports/?direction__code=DANTIC&statut=validated
Header: X-Username: dg
```

**Exemple — statistiques budget DFIN :**
```
GET http://127.0.0.1:8000/api/v1/statistiques/?direction__code=DFIN&periode=2026-06
```

---

## Postman — API robot BERNICE

Header recommandé : `X-Username: bernice_api`

| Méthode | URL | Résultat attendu |
|---------|-----|------------------|
| GET | `/api/v1/robot/directions/` | 12 directions |
| GET | `/api/v1/robot/rapports/?direction=DANTIC&periode=2026-06` | Rapport SI + stats clés |
| GET | `/api/v1/robot/rapports/?direction=DRH&periode=2026-06` | Rapport RH + effectifs |
| GET | `/api/v1/robot/rapports/?direction=DFIN&periode=2026-06` | Rapport finances + budget |
| GET | `/api/v1/robot/statistiques/?direction=DANTIC&indicateur=budget` | Budget projet FIN |
| GET | `/api/v1/robot/statistiques/?direction=DANTIC&indicateur=postes` | 25 postes demandés |
| GET | `/api/v1/robot/recherche/?q=OGEFREM-FIN` | Docs et rapports projet FIN |
| GET | `/api/v1/robot/recherche/?q=recrutement` | Résultats RH |
| GET | `/api/v1/robot/activites/?direction=DANTIC&statut=en_cours` | 3 activités SI |
| GET | `/api/v1/robot/dashboard/` | Synthèse vocale DG |

### Scénario démo DANTIC (5 requêtes)

1. `GET /api/v1/robot/rapports/?direction=DANTIC&periode=2026-06`
2. `GET /api/v1/robot/statistiques/?direction=DANTIC&indicateur=avancement`
3. `GET /api/v1/robot/statistiques/?direction=DANTIC&indicateur=postes`
4. `GET /api/v1/robot/recherche/?q=OGEFREM-FIN`
5. `GET /api/v1/robot/activites/?direction=DANTIC&statut=en_cours`

---

## Contenu métier clé par direction

| Direction | Thème principal dans les données démo |
|-----------|--------------------------------------|
| **DANTIC** | Projet OGEFREM-FIN (45 %, 185 k USD), 25 postes i5/16Go/512Go, API BERNICE |
| **DFIN** | Budget 68,5 %, trésorerie 312 k USD, financement projet FIN |
| **DRH** | 142 agents, 3 recrutements, évaluations annuelles |
| **DSG** | Parc 18 véhicules, dossier acquisition 25 postes pour DANTIC |
| **DFMM** | 24 500 t fret, incidents corridor Matadi |
| **DTFM** | 5 grilles tarifaires révisées, 8 corridors |
| **DPM** | 6 plateformes, extension pesage Matadi |
| **DFAC** | 89 dossiers, délai 4,2 j, guichet unique Matadi |
| **DAI** | 4 audits, 12 recommandations, audit trésorerie DFIN |
| **DOCG** | 24 KPI, tableau de bord DG |
| **DEP** | Études fret ferroviaire, projection +6,5 % |
| **DAJ** | 3 contentieux, avis contrat OGEFREM-FIN |
