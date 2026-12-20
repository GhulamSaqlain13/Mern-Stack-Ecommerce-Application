import React from "react";
import { Box, Card, CardContent, Skeleton } from "@mui/material";

const ProductCardSkeleton = () => {
  return (
    <Card
      sx={{
        boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
        borderRadius: { xs: "12px", md: "16px" },
        maxWidth: { xs: "100%", sm: 280 },
        width: "100%",
        bgcolor: "#ffffff",
        border: "1px solid rgba(0,0,0,0.04)",
        overflow: "hidden",
      }}
    >
      {/* Image Skeleton */}
      <Box
        sx={{
          bgcolor: "#f8f8f6",
          padding: "20px",
        }}
      >
        <Skeleton
          variant="rectangular"
          animation="wave"
          sx={{
            height: { xs: 140, sm: 180 },
            borderRadius: "8px",
          }}
        />
      </Box>

      {/* Content Skeleton */}
      <CardContent sx={{ p: { xs: 1.5, sm: 2.5 } }}>
        {/* Title */}
        <Skeleton
          variant="text"
          animation="wave"
          sx={{ fontSize: { xs: "0.8rem", sm: "0.95rem" }, mb: 0.5 }}
        />

        {/* Price */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
          <Skeleton variant="text" animation="wave" width={60} height={28} />
          <Skeleton variant="text" animation="wave" width={40} height={20} />
        </Box>

        {/* Rating */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <Skeleton variant="text" animation="wave" width={100} height={20} />
          <Skeleton variant="text" animation="wave" width={30} height={16} />
        </Box>
      </CardContent>
    </Card>
  );
};

export default ProductCardSkeleton;
