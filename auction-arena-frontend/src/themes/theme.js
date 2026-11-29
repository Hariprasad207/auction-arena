
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#bfc6cd",
    },
    secondary: {
      main: "#FF9800",
    },
    background: {
      default: "#292d32",
      paper: "#631e1e",
    },
  },

  typography: {
    fontFamily: "Roboto, Arial, sans-serif",
  },

  shape: {
    borderRadius: 8,
  },
});

export default theme;
