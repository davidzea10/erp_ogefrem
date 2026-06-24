from django.contrib.auth import get_user_model
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from ogefrem.models import AuditLog, Direction, Rapport, RoleUtilisateur, StatutWorkflow
from ogefrem.serializers.audit import AuditLogSerializer

User = get_user_model()


def _serialize_user(user):
    return {
        "id": user.id,
        "username": user.username,
        "email": user.email,
        "role": user.role,
        "role_display": user.get_role_display(),
        "direction": user.direction_id,
        "direction_code": user.direction.code if user.direction else None,
        "is_active": user.is_active,
    }


class AdminUserListView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        if request.user.is_authenticated and request.user.role not in (
            RoleUtilisateur.ADMIN,
        ) and not request.user.is_superuser:
            return Response({"detail": "Accès refusé."}, status=403)
        users = User.objects.select_related("direction").order_by("username")
        return Response([_serialize_user(u) for u in users])


class AdminAuditLogListView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        if request.user.is_authenticated and request.user.role not in (
            RoleUtilisateur.ADMIN,
        ) and not request.user.is_superuser:
            return Response({"detail": "Accès refusé."}, status=403)

        qs = AuditLog.objects.select_related("user").order_by("-timestamp")
        action = request.query_params.get("action")
        entity_type = request.query_params.get("entity_type")
        if action:
            qs = qs.filter(action=action)
        if entity_type:
            qs = qs.filter(entity_type=entity_type)

        limit = min(int(request.query_params.get("limit", 100)), 500)
        logs = qs[:limit]
        return Response(AuditLogSerializer(logs, many=True).data)


class DashboardView(APIView):
    """Tableau de bord synthétique — vue DG/DGA."""

    permission_classes = [AllowAny]

    def get(self, request):
        directions = Direction.objects.filter(is_active=True)
        result = {
            "total_directions": directions.count(),
            "directions": [],
            "rapports_en_retard": 0,
            "rapports_valides": 0,
        }
        for direction in directions:
            rapports = Rapport.objects.filter(direction=direction, is_deleted=False)
            valides = rapports.filter(statut=StatutWorkflow.VALIDATED).count()
            brouillons = (
                rapports.filter(statut=StatutWorkflow.DRAFT)
                .exclude(auteur__role=RoleUtilisateur.SOUS_DIR)
                .count()
            )
            soumis = rapports.filter(statut=StatutWorkflow.SUBMITTED).count()
            result["rapports_valides"] += valides
            if soumis > 0:
                result["rapports_en_retard"] += 1
            result["directions"].append(
                {
                    "code": direction.code,
                    "nom": direction.nom_complet,
                    "rapports_valides": valides,
                    "rapports_brouillon": brouillons,
                    "rapports_soumis": soumis,
                }
            )
        return Response(result)
