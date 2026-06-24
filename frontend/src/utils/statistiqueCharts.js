import { ogefremColors } from '../theme/palette'

export const STAT_CHART_COLORS = [
  ogefremColors.blue,
  ogefremColors.blueLight,
  '#2E9E5B',
  '#E67E22',
  ogefremColors.yellowDark,
  '#8B5CF6',
  '#0EA5E9',
  '#EC4899',
]

export function isPercentUnit(unite) {
  if (!unite) return false
  const u = String(unite).trim().toLowerCase()
  return u === '%' || u.includes('%')
}

export function isCurrencyUnit(unite) {
  if (!unite) return false
  const u = String(unite).trim().toUpperCase()
  return ['USD', 'EUR', 'CDF', 'FC'].includes(u) || u.includes('$')
}

export function normalizeStatistiques(items) {
  return (items || [])
    .map((s) => ({
      id: s.id,
      indicateur: s.indicateur,
      libelle: s.libelle || s.indicateur,
      valeur: Number(s.valeur),
      unite: (s.unite || '').trim() || '—',
      periode: s.periode,
      statut: s.statut,
    }))
    .filter((s) => !Number.isNaN(s.valeur))
}

export function groupStatistiquesByUnite(items) {
  const groups = {}
  for (const item of normalizeStatistiques(items)) {
    const key = item.unite
    if (!groups[key]) groups[key] = []
    groups[key].push(item)
  }
  return groups
}

export function shortenLabel(label, max = 20) {
  const text = label || ''
  if (text.length <= max) return text
  return `${text.slice(0, max - 1)}…`
}

export function formatStatValue(valeur, unite) {
  if (isPercentUnit(unite)) {
    return `${Number(valeur).toLocaleString('fr-FR', { maximumFractionDigits: 2 })} %`
  }
  if (isCurrencyUnit(unite)) {
    return `${Number(valeur).toLocaleString('fr-FR', { maximumFractionDigits: 2 })} ${unite}`
  }
  const u = unite && unite !== '—' ? ` ${unite}` : ''
  return `${Number(valeur).toLocaleString('fr-FR', { maximumFractionDigits: 2 })}${u}`
}

export function getStatColor(index) {
  return STAT_CHART_COLORS[index % STAT_CHART_COLORS.length]
}

export function getCommonPeriode(items) {
  const periodes = [...new Set(normalizeStatistiques(items).map((s) => s.periode).filter(Boolean))]
  return periodes.length === 1 ? periodes[0] : null
}
