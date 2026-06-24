from django.utils import timezone
from rest_framework.exceptions import PermissionDenied, ValidationError

from ogefrem.models import RoleUtilisateur, StatutWorkflow


def _check_direction(instance, user):
    if user and user.is_authenticated and instance.direction_id != user.direction_id:
        raise PermissionDenied("Accès refusé : cette ressource appartient à une autre direction.")


def submit_object(instance, user=None):
    if user and user.is_authenticated:
        if user.role != RoleUtilisateur.SOUS_DIR:
            raise PermissionDenied("Seul le sous-directeur peut soumettre.")
        _check_direction(instance, user)
    if instance.statut != StatutWorkflow.DRAFT:
        raise ValidationError({"statut": "Seuls les brouillons peuvent être soumis."})
    instance.statut = StatutWorkflow.SUBMITTED
    instance.date_soumission = timezone.now()
    if user and user.is_authenticated:
        instance.auteur = instance.auteur or user
    instance.save(update_fields=["statut", "date_soumission", "updated_at", "auteur"])
    return instance


def validate_object(instance, user=None):
    if user and user.is_authenticated:
        if user.role != RoleUtilisateur.DIR:
            raise PermissionDenied("Seul le directeur peut valider.")
        _check_direction(instance, user)
    if instance.statut == StatutWorkflow.SUBMITTED:
        pass
    elif instance.statut == StatutWorkflow.DRAFT:
        if not user or not user.is_authenticated or user.role != RoleUtilisateur.DIR:
            raise ValidationError({"statut": "Seuls les éléments soumis peuvent être validés."})
        if instance.auteur_id and instance.auteur_id != user.id:
            raise ValidationError(
                {
                    "statut": (
                        "Le brouillon du sous-directeur doit d'abord être soumis "
                        "avant validation."
                    )
                }
            )
    else:
        raise ValidationError({"statut": "Seuls les brouillons ou éléments soumis peuvent être validés."})
    instance.statut = StatutWorkflow.VALIDATED
    if user and user.is_authenticated:
        instance.validateur = user
    instance.date_validation = timezone.now()
    instance.save(update_fields=["statut", "validateur", "date_validation", "updated_at"])
    return instance


def reject_object(instance, user=None, commentaire=""):
    if user and user.is_authenticated:
        if user.role != RoleUtilisateur.DIR:
            raise PermissionDenied("Seul le directeur peut rejeter.")
        _check_direction(instance, user)
    if instance.statut != StatutWorkflow.SUBMITTED:
        raise ValidationError({"statut": "Seuls les éléments soumis peuvent être rejetés."})
    if not commentaire.strip():
        raise ValidationError({"commentaire": "Un commentaire est obligatoire en cas de rejet."})
    instance.statut = StatutWorkflow.DRAFT
    instance.validateur = None
    instance.date_validation = None
    instance.save(update_fields=["statut", "validateur", "date_validation", "updated_at"])
    return instance
