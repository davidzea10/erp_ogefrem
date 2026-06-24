import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined'
import {
  Alert,
  Box,
  CircularProgress,
  Grid,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AnimatedPage from '../components/common/AnimatedPage'
import DirectionBrowseCard from '../components/directions/DirectionBrowseCard'
import DirectionsPageHero from '../components/directions/DirectionsPageHero'
import { useDirections } from '../hooks/useDirections'
import { getDirectionRank, sortDirections } from '../utils/directionOrder'
import { ogefremColors } from '../theme/palette'

function DirectionsPage() {
  const navigate = useNavigate()
  const { data: directions, isLoading, isError, error } = useDirections()
  const [search, setSearch] = useState('')

  const sorted = useMemo(() => sortDirections(directions ?? []), [directions])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return sorted
    return sorted.filter(
      (d) =>
        d.code.toLowerCase().includes(q) ||
        d.nom_complet?.toLowerCase().includes(q) ||
        d.directeur_nom?.toLowerCase().includes(q),
    )
  }, [sorted, search])

  return (
    <AnimatedPage>
      <Stack spacing={3.5}>
        <DirectionsPageHero count={sorted.length || 12} />

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ sm: 'center' }}
          spacing={2}
        >
          <Box>
            <Typography variant="h6" fontWeight={700}>
              Annuaire des directions
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {filtered.length} direction{filtered.length > 1 ? 's' : ''} affichée{filtered.length > 1 ? 's' : ''}
            </Typography>
          </Box>
          <TextField
            size="small"
            placeholder="Rechercher par code, nom ou directeur…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ minWidth: { xs: '100%', sm: 320 } }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchOutlinedIcon fontSize="small" color="action" />
                </InputAdornment>
              ),
            }}
          />
        </Stack>

        {isError && (
          <Alert severity="warning" variant="outlined">
            Impossible de charger les directions : {error.message}
          </Alert>
        )}

        {isLoading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress sx={{ color: ogefremColors.blue }} />
          </Box>
        )}

        {filtered.length > 0 && (
          <Grid container spacing={2.5}>
            {filtered.map((dir, index) => (
              <Grid key={dir.code} size={{ xs: 12, sm: 6, lg: 4 }}>
                <DirectionBrowseCard
                  direction={dir}
                  rank={getDirectionRank(dir.code) ?? index + 1}
                  index={index}
                  onClick={() => navigate(`/directions/${dir.code}`)}
                />
              </Grid>
            ))}
          </Grid>
        )}

        {!isLoading && filtered.length === 0 && (
          <Box sx={{ py: 8, textAlign: 'center' }}>
            <Typography color="text.secondary">Aucune direction ne correspond à votre recherche.</Typography>
          </Box>
        )}
      </Stack>
    </AnimatedPage>
  )
}

export default DirectionsPage
