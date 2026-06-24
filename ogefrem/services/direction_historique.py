"""Journal d'audit filtré par direction (entités métier liées)."""

from django.db.models import Q

from ogefrem.models import (
    Activite,
    AuditLog,
    CompteRendu,
    Direction,
    Document,
    Rapport,
    Statistique,
)

ENTITY_MODELS = (
    (Rapport, "rapport"),
    (Document, "document"),
    (Statistique, "statistique"),
    (CompteRendu, "compterendu"),
    (Activite, "activite"),
)

ACTION_LABELS = {
    "create": "Création",
    "update": "Modification",
    "submit": "Soumission",
    "validate": "Validation",
    "reject": "Rejet",
    "soft_delete": "Suppression",
}

ENTITY_LABELS = {
    "rapport": "Rapport",
    "document": "Document",
    "statistique": "Statistique",
    "compterendu": "Compte-rendu",
    "activite": "Activité",
}


def _direction_entity_filter(direction: Direction) -> Q:
    clause = Q(pk__in=[])
    for model, entity_type in ENTITY_MODELS:
        ids = model.objects.filter(direction=direction, is_deleted=False).values_list("id", flat=True)
        if ids:
            clause |= Q(entity_type=entity_type, entity_id__in=ids)
    return clause


def serialize_audit_log(log: AuditLog) -> dict:
    user = log.user
    return {
        "id": log.id,
        "action": log.action,
        "action_label": ACTION_LABELS.get(log.action, log.action),
        "entity_type": log.entity_type,
        "entity_type_label": ENTITY_LABELS.get(log.entity_type, log.entity_type),
        "entity_id": log.entity_id,
        "user": user.username if user else None,
        "user_role": user.role if user else None,
        "ip_address": log.ip_address,
        "timestamp": log.timestamp,
        "details": log.details or {},
    }


def get_direction_historique(direction: Direction, *, limit: int = 100, action: str | None = None):
    qs = AuditLog.objects.filter(_direction_entity_filter(direction)).select_related("user")
    if action:
        qs = qs.filter(action=action)
    return [serialize_audit_log(log) for log in qs.order_by("-timestamp")[:limit]]
