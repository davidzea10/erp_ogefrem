"""Agrégation des données métier d'une direction pour l'espace de consultation."""

from django.db.models import Count

from ogefrem.models import (
    Activite,
    CompteRendu,
    Direction,
    Document,
    Rapport,
    Statistique,
    StatutActivite,
    StatutWorkflow,
)
from ogefrem.serializers.metier import (
    ActiviteSerializer,
    CompteRenduSerializer,
    DocumentSerializer,
    RapportSerializer,
    StatistiqueSerializer,
)
from ogefrem.services.workflow_visibility import scope_queryset_for_reader


def _lecture_direction_generale(user):
    """DG / DGA : uniquement les contenus validés."""
    return bool(
        user
        and getattr(user, "is_authenticated", False)
        and getattr(user, "est_direction_generale", False)
    )


def _count_by_workflow(queryset):
    counts = {s.value: 0 for s in StatutWorkflow}
    for row in queryset.values("statut").annotate(n=Count("id")):
        counts[row["statut"]] = row["n"]
    return {
        "total": sum(counts.values()),
        "draft": counts[StatutWorkflow.DRAFT],
        "submitted": counts[StatutWorkflow.SUBMITTED],
        "validated": counts[StatutWorkflow.VALIDATED],
        "archived": counts[StatutWorkflow.ARCHIVED],
    }


def _count_activites(queryset):
    counts = {s.value: 0 for s in StatutActivite}
    for row in queryset.values("statut").annotate(n=Count("id")):
        counts[row["statut"]] = row["n"]
    return {
        "total": sum(counts.values()),
        "planifie": counts[StatutActivite.PLANIFIE],
        "en_cours": counts[StatutActivite.EN_COURS],
        "termine": counts[StatutActivite.TERMINE],
        "suspendu": counts[StatutActivite.SUSPENDU],
    }


def build_direction_overview(direction, user=None):
    rapports_qs = scope_queryset_for_reader(
        Rapport.objects.filter(direction=direction, is_deleted=False).select_related(
            "auteur", "validateur"
        ),
        user,
    )

    comptes_qs = scope_queryset_for_reader(
        CompteRendu.objects.filter(direction=direction, is_deleted=False).select_related(
            "auteur", "validateur"
        ),
        user,
    )

    stats_qs = scope_queryset_for_reader(
        Statistique.objects.filter(direction=direction, is_deleted=False).select_related(
            "auteur", "validateur"
        ),
        user,
    )

    docs_qs = scope_queryset_for_reader(
        Document.objects.filter(direction=direction, is_deleted=False).select_related(
            "auteur", "validateur"
        ),
        user,
    )
    activites_qs = Activite.objects.filter(direction=direction, is_deleted=False).select_related(
        "auteur"
    )

    stats_list = list(stats_qs.order_by("-periode", "indicateur"))
    docs_list = list(docs_qs.order_by("-created_at"))
    activites_list = list(activites_qs.order_by("-date_debut"))

    docs_by_type = {}
    for doc in docs_list:
        key = doc.type_document or "autre"
        docs_by_type[key] = docs_by_type.get(key, 0) + 1

    return {
        "direction": {
            "code": direction.code,
            "nom_complet": direction.nom_complet,
            "mission": direction.mission,
            "directeur_nom": direction.directeur_nom,
            "sous_directeur_nom": direction.sous_directeur_nom,
            "email_contact": direction.email_contact,
            "telephone": direction.telephone,
            "is_active": direction.is_active,
        },
        "compteurs": {
            "rapports": _count_by_workflow(rapports_qs),
            "comptes_rendus": _count_by_workflow(comptes_qs),
            "statistiques": _count_by_workflow(stats_qs),
            "documents": _count_by_workflow(docs_qs),
            "activites": _count_activites(activites_qs),
        },
        "rapports": RapportSerializer(rapports_qs.order_by("-created_at"), many=True).data,
        "comptes_rendus": CompteRenduSerializer(
            comptes_qs.order_by("-date_reunion"), many=True
        ).data,
        "statistiques": StatistiqueSerializer(stats_list, many=True).data,
        "documents": DocumentSerializer(docs_list, many=True).data,
        "activites": ActiviteSerializer(activites_list, many=True).data,
        "graphiques": {
            "workflow_rapports": _workflow_chart_data(rapports_qs),
            "workflow_comptes_rendus": _workflow_chart_data(comptes_qs),
            "workflow_documents": _workflow_chart_data(docs_qs),
            "statistiques_indicateurs": [
                {
                    "indicateur": s.indicateur,
                    "libelle": s.libelle or s.indicateur,
                    "valeur": float(s.valeur),
                    "unite": s.unite,
                    "periode": s.periode,
                    "statut": s.statut,
                }
                for s in stats_list
            ],
            "activites_par_statut": _activites_chart_data(activites_qs),
            "documents_par_type": [
                {"type": k, "count": v} for k, v in sorted(docs_by_type.items())
            ],
        },
    }


def _workflow_chart_data(queryset):
    labels = {
        StatutWorkflow.DRAFT: "Brouillon",
        StatutWorkflow.SUBMITTED: "Soumis",
        StatutWorkflow.VALIDATED: "Validé",
        StatutWorkflow.ARCHIVED: "Archivé",
    }
    counts = _count_by_workflow(queryset)
    return [
        {"statut": key, "label": labels[key], "count": counts[key]}
        for key in (StatutWorkflow.DRAFT, StatutWorkflow.SUBMITTED, StatutWorkflow.VALIDATED, StatutWorkflow.ARCHIVED)
        if counts[key] > 0
    ]


def _activites_chart_data(queryset):
    labels = {
        StatutActivite.PLANIFIE: "Planifié",
        StatutActivite.EN_COURS: "En cours",
        StatutActivite.TERMINE: "Terminé",
        StatutActivite.SUSPENDU: "Suspendu",
    }
    counts = _count_activites(queryset)
    return [
        {"statut": key, "label": labels[key], "count": counts[key]}
        for key in (StatutActivite.PLANIFIE, StatutActivite.EN_COURS, StatutActivite.TERMINE, StatutActivite.SUSPENDU)
        if counts[key] > 0
    ]


def get_direction_by_code(code):
    if not code:
        return None
    try:
        return Direction.objects.get(code=code.upper(), is_active=True)
    except Direction.DoesNotExist:
        return None
