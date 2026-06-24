/**
 * Configuration API — ERP OGEFREM
 *
 * Dev (VITE_API_URL vide) : requêtes relatives /api/v1/... → proxy Vite → Django:8000
 * Prod : définir VITE_API_URL=https://votre-serveur.ogefrem.cd
 */
const base = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

export const API_BASE_URL = base
export const API_V1 = `${base}/api/v1`
