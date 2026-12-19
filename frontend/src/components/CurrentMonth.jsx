import { Box, Typography, Grid, Button, Container } from "@mui/material";
import ProductCard from "./ProductCard";
import { useDispatch, useSelector } from "react-redux";
import {
  getcurrentMonthProducts,
  clearError,
} from "../app/slices/productSlice";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Loader from "./Loader";
import { useToast } from "../context/ToastContext";

const CurrentMonth = () => {
  const dispatch = useDispatch();
  const navigateTo = useNavigate();
  const toast = useToast();

  // Access the products state from Redux
  const { products, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
    dispatch(getcurrentMonthProducts());
  }, [dispatch, error]);

  const handleNavigate = () => {
    navigateTo("/shop");
  };

  return (
    <>
      {loading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "300px",
            backgroundColor: "#ffffff",
          }}
        >
          <Typography sx={{ color: "#666" }}>Loading...</Typography>
        </Box>
      ) : error ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "200px",
          }}
        >
          <Typography sx={{ color: "#DB4444" }}>
            {error?.data?.message || error.error}
          </Typography>
        </Box>
      ) : (
        <Box sx={{ py: 8, backgroundColor: "#ffffff" }}>
          <Container maxWidth="xl">
            <Box sx={{ maxWidth: "1200px", mx: "auto" }}>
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
                  This Month
                </Typography>
              </Box>

              {/* Title + Button */}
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
                  Best Selling Products
                </Typography>
                <Button
                  onClick={handleNavigate}
                  variant="contained"
                  sx={{
                    bgcolor: "#DB4444",
                    color: "#fff",
                    px: 3.5,
                    py: 1.25,
                    borderRadius: "10px",
                    fontWeight: 600,
                    fontSize: "0.875rem",
                    boxShadow: "0 4px 12px rgba(219,68,68,0.25)",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      bgcolor: "#c23b3b",
                      transform: "translateY(-2px)",
                      boxShadow: "0 6px 16px rgba(219,68,68,0.35)",
                    },
                  }}
                >
                  View All
                </Button>
              </Box>

              {/* Products Grid */}
              <Grid container spacing={3}>
                {products?.slice(0, 4).map((product, index) => (
                  <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                    <ProductCard product={product} />
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Container>
        </Box>
      )}
    </>
  );
};

export default CurrentMonth;
