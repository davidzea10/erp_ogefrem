"""
Données métier détaillées par direction — simulation du système d'information OGEFREM.
Utilisé par la commande seed_ogefrem.
"""

DONNEES_METIER = {
    "DRH": {
        "rapport": {
            "titre": "Rapport mensuel RH — Juin 2026",
            "resume": (
                "Effectif stable à 142 agents. Trois recrutements finalisés (2 contrôleurs fret, "
                "1 informaticien). Deux sessions de formation sécurité corridor. "
                "Campagne d'évaluation annuelle lancée le 5 juin."
            ),
            "contenu": (
                "1. EFFECTIFS\n"
                "Effectif total : 142 agents (138 permanents, 4 contractuels). "
                "Répartition : 12 directions, 3 services rattachés à la DG.\n\n"
                "2. RECRUTEMENTS\n"
                "- Contrôleur fret multimodal (DFMM) — recruté le 3 juin.\n"
                "- Contrôleur fret corridor Matadi (DFAC) — recruté le 10 juin.\n"
                "- Technicien support SI (DANTIC) — recruté le 18 juin.\n\n"
                "3. FORMATIONS\n"
                "- Sécurité transport multimodal : 28 agents (12-13 juin).\n"
                "- Procédures RH OGEFREM : 15 chefs de service (20 juin).\n\n"
                "4. ÉVALUATIONS\n"
                "Grille d'évaluation 2026 diffusée. Date limite de saisie : 15 juillet 2026.\n\n"
                "5. PERSPECTIVES JUILLET\n"
                "Finaliser 2 dossiers de promotion interne. Organiser session onboarding nouveaux agents."
            ),
        },
        "rapport_brouillon": {
            "titre": "Rapport mensuel RH — Mai 2026 (brouillon)",
            "resume": "Brouillon en cours — données effectifs mai à consolider.",
            "contenu": "Section recrutements et formations à compléter.",
        },
        "compte_rendu": {
            "titre": "Comité RH mensuel — 12 juin 2026",
            "participants": "Directeur DRH, Sous-directeur DRH, 4 chefs de service RH, représentant DFIN",
            "ordre_du_jour": (
                "1. Point effectifs et mouvements du mois\n"
                "2. Plan de formation T2 2026\n"
                "3. Budget RH et validation des 3 recrutements\n"
                "4. Calendrier évaluations annuelles"
            ),
            "decisions": (
                "Validation des 3 recrutements. Budget formation T2 : 18 500 USD approuvé. "
                "Report de la session leadership à août 2026. Prochaine réunion : 10 juillet."
            ),
            "resume": "Comité RH productif. Effectifs stables, recrutements validés, plan formation T2 adopté.",
        },
        "statistiques": [
            ("effectif_total", "Effectif total", 142, "agents", "138 permanents + 4 contractuels au 30/06/2026."),
            ("recrutements", "Recrutements du mois", 3, "agents", "2 contrôleurs fret, 1 technicien SI."),
            ("formations", "Formations organisées", 2, "sessions", "43 agents formés au total."),
            ("absences_maladie", "Absences maladie", 7, "jours", "Taux d'absentéisme : 0,4 % — dans la norme."),
            ("promotions_en_cours", "Dossiers promotion", 2, "dossiers", "Examen en juillet par la DG."),
        ],
        "document": {
            "titre": "Note de service n°12/DRH/2026 — Grille évaluation 2026",
            "type_document": "note",
            "description": "Diffusion de la grille d'évaluation annuelle et calendrier de saisie.",
            "mots_cles": "RH, évaluation, grille, performance, agents, 2026",
            "contenu_fichier": "NOTE DE SERVICE DRH — Grille d'évaluation annuelle 2026\nDate limite saisie : 15/07/2026\n",
        },
        "activites": [
            {
                "titre": "Campagne évaluations annuelles 2026",
                "description": "Déploiement grille, formation managers, consolidation notes avant validation DG.",
                "priorite": "haute",
                "statut": "en_cours",
                "date_debut": "2026-06-05",
                "date_fin_prevue": "2026-07-31",
            },
            {
                "titre": "Onboarding nouveaux agents — session juillet",
                "description": "Intégration des 3 agents recrutés en juin : parcours 5 jours, visites directions.",
                "priorite": "normale",
                "statut": "planifie",
                "date_debut": "2026-07-07",
                "date_fin_prevue": "2026-07-11",
            },
        ],
    },
    "DAI": {
        "rapport": {
            "titre": "Rapport mensuel Audit Interne — Juin 2026",
            "resume": (
                "Quatre missions d'audit clôturées dont audit trésorerie DFIN. "
                "Douze recommandations émises, 8 en cours de mise en œuvre. "
                "Taux de conformité procédures achats : 87 %."
            ),
            "contenu": (
                "1. MISSIONS RÉALISÉES\n"
                "- Audit trésorerie et rapprochements bancaires (DFIN) — rapport provisoire remis le 20 juin.\n"
                "- Audit gestion stocks DSG — 3 écarts mineurs identifiés.\n"
                "- Revue conformité dossiers DFAC — échantillon 30 dossiers, 2 anomalies.\n"
                "- Contrôle habilitations SI (DANTIC) — conforme.\n\n"
                "2. RECOMMANDATIONS\n"
                "12 recommandations dont 4 critiques (DFIN : séparation des tâches caisse). "
                "Plan d'action conjoint DFIN-DAI validé le 25 juin.\n\n"
                "3. SUIVI PLANS D'ACTION 2025\n"
                "Taux de clôture : 78 % (objectif 80 % fin 2026)."
            ),
        },
        "rapport_brouillon": {
            "titre": "Rapport audit DPM — Mai 2026 (brouillon)",
            "resume": "Mission plateformes Matadi — rapport en rédaction.",
            "contenu": "Visites terrain à intégrer.",
        },
        "compte_rendu": {
            "titre": "Revue des risques — 18 juin 2026",
            "participants": "Directeur DAI, Sous-directeur, DOCG, DFIN, DG (observateur)",
            "ordre_du_jour": "Cartographie risques T2, suivi recommandations critiques, planning audits S2",
            "decisions": "Prioriser audit corridors fret (DFMM) en août. Renforcer contrôle habilitations ERP.",
            "resume": "Revue des risques : 2 risques élevés identifiés (trésorerie, SI). Plans d'action assignés.",
        },
        "statistiques": [
            ("audits_realises", "Audits réalisés", 4, "missions", "DFIN, DSG, DFAC, DANTIC."),
            ("recommandations", "Recommandations émises", 12, "points", "4 critiques, 5 majeures, 3 mineures."),
            ("taux_conformite", "Taux conformité achats", 87, "%", "Échantillon 45 dossiers DSG."),
            ("plans_action_clotures", "Plans d'action clôturés", 78, "%", "Sur 41 actions 2025."),
        ],
        "document": {
            "titre": "Rapport provisoire — Audit trésorerie DFIN",
            "type_document": "rapport",
            "description": "Constats et recommandations audit trésorerie juin 2026.",
            "mots_cles": "audit, trésorerie, DFIN, recommandations, conformité",
            "contenu_fichier": "RAPPORT PROVISOIRE AUDIT TRÉSORERIE DFIN — Juin 2026\n12 recommandations\n",
        },
        "activites": [
            {
                "titre": "Audit corridors fret multimodal",
                "description": "Mission terrain DFMM : contrôle procédures, pesage, documentation corridor Matadi-Kinshasa.",
                "priorite": "haute",
                "statut": "planifie",
                "date_debut": "2026-08-01",
                "date_fin_prevue": "2026-08-22",
            },
        ],
    },
    "DSG": {
        "rapport": {
            "titre": "Rapport mensuel Services Généraux — Juin 2026",
            "resume": (
                "Parc automobile : 18 véhicules opérationnels, 2 en maintenance. "
                "7 tickets maintenance traités. Livraison fournitures bureaux T2 effectuée. "
                "Traitement demande matériel informatique DANTIC en cours."
            ),
            "contenu": (
                "1. PARC AUTOMOBILE\n"
                "18 véhicules en service, 2 en réparation (Toyota Hilux DG, Mitsubishi DFMM). "
                "Consommation carburant juin : 4 200 litres.\n\n"
                "2. MAINTENANCE BÂTIMENTS\n"
                "7 tickets : climatisation étage 3, plomberie DFAC, électricité salle serveurs DANTIC.\n\n"
                "3. APPROVISIONNEMENTS\n"
                "Livraison papeterie et consommables — budget 8 200 USD engagé.\n\n"
                "4. DEMANDE MATÉRIEL DANTIC\n"
                "Dossier n°DSG-2026-047 : 25 postes informatiques pour agents DANTIC/DFIN — "
                "en analyse technique, réponse prévue 5 juillet."
            ),
        },
        "rapport_brouillon": {
            "titre": "Rapport parc auto — Mai 2026 (brouillon)",
            "resume": "Consolidation kilométrage mai.",
            "contenu": "Données carburant à valider.",
        },
        "compte_rendu": {
            "titre": "Comité logistique — 20 juin 2026",
            "participants": "Directeur DSG, Sous-directeur, responsables maintenance et parc auto",
            "ordre_du_jour": "Parc auto, demande DANTIC, budget S2, sécurité bâtiment",
            "decisions": "Valider appel d'offres fournisseur informatique pour dossier DANTIC. Révision contrat maintenance ascenseurs.",
            "resume": "Comité logistique : priorité dossier informatique DANTIC, parc auto stabilisé.",
        },
        "statistiques": [
            ("vehicules_parc", "Véhicules en service", 18, "unités", "2 en maintenance programmée."),
            ("tickets_maintenance", "Tickets maintenance", 7, "dossiers", "Délai moyen résolution : 3 jours."),
            ("carburant_mois", "Carburant consommé", 4200, "litres", "Juin 2026 — dans l'enveloppe budgétaire."),
            ("demandes_materiel", "Demandes matériel en cours", 3, "dossiers", "Dont dossier DANTIC 25 postes."),
        ],
        "document": {
            "titre": "Dossier DSG-2026-047 — Acquisition 25 postes informatiques",
            "type_document": "procedure",
            "description": "Spécifications techniques et cahier des charges pour postes agents DANTIC/DFIN.",
            "mots_cles": "informatique, postes, DANTIC, DFIN, acquisition, matériel",
            "contenu_fichier": "DOSSIER ACQUISITION 25 POSTES\nConfig : Intel i5-13e, 16 Go RAM, 512 Go SSD, Windows 11 Pro\n",
        },
        "activites": [
            {
                "titre": "Traitement dossier matériel DANTIC (25 postes)",
                "description": "Analyse specs, consultation fournisseurs, validation budget, livraison prévue août.",
                "priorite": "haute",
                "statut": "en_cours",
                "date_debut": "2026-06-10",
                "date_fin_prevue": "2026-08-15",
            },
        ],
    },
    "DFIN": {
        "rapport": {
            "titre": "Rapport mensuel Finances — Juin 2026",
            "resume": (
                "Budget 2026 exécuté à 68,5 %. Dépenses juin : 125 000 USD. "
                "Projet application gestion financière OGEFREM-FIN (pilote DANTIC) : "
                "45 % d'avancement. Plan d'action audit trésorerie en cours."
            ),
            "contenu": (
                "1. EXÉCUTION BUDGÉTAIRE\n"
                "Budget annuel : 1 850 000 USD. Engagé à fin juin : 1 267 250 USD (68,5 %).\n"
                "Principaux postes : masse salariale 42 %, investissements SI 12 %, opérations fret 28 %.\n\n"
                "2. TRÉSORERIE\n"
                "Solde caisse et banques au 30/06 : 312 400 USD. "
                "Rapprochements bancaires à jour sauf 1 écart de 450 USD (régularisation juillet).\n\n"
                "3. PROJET OGEFREM-FIN (avec DANTIC)\n"
                "Application de gestion financière intégrée. Budget projet : 185 000 USD. "
                "Phase actuelle : module trésorerie. Livraison cible : décembre 2026.\n\n"
                "4. SUIVI AUDIT DAI\n"
                "12 recommandations — plan d'action validé, délai mise en conformité : 90 jours."
            ),
        },
        "rapport_brouillon": {
            "titre": "Prévisions trésorerie T3 — brouillon",
            "resume": "Scénarios flux de trésorerie juillet-septembre.",
            "contenu": "Hypothèses recettes fret à affiner.",
        },
        "compte_rendu": {
            "titre": "Comité budgétaire — 22 juin 2026",
            "participants": "Directeur DFIN, Sous-directeur, DOCG, DANTIC (projet FIN), DG",
            "ordre_du_jour": "Exécution budget S1, financement OGEFREM-FIN, recommandations audit",
            "decisions": "Déblocage 35 000 USD tranche 2 projet FIN. Gel 2 postes vacants non critiques.",
            "resume": "Comité budgétaire : exécution conforme, financement SI financier maintenu.",
        },
        "statistiques": [
            ("budget_execute", "Budget exécuté", 68.5, "%", "Sur enveloppe annuelle 1 850 000 USD."),
            ("depenses_mois", "Dépenses du mois", 125000, "USD", "Juin 2026 — légèrement sous prévision."),
            ("tresorerie_disponible", "Trésorerie disponible", 312400, "USD", "Au 30/06/2026."),
            ("budget_projet_fin", "Budget projet OGEFREM-FIN", 185000, "USD", "45 % consommé — aligné planning."),
        ],
        "document": {
            "titre": "Note budgétaire — Financement tranche 2 OGEFREM-FIN",
            "type_document": "decision",
            "description": "Décision déblocage 35 000 USD pour développement module trésorerie.",
            "mots_cles": "budget, OGEFREM-FIN, trésorerie, DANTIC, investissement",
            "contenu_fichier": "NOTE BUDGÉTAIRE DFIN — Tranche 2 projet OGEFREM-FIN : 35 000 USD\n",
        },
        "activites": [
            {
                "titre": "Mise en œuvre plan d'action audit trésorerie",
                "description": "Séparation tâches caisse, double validation virements > 5 000 USD, revue habilitations.",
                "priorite": "urgente",
                "statut": "en_cours",
                "date_debut": "2026-06-25",
                "date_fin_prevue": "2026-09-25",
            },
            {
                "titre": "Recette module trésorerie OGEFREM-FIN",
                "description": "Tests UAT avec équipe DFIN et DANTIC avant mise en production pilote.",
                "priorite": "haute",
                "statut": "planifie",
                "date_debut": "2026-09-01",
                "date_fin_prevue": "2026-10-15",
            },
        ],
    },
    "DTFM": {
        "rapport": {
            "titre": "Rapport mensuel Taux de Fret — Juin 2026",
            "resume": (
                "Cinq grilles tarifaires révisées (corridor Matadi, Lubumbashi, Kasumbalesa). "
                "Huit corridors actifs. Indice fret RDC +2,3 % sur 12 mois. "
                "Consultation opérateurs clôturée le 28 juin."
            ),
            "contenu": (
                "1. RÉVISIONS TARIFAIRES\n"
                "5 grilles mises à jour : fret routier Matadi-Kinshasa (+1,8 %), "
                "fret ferroviaire corridor sud, tarifs plateformes DPM.\n\n"
                "2. CORRIDORS\n"
                "8 corridors actifs. Volume global suivi : coordination DFMM.\n\n"
                "3. CONSULTATION SECTORIELLE\n"
                "15 opérateurs consultés. Observations intégrées avant publication officielle juillet."
            ),
        },
        "rapport_brouillon": {
            "titre": "Projection indices T3 — brouillon",
            "resume": "Simulation hausse carburant impact tarifs.",
            "contenu": "Modèle économétrique en cours.",
        },
        "compte_rendu": {
            "titre": "Atelier tarification multimodale — 16 juin 2026",
            "participants": "DTFM, DFMM, DPM, DEP, 6 opérateurs privés",
            "ordre_du_jour": "Révision grilles S2, harmonisation tarifs plateformes",
            "decisions": "Publication nouvelles grilles au 1er juillet. Communication chargeurs via DFAC.",
            "resume": "Atelier constructif — consensus sur révisions modérées corridor Matadi.",
        },
        "statistiques": [
            ("tarifs_revises", "Grilles tarifaires révisées", 5, "grilles", "Entrée en vigueur 01/07/2026."),
            ("corridors_actifs", "Corridors actifs", 8, "corridors", "Couverture nationale principale."),
            ("indice_fret_annuel", "Indice fret 12 mois", 2.3, "%", "Hausse modérée — stabilité relative."),
            ("operateurs_consultes", "Opérateurs consultés", 15, "opérateurs", "Atelier 16 juin."),
        ],
        "document": {
            "titre": "Grille tarifaire corridor Matadi-Kinshasa — Juillet 2026",
            "type_document": "procedure",
            "description": "Nouvelle grille fret routier corridor ouest — entrée en vigueur 01/07.",
            "mots_cles": "tarifs, fret, Matadi, corridor, multimodal",
            "contenu_fichier": "GRILLE TARIFAIRE MATADI-KINSHASA — Révision +1,8 %\n",
        },
        "activites": [
            {
                "titre": "Publication grilles tarifaires S2",
                "description": "Validation DG, diffusion DFAC et opérateurs, mise à jour portail.",
                "priorite": "haute",
                "statut": "en_cours",
                "date_debut": "2026-06-20",
                "date_fin_prevue": "2026-07-05",
            },
        ],
    },
    "DFMM": {
        "rapport": {
            "titre": "Rapport mensuel Fret Multimodal — Juin 2026",
            "resume": (
                "Volume fret juin : 24 500 tonnes (+3,2 % vs mai). "
                "Deux incidents mineurs corridor Matadi (retards < 4 h). "
                "Coordination renforcée avec DPM sur plateforme Matadi."
            ),
            "contenu": (
                "1. VOLUMES\n"
                "24 500 tonnes traitées en juin. Répartition : routier 62 %, ferroviaire 28 %, fluvial 10 %.\n\n"
                "2. INCIDENTS\n"
                "- 08/06 : panne pesage Matadi — résolu en 3 h.\n"
                "- 19/06 : blocage administratif Kasumbalesa — résolu en 4 h.\n\n"
                "3. OPÉRATEURS\n"
                "47 opérateurs actifs. 3 nouveaux enregistrements validés par DFAC.\n\n"
                "4. PERSPECTIVES\n"
                "Pic saisonnier attendu juillet-août (+8 % volume estimé)."
            ),
        },
        "rapport_brouillon": {
            "titre": "Rapport incidents Q2 — brouillon",
            "resume": "Synthèse incidents avril-juin.",
            "contenu": "Classification gravité à finaliser.",
        },
        "compte_rendu": {
            "titre": "Cellule crise corridor Matadi — 19 juin 2026",
            "participants": "DFMM, DPM, DFAC, DSG, représentant provincial",
            "ordre_du_jour": "Incident blocage 19/06, mesures préventives, renfort pesage",
            "decisions": "Renfort 2 agents DFAC week-end. Maintenance préventive pont bascule planifiée.",
            "resume": "Cellule crise : incident résolu, mesures préventives adoptées.",
        },
        "statistiques": [
            ("volume_fret", "Volume de fret", 24500, "tonnes", "Juin 2026 — +3,2 % vs mai."),
            ("incidents", "Incidents signalés", 2, "cas", "Gravité mineure — résolus < 4 h."),
            ("operateurs_actifs", "Opérateurs actifs", 47, "opérateurs", "3 nouveaux en juin."),
            ("taux_transit_matadi", "Taux transit Matadi", 94, "%", "Dans les délais contractuels."),
        ],
        "document": {
            "titre": "Procédure gestion incidents corridor",
            "type_document": "procedure",
            "description": "Procédure mise à jour suite cellule crise 19 juin.",
            "mots_cles": "incidents, corridor, Matadi, fret, procédure",
            "contenu_fichier": "PROCÉDURE GESTION INCIDENTS CORRIDOR — Version 2.1\n",
        },
        "activites": [
            {
                "titre": "Renfort opérationnel plateforme Matadi",
                "description": "Déploiement agents DFAC week-end, coordination DPM maintenance pont bascule.",
                "priorite": "haute",
                "statut": "en_cours",
                "date_debut": "2026-06-22",
                "date_fin_prevue": "2026-08-31",
            },
        ],
    },
    "DANTIC": {
        "rapport": {
            "titre": "Rapport mensuel SI — Juin 2026 : projet OGEFREM-FIN et équipements",
            "resume": (
                "Projet application gestion financière OGEFREM-FIN : 45 % d'avancement, "
                "livraison prévue décembre 2026, budget 185 000 USD. "
                "Demande de 25 postes informatiques soumise à DSG (i5, 16 Go, 512 Go SSD). "
                "Un incident réseau résolu en 2 h. Intégration API robot BERNICE en préparation."
            ),
            "contenu": (
                "1. PROJET OGEFREM-FIN — APPLICATION DE GESTION FINANCIÈRE\n"
                "Objectif : remplacer outils comptables dispersés par une application intégrée.\n"
                "Maître d'ouvrage : DFIN | Maître d'œuvre : DANTIC\n"
                "Date début : mars 2026 | Date fin prévue : décembre 2026\n"
                "Budget total : 185 000 USD (68 250 USD engagés à fin juin)\n"
                "Avancement global : 45 %\n\n"
                "FONCTIONNALITÉS PRÉVUES :\n"
                "- Comptabilité générale et auxiliaire\n"
                "- Gestion trésorerie et rapprochements bancaires\n"
                "- Immobilisations et amortissements\n"
                "- Reporting financier DG/DGA (tableaux de bord)\n"
                "- Interface avec ERP métier fret (phase 2 — 2027)\n\n"
                "PHASE EN COURS (juin 2026) :\n"
                "Développement module trésorerie — sprint 3/6. "
                "Tests unitaires : 89 % couverture. Recette DFIN prévue septembre.\n\n"
                "2. DEMANDE MATÉRIEL INFORMATIQUE — DOSSIER DSG-2026-047\n"
                "Soumise à DSG le 10 juin 2026 pour équipement agents DANTIC et DFIN.\n"
                "Quantité : 25 postes de travail\n"
                "Configuration demandée :\n"
                "  - Processeur : Intel Core i5-13e génération ou équivalent\n"
                "  - Mémoire : 16 Go RAM DDR4\n"
                "  - Stockage : 512 Go SSD NVMe\n"
                "  - OS : Windows 11 Pro 64 bits\n"
                "  - Écran : 24 pouces Full HD\n"
                "  - Garantie : 3 ans on-site\n"
                "Budget estimé : 62 500 USD | Livraison souhaitée : août 2026\n\n"
                "3. INFRASTRUCTURE ET RÉSEAU\n"
                "Disponibilité réseau siège : 99,2 %. Incident switch étage 2 le 14/06 — résolu en 2 h.\n"
                "Sauvegardes quotidiennes : OK. Test restauration mensuel : réussi le 25/06.\n\n"
                "4. PROJET BERNICE (ROBOT ASSISTANT)\n"
                "API REST ERP opérationnelle. Endpoints robot /api/v1/robot/ documentés. "
                "Tests d'intégration Raspberry Pi prévus en septembre.\n\n"
                "5. AUTRES PROJETS SI\n"
                "- Portail intranet OGEFREM : 70 % (livraison août)\n"
                "- Migration messagerie : planifiée Q4 2026"
            ),
        },
        "rapport_brouillon": {
            "titre": "Rapport architecture SI 2027 — brouillon",
            "resume": "Schéma directeur SI — phase consultation.",
            "contenu": "Ateliers directions prévus juillet.",
        },
        "compte_rendu": {
            "titre": "Comité de pilotage OGEFREM-FIN — 24 juin 2026",
            "participants": "Directeur DANTIC, Sous-directeur, Directeur DFIN, chef projet, prestataire SI",
            "ordre_du_jour": (
                "1. Avancement module trésorerie\n"
                "2. Planning recette DFIN\n"
                "3. Demande matériel 25 postes\n"
                "4. Préparation API BERNICE"
            ),
            "decisions": (
                "Valider livrable sprint 3. Débloquer tranche budgétaire 35 000 USD (DFIN). "
                "Prioriser livraison postes avant recette FIN. Point API BERNICE le 15 juillet."
            ),
            "resume": "COPIL FIN : projet dans les temps, matériel et budget validés, API robot en préparation.",
        },
        "statistiques": [
            ("projets_si", "Projets SI en cours", 3, "projets", "OGEFREM-FIN, intranet, migration messagerie."),
            ("avancement_fin", "Avancement OGEFREM-FIN", 45, "%", "Module trésorerie en développement."),
            ("budget_fin", "Budget projet OGEFREM-FIN", 185000, "USD", "68 250 USD engagés fin juin."),
            ("postes_demandes", "Postes informatiques demandés", 25, "unités", "Dossier DSG-2026-047 — config i5/16Go/512Go."),
            ("incidents_reseau", "Incidents réseau", 1, "incidents", "Résolu en 2 h — 14/06."),
            ("disponibilite_reseau", "Disponibilité réseau", 99.2, "%", "Siège OGEFREM — juin 2026."),
        ],
        "document": {
            "titre": "Cahier des charges OGEFREM-FIN v1.2",
            "type_document": "contrat",
            "description": "Spécifications fonctionnelles application gestion financière intégrée.",
            "mots_cles": "OGEFREM-FIN, gestion financière, trésorerie, comptabilité, DANTIC, DFIN",
            "contenu_fichier": (
                "CAHIER DES CHARGES OGEFREM-FIN v1.2\n"
                "Modules : comptabilité, trésorerie, immobilisations, reporting DG\n"
                "Budget : 185 000 USD | Livraison : décembre 2026\n"
            ),
        },
        "activites": [
            {
                "titre": "Développement module trésorerie OGEFREM-FIN",
                "description": "Sprint 3/6 : virements, rapprochements, tableaux de bord trésorerie. Équipe 4 développeurs.",
                "priorite": "urgente",
                "statut": "en_cours",
                "date_debut": "2026-04-01",
                "date_fin_prevue": "2026-08-31",
            },
            {
                "titre": "Suivi acquisition 25 postes informatiques",
                "description": "Coordination DSG : specs validées, consultation fournisseurs, réception août.",
                "priorite": "haute",
                "statut": "en_cours",
                "date_debut": "2026-06-10",
                "date_fin_prevue": "2026-08-15",
            },
            {
                "titre": "Intégration API robot BERNICE",
                "description": "Tests endpoints /api/v1/robot/ depuis Raspberry Pi, documentation function calling OpenAI.",
                "priorite": "haute",
                "statut": "en_cours",
                "date_debut": "2026-06-01",
                "date_fin_prevue": "2026-09-30",
            },
        ],
    },
    "DPM": {
        "rapport": {
            "titre": "Rapport mensuel Plateformes Multimodales — Juin 2026",
            "resume": (
                "Six plateformes actives. Deux chantiers en cours (Matadi, Lubumbashi). "
                "Capacité globale utilisée à 76 %. Coordination DFMM renforcée sur Matadi."
            ),
            "contenu": (
                "1. PLATEFORMES\n"
                "6 sites actifs : Matadi, Kinshasa, Lubumbashi, Kasumbalesa, Boma, Kolwezi.\n"
                "Taux d'occupation moyen : 76 %.\n\n"
                "2. TRAVAUX\n"
                "- Matadi : extension zone pesage (avancement 60 %).\n"
                "- Lubumbashi : réfection voirie interne (avancement 35 %).\n\n"
                "3. SÉCURITÉ\n"
                "Audit sécurité Matadi planifié août (DAI)."
            ),
        },
        "rapport_brouillon": {
            "titre": "Plan maintenance Q3 plateformes — brouillon",
            "resume": "Planning maintenance préventive.",
            "contenu": "Budget à valider DFIN.",
        },
        "compte_rendu": {
            "titre": "Coordination terrain Matadi — 21 juin 2026",
            "participants": "DPM, DFMM, DFAC, entreprise travaux",
            "ordre_du_jour": "Avancement extension pesage, incident 19/06, planning juillet",
            "decisions": "Accélérer phase 2 travaux. Renfort sécurité nocturne.",
            "resume": "Coordination Matadi : travaux dans les temps, mesures post-incident validées.",
        },
        "statistiques": [
            ("plateformes_actives", "Plateformes actives", 6, "sites", "Couverture 6 hubs logistiques."),
            ("travaux_en_cours", "Chantiers en cours", 2, "chantiers", "Matadi et Lubumbashi."),
            ("taux_occupation", "Taux d'occupation moyen", 76, "%", "Juin 2026."),
            ("capacite_tonnes_jour", "Capacité globale", 3200, "tonnes/jour", "Tous sites confondus."),
        ],
        "document": {
            "titre": "Plan d'extension zone pesage Matadi",
            "type_document": "procedure",
            "description": "Planning travaux extension — livraison août 2026.",
            "mots_cles": "Matadi, plateforme, pesage, travaux, extension",
            "contenu_fichier": "PLAN EXTENSION PESAGE MATADI — Avancement 60 %\n",
        },
        "activites": [
            {
                "titre": "Extension zone pesage Matadi",
                "description": "Phase 2 génie civil et installation équipements pesage.",
                "priorite": "haute",
                "statut": "en_cours",
                "date_debut": "2026-03-15",
                "date_fin_prevue": "2026-08-30",
            },
        ],
    },
    "DOCG": {
        "rapport": {
            "titre": "Rapport mensuel Organisation & Contrôle de Gestion — Juin 2026",
            "resume": (
                "24 KPI suivis dont 21 dans les cibles. "
                "Quatre procédures mises à jour. Tableau de bord DG actualisé. "
                "Accompagnement déploiement indicateurs projet OGEFREM-FIN."
            ),
            "contenu": (
                "1. INDICATEURS\n"
                "24 KPI institutionnels suivis. 3 écarts : délai DFAC (+0,8 j), incidents DFMM, budget formation DRH.\n\n"
                "2. PROCÉDURES\n"
                "4 procédures révisées : achats, voyages, archives, gestion incidents.\n\n"
                "3. TABLEAU DE BORD DG\n"
                "Version juin publiée le 28/06. Intégration données FIN en cours."
            ),
        },
        "rapport_brouillon": {
            "titre": "Rapport annuel performance 2025 — brouillon",
            "resume": "Synthèse annuelle à présenter au CA.",
            "contenu": "Chapitre fret à compléter avec DEP.",
        },
        "compte_rendu": {
            "titre": "Revue KPI institutionnels — 17 juin 2026",
            "participants": "DOCG, toutes directions (points focaux), DG",
            "ordre_du_jour": "Écarts KPI, actions correctives, alignement OGEFREM-FIN",
            "decisions": "Plan action DFAC délais. Nouveau KPI disponibilité SI (DANTIC).",
            "resume": "Revue KPI : performance globale satisfaisante, 3 écarts avec plans d'action.",
        },
        "statistiques": [
            ("kpi_suivis", "KPI suivis", 24, "indicateurs", "21 dans les cibles."),
            ("procedures_maj", "Procédures mises à jour", 4, "documents", "Achats, voyages, archives, incidents."),
            ("kpi_conformes", "KPI conformes", 87.5, "%", "21/24 dans les cibles."),
        ],
        "document": {
            "titre": "Tableau de bord DG — Juin 2026",
            "type_document": "rapport",
            "description": "Synthèse indicateurs pour direction générale.",
            "mots_cles": "KPI, tableau de bord, DG, performance, indicateurs",
            "contenu_fichier": "TABLEAU DE BORD DG JUIN 2026 — 24 indicateurs\n",
        },
        "activites": [
            {
                "titre": "Déploiement KPI module FIN",
                "description": "Définition indicateurs financiers pour OGEFREM-FIN avec DFIN et DANTIC.",
                "priorite": "normale",
                "statut": "en_cours",
                "date_debut": "2026-06-01",
                "date_fin_prevue": "2026-09-15",
            },
        ],
    },
    "DEP": {
        "rapport": {
            "titre": "Rapport mensuel Études & Perspectives — Juin 2026",
            "resume": (
                "Deux études lancées : fret ferroviaire corridor sud, impact ZLECAf. "
                "Projection volume fret 2027 : +6,5 %. Note stratégique corridors présentée à la DG."
            ),
            "contenu": (
                "1. ÉTUDES EN COURS\n"
                "- Fret ferroviaire corridor sud : phase collecte données (60 %).\n"
                "- Impact ZLECAf sur flux régionaux : revue documentaire terminée.\n\n"
                "2. PROJECTIONS\n"
                "Volume fret 2027 estimé : +6,5 % vs 2026. Scénario prudent : +4 %.\n\n"
                "3. LIVRABLES\n"
                "Note stratégique corridors remise le 26 juin."
            ),
        },
        "rapport_brouillon": {
            "titre": "Étude comparative ports régionaux — brouillon",
            "resume": "Benchmark Matadi/Dar/Durban.",
            "contenu": "Données Douanes à intégrer.",
        },
        "compte_rendu": {
            "titre": "Séminaire prospective fret 2030 — 11 juin 2026",
            "participants": "DEP, DTFM, DFMM, DPM, universités partenaires",
            "ordre_du_jour": "Scénarios fret 2030, infrastructures, digitalisation",
            "decisions": "Publier synthèse septembre. Atelier sectoriel octobre.",
            "resume": "Séminaire riche — consensus sur digitalisation et corridors intégrés.",
        },
        "statistiques": [
            ("etudes_lancees", "Études en cours", 2, "études", "Ferroviaire sud et ZLECAf."),
            ("projections", "Projections actualisées", 1, "rapport", "Volume fret 2027 : +6,5 %."),
            ("partenaires_academiques", "Partenaires académiques", 3, "institutions", "UNIKIN, ULPGL, partenaire régional."),
        ],
        "document": {
            "titre": "Note stratégique corridors fret 2026-2030",
            "type_document": "rapport",
            "description": "Analyse stratégique corridors et recommandations DG.",
            "mots_cles": "corridors, fret, stratégie, prospective, 2030",
            "contenu_fichier": "NOTE STRATÉGIQUE CORRIDORS 2026-2030\n",
        },
        "activites": [
            {
                "titre": "Étude fret ferroviaire corridor sud",
                "description": "Collecte données SNCC, opérateurs, modélisation volumes.",
                "priorite": "normale",
                "statut": "en_cours",
                "date_debut": "2026-05-01",
                "date_fin_prevue": "2026-09-30",
            },
        ],
    },
    "DFAC": {
        "rapport": {
            "titre": "Rapport mensuel Facilitations Chargeurs — Juin 2026",
            "resume": (
                "89 dossiers traités en juin. Délai moyen 4,2 jours (cible 5 j). "
                "Trois nouveaux opérateurs enregistrés. Renfort week-end Matadi avec DFMM."
            ),
            "contenu": (
                "1. ACTIVITÉ\n"
                "89 dossiers chargeurs traités. Types : enregistrement, facilitation, réclamations.\n\n"
                "2. DÉLAIS\n"
                "Délai moyen 4,2 jours — amélioration de 0,5 j vs mai.\n\n"
                "3. MATADI\n"
                "Renfort 2 agents week-end suite cellule crise 19/06.\n\n"
                "4. SATISFACTION\n"
                "Enquête chargeurs : 82 % satisfaits."
            ),
        },
        "rapport_brouillon": {
            "titre": "Rapport satisfaction chargeurs Q2 — brouillon",
            "resume": "Analyse enquête 150 répondants.",
            "contenu": "Synthèse qualitative en cours.",
        },
        "compte_rendu": {
            "titre": "Réunion chargeurs corridor ouest — 13 juin 2026",
            "participants": "DFAC, DFMM, 12 représentants chargeurs",
            "ordre_du_jour": "Délais traitement, nouvelles grilles DTFM, incident Matadi",
            "decisions": "Guichet unique pilote Matadi dès juillet. Hotline réclamations étendue.",
            "resume": "Réunion constructive — engagement sur délais et communication grilles tarifaires.",
        },
        "statistiques": [
            ("dossiers_traites", "Dossiers traités", 89, "dossiers", "Juin 2026."),
            ("delai_moyen", "Délai moyen traitement", 4.2, "jours", "Cible DOCG : 5 jours."),
            ("nouveaux_operateurs", "Nouveaux opérateurs", 3, "opérateurs", "Enregistrements validés."),
            ("satisfaction_chargeurs", "Satisfaction chargeurs", 82, "%", "Enquête juin — 150 répondants."),
        ],
        "document": {
            "titre": "Procédure guichet unique Matadi — pilote",
            "type_document": "procedure",
            "description": "Procédure pilote guichet unique facilitation chargeurs Matadi.",
            "mots_cles": "chargeurs, Matadi, guichet unique, facilitation, DFAC",
            "contenu_fichier": "PROCÉDURE GUICHET UNIQUE MATADI — Pilote juillet 2026\n",
        },
        "activites": [
            {
                "titre": "Déploiement guichet unique Matadi",
                "description": "Pilote juillet : regroupement DFAC/DFMM sur site plateforme.",
                "priorite": "haute",
                "statut": "planifie",
                "date_debut": "2026-07-01",
                "date_fin_prevue": "2026-09-30",
            },
        ],
    },
    "DAJ": {
        "rapport": {
            "titre": "Rapport mensuel Affaires Juridiques — Juin 2026",
            "resume": (
                "Trois contentieux actifs (2 fournisseurs, 1 partenaire corridor). "
                "Six avis juridiques émis. Veille : réforme code transports en cours au Parlement."
            ),
            "contenu": (
                "1. CONTENTIEUX\n"
                "- C-2024-07 : litige fournisseur DSG — phase médiation.\n"
                "- C-2025-02 : contrat prestataire SI — négociation amiable.\n"
                "- C-2025-11 : partenaire corridor — audience prévue septembre.\n\n"
                "2. AVIS JURIDIQUES\n"
                "6 avis : 2 contrats, 2 conventions, 1 RH, 1 conformité OGEFREM-FIN.\n\n"
                "3. VEILLE\n"
                "Projet loi transports : analyse impact OGEFREM en cours."
            ),
        },
        "rapport_brouillon": {
            "titre": "Analyse contrat prestataire OGEFREM-FIN — brouillon",
            "resume": "Revue clauses SLA et propriété intellectuelle.",
            "contenu": "Commentaires DANTIC à intégrer.",
        },
        "compte_rendu": {
            "titre": "Comité juridique — 9 juin 2026",
            "participants": "DAJ, DG, DFIN, DANTIC (contrat FIN)",
            "ordre_du_jour": "Contentieux actifs, contrat OGEFREM-FIN, veille législative",
            "decisions": "Valider stratégie médiation C-2024-07. Revoir clause PI contrat FIN.",
            "resume": "Comité juridique : contentieux sous contrôle, contrat FIN à ajuster.",
        },
        "statistiques": [
            ("contentieux_actifs", "Contentieux actifs", 3, "dossiers", "1 en médiation, 1 négociation, 1 audience."),
            ("avis_emis", "Avis juridiques émis", 6, "avis", "Dont 1 sur projet OGEFREM-FIN."),
            ("contrats_revus", "Contrats revus", 4, "contrats", "Juin 2026."),
        ],
        "document": {
            "titre": "Avis juridique n°18/DAJ/2026 — Contrat OGEFREM-FIN",
            "type_document": "note",
            "description": "Avis sur clauses contractuelles prestataire application financière.",
            "mots_cles": "juridique, contrat, OGEFREM-FIN, prestataire, PI",
            "contenu_fichier": "AVIS JURIDIQUE — Contrat OGEFREM-FIN — Clauses PI et SLA\n",
        },
        "activites": [
            {
                "titre": "Médiation contentieux C-2024-07",
                "description": "Litige fournisseur DSG — séances médiation juillet-août.",
                "priorite": "normale",
                "statut": "en_cours",
                "date_debut": "2026-06-01",
                "date_fin_prevue": "2026-08-31",
            },
        ],
    },
}
