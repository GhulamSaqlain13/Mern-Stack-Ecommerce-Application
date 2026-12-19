import React from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardMedia,
  IconButton,
  Rating,
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../app/slices/cartSlice";
import { useToast } from "../context/ToastContext";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const toast = useToast();
  const { isAuthenticated } = useSelector((state) => state.user);

  if (!product) return null;

  const handleAddToCart = (e) => {
    e.preventDefault(); // Prevent Link navigation
    e.stopPropagation();

    if (!isAuthenticated) {
      toast.error("Please login to add items to cart");
      navigate("/login");
      return;
    }

    dispatch(addToCart({ productId: product._id, quantity: 1 }));
    toast.success("Added to cart!");
  };

  return (
    <Link
      to={`/product/${product._id}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <Card
        sx={{
          boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
          borderRadius: { xs: "12px", md: "16px" },
          maxWidth: { xs: "100%", sm: 280 },
          width: "100%",
          bgcolor: "#ffffff",
          border: "1px solid rgba(0,0,0,0.04)",
          transition: "all 0.3s ease",
          overflow: "hidden",
          "&:hover": {
            boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
            transform: { xs: "none", md: "translateY(-4px)" },
            "& .add-to-cart": {
              opacity: 1,
              transform: "translateY(0)",
            },
            "& .product-image": {
              transform: "scale(1.05)",
            },
          },
        }}
      >
        {/* Image Section */}
        <Box
          sx={{
            position: "relative",
            bgcolor: "#f8f8f6",
            padding: "20px",
            overflow: "hidden",
          }}
        >
          {/* Icons */}
          <Box
            sx={{
              position: "absolute",
              right: 12,
              top: 12,
              display: "flex",
              flexDirection: "column",
              gap: 1,
              zIndex: 2,
            }}
          >
            <IconButton
              size="small"
              sx={{
                bgcolor: "#ffffff",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                transition: "all 0.2s ease",
                "&:hover": {
                  bgcolor: "#DB4444",
                  color: "#fff",
                  transform: "scale(1.1)",
                },
              }}
            >
              <FavoriteBorderIcon fontSize="small" />
            </IconButton>
            <IconButton
              size="small"
              sx={{
                bgcolor: "#ffffff",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                transition: "all 0.2s ease",
                "&:hover": {
                  bgcolor: "#1a1a1a",
                  color: "#fff",
                  transform: "scale(1.1)",
                },
              }}
            >
              <VisibilityOutlinedIcon fontSize="small" />
            </IconButton>
          </Box>

          <CardMedia
            className="product-image"
            component="img"
            image={
              product.images && product.images.length > 0
                ? product.images[0].url
                : "/placeholder.png"
            }
            alt={product.title}
            sx={{
              height: { xs: 140, sm: 180 },
              objectFit: "contain",
              transition: "transform 0.4s ease",
            }}
          />

          {/* Add to Cart Button */}
          <Box
            className="add-to-cart"
            onClick={handleAddToCart}
            sx={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              bgcolor: "#1a1a1a",
              color: "#fff",
              textAlign: "center",
              py: 1.5,
              fontWeight: 500,
              fontSize: "0.875rem",
              cursor: "pointer",
              opacity: 0,
              transform: "translateY(100%)",
              transition: "all 0.3s ease",
              "&:hover": {
                bgcolor: "#DB4444",
              },
            }}
          >
            Add to Cart
          </Box>
        </Box>

        {/* Content */}
        <CardContent sx={{ p: { xs: 1.5, sm: 2.5 } }}>
          <Typography
            sx={{
              fontSize: { xs: "0.8rem", sm: "0.95rem" },
              fontWeight: 600,
              color: "#1a1a1a",
              mb: 0.5,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {product.title}
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
            <Typography
              sx={{
                color: "#DB4444",
                fontWeight: 700,
                fontSize: { xs: "0.95rem", sm: "1.1rem" },
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              ${product.price}
            </Typography>
            {product.originalPrice && (
              <Typography
                sx={{
                  color: "#999",
                  textDecoration: "line-through",
                  fontSize: "0.85rem",
                }}
              >
                ${product.originalPrice}
              </Typography>
            )}
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <Rating
              value={product.rating || 4}
              readOnly
              size="small"
              sx={{
                "& .MuiRating-iconFilled": {
                  color: "#FFB800",
                },
              }}
            />
            <Typography
              sx={{
                fontSize: "0.75rem",
                color: "#999",
                ml: 0.5,
              }}
            >
              ({product.reviews || 0})
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Link>
  );
};

export default ProductCard;
