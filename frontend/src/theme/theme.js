import { createTheme } from '@mui/material/styles'
import { ogefremColors } from './palette'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: ogefremColors.blue,
      dark: ogefremColors.blueDark,
      light: ogefremColors.blueLight,
      contrastText: ogefremColors.white,
    },
    secondary: {
      main: ogefremColors.yellow,
      dark: ogefremColors.yellowDark,
      contrastText: ogefremColors.black,
    },
    background: {
      default: ogefremColors.gray50,
      paper: ogefremColors.white,
    },
    text: {
      primary: ogefremColors.black,
      secondary: ogefremColors.gray600,
    },
    divider: ogefremColors.gray200,
    success: { main: '#2E7D32' },
    warning: { main: '#ED6C02' },
    error: { main: '#D32F2F' },
    info: { main: ogefremColors.blue },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 700, letterSpacing: '0.02em' },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 600 },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: '10px 22px',
        },
        containedPrimary: {
          boxShadow: '0 4px 14px rgba(63, 105, 178, 0.35)',
          '&:hover': {
            boxShadow: '0 6px 20px rgba(63, 105, 178, 0.45)',
          },
        },
        containedSecondary: {
          color: ogefremColors.black,
          boxShadow: '0 4px 14px rgba(241, 233, 75, 0.4)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 8px 30px rgba(63, 105, 178, 0.08)',
          borderRadius: 16,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: ogefremColors.blue,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        colorPrimary: {
          backgroundColor: ogefremColors.blue,
        },
        colorSecondary: {
          backgroundColor: ogefremColors.yellow,
          color: ogefremColors.black,
        },
      },
    },
  },
})

export default theme
