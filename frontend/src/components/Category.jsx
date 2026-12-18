import { Box, Button, Container, Grid, Typography } from "@mui/material";
import React from "react";

const Category = () => {
  return (
    <Box sx={{ py: 8, backgroundColor: "#faf9f5" }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)",
            borderRadius: "24px",
            overflow: "hidden",
            boxShadow: "0 16px 48px rgba(0,0,0,0.12)",
          }}
        >
          <Grid container alignItems="center">
            <Grid size={{ xs: 12, md: 6 }} sx={{ p: { xs: 4, md: 6 } }}>
              {/* Category Tag */}
              <Box
                sx={{
                  display: "inline-block",
                  bgcolor: "#DB4444",
                  color: "#fff",
                  px: 2,
                  py: 0.5,
                  borderRadius: "20px",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  mb: 3,
                }}
              >
                Categories
              </Box>

              <Typography
                variant="h2"
                sx={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  color: "#fff",
                  lineHeight: 1.1,
                  fontSize: { xs: "2.5rem", md: "3.5rem" },
                  letterSpacing: "-0.02em",
                  mb: 4,
                }}
              >
                Enhance Your
                <br />
                Music Experience
              </Typography>

              {/* Countdown Timer */}
              <Box sx={{ display: "flex", gap: 2, mb: 4 }}>
                {[
                  { value: "23", label: "Hours" },
                  { value: "05", label: "Days" },
                  { value: "59", label: "Mins" },
                  { value: "35", label: "Secs" },
                ].map((item, index) => (
                  <Box
                    key={index}
                    sx={{
                      width: "64px",
                      height: "64px",
                      bgcolor: "#ffffff",
                      borderRadius: "12px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontWeight: 700,
                        fontSize: "1.25rem",
                        color: "#1a1a1a",
                        lineHeight: 1,
                      }}
                    >
                      {item.value}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "0.65rem",
                        color: "#666",
                        fontWeight: 500,
                        mt: 0.25,
                      }}
                    >
                      {item.label}
                    </Typography>
                  </Box>
                ))}
              </Box>

              <Button
                variant="contained"
                sx={{
                  bgcolor: "#DB4444",
                  color: "#fff",
                  px: 4,
                  py: 1.5,
                  borderRadius: "12px",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  boxShadow: "0 4px 16px rgba(219,68,68,0.3)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    bgcolor: "#c23b3b",
                    transform: "translateY(-2px)",
                    boxShadow: "0 6px 20px rgba(219,68,68,0.4)",
                  },
                }}
              >
                Buy Now
              </Button>
            </Grid>

            <Grid
              size={{ xs: 12, md: 6 }}
              sx={{
                p: { xs: 4, md: 5 },
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Box
                component="img"
                src="/music.png"
                alt="music"
                sx={{
                  width: "100%",
                  maxWidth: "450px",
                  borderRadius: "16px",
                  filter: "drop-shadow(0 24px 48px rgba(0,0,0,0.3))",
                  transition: "transform 0.5s ease",
                  "&:hover": {
                    transform: "scale(1.03) rotate(-1deg)",
                  },
                }}
              />
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default Category;
