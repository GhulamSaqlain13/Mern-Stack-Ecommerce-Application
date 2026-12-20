import React from "react";
import { Box, Container, Grid, Skeleton } from "@mui/material";

const ProductDetailSkeleton = () => {
  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ maxWidth: "1200px", mx: "auto" }}>
        <Grid container spacing={4}>
          {/* Image Gallery */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: "flex", gap: 2 }}>
              {/* Thumbnails */}
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton
                    key={i}
                    variant="rectangular"
                    animation="wave"
                    width={80}
                    height={80}
                    sx={{ borderRadius: 2 }}
                  />
                ))}
              </Box>
              {/* Main Image */}
              <Skeleton
                variant="rectangular"
                animation="wave"
                sx={{
                  flex: 1,
                  height: { xs: 300, md: 450 },
                  borderRadius: 2,
                }}
              />
            </Box>
          </Grid>

          {/* Product Info */}
          <Grid item xs={12} md={6}>
            {/* Title */}
            <Skeleton
              variant="text"
              animation="wave"
              sx={{ fontSize: "2rem", width: "80%", mb: 1 }}
            />

            {/* Rating */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <Skeleton variant="text" animation="wave" width={120} height={24} />
              <Skeleton variant="text" animation="wave" width={80} height={20} />
            </Box>

            {/* Price */}
            <Skeleton
              variant="text"
              animation="wave"
              width={100}
              height={40}
              sx={{ mb: 2 }}
            />

            {/* Description */}
            <Skeleton variant="text" animation="wave" width="100%" />
            <Skeleton variant="text" animation="wave" width="100%" />
            <Skeleton variant="text" animation="wave" width="70%" sx={{ mb: 3 }} />

            {/* Quantity Selector */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
              <Skeleton
                variant="rectangular"
                animation="wave"
                width={120}
                height={45}
                sx={{ borderRadius: 1 }}
              />
              <Skeleton
                variant="rectangular"
                animation="wave"
                width={180}
                height={45}
                sx={{ borderRadius: 1 }}
              />
            </Box>

            {/* Additional Info */}
            <Box sx={{ mt: 4 }}>
              <Skeleton variant="text" animation="wave" width="40%" height={24} />
              <Skeleton variant="text" animation="wave" width="35%" height={24} />
              <Skeleton variant="text" animation="wave" width="50%" height={24} />
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default ProductDetailSkeleton;
