import React from "react";
import { Box, Container, Typography, Button, Paper, Grid } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { Link } from "react-router-dom";

const WishlistPage = () => {
  // This would typically come from Redux/context
  const wishlistItems = [];

  return (
    <Box sx={{ bgcolor: "#faf9f5", minHeight: "100vh", py: 8 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
            <Box
              sx={{
                width: 15,
                height: 30,
                bgcolor: "#DB4444",
                borderRadius: 1,
              }}
            />
            <Typography sx={{ color: "#DB4444", fontWeight: 600 }}>
              My Wishlist
            </Typography>
          </Box>
          <Typography
            variant="h4"
            sx={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              color: "#1a1a1a",
            }}
          >
            Saved Items
          </Typography>
        </Box>

        {wishlistItems.length === 0 ? (
          // Empty State
          <Paper
            elevation={0}
            sx={{
              p: 8,
              borderRadius: "20px",
              bgcolor: "#fff",
              boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
              textAlign: "center",
            }}
          >
            <Box
              sx={{
                width: 120,
                height: 120,
                borderRadius: "50%",
                bgcolor: "rgba(219, 68, 68, 0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mx: "auto",
                mb: 4,
              }}
            >
              <FavoriteIcon sx={{ fontSize: 48, color: "#DB4444" }} />
            </Box>
            <Typography
              variant="h5"
              sx={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 600,
                color: "#1a1a1a",
                mb: 2,
              }}
            >
              Your Wishlist is Empty
            </Typography>
            <Typography
              sx={{
                color: "#666",
                mb: 4,
                maxWidth: 400,
                mx: "auto",
              }}
            >
              Save items you love by clicking the heart icon on any product.
              They'll appear here for easy access later.
            </Typography>
            <Button
              component={Link}
              to="/shop"
              variant="contained"
              startIcon={<ShoppingCartIcon />}
              sx={{
                bgcolor: "#DB4444",
                px: 4,
                py: 1.5,
                borderRadius: "12px",
                fontWeight: 500,
                "&:hover": {
                  bgcolor: "#c23b3b",
                },
              }}
            >
              Start Shopping
            </Button>
          </Paper>
        ) : (
          // Wishlist Items Grid
          <Grid container spacing={3}>
            {wishlistItems.map((item, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={index}>
                {/* Product cards would go here */}
              </Grid>
            ))}
          </Grid>
        )}

        {/* Features */}
        <Grid container spacing={3} sx={{ mt: 6 }}>
          {[
            {
              title: "Save Your Favorites",
              desc: "Keep track of products you love",
            },
            {
              title: "Price Drop Alerts",
              desc: "Get notified when prices change",
            },
            {
              title: "Quick Checkout",
              desc: "Move items to cart with one click",
            },
          ].map((feature, index) => (
            <Grid size={{ xs: 12, md: 4 }} key={index}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: "16px",
                  bgcolor: "#fff",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                  textAlign: "center",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 600,
                    color: "#1a1a1a",
                    mb: 1,
                  }}
                >
                  {feature.title}
                </Typography>
                <Typography sx={{ color: "#666", fontSize: "0.875rem" }}>
                  {feature.desc}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default WishlistPage;
