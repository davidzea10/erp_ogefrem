# Frontend ERP OGEFREM — React + Vite

Interface web du projet **BERNICE** (douze directions OGEFREM).

## Prérequis

- Node.js 20+ (installé : `C:\Program Files\nodejs\`)
- API Django sur `http://127.0.0.1:8000`

## Démarrage (sous-étape 9.1)

```powershell
cd "C:\Users\DEBUZE DAVID\Documents\Memoire\erp-ogefrem\frontend"
npm install
npm start
```

Ouvrir : **http://localhost:3000**

## Configuration

| Fichier | Rôle |
|---------|------|
| `.env.development` | `VITE_API_URL` — URL API Django |
| `vite.config.js` | Port 3000 + proxy `/api` → Django |

## Charte couleurs (logo OGEFREM)

| Couleur | Code |
|---------|------|
| Bleu | `#3F69B2` |
| Jaune | `#F1E94B` |
| Blanc | `#FFFFFF` |
| Noir | `#0A0A0A` |

## Stack

- React 19 + Vite 8
- React Router DOM
- Axios
- TanStack Query

## Étape en cours

**9.3** — Architecture : AuthContext, routes protégées, layout, dashboard animé.  
**Prochaine** — 9.4 : page de connexion affinée (déjà fonctionnelle) + layout sidebar complet.
