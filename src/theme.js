import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#f8f9fa", 
    },
    secondary: {
      main: "#0d1b2a", 
    },
    background: {
      default: "#fff0d8",
    },
  },
  typography: {
    fontFamily: "'Roboto Slab'",
    h4: { fontWeight: 600 },
    body1: { lineHeight: 1.7 },
  },
});

export default theme;
