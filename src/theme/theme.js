import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",

    primary: {
      main: "#D32F2F",
      dark: "#9F1717",
      light: "#EF5350",
      contrastText: "#FFFFFF",
    },

    secondary: {
      main: "#111827",
    },

    background: {
      default: "#EEF2F6",
      paper: "#FFFFFF",
    },

    success: {
      main: "#2E7D32",
    },

    warning: {
      main: "#F57C00",
    },

    info: {
      main: "#1565C0",
    },

    text: {
      primary: "#111827",
      secondary: "#667085",
    },

    divider: "rgba(15,23,42,0.08)",
  },

  typography: {
    fontFamily: "Inter, Roboto, Arial, sans-serif",

    h4: {
      fontWeight: 900,
      letterSpacing: "-0.04em",
    },

    h5: {
      fontWeight: 900,
      letterSpacing: "-0.03em",
    },

    h6: {
      fontWeight: 850,
    },

    body1: {
      fontWeight: 500,
    },

    body2: {
      fontWeight: 500,
    },

    button: {
      textTransform: "none",
      fontWeight: 800,
      letterSpacing: 0.2,
    },
  },

  shape: {
    borderRadius: 10,
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          background:
            "linear-gradient(135deg, #EEF2F6 0%, #F8FAFC 100%)",
          color: "#111827",
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 14,

          border: "1px solid rgba(15,23,42,0.08)",

          boxShadow:
            "0 2px 4px rgba(15,23,42,0.03), 0 12px 24px rgba(15,23,42,0.04)",

          background: "#FFFFFF",

          transition: "all .2s ease",

          "&:hover": {
            boxShadow:
              "0 4px 8px rgba(15,23,42,0.05), 0 16px 32px rgba(15,23,42,0.06)",
          },
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          boxShadow: "none",
          paddingTop: 10,
          paddingBottom: 10,
        },

        contained: {
          boxShadow: "none",

          "&:hover": {
            boxShadow: "none",
          },
        },

        outlined: {
          borderWidth: "1px",

          "&:hover": {
            borderWidth: "1px",
          },
        },
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          backgroundColor: "#FFFFFF",
        },
      },
    },

    MuiTableContainer: {
      styleOverrides: {
        root: {
          borderRadius: 14,
          border: "1px solid rgba(15,23,42,0.08)",
        },
      },
    },

    MuiTableCell: {
      styleOverrides: {
        head: {
          backgroundColor: "#F8FAFC",
          color: "#475467",
          fontWeight: 900,
          borderBottom: "1px solid rgba(15,23,42,0.08)",
        },

        root: {
          borderBottom: "1px solid rgba(15,23,42,0.06)",
        },
      },
    },

    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 800,
        },
      },
    },

    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderRight: "1px solid rgba(255,255,255,0.08)",
        },
      },
    },
  },
});

export default theme;