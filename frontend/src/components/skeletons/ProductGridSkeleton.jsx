import React from "react";
import { Grid } from "@mui/material";
import ProductCardSkeleton from "./ProductCardSkeleton";

const ProductGridSkeleton = ({ count = 8 }) => {
  return (
    <Grid container spacing={{ xs: 2, md: 3 }}>
      {Array.from({ length: count }).map((_, index) => (
        <Grid item xs={6} sm={4} md={3} key={index}>
          <ProductCardSkeleton />
        </Grid>
      ))}
    </Grid>
  );
};

export default ProductGridSkeleton;
