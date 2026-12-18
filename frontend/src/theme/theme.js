import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#363738", // Dark Gray
      light: "#faf9f5", // Warm cream background
    },
    secondary: {
      main: "#DB4444", // Accent Red
      light: "#E07575",
    },
    success: {
      main: "#47B486", // Green Button
    },
    background: {
      default: "#faf9f5", // Warm cream
      paper: "#ffffff", // Clean white for cards
    },
    text: {
      primary: "#1a1a1a", // Near black for strong readability
      secondary: "#666666", // Muted gray for secondary text
    },
  },

  typography: {
    fontFamily: "'Inter', sans-serif", // Clean body font

    h1: {
      fontFamily: "'Space Grotesk', sans-serif",
      fontWeight: 700,
      letterSpacing: "-0.02em",
    },

    h2: {
      fontFamily: "'Space Grotesk', sans-serif",
      fontWeight: 700,
      letterSpacing: "-0.01em",
    },

    h3: {
      fontFamily: "'Space Grotesk', sans-serif",
      fontWeight: 600,
    },

    h4: {
      fontFamily: "'Space Grotesk', sans-serif",
      fontWeight: 600,
    },

    h5: {
      fontFamily: "'Space Grotesk', sans-serif",
      fontWeight: 600,
    },

    h6: {
      fontFamily: "'Space Grotesk', sans-serif",
      fontWeight: 600,
    },

    body1: {
      fontFamily: "'Inter', sans-serif",
      fontSize: "1rem",
      lineHeight: 1.6,
    },

    body2: {
      fontFamily: "'Inter', sans-serif",
      fontSize: "0.875rem",
      lineHeight: 1.5,
    },

    button: {
      fontFamily: "'Inter', sans-serif",
      fontWeight: 500,
      textTransform: "none",
      letterSpacing: "0.01em",
    },
  },

  shape: {
    borderRadius: 8,
  },

  shadows: [
    "none",
    "0px 2px 4px rgba(0,0,0,0.05)",
    "0px 4px 8px rgba(0,0,0,0.05)",
    "0px 6px 12px rgba(0,0,0,0.08)",
    "0px 8px 16px rgba(0,0,0,0.08)",
    "0px 10px 20px rgba(0,0,0,0.1)",
    "0px 12px 24px rgba(0,0,0,0.1)",
    "0px 14px 28px rgba(0,0,0,0.12)",
    "0px 16px 32px rgba(0,0,0,0.12)",
    "0px 18px 36px rgba(0,0,0,0.14)",
    "0px 20px 40px rgba(0,0,0,0.14)",
    "0px 22px 44px rgba(0,0,0,0.16)",
    "0px 24px 48px rgba(0,0,0,0.16)",
    "0px 26px 52px rgba(0,0,0,0.18)",
    "0px 28px 56px rgba(0,0,0,0.18)",
    "0px 30px 60px rgba(0,0,0,0.2)",
    "0px 32px 64px rgba(0,0,0,0.2)",
    "0px 34px 68px rgba(0,0,0,0.22)",
    "0px 36px 72px rgba(0,0,0,0.22)",
    "0px 38px 76px rgba(0,0,0,0.24)",
    "0px 40px 80px rgba(0,0,0,0.24)",
    "0px 42px 84px rgba(0,0,0,0.26)",
    "0px 44px 88px rgba(0,0,0,0.26)",
    "0px 46px 92px rgba(0,0,0,0.28)",
    "0px 48px 96px rgba(0,0,0,0.28)",
  ],

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: "#faf9f5",
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: "10px 24px",
          fontSize: "0.875rem",
          boxShadow: "none",
          "&:hover": {
            boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
          },
        },

        containedPrimary: {
          backgroundColor: "#DB4444",
          color: "#ffffff",
          "&:hover": {
            backgroundColor: "#c23b3b",
          },
        },

        containedSecondary: {
          backgroundColor: "#363738",
          color: "#ffffff",
          "&:hover": {
            backgroundColor: "#1a1a1a",
          },
        },

        outlined: {
          borderColor: "#363738",
          color: "#363738",
          "&:hover": {
            backgroundColor: "rgba(54, 55, 56, 0.04)",
            borderColor: "#1a1a1a",
          },
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: "0px 4px 12px rgba(0,0,0,0.05)",
          transition: "box-shadow 0.3s ease, transform 0.3s ease",
          "&:hover": {
            boxShadow: "0px 8px 24px rgba(0,0,0,0.1)",
          },
        },
      },
    },

    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "#faf9f5",
          color: "#1a1a1a",
          boxShadow: "0px 1px 0px rgba(0,0,0,0.05)",
        },
      },
    },

    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 8,
            backgroundColor: "#ffffff",
            "& fieldset": {
              borderColor: "rgba(0,0,0,0.1)",
            },
            "&:hover fieldset": {
              borderColor: "rgba(0,0,0,0.2)",
            },
            "&.Mui-focused fieldset": {
              borderColor: "#DB4444",
            },
          },
        },
      },
    },

    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 6,
        },
      },
    },
  },
});

export default theme;
