from django.conf import settings
from django.contrib.auth.models import AbstractUser
from django.db import models


class StatutWorkflow(models.TextChoices):
    DRAFT = "draft", "Brouillon"
    SUBMITTED = "submitted", "Soumis"
    VALIDATED = "validated", "Validé"
    ARCHIVED = "archived", "Archivé"


class RoleUtilisateur(models.TextChoices):
    DG = "DG", "Directeur Général"
    DGA = "DGA", "Directeur Général Adjoint"
    DIR = "DIR", "Directeur de direction"
    SOUS_DIR = "SOUS_DIR", "Sous-directeur"
    ADMIN = "ADMIN", "Administrateur technique"


class PrioriteActivite(models.TextChoices):
    BASSE = "basse", "Basse"
    NORMALE = "normale", "Normale"
    HAUTE = "haute", "Haute"
    URGENTE = "urgente", "Urgente"


class StatutActivite(models.TextChoices):
    PLANIFIE = "planifie", "Planifié"
    EN_COURS = "en_cours", "En cours"
    TERMINE = "termine", "Terminé"
    SUSPENDU = "suspendu", "Suspendu"


class TimeStampedModel(models.Model):
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class Direction(TimeStampedModel):
    code = models.CharField(max_length=10, unique=True)
    nom_complet = models.CharField(max_length=255)
    mission = models.TextField(blank=True)
    directeur_nom = models.CharField(max_length=150, blank=True)
    sous_directeur_nom = models.CharField(max_length=150, blank=True)
    email_contact = models.EmailField(blank=True)
    telephone = models.CharField(max_length=30, blank=True)
    is_active = models.BooleanField(default=True)

    class Meta:
        db_table = "directions"
        ordering = ["code"]
        verbose_name = "Direction"
        verbose_name_plural = "Directions"

    def __str__(self):
        return f"{self.code} — {self.nom_complet}"


class User(AbstractUser):
    role = models.CharField(
        max_length=10,
        choices=RoleUtilisateur.choices,
        default=RoleUtilisateur.SOUS_DIR,
    )
    direction = models.ForeignKey(
        Direction,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="utilisateurs",
    )

    class Meta:
        db_table = "users"
        verbose_name = "Utilisateur"
        verbose_name_plural = "Utilisateurs"

    def __str__(self):
        return f"{self.username} ({self.get_role_display()})"

    @property
    def est_direction_generale(self):
        return self.role in (RoleUtilisateur.DG, RoleUtilisateur.DGA)

    @property
    def peut_valider(self):
        return self.role == RoleUtilisateur.DIR

    @property
    def peut_soumettre(self):
        return self.role == RoleUtilisateur.SOUS_DIR


class Rapport(TimeStampedModel):
    direction = models.ForeignKey(
        Direction,
        on_delete=models.CASCADE,
        related_name="rapports",
    )
    titre = models.CharField(max_length=300)
    periode = models.CharField(max_length=20, help_text="Ex. 2026-06 ou T1-2026")
    type_rapport = models.CharField(
        max_length=50,
        blank=True,
        help_text="mensuel, trimestriel, annuel",
    )
    resume = models.TextField(blank=True)
    contenu = models.TextField(blank=True)
    statut = models.CharField(
        max_length=20,
        choices=StatutWorkflow.choices,
        default=StatutWorkflow.DRAFT,
    )
    fichier_pdf = models.FileField(
        upload_to="rapports/%Y/%m/",
        blank=True,
        null=True,
        help_text="PDF, Word ou image (pièce jointe optionnelle)",
    )
    auteur = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        related_name="rapports_rediges",
    )
    validateur = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="rapports_valides",
    )
    date_soumission = models.DateTimeField(null=True, blank=True)
    date_validation = models.DateTimeField(null=True, blank=True)
    is_deleted = models.BooleanField(default=False)

    class Meta:
        db_table = "rapports"
        ordering = ["-created_at"]
        verbose_name = "Rapport"
        verbose_name_plural = "Rapports"

    def __str__(self):
        return f"{self.titre} ({self.periode})"


class CompteRendu(TimeStampedModel):
    direction = models.ForeignKey(
        Direction,
        on_delete=models.CASCADE,
        related_name="comptes_rendus",
    )
    titre = models.CharField(max_length=300)
    date_reunion = models.DateField()
    participants = models.TextField(blank=True)
    ordre_du_jour = models.TextField(blank=True)
    decisions = models.TextField(blank=True)
    resume = models.TextField(blank=True)
    statut = models.CharField(
        max_length=20,
        choices=StatutWorkflow.choices,
        default=StatutWorkflow.DRAFT,
    )
    auteur = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        related_name="comptes_rendus_rediges",
    )
    validateur = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="comptes_rendus_valides",
    )
    date_soumission = models.DateTimeField(null=True, blank=True)
    date_validation = models.DateTimeField(null=True, blank=True)
    is_deleted = models.BooleanField(default=False)

    class Meta:
        db_table = "comptes_rendus"
        ordering = ["-date_reunion"]
        verbose_name = "Compte rendu"
        verbose_name_plural = "Comptes rendus"

    def __str__(self):
        return f"{self.titre} — {self.date_reunion}"


class Statistique(TimeStampedModel):
    direction = models.ForeignKey(
        Direction,
        on_delete=models.CASCADE,
        related_name="statistiques",
    )
    periode = models.CharField(max_length=20)
    indicateur = models.CharField(max_length=150)
    libelle = models.CharField(max_length=255, blank=True)
    valeur = models.DecimalField(max_digits=15, decimal_places=2)
    unite = models.CharField(max_length=30, blank=True, help_text="%, USD, tonnes, agents…")
    commentaire = models.TextField(blank=True)
    piece_jointe = models.FileField(
        upload_to="statistiques/%Y/%m/",
        blank=True,
        null=True,
        help_text="PDF, Word ou image",
    )
    statut = models.CharField(
        max_length=20,
        choices=StatutWorkflow.choices,
        default=StatutWorkflow.DRAFT,
    )
    auteur = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        related_name="statistiques_saisies",
    )
    validateur = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="statistiques_validees",
    )
    date_soumission = models.DateTimeField(null=True, blank=True)
    date_validation = models.DateTimeField(null=True, blank=True)
    is_deleted = models.BooleanField(default=False)

    class Meta:
        db_table = "statistiques"
        ordering = ["-periode", "indicateur"]
        constraints = [
            models.UniqueConstraint(
                fields=["direction", "periode", "indicateur"],
                name="unique_statistique_direction_periode_indicateur",
            ),
        ]
        verbose_name = "Statistique"
        verbose_name_plural = "Statistiques"

    def __str__(self):
        return f"{self.indicateur} = {self.valeur} {self.unite} ({self.periode})"


class Document(TimeStampedModel):
    direction = models.ForeignKey(
        Direction,
        on_delete=models.CASCADE,
        related_name="documents",
    )
    titre = models.CharField(max_length=300)
    type_document = models.CharField(
        max_length=50,
        blank=True,
        help_text="note, decision, procedure, contrat",
    )
    description = models.TextField(blank=True)
    fichier = models.FileField(upload_to="documents/%Y/%m/")
    mots_cles = models.TextField(blank=True, help_text="Mots-clés pour la recherche")
    statut = models.CharField(
        max_length=20,
        choices=StatutWorkflow.choices,
        default=StatutWorkflow.DRAFT,
    )
    auteur = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        related_name="documents_deposes",
    )
    validateur = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="documents_valides",
    )
    date_soumission = models.DateTimeField(null=True, blank=True)
    date_validation = models.DateTimeField(null=True, blank=True)
    is_deleted = models.BooleanField(default=False)

    class Meta:
        db_table = "documents"
        ordering = ["-created_at"]
        verbose_name = "Document"
        verbose_name_plural = "Documents"

    def __str__(self):
        return self.titre


class Activite(TimeStampedModel):
    direction = models.ForeignKey(
        Direction,
        on_delete=models.CASCADE,
        related_name="activites",
    )
    titre = models.CharField(max_length=300)
    description = models.TextField(blank=True)
    date_debut = models.DateField(null=True, blank=True)
    date_fin_prevue = models.DateField(null=True, blank=True)
    date_fin_reelle = models.DateField(null=True, blank=True)
    priorite = models.CharField(
        max_length=20,
        choices=PrioriteActivite.choices,
        default=PrioriteActivite.NORMALE,
    )
    statut = models.CharField(
        max_length=20,
        choices=StatutActivite.choices,
        default=StatutActivite.PLANIFIE,
    )
    responsable = models.CharField(max_length=150, blank=True)
    piece_jointe = models.FileField(
        upload_to="activites/%Y/%m/",
        blank=True,
        null=True,
        help_text="PDF, Word ou image",
    )
    auteur = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        related_name="activites_creees",
    )
    is_deleted = models.BooleanField(default=False)

    class Meta:
        db_table = "activites"
        ordering = ["-date_debut"]
        verbose_name = "Activité"
        verbose_name_plural = "Activités"

    def __str__(self):
        return self.titre


class AuditLog(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="audit_logs",
    )
    action = models.CharField(max_length=50)
    entity_type = models.CharField(max_length=50)
    entity_id = models.PositiveIntegerField()
    details = models.JSONField(default=dict, blank=True)
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    timestamp = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "audit_log"
        ordering = ["-timestamp"]
        verbose_name = "Journal d'audit"
        verbose_name_plural = "Journal d'audit"

    def __str__(self):
        return f"{self.action} — {self.entity_type}#{self.entity_id}"
