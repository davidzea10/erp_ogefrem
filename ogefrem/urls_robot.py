from django.urls import path

from ogefrem.views.robot_views import (
    RobotActivitesView,
    RobotComptesRendusView,
    RobotDashboardView,
    RobotDirectionDetailView,
    RobotDirectionsView,
    RobotDocumentsView,
    RobotRapportsView,
    RobotRechercheView,
    RobotStatistiquesView,
    RobotSyntheseDirectionView,
)

urlpatterns = [
    path("directions/", RobotDirectionsView.as_view(), name="robot-directions"),
    path("directions/<str:code>/", RobotDirectionDetailView.as_view(), name="robot-direction-detail"),
    path("rapports/", RobotRapportsView.as_view(), name="robot-rapports"),
    path("statistiques/", RobotStatistiquesView.as_view(), name="robot-statistiques"),
    path("comptes-rendus/", RobotComptesRendusView.as_view(), name="robot-comptes-rendus"),
    path("documents/", RobotDocumentsView.as_view(), name="robot-documents"),
    path("synthese/", RobotSyntheseDirectionView.as_view(), name="robot-synthese"),
    path("recherche/", RobotRechercheView.as_view(), name="robot-recherche"),
    path("activites/", RobotActivitesView.as_view(), name="robot-activites"),
    path("dashboard/", RobotDashboardView.as_view(), name="robot-dashboard"),
]
