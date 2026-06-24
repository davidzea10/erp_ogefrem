import { Box, Typography } from '@mui/material'
import { APP_NAME, APP_VERSION } from '../../config/app'

function AppFooter() {
  return (
    <Box
      component="footer"
      sx={{
        mt: 4,
        pt: 2,
        borderTop: '1px solid',
        borderColor: 'divider',
        textAlign: 'center',
      }}
    >
      <Typography variant="caption" color="text.secondary">
        {APP_NAME} · version {APP_VERSION} · République Démocratique du Congo
      </Typography>
    </Box>
  )
}

export default AppFooter
