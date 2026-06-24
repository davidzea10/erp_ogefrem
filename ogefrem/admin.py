from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin

from .models import (
    Activite,
    AuditLog,
    CompteRendu,
    Direction,
    Document,
    Rapport,
    Statistique,
    User,
)


@admin.register(Direction)
class DirectionAdmin(admin.ModelAdmin):
    list_display = ("code", "nom_complet", "is_active", "updated_at")
    list_filter = ("is_active",)
    search_fields = ("code", "nom_complet")


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = ("username", "email", "role", "direction", "is_active")
    list_filter = ("role", "direction", "is_active")
    search_fields = ("username", "email", "first_name", "last_name")
    fieldsets = BaseUserAdmin.fieldsets + (
        ("OGEFREM", {"fields": ("role", "direction")}),
    )
    add_fieldsets = BaseUserAdmin.add_fieldsets + (
        ("OGEFREM", {"fields": ("role", "direction")}),
    )


@admin.register(Rapport)
class RapportAdmin(admin.ModelAdmin):
    list_display = ("titre", "direction", "periode", "statut", "auteur", "updated_at")
    list_filter = ("statut", "direction", "periode")
    search_fields = ("titre", "resume")


@admin.register(CompteRendu)
class CompteRenduAdmin(admin.ModelAdmin):
    list_display = ("titre", "direction", "date_reunion", "statut")
    list_filter = ("statut", "direction")


@admin.register(Statistique)
class StatistiqueAdmin(admin.ModelAdmin):
    list_display = ("indicateur", "direction", "periode", "valeur", "unite", "statut")
    list_filter = ("statut", "direction", "periode")


@admin.register(Document)
class DocumentAdmin(admin.ModelAdmin):
    list_display = ("titre", "direction", "type_document", "statut", "is_deleted")
    list_filter = ("statut", "type_document", "is_deleted")


@admin.register(Activite)
class ActiviteAdmin(admin.ModelAdmin):
    list_display = ("titre", "direction", "priorite", "statut", "date_fin_prevue")
    list_filter = ("priorite", "statut", "direction")


@admin.register(AuditLog)
class AuditLogAdmin(admin.ModelAdmin):
    list_display = ("action", "entity_type", "entity_id", "user", "timestamp")
    list_filter = ("action", "entity_type")
    readonly_fields = ("user", "action", "entity_type", "entity_id", "details", "ip_address", "timestamp")
