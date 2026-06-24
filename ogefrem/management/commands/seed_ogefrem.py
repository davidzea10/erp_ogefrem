"""
Commande de peuplement — 12 directions OGEFREM + utilisateurs + données démo détaillées.
Usage:
    python manage.py seed_ogefrem
    python manage.py seed_ogefrem --reset
"""

from datetime import date, timedelta

from django.contrib.auth import get_user_model
from django.core.files.base import ContentFile
from django.core.management.base import BaseCommand
from django.db import transaction
from django.utils import timezone

from ogefrem.management.commands.seed_data_metier import DONNEES_METIER
from ogefrem.models import (
    Activite,
    AuditLog,
    CompteRendu,
    Direction,
    Document,
    PrioriteActivite,
    Rapport,
    RoleUtilisateur,
    Statistique,
    StatutActivite,
    StatutWorkflow,
)

User = get_user_model()

DEMO_PASSWORD = "Ogefrem2026!"

DIRECTIONS = [
    {
        "code": "DRH",
        "nom_complet": "Direction des Ressources Humaines",
        "mission": "Gestion des effectifs, recrutements, formations et évaluations du personnel.",
        "directeur_nom": "Directeur DRH",
        "sous_directeur_nom": "Sous-directeur DRH",
    },
    {
        "code": "DAI",
        "nom_complet": "Direction de l'Audit Interne",
        "mission": "Missions d'audit, recommandations, plans d'action et conformité interne.",
        "directeur_nom": "Directeur DAI",
        "sous_directeur_nom": "Sous-directeur DAI",
    },
    {
        "code": "DSG",
        "nom_complet": "Direction des Services Généraux",
        "mission": "Logistique, maintenance, parc automobile et fournitures administratives.",
        "directeur_nom": "Directeur DSG",
        "sous_directeur_nom": "Sous-directeur DSG",
    },
    {
        "code": "DFIN",
        "nom_complet": "Direction Financière",
        "mission": "Budget, dépenses, prévisions, trésorerie et états financiers.",
        "directeur_nom": "Directeur DFIN",
        "sous_directeur_nom": "Sous-directeur DFIN",
    },
    {
        "code": "DTFM",
        "nom_complet": "Direction des Taux de Fret Multimodal",
        "mission": "Grilles tarifaires, indices de fret et révisions de taux multimodaux.",
        "directeur_nom": "Directeur DTFM",
        "sous_directeur_nom": "Sous-directeur DTFM",
    },
    {
        "code": "DFMM",
        "nom_complet": "Direction de Fret Multimodal",
        "mission": "Volumes de fret, corridors, opérateurs et incidents de transport.",
        "directeur_nom": "Directeur DFMM",
        "sous_directeur_nom": "Sous-directeur DFMM",
    },
    {
        "code": "DANTIC",
        "nom_complet": "Direction des Applications des Nouvelles Technologies de l'Information et de Communication",
        "mission": "Projets SI, incidents réseau, déploiements et maintenance informatique.",
        "directeur_nom": "Directeur DANTIC",
        "sous_directeur_nom": "Sous-directeur DANTIC",
    },
    {
        "code": "DPM",
        "nom_complet": "Direction des Plateformes Multimodales",
        "mission": "État des plateformes, capacités et travaux d'infrastructure multimodale.",
        "directeur_nom": "Directeur DPM",
        "sous_directeur_nom": "Sous-directeur DPM",
    },
    {
        "code": "DOCG",
        "nom_complet": "Direction de l'Organisation et Contrôle de Gestion",
        "mission": "Indicateurs de performance, tableaux de bord et procédures internes.",
        "directeur_nom": "Directeur DOCG",
        "sous_directeur_nom": "Sous-directeur DOCG",
    },
    {
        "code": "DEP",
        "nom_complet": "Direction des Études et Perspectives",
        "mission": "Études stratégiques, projections et analyses sectorielles du fret.",
        "directeur_nom": "Directeur DEP",
        "sous_directeur_nom": "Sous-directeur DEP",
    },
    {
        "code": "DFAC",
        "nom_complet": "Direction des Facilitations et Assistance aux Chargeurs",
        "mission": "Dossiers chargeurs, facilitations et délais de traitement administratif.",
        "directeur_nom": "Directeur DFAC",
        "sous_directeur_nom": "Sous-directeur DFAC",
    },
    {
        "code": "DAJ",
        "nom_complet": "Direction des Affaires Juridiques",
        "mission": "Contentieux, avis juridiques, contrats et veille réglementaire.",
        "directeur_nom": "Directeur DAJ",
        "sous_directeur_nom": "Sous-directeur DAJ",
    },
]

PRIORITE_MAP = {
    "basse": PrioriteActivite.BASSE,
    "normale": PrioriteActivite.NORMALE,
    "haute": PrioriteActivite.HAUTE,
    "urgente": PrioriteActivite.URGENTE,
}

STATUT_ACTIVITE_MAP = {
    "planifie": StatutActivite.PLANIFIE,
    "en_cours": StatutActivite.EN_COURS,
    "termine": StatutActivite.TERMINE,
    "suspendu": StatutActivite.SUSPENDU,
}


class Command(BaseCommand):
    help = "Insère les 12 directions OGEFREM, les comptes démo et les données métier détaillées."

    def add_arguments(self, parser):
        parser.add_argument(
            "--reset",
            action="store_true",
            help="Supprime les données métier OGEFREM avant de réinsérer (dev uniquement).",
        )

    def handle(self, *args, **options):
        if options["reset"]:
            self._reset_data()

        if Direction.objects.exists():
            self.stdout.write(self.style.WARNING("Des données existent déjà. Utilisez --reset pour réinitialiser."))
            return

        with transaction.atomic():
            directions = self._create_directions()
            users = self._create_users(directions)
            self._create_metier_data(directions, users)
            self._seed_audit_logs(directions, users)

        self.stdout.write(self.style.SUCCESS("Seed terminé avec succès."))
        self.stdout.write(f"  - Directions : {Direction.objects.count()}")
        self.stdout.write(f"  - Utilisateurs métier : {User.objects.filter(is_superuser=False).count()}")
        self.stdout.write(f"  - Rapports : {Rapport.objects.count()}")
        self.stdout.write(f"  - Statistiques : {Statistique.objects.count()}")
        self.stdout.write(f"  - Activités : {Activite.objects.count()}")
        self.stdout.write(f"  - Journal d'audit : {AuditLog.objects.count()}")
        self.stdout.write(self.style.WARNING(f"Mot de passe démo : {DEMO_PASSWORD}"))

    def _reset_data(self):
        self.stdout.write("Réinitialisation des données OGEFREM…")
        AuditLog.objects.all().delete()
        Activite.objects.all().delete()
        Document.objects.all().delete()
        Statistique.objects.all().delete()
        CompteRendu.objects.all().delete()
        Rapport.objects.all().delete()
        User.objects.filter(is_superuser=False).delete()
        Direction.objects.all().delete()
        self.stdout.write(self.style.WARNING("Données supprimées (superuser Django conservé)."))

    def _create_directions(self):
        directions = {}
        for data in DIRECTIONS:
            direction, _ = Direction.objects.get_or_create(
                code=data["code"],
                defaults={
                    "nom_complet": data["nom_complet"],
                    "mission": data["mission"],
                    "directeur_nom": data["directeur_nom"],
                    "sous_directeur_nom": data["sous_directeur_nom"],
                    "email_contact": f"{data['code'].lower()}@ogefrem.cd",
                    "telephone": "+243 000 000 000",
                },
            )
            directions[data["code"]] = direction
        return directions

    def _create_user(self, username, role, direction=None, first_name="", last_name=""):
        user, created = User.objects.get_or_create(
            username=username,
            defaults={
                "role": role,
                "direction": direction,
                "first_name": first_name,
                "last_name": last_name,
                "email": f"{username}@ogefrem.cd",
                "is_staff": role == RoleUtilisateur.ADMIN,
            },
        )
        if created or not user.check_password(DEMO_PASSWORD):
            user.set_password(DEMO_PASSWORD)
            user.role = role
            user.direction = direction
            user.save()
        return user

    def _create_users(self, directions):
        users = {}

        users["dg"] = self._create_user("dg", RoleUtilisateur.DG, first_name="Directeur", last_name="Général")
        users["dga"] = self._create_user("dga", RoleUtilisateur.DGA, first_name="Directeur", last_name="Général Adjoint")
        users["admin_erp"] = self._create_user(
            "admin_erp", RoleUtilisateur.ADMIN, first_name="Admin", last_name="Technique"
        )
        users["bernice_api"] = self._create_user(
            "bernice_api", RoleUtilisateur.ADMIN, first_name="Robot", last_name="BERNICE"
        )

        for code, direction in directions.items():
            code_lower = code.lower()
            users[f"dir_{code_lower}"] = self._create_user(
                f"dir_{code_lower}",
                RoleUtilisateur.DIR,
                direction=direction,
                first_name="Directeur",
                last_name=code,
            )
            users[f"sous_dir_{code_lower}"] = self._create_user(
                f"sous_dir_{code_lower}",
                RoleUtilisateur.SOUS_DIR,
                direction=direction,
                first_name="Sous-directeur",
                last_name=code,
            )

        return users

    def _create_rapport(self, direction, data, statut, auteur, validateur, now, periode="2026-06"):
        kwargs = {
            "direction": direction,
            "titre": data["titre"],
            "periode": periode,
            "type_rapport": data.get("type_rapport", "mensuel"),
            "resume": data["resume"],
            "contenu": data["contenu"],
            "statut": statut,
            "auteur": auteur,
        }
        if statut in (StatutWorkflow.SUBMITTED, StatutWorkflow.VALIDATED):
            kwargs["date_soumission"] = now - timedelta(days=3)
        if statut == StatutWorkflow.VALIDATED:
            kwargs["validateur"] = validateur
            kwargs["date_validation"] = now - timedelta(days=1)
        Rapport.objects.create(**kwargs)

    def _create_metier_data(self, directions, users):
        periode = "2026-06"
        now = timezone.now()

        for code, direction in directions.items():
            metier = DONNEES_METIER[code]
            dir_user = users[f"dir_{code.lower()}"]
            sous_dir_user = users[f"sous_dir_{code.lower()}"]

            self._create_rapport(
                direction,
                metier["rapport"],
                StatutWorkflow.VALIDATED,
                sous_dir_user,
                dir_user,
                now,
                periode,
            )

            brouillon = metier.get("rapport_brouillon")
            if brouillon:
                self._create_rapport(
                    direction,
                    brouillon,
                    StatutWorkflow.DRAFT,
                    sous_dir_user,
                    dir_user,
                    now,
                    periode="2026-05",
                )

            cr = metier["compte_rendu"]
            CompteRendu.objects.create(
                direction=direction,
                titre=cr["titre"],
                date_reunion=date(2026, 6, 15),
                participants=cr["participants"],
                ordre_du_jour=cr["ordre_du_jour"],
                decisions=cr["decisions"],
                resume=cr["resume"],
                statut=StatutWorkflow.VALIDATED,
                auteur=sous_dir_user,
                validateur=dir_user,
                date_soumission=now - timedelta(days=4),
                date_validation=now - timedelta(days=1),
            )

            for indicateur, libelle, valeur, unite, commentaire in metier["statistiques"]:
                Statistique.objects.create(
                    direction=direction,
                    periode=periode,
                    indicateur=indicateur,
                    libelle=libelle,
                    valeur=valeur,
                    unite=unite,
                    commentaire=commentaire,
                    statut=StatutWorkflow.VALIDATED,
                    auteur=sous_dir_user,
                    validateur=dir_user,
                    date_soumission=now - timedelta(days=3),
                    date_validation=now - timedelta(days=1),
                )

            doc_data = metier["document"]
            doc = Document(
                direction=direction,
                titre=doc_data["titre"],
                type_document=doc_data["type_document"],
                description=doc_data["description"],
                mots_cles=doc_data["mots_cles"],
                statut=StatutWorkflow.VALIDATED,
                auteur=sous_dir_user,
                validateur=dir_user,
                date_soumission=now - timedelta(days=2),
                date_validation=now,
            )
            doc.fichier.save(
                f"{code.lower()}_{doc_data['type_document']}_2026-06.txt",
                ContentFile(doc_data.get("contenu_fichier", f"Document OGEFREM — {code}\n").encode("utf-8")),
                save=True,
            )

            for act in metier["activites"]:
                Activite.objects.create(
                    direction=direction,
                    titre=act["titre"],
                    description=act["description"],
                    date_debut=date.fromisoformat(act["date_debut"]),
                    date_fin_prevue=date.fromisoformat(act["date_fin_prevue"]),
                    priorite=PRIORITE_MAP.get(act["priorite"], PrioriteActivite.NORMALE),
                    statut=STATUT_ACTIVITE_MAP.get(act["statut"], StatutActivite.EN_COURS),
                    responsable=direction.directeur_nom,
                    auteur=sous_dir_user,
                )

        # Rapports soumis en attente de validation (workflow)
        Rapport.objects.filter(direction=directions["DSG"], statut=StatutWorkflow.DRAFT).update(
            statut=StatutWorkflow.SUBMITTED,
            date_soumission=now - timedelta(days=1),
            titre="Rapport trimestriel parc auto Q2 — en attente validation",
            resume="Synthèse Q2 parc automobile et maintenance — soumis pour validation directeur.",
        )
        Rapport.objects.filter(direction=directions["DEP"], statut=StatutWorkflow.DRAFT).update(
            statut=StatutWorkflow.SUBMITTED,
            date_soumission=now - timedelta(days=2),
        )

    def _seed_audit_logs(self, directions, users):
        """Entrées de journal démo pour la soutenance."""
        now = timezone.now()
        samples = []

        for code, direction in directions.items():
            dir_user = users.get(f"dir_{code.lower()}")
            sous_user = users.get(f"sous_dir_{code.lower()}")
            if not dir_user or not sous_user:
                continue

            rapport = Rapport.objects.filter(direction=direction, is_deleted=False).first()
            if rapport:
                samples.append(
                    (sous_user, "submit", "rapport", rapport.id, now - timedelta(days=5), {"titre": rapport.titre})
                )
                samples.append(
                    (dir_user, "validate", "rapport", rapport.id, now - timedelta(days=4), {"titre": rapport.titre})
                )

            stat = Statistique.objects.filter(direction=direction, is_deleted=False).first()
            if stat:
                samples.append(
                    (sous_user, "submit", "statistique", stat.id, now - timedelta(days=3), {"indicateur": stat.indicateur})
                )
                samples.append(
                    (dir_user, "validate", "statistique", stat.id, now - timedelta(days=2), {"indicateur": stat.indicateur})
                )

            doc = Document.objects.filter(direction=direction, is_deleted=False).first()
            if doc:
                samples.append(
                    (sous_user, "submit", "document", doc.id, now - timedelta(days=2), {"titre": doc.titre})
                )
                samples.append(
                    (dir_user, "validate", "document", doc.id, now - timedelta(days=1), {"titre": doc.titre})
                )

        for user, action, entity_type, entity_id, ts, details in samples:
            log = AuditLog.objects.create(
                user=user,
                action=action,
                entity_type=entity_type,
                entity_id=entity_id,
                details=details,
                ip_address="127.0.0.1",
            )
            AuditLog.objects.filter(pk=log.pk).update(timestamp=ts)
