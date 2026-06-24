from django.contrib.auth import get_user_model
from rest_framework import authentication, exceptions

User = get_user_model()


class DevUsernameAuthentication(authentication.BaseAuthentication):
    """
    Mode développement : simuler un utilisateur via le header Postman
    X-Username: dir_drh
    Sans ce header → accès libre (pas d'utilisateur connecté).
    """

    header = "X-Username"

    def authenticate(self, request):
        username = request.headers.get(self.header)
        if not username:
            return None
        try:
            return User.objects.select_related("direction").get(username=username), None
        except User.DoesNotExist as exc:
            raise exceptions.AuthenticationFailed(
                f"Utilisateur « {username} » introuvable. Voir COMPTES_DEMO.md."
            ) from exc
