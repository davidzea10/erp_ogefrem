from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.exceptions import PermissionDenied
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from ogefrem.filters import (
    ActiviteFilter,
    CompteRenduFilter,
    DirectionFilter,
    DocumentFilter,
    RapportFilter,
    StatistiqueFilter,
)
from ogefrem.models import (
    Activite,
    CompteRendu,
    Direction,
    Document,
    Rapport,
    RoleUtilisateur,
    Statistique,
    StatutWorkflow,
)
from ogefrem.permissions import DevRolePermission
from ogefrem.serializers.metier import (
    ActiviteSerializer,
    CompteRenduSerializer,
    DirectionSerializer,
    DocumentSerializer,
    RapportSerializer,
    RejectSerializer,
    StatistiqueSerializer,
)
from ogefrem.services.workflow import reject_object, submit_object, validate_object
from ogefrem.services.direction_overview import build_direction_overview
from ogefrem.services.direction_historique import get_direction_historique
from ogefrem.services.workflow_visibility import filter_workflow_visibility
from ogefrem.utils import log_audit


class DirectionScopedMixin:
    """
    Sans X-Username : toutes les données visibles.
    Avec X-Username : filtrage par rôle et direction.
    """

    permission_classes = [DevRolePermission]

    def get_queryset(self):
        qs = super().get_queryset().filter(is_deleted=False)
        user = self.request.user
        if not user.is_authenticated:
            return qs
        if user.is_superuser or user.est_direction_generale:
            return qs
        if user.direction_id:
            qs = qs.filter(direction_id=user.direction_id)
            return filter_workflow_visibility(qs, user)
        return qs.none()

    def perform_create(self, serializer):
        user = self.request.user
        if user.is_authenticated:
            if user.role not in (RoleUtilisateur.DIR, RoleUtilisateur.SOUS_DIR):
                raise PermissionDenied("Création non autorisée pour ce rôle.")
            serializer.save(direction=user.direction, auteur=user)
        else:
            serializer.save()

    def perform_update(self, serializer):
        user = self.request.user
        if user.is_authenticated and user.role == RoleUtilisateur.SOUS_DIR:
            if self.get_object().statut not in ("draft", "submitted"):
                raise PermissionDenied("Modification impossible à ce stade du workflow.")
        serializer.save()

    def perform_destroy(self, instance):
        user = self.request.user
        if user.is_authenticated:
            if user.role != RoleUtilisateur.DIR:
                raise PermissionDenied("Seul le directeur peut supprimer.")
            if instance.direction_id != user.direction_id:
                raise PermissionDenied("Accès refusé.")
        instance.is_deleted = True
        instance.save(update_fields=["is_deleted", "updated_at"])
        log_audit(
            self.request,
            user if user.is_authenticated else None,
            "soft_delete",
            instance.__class__.__name__.lower(),
            instance.pk,
        )


class WorkflowMixin:
    @action(detail=True, methods=["post"])
    def submit(self, request, pk=None):
        instance = self.get_object()
        user = request.user if request.user.is_authenticated else None
        submit_object(instance, user)
        log_audit(request, user, "submit", instance.__class__.__name__.lower(), instance.pk)
        return Response(self.get_serializer(instance).data)

    @action(detail=True, methods=["post"])
    def validate(self, request, pk=None):
        instance = self.get_object()
        user = request.user if request.user.is_authenticated else None
        validate_object(instance, user)
        log_audit(request, user, "validate", instance.__class__.__name__.lower(), instance.pk)
        return Response(self.get_serializer(instance).data)

    @action(detail=True, methods=["post"])
    def reject(self, request, pk=None):
        instance = self.get_object()
        serializer = RejectSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = request.user if request.user.is_authenticated else None
        reject_object(instance, user, serializer.validated_data["commentaire"])
        log_audit(
            request,
            user,
            "reject",
            instance.__class__.__name__.lower(),
            instance.pk,
            {"commentaire": serializer.validated_data["commentaire"]},
        )
        return Response(self.get_serializer(instance).data)


class DirectionViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Direction.objects.filter(is_active=True)
    serializer_class = DirectionSerializer
    permission_classes = [AllowAny]
    filterset_class = DirectionFilter
    lookup_field = "code"
    lookup_value_regex = "[A-Z0-9]+"

    def _can_view_direction(self, direction):
        user = self.request.user
        if not user.is_authenticated:
            return True
        if user.is_superuser or user.est_direction_generale:
            return True
        if user.role == RoleUtilisateur.ADMIN:
            return True
        return user.direction_id == direction.id

    @action(detail=True, methods=["get"], url_path="overview")
    def overview(self, request, code=None):
        direction = self.get_object()
        if not self._can_view_direction(direction):
            raise PermissionDenied("Accès refusé à cette direction.")
        return Response(build_direction_overview(direction, user=request.user))

    @action(detail=True, methods=["get"], url_path="historique")
    def historique(self, request, code=None):
        direction = self.get_object()
        if not self._can_view_direction(direction):
            raise PermissionDenied("Accès refusé à cette direction.")
        action = request.query_params.get("action")
        limit = min(int(request.query_params.get("limit", 100)), 200)
        return Response(get_direction_historique(direction, limit=limit, action=action or None))


class RapportViewSet(DirectionScopedMixin, WorkflowMixin, viewsets.ModelViewSet):
    queryset = Rapport.objects.select_related("direction", "auteur", "validateur")
    serializer_class = RapportSerializer
    filterset_class = RapportFilter
    parser_classes = [JSONParser, MultiPartParser, FormParser]

    def get_queryset(self):
        qs = super().get_queryset()
        user = self.request.user
        if user.is_authenticated and user.est_direction_generale:
            return qs.filter(statut=StatutWorkflow.VALIDATED)
        return qs


class CompteRenduViewSet(DirectionScopedMixin, WorkflowMixin, viewsets.ModelViewSet):
    queryset = CompteRendu.objects.select_related("direction", "auteur", "validateur")
    serializer_class = CompteRenduSerializer
    filterset_class = CompteRenduFilter

    def get_queryset(self):
        qs = super().get_queryset()
        user = self.request.user
        if user.is_authenticated and user.est_direction_generale:
            return qs.filter(statut=StatutWorkflow.VALIDATED)
        return qs


class StatistiqueViewSet(DirectionScopedMixin, WorkflowMixin, viewsets.ModelViewSet):
    queryset = Statistique.objects.select_related("direction", "auteur", "validateur")
    serializer_class = StatistiqueSerializer
    filterset_class = StatistiqueFilter
    parser_classes = [JSONParser, MultiPartParser, FormParser]

    def get_queryset(self):
        qs = super().get_queryset()
        user = self.request.user
        if user.is_authenticated and user.est_direction_generale:
            return qs.filter(statut=StatutWorkflow.VALIDATED)
        return qs


class DocumentViewSet(DirectionScopedMixin, WorkflowMixin, viewsets.ModelViewSet):
    queryset = Document.objects.select_related("direction", "auteur", "validateur")
    serializer_class = DocumentSerializer
    filterset_class = DocumentFilter
    parser_classes = [JSONParser, MultiPartParser, FormParser]
    search_fields = ["titre", "description", "mots_cles"]

    def get_queryset(self):
        qs = super().get_queryset()
        user = self.request.user
        if user.is_authenticated and user.est_direction_generale:
            return qs.filter(statut=StatutWorkflow.VALIDATED)
        return qs

    def perform_create(self, serializer):
        super().perform_create(serializer)
        user = self.request.user if self.request.user.is_authenticated else None
        log_audit(self.request, user, "create", "document", serializer.instance.pk)

    def perform_update(self, serializer):
        super().perform_update(serializer)
        user = self.request.user if self.request.user.is_authenticated else None
        log_audit(self.request, user, "update", "document", serializer.instance.pk)


class ActiviteViewSet(DirectionScopedMixin, viewsets.ModelViewSet):
    queryset = Activite.objects.select_related("direction", "auteur")
    serializer_class = ActiviteSerializer
    filterset_class = ActiviteFilter
    parser_classes = [JSONParser, MultiPartParser, FormParser]
