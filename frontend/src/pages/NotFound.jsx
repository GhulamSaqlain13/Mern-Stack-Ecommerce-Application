import { Box, Button, Container, Typography } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";
import HomeIcon from "@mui/icons-material/Home";

const NotFound = () => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "80vh",
        bgcolor: "#faf9f5",
      }}
    >
      <Container maxWidth="sm">
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            py: 6,
          }}
        >
          {/* 404 Number */}
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "6rem", md: "8rem" },
              fontWeight: 800,
              color: "#DB4444",
              lineHeight: 1,
              mb: 2,
            }}
          >
            404
          </Typography>

          {/* Title */}
          <Typography
            variant="h4"
            sx={{
              fontWeight: 600,
              color: "#1a1a1a",
              mb: 2,
            }}
          >
            Page Not Found
          </Typography>

          {/* Description */}
          <Typography
            variant="body1"
            sx={{
              color: "#666",
              mb: 4,
              maxWidth: "400px",
            }}
          >
            Oops! The page you're looking for doesn't exist or has been moved.
            Let's get you back on track.
          </Typography>

          {/* Home Button */}
          <Button
            component={Link}
            to="/"
            variant="contained"
            startIcon={<HomeIcon />}
            sx={{
              bgcolor: "#DB4444",
              color: "white",
              px: 4,
              py: 1.5,
              borderRadius: 1,
              textTransform: "none",
              fontSize: "1rem",
              fontWeight: 500,
              "&:hover": {
                bgcolor: "#c0392b",
              },
            }}
          >
            Back to Home
          </Button>

          {/* Additional Links */}
          <Box sx={{ mt: 4, display: "flex", gap: 3 }}>
            <Typography
              component={Link}
              to="/shop"
              sx={{
                color: "#DB4444",
                textDecoration: "none",
                fontSize: "0.9rem",
                "&:hover": { textDecoration: "underline" },
              }}
            >
              Browse Shop
            </Typography>
            <Typography
              component={Link}
              to="/contact"
              sx={{
                color: "#DB4444",
                textDecoration: "none",
                fontSize: "0.9rem",
                "&:hover": { textDecoration: "underline" },
              }}
            >
              Contact Us
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default NotFound;
