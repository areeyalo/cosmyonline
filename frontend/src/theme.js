import { createTheme } from "@mui/material";
const tokens = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#003F51",
    },
    secondary: {
      main: "#003F51",
    },
  },
  typography: {
    fontFamily: ["Noto Sans Thai", "Prompt"].join(","),
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "20px",
        },
      },
    },
  },
  // ...rest of the tokens
});

export { tokens };
