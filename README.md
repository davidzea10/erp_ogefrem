# erp_ogefrem

ERP institutionnel OGEFREM — Django REST + React (projet BERNICE / mémoire).

## Stack

- **Backend** : Django 6, DRF, SQL Server
- **Frontend** : React 19, Vite, MUI 9

## Démarrage rapide

```powershell
# Backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_ogefrem

# Frontend
cd frontend
npm install
npm run dev
```

> Ne pas versionner `.env` ni `COMPTES_DEMO.md` (déjà dans `.gitignore`).
