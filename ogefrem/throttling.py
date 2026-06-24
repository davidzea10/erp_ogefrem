from rest_framework.throttling import SimpleRateThrottle


class RobotRateThrottle(SimpleRateThrottle):
    """Limite les appels API robot — 60 requêtes par minute."""

    scope = "robot"

    def get_cache_key(self, request, view):
        if request.user.is_authenticated:
            ident = request.user.pk
        else:
            ident = self.get_ident(request)
        return self.cache_format % {"scope": self.scope, "ident": ident}
