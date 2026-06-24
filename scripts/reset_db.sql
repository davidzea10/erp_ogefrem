-- Réinitialisation base ogefrem_erp (Étape 3 — modèle User personnalisé)
-- Exécuter dans SSMS connecté en admin (Windows Auth)

USE master;
GO

IF EXISTS (SELECT name FROM sys.databases WHERE name = N'ogefrem_erp')
BEGIN
    ALTER DATABASE ogefrem_erp SET SINGLE_USER WITH ROLLBACK IMMEDIATE;
    DROP DATABASE ogefrem_erp;
END
GO

CREATE DATABASE ogefrem_erp;
GO

USE ogefrem_erp;
GO

IF NOT EXISTS (SELECT * FROM sys.server_principals WHERE name = N'DESKTOP-QFT4J2T\DEBUZE DAVID')
    CREATE LOGIN [DESKTOP-QFT4J2T\DEBUZE DAVID] FROM WINDOWS;
GO

CREATE USER [DESKTOP-QFT4J2T\DEBUZE DAVID] FOR LOGIN [DESKTOP-QFT4J2T\DEBUZE DAVID];
GO

ALTER ROLE db_owner ADD MEMBER [DESKTOP-QFT4J2T\DEBUZE DAVID];
GO

PRINT 'Base ogefrem_erp recreee avec succes.';
GO
