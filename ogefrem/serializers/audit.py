from rest_framework import serializers

from ogefrem.models import AuditLog
from ogefrem.services.direction_historique import ACTION_LABELS, ENTITY_LABELS


class AuditLogSerializer(serializers.ModelSerializer):
    action_label = serializers.SerializerMethodField()
    entity_type_label = serializers.SerializerMethodField()
    user_username = serializers.CharField(source="user.username", read_only=True, default=None)
    user_role = serializers.CharField(source="user.role", read_only=True, default=None)

    class Meta:
        model = AuditLog
        fields = (
            "id",
            "action",
            "action_label",
            "entity_type",
            "entity_type_label",
            "entity_id",
            "user",
            "user_username",
            "user_role",
            "ip_address",
            "timestamp",
            "details",
        )
        read_only_fields = fields

    def get_action_label(self, obj):
        return ACTION_LABELS.get(obj.action, obj.action)

    def get_entity_type_label(self, obj):
        return ENTITY_LABELS.get(obj.entity_type, obj.entity_type)
