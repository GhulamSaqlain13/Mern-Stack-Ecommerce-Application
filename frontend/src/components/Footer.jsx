import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  Button,
  IconButton,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import SendIcon from "@mui/icons-material/Send";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

const Footer = () => {
  return (
    <Box
      sx={{
        bgcolor: "#1a1a1a",
        color: "#fff",
        pt: { xs: 6, md: 10 },
        pb: 4,
        px: { xs: 2, md: 0 },
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 6 }}>
          {/* Column 1 - Subscribe */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography
              variant="h5"
              sx={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                mb: 3,
                letterSpacing: "-0.01em",
              }}
            >
              Exclusive
            </Typography>

            <Typography
              sx={{
                fontSize: "1rem",
                fontWeight: 500,
                mb: 1.5,
              }}
            >
              Subscribe
            </Typography>

            <Typography
              sx={{
                fontSize: "0.875rem",
                color: "rgba(255,255,255,0.6)",
                mb: 2.5,
              }}
            >
              Get 10% off your first order
            </Typography>

            <Box
              sx={{
                display: "flex",
                gap: 1,
              }}
            >
              <TextField
                placeholder="Enter your email"
                size="small"
                variant="outlined"
                sx={{
                  flex: 1,
                  "& .MuiOutlinedInput-root": {
                    bgcolor: "rgba(255,255,255,0.05)",
                    borderRadius: "10px",
                    "& fieldset": {
                      borderColor: "rgba(255,255,255,0.1)",
                    },
                    "&:hover fieldset": {
                      borderColor: "rgba(255,255,255,0.2)",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#DB4444",
                    },
                  },
                  "& .MuiInputBase-input": {
                    color: "#fff",
                    fontSize: "0.875rem",
                    "&::placeholder": {
                      color: "rgba(255,255,255,0.4)",
                      opacity: 1,
                    },
                  },
                }}
              />
              <Button
                variant="contained"
                sx={{
                  minWidth: "48px",
                  width: "48px",
                  height: "40px",
                  bgcolor: "#DB4444",
                  borderRadius: "10px",
                  "&:hover": {
                    bgcolor: "#c23b3b",
                    transform: "scale(1.05)",
                  },
                  transition: "all 0.2s ease",
                }}
              >
                <SendIcon sx={{ fontSize: "18px" }} />
              </Button>
            </Box>
          </Grid>

          {/* Column 2 - Support */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography
              variant="h6"
              sx={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 600,
                mb: 3,
              }}
            >
              Support
            </Typography>
            <Typography
              sx={{
                fontSize: "0.875rem",
                color: "rgba(255,255,255,0.7)",
                lineHeight: 1.8,
              }}
            >
              456 Commerce Street,
              <br />
              New York, NY 10001, USA
            </Typography>
            <Typography
              sx={{
                mt: 2,
                fontSize: "0.875rem",
                color: "rgba(255,255,255,0.7)",
              }}
            >
              hello@exclusive.com
            </Typography>
            <Typography
              sx={{
                mt: 1,
                fontSize: "0.875rem",
                color: "rgba(255,255,255,0.7)",
              }}
            >
              +1 (555) 123-4567
            </Typography>
          </Grid>

          {/* Column 3 - Account */}
          <Grid size={{ xs: 12, sm: 6, md: 2 }}>
            <Typography
              variant="h6"
              sx={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 600,
                mb: 3,
              }}
            >
              Account
            </Typography>
            {[
              { label: "My Account", path: "/account" },
              { label: "Login / Register", path: "/login" },
              { label: "Cart", path: "/cart" },
              { label: "Wishlist", path: "/wishlist" },
              { label: "Shop", path: "/shop" },
            ].map((item) => (
              <Typography key={item.label} sx={{ mb: 1.5 }}>
                <Box
                  component={RouterLink}
                  to={item.path}
                  sx={{
                    color: "rgba(255,255,255,0.7)",
                    fontSize: "0.875rem",
                    transition: "all 0.2s ease",
                    textDecoration: "none",
                    "&:hover": {
                      color: "#DB4444",
                    },
                  }}
                >
                  {item.label}
                </Box>
              </Typography>
            ))}
          </Grid>

          {/* Column 4 - Quick Link */}
          <Grid size={{ xs: 12, sm: 6, md: 2 }}>
            <Typography
              variant="h6"
              sx={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 600,
                mb: 3,
              }}
            >
              Quick Link
            </Typography>
            {[
              { label: "Privacy Policy", path: "/privacy-policy" },
              { label: "Terms Of Use", path: "/terms-of-use" },
              { label: "FAQ", path: "/faq" },
              { label: "Contact", path: "/contact" },
            ].map((item) => (
              <Typography key={item.label} sx={{ mb: 1.5 }}>
                <Box
                  component={RouterLink}
                  to={item.path}
                  sx={{
                    color: "rgba(255,255,255,0.7)",
                    fontSize: "0.875rem",
                    transition: "all 0.2s ease",
                    textDecoration: "none",
                    "&:hover": {
                      color: "#DB4444",
                    },
                  }}
                >
                  {item.label}
                </Box>
              </Typography>
            ))}
          </Grid>

          {/* Column 5 - Download App */}
          <Grid size={{ xs: 12, sm: 6, md: 2 }}>
            <Typography
              variant="h6"
              sx={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 600,
                mb: 3,
              }}
            >
              Download App
            </Typography>

            <Typography
              sx={{
                fontSize: "0.75rem",
                color: "rgba(255,255,255,0.5)",
                mb: 2,
              }}
            >
              Save $3 with App New User Only
            </Typography>

            <Box
              sx={{
                width: "90px",
                height: "90px",
                bgcolor: "#fff",
                borderRadius: "12px",
                p: 1.5,
                mb: 3,
              }}
            >
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/QR_code_example.svg"
                alt="QR"
                style={{ width: "100%", height: "100%" }}
              />
            </Box>

            {/* Social Icons */}
            <Box sx={{ display: "flex", gap: 1 }}>
              {[FacebookIcon, TwitterIcon, InstagramIcon, LinkedInIcon].map(
                (Icon, index) => (
                  <IconButton
                    key={index}
                    sx={{
                      color: "rgba(255,255,255,0.7)",
                      bgcolor: "rgba(255,255,255,0.05)",
                      borderRadius: "10px",
                      width: "36px",
                      height: "36px",
                      transition: "all 0.2s ease",
                      "&:hover": {
                        bgcolor: "#DB4444",
                        color: "#fff",
                        transform: "translateY(-2px)",
                      },
                    }}
                  >
                    <Icon sx={{ fontSize: "18px" }} />
                  </IconButton>
                )
              )}
            </Box>
          </Grid>
        </Grid>

        {/* Bottom copyright */}
        <Box
          sx={{
            textAlign: "center",
            mt: 8,
            pt: 4,
            borderTop: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <Typography
            sx={{
              fontSize: "0.875rem",
              color: "rgba(255,255,255,0.4)",
            }}
          >
            &copy; Copyright Exclusive 2024. All rights reserved
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
