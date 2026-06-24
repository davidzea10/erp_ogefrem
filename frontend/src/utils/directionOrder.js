/** Ordre officiel des 12 directions OGEFREM (vue institutionnelle). */
export const OGEFREM_DIRECTION_ORDER = [
  'DAI',
  'DAJ',
  'DANTIC',
  'DEP',
  'DFAC',
  'DFIN',
  'DFMM',
  'DOCG',
  'DPM',
  'DRH',
  'DSG',
  'DTFM',
]

const ORDER_MAP = new Map(OGEFREM_DIRECTION_ORDER.map((code, index) => [code, index]))

export function sortDirections(directions = []) {
  return [...directions].sort(
    (a, b) => (ORDER_MAP.get(a.code) ?? 999) - (ORDER_MAP.get(b.code) ?? 999),
  )
}

export function getDirectionRank(code) {
  const index = ORDER_MAP.get(code)
  return index == null ? null : index + 1
}
