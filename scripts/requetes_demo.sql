-- =============================================================================
-- REQUÊTES SQL SERVER — Données démo ERP OGEFREM
-- Base : ogefrem_erp | Exécuter dans SSMS connecté à localhost\SQLEXPRESS
-- =============================================================================

USE ogefrem_erp;
GO

-- -----------------------------------------------------------------------------
-- 1. VUE D'ENSEMBLE
-- -----------------------------------------------------------------------------

SELECT code, nom_complet, directeur_nom, is_active
FROM directions
ORDER BY code;

SELECT
    d.code AS direction,
    COUNT(r.id) AS nb_rapports,
    SUM(CASE WHEN r.statut = 'validated' THEN 1 ELSE 0 END) AS valides,
    SUM(CASE WHEN r.statut = 'submitted' THEN 1 ELSE 0 END) AS soumis,
    SUM(CASE WHEN r.statut = 'draft' THEN 1 ELSE 0 END) AS brouillons
FROM directions d
LEFT JOIN rapports r ON r.direction_id = d.id AND r.is_deleted = 0
GROUP BY d.code
ORDER BY d.code;

-- -----------------------------------------------------------------------------
-- 2. DANTIC — Projet OGEFREM-FIN et demande matériel
-- -----------------------------------------------------------------------------

SELECT titre, periode, statut, resume, LEFT(contenu, 500) AS extrait_contenu
FROM rapports r
JOIN directions d ON d.id = r.direction_id
WHERE d.code = 'DANTIC' AND r.statut = 'validated' AND r.is_deleted = 0;

SELECT indicateur, libelle, valeur, unite, commentaire
FROM statistiques s
JOIN directions d ON d.id = s.direction_id
WHERE d.code = 'DANTIC' AND s.periode = '2026-06' AND s.is_deleted = 0
ORDER BY indicateur;

SELECT titre, description, priorite, statut, date_debut, date_fin_prevue
FROM activites a
JOIN directions d ON d.id = a.direction_id
WHERE d.code = 'DANTIC' AND a.is_deleted = 0
ORDER BY priorite DESC;

-- -----------------------------------------------------------------------------
-- 3. DFIN — Budget et lien projet financier
-- -----------------------------------------------------------------------------

SELECT indicateur, libelle, valeur, unite, commentaire
FROM statistiques s
JOIN directions d ON d.id = s.direction_id
WHERE d.code = 'DFIN' AND s.periode = '2026-06';

SELECT titre, resume
FROM rapports r
JOIN directions d ON d.id = r.direction_id
WHERE d.code = 'DFIN' AND r.statut = 'validated';

-- -----------------------------------------------------------------------------
-- 4. DRH — Effectifs et recrutements
-- -----------------------------------------------------------------------------

SELECT indicateur, valeur, unite, commentaire
FROM statistiques s
JOIN directions d ON d.id = s.direction_id
WHERE d.code = 'DRH' AND s.periode = '2026-06';

-- -----------------------------------------------------------------------------
-- 5. TOUTES LES STATISTIQUES JUIN 2026
-- -----------------------------------------------------------------------------

SELECT
    d.code,
    s.indicateur,
    s.libelle,
    s.valeur,
    s.unite,
    s.commentaire
FROM statistiques s
JOIN directions d ON d.id = s.direction_id
WHERE s.periode = '2026-06' AND s.statut = 'validated' AND s.is_deleted = 0
ORDER BY d.code, s.indicateur;

-- -----------------------------------------------------------------------------
-- 6. RAPPORTS VALIDÉS (données exposées au robot BERNICE)
-- -----------------------------------------------------------------------------

SELECT d.code, r.titre, r.periode, r.resume, r.date_validation
FROM rapports r
JOIN directions d ON d.id = r.direction_id
WHERE r.statut = 'validated' AND r.is_deleted = 0
ORDER BY d.code;

-- -----------------------------------------------------------------------------
-- 7. RAPPORTS EN ATTENTE (workflow)
-- -----------------------------------------------------------------------------

SELECT d.code, r.titre, r.statut, r.date_soumission
FROM rapports r
JOIN directions d ON d.id = r.direction_id
WHERE r.statut IN ('submitted', 'draft') AND r.is_deleted = 0
ORDER BY r.statut, d.code;

-- -----------------------------------------------------------------------------
-- 8. ACTIVITÉS PRIORITAIRES EN COURS
-- -----------------------------------------------------------------------------

SELECT
    d.code,
    a.titre,
    a.priorite,
    a.statut,
    a.date_debut,
    a.date_fin_prevue
FROM activites a
JOIN directions d ON d.id = a.direction_id
WHERE a.statut = 'en_cours' AND a.is_deleted = 0
ORDER BY
    CASE a.priorite
        WHEN 'urgente' THEN 1
        WHEN 'haute' THEN 2
        WHEN 'normale' THEN 3
        ELSE 4
    END,
    d.code;

-- -----------------------------------------------------------------------------
-- 9. RECHERCHE MOT-CLÉ « OGEFREM-FIN » (documents + rapports)
-- -----------------------------------------------------------------------------

SELECT d.code, 'rapport' AS type, r.titre, r.resume
FROM rapports r
JOIN directions d ON d.id = r.direction_id
WHERE r.is_deleted = 0
  AND (r.titre LIKE '%OGEFREM-FIN%' OR r.contenu LIKE '%OGEFREM-FIN%' OR r.resume LIKE '%OGEFREM-FIN%')

UNION ALL

SELECT d.code, 'document' AS type, doc.titre, doc.description
FROM documents doc
JOIN directions d ON d.id = doc.direction_id
WHERE doc.is_deleted = 0
  AND (doc.titre LIKE '%OGEFREM-FIN%' OR doc.mots_cles LIKE '%OGEFREM-FIN%' OR doc.description LIKE '%OGEFREM-FIN%');

-- -----------------------------------------------------------------------------
-- 10. COMPTES RENDUS VALIDÉS
-- -----------------------------------------------------------------------------

SELECT d.code, c.titre, c.date_reunion, c.resume, c.decisions
FROM comptes_rendus c
JOIN directions d ON d.id = c.direction_id
WHERE c.statut = 'validated' AND c.is_deleted = 0
ORDER BY c.date_reunion DESC;

-- -----------------------------------------------------------------------------
-- 11. UTILISATEURS PAR DIRECTION
-- -----------------------------------------------------------------------------

SELECT u.username, u.role, d.code AS direction
FROM users u
LEFT JOIN directions d ON d.id = u.direction_id
WHERE u.is_superuser = 0
ORDER BY d.code, u.role;
