import AttachMoneyOutlinedIcon from '@mui/icons-material/AttachMoneyOutlined'
import ComputerOutlinedIcon from '@mui/icons-material/ComputerOutlined'
import FolderOutlinedIcon from '@mui/icons-material/FolderOutlined'
import ShowChartOutlinedIcon from '@mui/icons-material/ShowChartOutlined'
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined'
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined'
import WifiOutlinedIcon from '@mui/icons-material/WifiOutlined'
import { Box, Card, CardContent, LinearProgress, Stack, Typography } from '@mui/material'
import { motion } from 'framer-motion'
import {
  formatStatValue,
  getStatColor,
  isPercentUnit,
} from '../../utils/statistiqueCharts'

const ICON_RULES = [
  { match: /avancement|progress/i, icon: TrendingUpOutlinedIcon },
  { match: /budget|financ|usd|cdf/i, icon: AttachMoneyOutlinedIcon },
  { match: /disponibil|reseau|network|wifi/i, icon: WifiOutlinedIcon },
  { match: /incident/i, icon: WarningAmberOutlinedIcon },
  { match: /poste|informatique/i, icon: ComputerOutlinedIcon },
  { match: /projet/i, icon: FolderOutlinedIcon },
]

function resolveIcon(indicateur, libelle) {
  const text = `${indicateur} ${libelle}`
  const rule = ICON_RULES.find((r) => r.match.test(text))
  return rule?.icon || ShowChartOutlinedIcon
}

function StatistiqueKpiCard({ stat, index = 0, delay = 0 }) {
  const Icon = resolveIcon(stat.indicateur, stat.libelle)
  const color = getStatColor(index)
  const isPercent = isPercentUnit(stat.unite)
  const progress = isPercent ? Math.min(100, Math.max(0, stat.valeur)) : null

  return (
    <Card
      component={motion.div}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      variant="outlined"
      sx={{
        borderRadius: 2.5,
        height: '100%',
        borderColor: `${color}30`,
        background: `linear-gradient(145deg, ${color}0c 0%, transparent 70%)`,
      }}
    >
      <CardContent sx={{ py: 1.75, px: 2, '&:last-child': { pb: 1.75 } }}>
        <Stack direction="row" spacing={1.25} alignItems="flex-start">
          <Box
            sx={{
              width: 38,
              height: 38,
              borderRadius: 1.5,
              display: 'grid',
              placeItems: 'center',
              bgcolor: `${color}1a`,
              color,
              flexShrink: 0,
            }}
          >
            <Icon sx={{ fontSize: 20 }} />
          </Box>
          <Box sx={{ minWidth: 0, flex: 1 }}>
            <Typography variant="caption" color="text.secondary" display="block" noWrap title={stat.libelle}>
              {stat.libelle}
            </Typography>
            <Typography variant="h6" fontWeight={800} lineHeight={1.2} sx={{ fontVariantNumeric: 'tabular-nums' }}>
              {formatStatValue(stat.valeur, stat.unite)}
            </Typography>
            {stat.periode && (
              <Typography variant="caption" color="text.disabled">
                {stat.periode}
              </Typography>
            )}
          </Box>
        </Stack>
        {isPercent && (
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              mt: 1.25,
              height: 5,
              borderRadius: 3,
              bgcolor: `${color}18`,
              '& .MuiLinearProgress-bar': { bgcolor: color, borderRadius: 3 },
            }}
          />
        )}
      </CardContent>
    </Card>
  )
}

export default StatistiqueKpiCard
