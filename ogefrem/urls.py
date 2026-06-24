from django.urls import include, path
from rest_framework.routers import DefaultRouter

from ogefrem.views.admin_views import AdminAuditLogListView, AdminUserListView, DashboardView
from ogefrem.views.viewsets import (
    ActiviteViewSet,
    CompteRenduViewSet,
    DirectionViewSet,
    DocumentViewSet,
    RapportViewSet,
    StatistiqueViewSet,
)

router = DefaultRouter()
router.register("directions", DirectionViewSet, basename="direction")
router.register("rapports", RapportViewSet, basename="rapport")
router.register("comptes-rendus", CompteRenduViewSet, basename="compte-rendu")
router.register("statistiques", StatistiqueViewSet, basename="statistique")
router.register("documents", DocumentViewSet, basename="document")
router.register("activites", ActiviteViewSet, basename="activite")

urlpatterns = [
    path("dashboard/", DashboardView.as_view(), name="dashboard"),
    path("admin/users/", AdminUserListView.as_view(), name="admin-users"),
    path("admin/audit-logs/", AdminAuditLogListView.as_view(), name="admin-audit-logs"),
    path("", include(router.urls)),
]
