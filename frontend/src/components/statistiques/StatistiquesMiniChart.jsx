import { Box, Card, CardContent, Typography } from '@mui/material'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ogefremColors } from '../../theme/palette'

function StatistiquesMiniChart({ items }) {
  const data = (items || []).slice(0, 12).map((s) => ({
    name: (s.libelle || s.indicateur).length > 14 ? `${(s.libelle || s.indicateur).slice(0, 12)}…` : s.libelle || s.indicateur,
    valeur: Number(s.valeur),
    label: s.libelle || s.indicateur,
    unite: s.unite,
  }))

  if (!data.length) {
    return (
      <Box sx={{ py: 4, textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">Aucune donnée à afficher</Typography>
      </Box>
    )
  }

  return (
    <Card variant="outlined" sx={{ borderRadius: 3, mb: 2 }}>
      <CardContent>
        <Typography variant="subtitle2" fontWeight={700} gutterBottom>Aperçu graphique</Typography>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke={ogefremColors.gray200} />
            <XAxis dataKey="name" tick={{ fontSize: 10 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip formatter={(v, _n, p) => [`${v} ${p.payload.unite || ''}`.trim(), p.payload.label]} />
            <Bar dataKey="valeur" fill={ogefremColors.blue} radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

export default StatistiquesMiniChart
