"""Visibilité des contenus workflow selon le rôle (confidentialité des brouillons SOUS_DIR)."""

from ogefrem.models import RoleUtilisateur, StatutWorkflow


def filter_workflow_visibility(queryset, user):
    """
    - SOUS_DIR : uniquement ses propres entrées (brouillons privés).
    - DIR : tout sauf les brouillons du sous-directeur (visibles après soumission).
    - DG / ADMIN / non authentifié : pas de filtre ici (géré ailleurs).
    """
    if not user or not getattr(user, "is_authenticated", False):
        return queryset
    if user.est_direction_generale or user.is_superuser or user.role == RoleUtilisateur.ADMIN:
        return queryset

    if user.role == RoleUtilisateur.SOUS_DIR:
        return queryset.filter(auteur=user)

    if user.role == RoleUtilisateur.DIR:
        return queryset.exclude(
            statut=StatutWorkflow.DRAFT,
            auteur__role=RoleUtilisateur.SOUS_DIR,
        )

    return queryset


def scope_queryset_for_reader(queryset, user):
    """Filtre lecture institutionnelle (DG) ou visibilité par rôle."""
    if user and getattr(user, "is_authenticated", False) and getattr(user, "est_direction_generale", False):
        return queryset.filter(statut=StatutWorkflow.VALIDATED)
    return filter_workflow_visibility(queryset, user)
