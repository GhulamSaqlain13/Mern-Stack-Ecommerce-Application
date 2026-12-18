import React from "react";
import { Box, Container, Grid, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Card = ({ image, title, desc, onClick }) => {
  return (
    <Box
      onClick={onClick}
      sx={{
        position: "relative",
        height: "100%",
        borderRadius: "20px",
        overflow: "hidden",
        background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)",
        cursor: "pointer",
        transition: "all 0.4s ease",
        "&:hover": {
          transform: "scale(1.02)",
          boxShadow: "0 16px 40px rgba(0,0,0,0.2)",
          "& img": {
            transform: "scale(1.08)",
          },
          "& .shop-link": {
            color: "#DB4444",
            gap: "12px",
          },
        },
      }}
    >
      <Box
        component="img"
        src={image}
        sx={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transition: "transform 0.5s ease",
        }}
      />

      {/* Gradient Overlay */}
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "60%",
          background:
            "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 100%)",
        }}
      />

      {/* Content Overlay */}
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          p: 3,
          color: "#fff",
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 600,
            fontSize: "1.25rem",
            mb: 0.5,
          }}
        >
          {title}
        </Typography>
        {desc && (
          <Typography
            variant="body2"
            sx={{
              color: "rgba(255,255,255,0.7)",
              fontSize: "0.85rem",
              mb: 1.5,
              lineHeight: 1.5,
            }}
          >
            {desc}
          </Typography>
        )}

        <Box
          className="shop-link"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            color: "#fff",
            fontSize: "0.9rem",
            fontWeight: 500,
            transition: "all 0.3s ease",
            width: "fit-content",
            borderBottom: "1px solid currentColor",
            pb: 0.25,
          }}
        >
          Shop Now
          <Box component="span" sx={{ fontSize: "1.1rem" }}>
            {"\u2192"}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

const NewArrival = () => {
  const navigate = useNavigate();

  const handleShopClick = (category) => {
    navigate(`/shop?category=${category}`);
  };

  return (
    <Box sx={{ py: 8, backgroundColor: "#faf9f5" }}>
      <Container maxWidth="lg">
        {/* Header Section */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box
            sx={{
              width: 4,
              height: 32,
              bgcolor: "#DB4444",
              borderRadius: "2px",
            }}
          />
          <Typography
            sx={{
              color: "#DB4444",
              fontWeight: 600,
              fontSize: "0.9rem",
              letterSpacing: "0.05em",
            }}
          >
            Featured
          </Typography>
        </Box>

        {/* Title */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mt: 2,
            mb: 4,
          }}
        >
          <Typography
            variant="h4"
            sx={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              color: "#1a1a1a",
              letterSpacing: "-0.01em",
            }}
          >
            New Arrivals
          </Typography>
        </Box>

        {/* Layout */}
        <Grid container spacing={3}>
          {/* LEFT BIG CARD */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box height={{ xs: 400, md: 600 }}>
              <Card
                image="/playstation.png"
                title="PlayStation 5"
                desc="Black and White version of the PS5 coming out on sale."
                onClick={() => handleShopClick("gaming")}
              />
            </Box>
          </Grid>

          {/* RIGHT SIDE */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Grid container spacing={3} height="100%">
              {/* TOP CARD */}
              <Grid size={{ xs: 12 }}>
                <Box height={280}>
                  <Card
                    image="/woman-wearing.png"
                    title="Women's Collections"
                    desc="Featured women collections that give you another vibe."
                    onClick={() => handleShopClick("women")}
                  />
                </Box>
              </Grid>

              {/* BOTTOM CARDS */}
              <Grid size={{ xs: 12 }}>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 6 }}>
                    <Box height={280}>
                      <Card
                        image="/Speaker.png"
                        title="Speakers"
                        desc="Amazon wireless speakers"
                        onClick={() => handleShopClick("electronics")}
                      />
                    </Box>
                  </Grid>

                  <Grid size={{ xs: 6 }}>
                    <Box height={280}>
                      <Card
                        image="/perfumes.png"
                        title="Perfume"
                        desc="GUCCI INTENSE OUD EDP"
                        onClick={() => handleShopClick("beauty")}
                      />
                    </Box>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default NewArrival;
