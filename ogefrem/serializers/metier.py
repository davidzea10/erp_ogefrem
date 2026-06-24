from rest_framework import serializers

from ogefrem.models import (
    Activite,
    CompteRendu,
    Direction,
    Document,
    Rapport,
    Statistique,
)


class DirectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Direction
        fields = (
            "id",
            "code",
            "nom_complet",
            "mission",
            "directeur_nom",
            "sous_directeur_nom",
            "email_contact",
            "telephone",
            "is_active",
            "created_at",
            "updated_at",
        )
        read_only_fields = ("created_at", "updated_at")


class AuteurSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    username = serializers.CharField()


class WorkflowSerializerMixin(serializers.ModelSerializer):
    direction_code = serializers.CharField(source="direction.code", read_only=True)
    direction_nom = serializers.CharField(source="direction.nom_complet", read_only=True)
    auteur_username = serializers.CharField(source="auteur.username", read_only=True, default=None)
    validateur_username = serializers.CharField(source="validateur.username", read_only=True, default=None)


class RapportSerializer(WorkflowSerializerMixin):
    class Meta:
        model = Rapport
        fields = (
            "id",
            "direction",
            "direction_code",
            "direction_nom",
            "titre",
            "periode",
            "type_rapport",
            "resume",
            "contenu",
            "statut",
            "fichier_pdf",
            "auteur",
            "auteur_username",
            "validateur",
            "validateur_username",
            "date_soumission",
            "date_validation",
            "created_at",
            "updated_at",
        )
        read_only_fields = (
            "direction",
            "statut",
            "auteur",
            "validateur",
            "date_soumission",
            "date_validation",
            "created_at",
            "updated_at",
            "direction_code",
            "direction_nom",
            "auteur_username",
            "validateur_username",
        )


class CompteRenduSerializer(WorkflowSerializerMixin):
    class Meta:
        model = CompteRendu
        fields = (
            "id",
            "direction",
            "direction_code",
            "direction_nom",
            "titre",
            "date_reunion",
            "participants",
            "ordre_du_jour",
            "decisions",
            "resume",
            "statut",
            "auteur",
            "auteur_username",
            "validateur",
            "validateur_username",
            "date_soumission",
            "date_validation",
            "created_at",
            "updated_at",
        )
        read_only_fields = (
            "direction",
            "statut",
            "auteur",
            "validateur",
            "date_soumission",
            "date_validation",
            "created_at",
            "updated_at",
            "direction_code",
            "direction_nom",
            "auteur_username",
            "validateur_username",
        )


class StatistiqueSerializer(WorkflowSerializerMixin):
    class Meta:
        model = Statistique
        fields = (
            "id",
            "direction",
            "direction_code",
            "direction_nom",
            "periode",
            "indicateur",
            "libelle",
            "valeur",
            "unite",
            "commentaire",
            "piece_jointe",
            "statut",
            "auteur",
            "auteur_username",
            "validateur",
            "validateur_username",
            "date_soumission",
            "date_validation",
            "created_at",
            "updated_at",
        )
        read_only_fields = (
            "direction",
            "statut",
            "auteur",
            "validateur",
            "date_soumission",
            "date_validation",
            "created_at",
            "updated_at",
            "direction_code",
            "direction_nom",
            "auteur_username",
            "validateur_username",
        )


class DocumentSerializer(WorkflowSerializerMixin):
    class Meta:
        model = Document
        fields = (
            "id",
            "direction",
            "direction_code",
            "direction_nom",
            "titre",
            "type_document",
            "description",
            "fichier",
            "mots_cles",
            "statut",
            "auteur",
            "auteur_username",
            "validateur",
            "validateur_username",
            "date_soumission",
            "date_validation",
            "created_at",
            "updated_at",
        )
        read_only_fields = (
            "direction",
            "statut",
            "auteur",
            "validateur",
            "date_soumission",
            "date_validation",
            "created_at",
            "updated_at",
            "direction_code",
            "direction_nom",
            "auteur_username",
            "validateur_username",
        )


class ActiviteSerializer(serializers.ModelSerializer):
    direction_code = serializers.CharField(source="direction.code", read_only=True)
    direction_nom = serializers.CharField(source="direction.nom_complet", read_only=True)
    auteur_username = serializers.CharField(source="auteur.username", read_only=True, default=None)

    class Meta:
        model = Activite
        fields = (
            "id",
            "direction",
            "direction_code",
            "direction_nom",
            "titre",
            "description",
            "date_debut",
            "date_fin_prevue",
            "date_fin_reelle",
            "priorite",
            "statut",
            "responsable",
            "piece_jointe",
            "auteur",
            "auteur_username",
            "created_at",
            "updated_at",
        )
        read_only_fields = (
            "direction",
            "auteur",
            "created_at",
            "updated_at",
            "direction_code",
            "direction_nom",
            "auteur_username",
        )


class RejectSerializer(serializers.Serializer):
    commentaire = serializers.CharField(required=True, allow_blank=False)
