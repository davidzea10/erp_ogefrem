from rest_framework.permissions import SAFE_METHODS, BasePermission

from ogefrem.models import RoleUtilisateur


class DevRolePermission(BasePermission):
    """
    Sans header X-Username → tout est autorisé (mode Postman simple).
    Avec X-Username → règles métier OGEFREM par rôle.
    """

    def has_permission(self, request, view):
        if not request.user.is_authenticated:
            return True
        if request.method in SAFE_METHODS:
            return True
        user = request.user
        if user.est_direction_generale:
            return False
        if user.role == RoleUtilisateur.ADMIN:
            return getattr(view, "admin_allowed_actions", []) and view.action in view.admin_allowed_actions
        return user.role in (RoleUtilisateur.DIR, RoleUtilisateur.SOUS_DIR) and bool(user.direction_id)

    def has_object_permission(self, request, view, obj):
        if not request.user.is_authenticated:
            return True
        user = request.user
        if user.est_direction_generale or user.is_superuser:
            return request.method in SAFE_METHODS
        if user.role == RoleUtilisateur.ADMIN:
            return False
        if hasattr(obj, "direction_id"):
            return user.direction_id == obj.direction_id
        return True


class IsAdminUser(BasePermission):
    def has_permission(self, request, view):
        if not request.user.is_authenticated:
            return True
        return request.user.role == RoleUtilisateur.ADMIN or request.user.is_superuser


class RobotServicePermission(BasePermission):
    """
    API robot BERNICE.
    Sans header X-Username → accès libre (mode dev Postman).
    Avec X-Username → réservé au compte service bernice_api.
    """

    def has_permission(self, request, view):
        if not request.user.is_authenticated:
            return True
        return request.user.username == "bernice_api" or request.user.is_superuser
