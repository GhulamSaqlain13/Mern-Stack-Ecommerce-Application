import React from "react";
import { Box, Grid, Typography, Container } from "@mui/material";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import HeadsetMicOutlinedIcon from "@mui/icons-material/HeadsetMicOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";

const ShippingPage = () => {
  const features = [
    {
      icon: <LocalShippingOutlinedIcon sx={{ fontSize: 32 }} />,
      title: "FREE AND FAST DELIVERY",
      desc: "Free delivery for all orders over $140",
    },
    {
      icon: <HeadsetMicOutlinedIcon sx={{ fontSize: 32 }} />,
      title: "24/7 CUSTOMER SERVICE",
      desc: "Friendly 24/7 customer support",
    },
    {
      icon: <VerifiedUserOutlinedIcon sx={{ fontSize: 32 }} />,
      title: "MONEY BACK GUARANTEE",
      desc: "We return money within 30 days",
    },
  ];

  return (
    <Box sx={{ py: 10, backgroundColor: "#faf9f5" }}>
      <Container maxWidth="lg">
        <Grid container spacing={4} justifyContent="center">
          {features.map((item, index) => (
            <Grid size={{ xs: 12, md: 4 }} key={index}>
              <Box
                sx={{
                  textAlign: "center",
                  p: 4,
                  borderRadius: "20px",
                  backgroundColor: "#ffffff",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: "0 12px 32px rgba(0,0,0,0.08)",
                    "& .icon-circle": {
                      bgcolor: "#DB4444",
                      color: "#fff",
                      transform: "scale(1.1)",
                    },
                  },
                }}
              >
                {/* Icon Circle */}
                <Box
                  className="icon-circle"
                  sx={{
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    backgroundColor: "#1a1a1a",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 24px",
                    transition: "all 0.3s ease",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                  }}
                >
                  {item.icon}
                </Box>

                {/* Title */}
                <Typography
                  sx={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.95rem",
                    letterSpacing: "0.05em",
                    color: "#1a1a1a",
                    mb: 1.5,
                  }}
                >
                  {item.title}
                </Typography>

                {/* Description */}
                <Typography
                  sx={{
                    fontSize: "0.875rem",
                    color: "#666",
                    lineHeight: 1.6,
                  }}
                >
                  {item.desc}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default ShippingPage;
