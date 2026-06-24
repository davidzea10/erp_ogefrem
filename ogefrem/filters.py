from django_filters import rest_framework as filters

from ogefrem.models import (
    Activite,
    CompteRendu,
    Direction,
    Document,
    Rapport,
    Statistique,
)


class DirectionFilter(filters.FilterSet):
    is_active = filters.BooleanFilter()

    class Meta:
        model = Direction
        fields = ["is_active"]


class RapportFilter(filters.FilterSet):
    direction = filters.CharFilter(field_name="direction__code", lookup_expr="iexact")
    periode = filters.CharFilter(lookup_expr="iexact")
    statut = filters.CharFilter(lookup_expr="iexact")
    type_rapport = filters.CharFilter(lookup_expr="iexact")

    class Meta:
        model = Rapport
        fields = ["direction", "periode", "statut", "type_rapport"]


class CompteRenduFilter(filters.FilterSet):
    direction = filters.CharFilter(field_name="direction__code", lookup_expr="iexact")
    statut = filters.CharFilter(lookup_expr="iexact")

    class Meta:
        model = CompteRendu
        fields = ["direction", "statut"]


class StatistiqueFilter(filters.FilterSet):
    direction = filters.CharFilter(field_name="direction__code", lookup_expr="iexact")
    periode = filters.CharFilter(lookup_expr="iexact")
    indicateur = filters.CharFilter(lookup_expr="iexact")
    statut = filters.CharFilter(lookup_expr="iexact")

    class Meta:
        model = Statistique
        fields = ["direction", "periode", "indicateur", "statut"]


class DocumentFilter(filters.FilterSet):
    direction = filters.CharFilter(field_name="direction__code", lookup_expr="iexact")
    statut = filters.CharFilter(lookup_expr="iexact")
    type_document = filters.CharFilter(lookup_expr="iexact")

    class Meta:
        model = Document
        fields = ["direction", "statut", "type_document"]


class ActiviteFilter(filters.FilterSet):
    direction = filters.CharFilter(field_name="direction__code", lookup_expr="iexact")
    statut = filters.CharFilter(lookup_expr="iexact")
    priorite = filters.CharFilter(lookup_expr="iexact")

    class Meta:
        model = Activite
        fields = ["direction", "statut", "priorite"]
