import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#121212',   // Deep dark background
      paper: '#23272f',     // Card/panel backgrounds
    },
    primary: {
      main: '#FFC107',      // Contrast yellow
    },
    text: {
      primary: '#fff',
      secondary: '#b0b0b0',
    },
  },
});

export default theme;
