from django.db.models import Q
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from ogefrem.models import (
    Activite,
    CompteRendu,
    Direction,
    Document,
    PrioriteActivite,
    Rapport,
    Statistique,
    StatutActivite,
    StatutWorkflow,
)
from ogefrem.permissions import RobotServicePermission
from ogefrem.throttling import RobotRateThrottle


class RobotAPIView(APIView):
    permission_classes = [RobotServicePermission]
    throttle_classes = [RobotRateThrottle]


def _get_direction(code):
    if not code:
        return None
    try:
        return Direction.objects.get(code=code.upper(), is_active=True)
    except Direction.DoesNotExist:
        return None


def _truncate_resume(text, max_sentences=4):
    if not text:
        return ""
    sentences = [s.strip() for s in text.replace("\n", " ").split(".") if s.strip()]
    return ". ".join(sentences[:max_sentences]) + ("." if sentences else "")


def _truncate_contenu(text, max_chars=600):
    if not text:
        return ""
    flat = " ".join(text.replace("\n", " ").split())
    if len(flat) <= max_chars:
        return flat
    return flat[: max_chars - 3].rsplit(" ", 1)[0] + "..."


def _direction_payload(direction):
    return {
        "code": direction.code,
        "nom": direction.nom_complet,
        "mission": direction.mission,
        "directeur": direction.directeur_nom,
        "sous_directeur": direction.sous_directeur_nom,
        "email": direction.email_contact,
        "telephone": direction.telephone,
    }


class RobotDirectionsView(RobotAPIView):
    """lister_directions() — 12 directions OGEFREM."""

    def get(self, request):
        directions = Direction.objects.filter(is_active=True).order_by("code")
        data = [_direction_payload(d) for d in directions]
        return Response({"count": len(data), "directions": data})


class RobotDirectionDetailView(RobotAPIView):
    """obtenir_direction(code) — fiche direction avec compteurs métier."""

    def get(self, request, code):
        direction = _get_direction(code)
        if not direction:
            return Response(
                {"detail": f"Direction « {code.upper()} » introuvable."},
                status=status.HTTP_404_NOT_FOUND,
            )

        periode = request.query_params.get("periode", "2026-06").strip()
        rapports_valides = Rapport.objects.filter(
            direction=direction, statut=StatutWorkflow.VALIDATED, is_deleted=False
        ).count()
        stats = Statistique.objects.filter(
            direction=direction,
            periode=periode,
            statut=StatutWorkflow.VALIDATED,
            is_deleted=False,
        ).order_by("indicateur")
        activites_en_cours = Activite.objects.filter(
            direction=direction, statut=StatutActivite.EN_COURS, is_deleted=False
        ).count()

        return Response(
            {
                **_direction_payload(direction),
                "periode_reference": periode,
                "compteurs": {
                    "rapports_valides": rapports_valides,
                    "statistiques": stats.count(),
                    "activites_en_cours": activites_en_cours,
                    "documents_valides": Document.objects.filter(
                        direction=direction,
                        statut=StatutWorkflow.VALIDATED,
                        is_deleted=False,
                    ).count(),
                    "comptes_rendus_valides": CompteRendu.objects.filter(
                        direction=direction,
                        statut=StatutWorkflow.VALIDATED,
                        is_deleted=False,
                    ).count(),
                },
                "statistiques_cles": [
                    {
                        "indicateur": s.indicateur,
                        "libelle": s.libelle,
                        "valeur": float(s.valeur),
                        "unite": s.unite,
                    }
                    for s in stats
                ],
            }
        )


class RobotRapportsView(RobotAPIView):
    """obtenir_rapport(direction, periode) — rapports validés uniquement."""

    def get(self, request):
        code = request.query_params.get("direction", "").strip()
        periode = request.query_params.get("periode", "").strip()

        if not code or not periode:
            return Response(
                {"detail": "Les paramètres « direction » et « periode » sont obligatoires."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        direction = _get_direction(code)
        if not direction:
            return Response(
                {"detail": f"Direction « {code.upper()} » introuvable."},
                status=status.HTTP_404_NOT_FOUND,
            )

        rapport = (
            Rapport.objects.filter(
                direction=direction,
                periode=periode,
                statut=StatutWorkflow.VALIDATED,
                is_deleted=False,
            )
            .select_related("direction")
            .first()
        )

        if not rapport:
            return Response(
                {
                    "detail": (
                        f"Aucun rapport validé pour {direction.code} "
                        f"sur la période {periode}."
                    ),
                    "direction": direction.code,
                    "periode": periode,
                },
                status=status.HTTP_404_NOT_FOUND,
            )

        stats = Statistique.objects.filter(
            direction=direction,
            periode=periode,
            statut=StatutWorkflow.VALIDATED,
            is_deleted=False,
        ).order_by("indicateur")

        return Response(
            {
                "direction": direction.code,
                "direction_nom": direction.nom_complet,
                "periode": periode,
                "rapport": {
                    "titre": rapport.titre,
                    "statut": rapport.statut,
                    "type_rapport": rapport.type_rapport,
                    "resume": _truncate_resume(rapport.resume),
                    "contenu_synthese": _truncate_contenu(rapport.contenu),
                    "date_validation": rapport.date_validation,
                },
                "statistiques_cles": [
                    {
                        "indicateur": s.indicateur,
                        "valeur": float(s.valeur),
                        "unite": s.unite,
                    }
                    for s in stats
                ],
            }
        )


class RobotStatistiquesView(RobotAPIView):
    """obtenir_statistiques(direction, indicateur, periode)."""

    def get(self, request):
        code = request.query_params.get("direction", "").strip()
        indicateur = request.query_params.get("indicateur", "").strip()
        periode = request.query_params.get("periode", "").strip()

        if not code:
            return Response(
                {"detail": "Le paramètre « direction » est obligatoire."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        direction = _get_direction(code)
        if not direction:
            return Response(
                {"detail": f"Direction « {code.upper()} » introuvable."},
                status=status.HTTP_404_NOT_FOUND,
            )

        qs = Statistique.objects.filter(
            direction=direction,
            statut=StatutWorkflow.VALIDATED,
            is_deleted=False,
        )
        if periode:
            qs = qs.filter(periode=periode)
        if indicateur:
            qs = qs.filter(indicateur__icontains=indicateur)

        data = [
            {
                "indicateur": s.indicateur,
                "libelle": s.libelle,
                "valeur": float(s.valeur),
                "unite": s.unite,
                "periode": s.periode,
                "commentaire": _truncate_resume(s.commentaire, max_sentences=2),
            }
            for s in qs.order_by("periode", "indicateur")
        ]

        return Response(
            {
                "direction": direction.code,
                "direction_nom": direction.nom_complet,
                "periode": periode or None,
                "count": len(data),
                "data": data,
            }
        )


class RobotComptesRendusView(RobotAPIView):
    """obtenir_comptes_rendus(direction) — réunions validées."""

    def get(self, request):
        code = request.query_params.get("direction", "").strip()
        if not code:
            return Response(
                {"detail": "Le paramètre « direction » est obligatoire."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        direction = _get_direction(code)
        if not direction:
            return Response(
                {"detail": f"Direction « {code.upper()} » introuvable."},
                status=status.HTTP_404_NOT_FOUND,
            )

        qs = (
            CompteRendu.objects.filter(
                direction=direction,
                statut=StatutWorkflow.VALIDATED,
                is_deleted=False,
            )
            .select_related("direction")
            .order_by("-date_reunion")
        )

        data = [
            {
                "titre": c.titre,
                "date_reunion": c.date_reunion,
                "participants": _truncate_resume(c.participants, max_sentences=2),
                "resume": _truncate_resume(c.resume),
                "decisions": _truncate_resume(c.decisions, max_sentences=3),
            }
            for c in qs
        ]

        return Response(
            {
                "direction": direction.code,
                "direction_nom": direction.nom_complet,
                "count": len(data),
                "data": data,
            }
        )


class RobotDocumentsView(RobotAPIView):
    """obtenir_documents(direction, q) — bibliothèque documentaire validée."""

    def get(self, request):
        code = request.query_params.get("direction", "").strip()
        q = request.query_params.get("q", "").strip()
        type_document = request.query_params.get("type", "").strip()

        if not code:
            return Response(
                {"detail": "Le paramètre « direction » est obligatoire."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        direction = _get_direction(code)
        if not direction:
            return Response(
                {"detail": f"Direction « {code.upper()} » introuvable."},
                status=status.HTTP_404_NOT_FOUND,
            )

        qs = Document.objects.filter(
            direction=direction,
            statut=StatutWorkflow.VALIDATED,
            is_deleted=False,
        ).select_related("direction")

        if type_document:
            qs = qs.filter(type_document__iexact=type_document)
        if q:
            qs = qs.filter(
                Q(titre__icontains=q)
                | Q(description__icontains=q)
                | Q(mots_cles__icontains=q)
            )

        data = [
            {
                "titre": d.titre,
                "type_document": d.type_document,
                "description": _truncate_resume(d.description),
                "mots_cles": d.mots_cles,
                "date_validation": d.date_validation,
            }
            for d in qs.order_by("-date_validation")
        ]

        return Response(
            {
                "direction": direction.code,
                "direction_nom": direction.nom_complet,
                "count": len(data),
                "data": data,
            }
        )


class RobotSyntheseDirectionView(RobotAPIView):
    """synthese_direction(direction, periode) — vue agrégée pour lecture vocale."""

    def get(self, request):
        code = request.query_params.get("direction", "").strip()
        periode = request.query_params.get("periode", "2026-06").strip()

        if not code:
            return Response(
                {"detail": "Le paramètre « direction » est obligatoire."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        direction = _get_direction(code)
        if not direction:
            return Response(
                {"detail": f"Direction « {code.upper()} » introuvable."},
                status=status.HTTP_404_NOT_FOUND,
            )

        rapport = Rapport.objects.filter(
            direction=direction,
            periode=periode,
            statut=StatutWorkflow.VALIDATED,
            is_deleted=False,
        ).first()

        stats = Statistique.objects.filter(
            direction=direction,
            periode=periode,
            statut=StatutWorkflow.VALIDATED,
            is_deleted=False,
        ).order_by("indicateur")

        compte_rendu = (
            CompteRendu.objects.filter(
                direction=direction,
                statut=StatutWorkflow.VALIDATED,
                is_deleted=False,
            )
            .order_by("-date_reunion")
            .first()
        )

        activites = Activite.objects.filter(
            direction=direction,
            is_deleted=False,
            statut=StatutActivite.EN_COURS,
        ).order_by("-priorite", "-date_debut")[:5]

        phrases = [f"Direction {direction.code} — {direction.nom_complet}."]
        if rapport:
            phrases.append(f"Rapport {periode} : {_truncate_resume(rapport.resume, max_sentences=3)}")
        if stats.exists():
            highlights = ", ".join(
                f"{s.libelle or s.indicateur} : {float(s.valeur)} {s.unite}".strip()
                for s in stats[:4]
            )
            phrases.append(f"Indicateurs clés : {highlights}.")
        if compte_rendu:
            phrases.append(
                f"Dernière réunion ({compte_rendu.date_reunion}) : "
                f"{_truncate_resume(compte_rendu.resume, max_sentences=2)}"
            )
        if activites.exists():
            titres = ", ".join(a.titre for a in activites[:3])
            phrases.append(f"Activités en cours : {titres}.")

        return Response(
            {
                "direction": direction.code,
                "direction_nom": direction.nom_complet,
                "periode": periode,
                "synthese_vocale": " ".join(phrases[:5]),
                "rapport": {
                    "titre": rapport.titre,
                    "resume": _truncate_resume(rapport.resume) if rapport else None,
                }
                if rapport
                else None,
                "statistiques_cles": [
                    {
                        "indicateur": s.indicateur,
                        "libelle": s.libelle,
                        "valeur": float(s.valeur),
                        "unite": s.unite,
                    }
                    for s in stats
                ],
                "dernier_compte_rendu": {
                    "titre": compte_rendu.titre,
                    "date_reunion": compte_rendu.date_reunion,
                    "resume": _truncate_resume(compte_rendu.resume),
                }
                if compte_rendu
                else None,
                "activites_en_cours": [
                    {
                        "titre": a.titre,
                        "priorite": a.priorite,
                        "description": _truncate_resume(a.description, max_sentences=2),
                    }
                    for a in activites
                ],
            }
        )


class RobotRechercheView(RobotAPIView):
    """rechercher_documents(mot_cle) — recherche transversale."""

    def get(self, request):
        q = request.query_params.get("q", "").strip()
        if not q:
            return Response(
                {"detail": "Le paramètre « q » est obligatoire."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        term = q.lower()
        results = []

        rapports = Rapport.objects.filter(
            statut=StatutWorkflow.VALIDATED,
            is_deleted=False,
        ).filter(
            Q(titre__icontains=term)
            | Q(resume__icontains=term)
            | Q(contenu__icontains=term)
        ).select_related("direction")[:10]

        for r in rapports:
            results.append(
                {
                    "type": "rapport",
                    "direction": r.direction.code,
                    "direction_nom": r.direction.nom_complet,
                    "titre": r.titre,
                    "resume": _truncate_resume(r.resume),
                    "periode": r.periode,
                }
            )

        documents = Document.objects.filter(
            statut=StatutWorkflow.VALIDATED,
            is_deleted=False,
        ).filter(
            Q(titre__icontains=term)
            | Q(description__icontains=term)
            | Q(mots_cles__icontains=term)
        ).select_related("direction")[:10]

        for d in documents:
            results.append(
                {
                    "type": "document",
                    "direction": d.direction.code,
                    "direction_nom": d.direction.nom_complet,
                    "titre": d.titre,
                    "description": _truncate_resume(d.description),
                }
            )

        comptes = CompteRendu.objects.filter(
            statut=StatutWorkflow.VALIDATED,
            is_deleted=False,
        ).filter(
            Q(titre__icontains=term)
            | Q(resume__icontains=term)
            | Q(decisions__icontains=term)
        ).select_related("direction")[:10]

        for c in comptes:
            results.append(
                {
                    "type": "compte_rendu",
                    "direction": c.direction.code,
                    "direction_nom": c.direction.nom_complet,
                    "titre": c.titre,
                    "resume": _truncate_resume(c.resume),
                    "date_reunion": c.date_reunion,
                }
            )

        activites = Activite.objects.filter(is_deleted=False).filter(
            Q(titre__icontains=term) | Q(description__icontains=term)
        ).select_related("direction")[:10]

        for a in activites:
            results.append(
                {
                    "type": "activite",
                    "direction": a.direction.code,
                    "direction_nom": a.direction.nom_complet,
                    "titre": a.titre,
                    "description": _truncate_resume(a.description),
                    "statut": a.statut,
                    "priorite": a.priorite,
                }
            )

        return Response({"q": q, "count": len(results), "data": results})


class RobotActivitesView(RobotAPIView):
    """obtenir_activites(direction, statut)."""

    def get(self, request):
        code = request.query_params.get("direction", "").strip()
        statut = request.query_params.get("statut", "").strip()
        priorite = request.query_params.get("priorite", "").strip()

        direction = None
        if code:
            direction = _get_direction(code)
            if not direction:
                return Response(
                    {"detail": f"Direction « {code.upper()} » introuvable."},
                    status=status.HTTP_404_NOT_FOUND,
                )

        qs = Activite.objects.filter(is_deleted=False).select_related("direction")
        if direction:
            qs = qs.filter(direction=direction)
        if statut:
            qs = qs.filter(statut=statut)
        if priorite:
            qs = qs.filter(priorite=priorite)

        data = [
            {
                "direction": a.direction.code,
                "direction_nom": a.direction.nom_complet,
                "titre": a.titre,
                "description": _truncate_resume(a.description),
                "statut": a.statut,
                "priorite": a.priorite,
                "responsable": a.responsable,
                "date_debut": a.date_debut,
                "date_fin_prevue": a.date_fin_prevue,
            }
            for a in qs.order_by("-priorite", "-date_debut")
        ]

        payload = {"count": len(data), "data": data}
        if direction:
            payload["direction"] = direction.code
            payload["direction_nom"] = direction.nom_complet
        return Response(payload)


class RobotDashboardView(RobotAPIView):
    """tableau_de_bord() — synthèse vocale pour le DG."""

    def get(self, request):
        directions = Direction.objects.filter(is_active=True)
        directions_data = []
        rapports_en_retard = 0
        directions_sans_soumission = 0
        rapports_valides_total = 0

        for direction in directions:
            rapports = Rapport.objects.filter(direction=direction, is_deleted=False)
            valides = rapports.filter(statut=StatutWorkflow.VALIDATED).count()
            soumis = rapports.filter(statut=StatutWorkflow.SUBMITTED).count()
            brouillons = rapports.filter(statut=StatutWorkflow.DRAFT).count()

            rapports_valides_total += valides
            if soumis > 0:
                rapports_en_retard += 1
            if soumis == 0 and brouillons > 0:
                directions_sans_soumission += 1

            directions_data.append(
                {
                    "code": direction.code,
                    "nom": direction.nom_complet,
                    "rapports_valides": valides,
                    "rapports_soumis": soumis,
                }
            )

        activites_urgentes = Activite.objects.filter(
            is_deleted=False,
            statut=StatutActivite.EN_COURS,
            priorite__in=(PrioriteActivite.HAUTE, PrioriteActivite.URGENTE),
        ).select_related("direction")

        activites_urgentes_list = [
            {
                "direction": a.direction.code,
                "titre": a.titre,
                "priorite": a.priorite,
            }
            for a in activites_urgentes[:5]
        ]

        avancement_fin = Statistique.objects.filter(
            direction__code="DANTIC",
            indicateur="avancement_fin",
            periode="2026-06",
            statut=StatutWorkflow.VALIDATED,
            is_deleted=False,
        ).first()

        phrases = [
            f"L'OGEFREM compte {directions.count()} directions actives.",
            f"{rapports_valides_total} rapports validés sont disponibles pour consultation.",
        ]
        if avancement_fin:
            phrases.append(
                f"Le projet OGEFREM-FIN avance à {float(avancement_fin.valeur):.0f} pour cent."
            )
        if rapports_en_retard:
            phrases.append(
                f"{rapports_en_retard} direction(s) ont des rapports soumis en attente de validation."
            )
        if directions_sans_soumission:
            phrases.append(
                f"{directions_sans_soumission} direction(s) ont des brouillons non encore soumis."
            )
        nb_activites_urgentes = activites_urgentes.count()
        if nb_activites_urgentes:
            phrases.append(
                f"{nb_activites_urgentes} activité(s) prioritaires sont en cours."
            )

        return Response(
            {
                "total_directions": directions.count(),
                "rapports_valides": rapports_valides_total,
                "rapports_en_retard": rapports_en_retard,
                "directions_sans_soumission": directions_sans_soumission,
                "activites_urgentes": nb_activites_urgentes,
                "projet_ogefrem_fin": {
                    "avancement_pct": float(avancement_fin.valeur) if avancement_fin else None,
                    "direction": "DANTIC",
                },
                "activites_prioritaires": activites_urgentes_list,
                "synthese_vocale": " ".join(phrases[:5]),
                "directions": directions_data,
            }
        )
