import React from "react";
import {
  Box,
  Grid,
  Typography,
  List,
  ListItem,
  ListItemText,
  Container,
} from "@mui/material";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { useNavigate } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import { ArrowRightAlt } from "@mui/icons-material";
import AppleIcon from "@mui/icons-material/Apple";

const categories = [
  { name: "Woman's Fashion", category: "women" },
  { name: "Men's Fashion", category: "men" },
  { name: "Electronics", category: "electronics" },
  { name: "Home & Lifestyle", category: "home" },
  { name: "Medicine", category: "medicine" },
  { name: "Baby's & Toys", category: "toys" },
  { name: "Health & Beauty", category: "beauty" },
  { name: "Groceries & Pets", category: "groceries" },
];

const slides = [
  {
    brand: "iPhone 15 Pro",
    heading: "Up to 10% off Voucher",
    // Clean iPhone image with transparent background
    image: "https://pngimg.com/d/iphone_14_PNG24.png",
    hasAppleLogo: true,
  },
  {
    brand: "MacBook Pro",
    heading: "Special Discount",
    image: "/macbook.png",
    hasAppleLogo: true,
  },
  {
    brand: "Apple Watch",
    heading: "Limited Time Offer",
    image: "/hero.png",
    hasAppleLogo: true,
  },
];

const HeroSection = () => {
  const navigate = useNavigate();

  const handleCategoryClick = (category) => {
    navigate(`/shop?category=${category}`);
  };

  return (
    <Box sx={{ width: "100%", py: 4, backgroundColor: "#faf9f5" }}>
      <Container maxWidth="xl">
        <Grid container spacing={3}>
          {/* LEFT CATEGORY - Hidden on mobile */}
          <Grid size={{ xs: 12, md: 3 }} sx={{ display: { xs: "none", md: "block" } }}>
            <Box
              sx={{
                backgroundColor: "#ffffff",
                borderRadius: "16px",
                padding: "16px 8px",
                height: "100%",
                boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
              }}
            >
              <List disablePadding>
                {categories.map((cat, index) => (
                  <ListItem
                    key={index}
                    onClick={() => handleCategoryClick(cat.category)}
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      cursor: "pointer",
                      borderRadius: "10px",
                      mb: 0.5,
                      transition: "all 0.2s ease",
                      "&:hover": {
                        backgroundColor: "rgba(219,68,68,0.06)",
                        "& .MuiListItemText-primary": {
                          color: "#DB4444",
                        },
                        "& .MuiSvgIcon-root": {
                          color: "#DB4444",
                          transform: "translateX(4px)",
                        },
                      },
                    }}
                  >
                    <ListItemText
                      primary={cat.name}
                      primaryTypographyProps={{
                        fontSize: "0.9rem",
                        fontWeight: 500,
                        color: "#1a1a1a",
                        transition: "color 0.2s ease",
                      }}
                    />
                    <ChevronRightIcon
                      fontSize="small"
                      sx={{
                        color: "#999",
                        transition: "all 0.2s ease",
                      }}
                    />
                  </ListItem>
                ))}
              </List>
            </Box>
          </Grid>

          {/* RIGHT SLIDER */}
          <Grid size={{ xs: 12, md: 9 }} sx={{ height: { xs: "50vh", md: "60vh" } }}>
            <Swiper
              modules={[Pagination, Autoplay]}
              slidesPerView={1}
              pagination={{
                clickable: true,
                bulletClass: "swiper-pagination-bullet",
                bulletActiveClass: "swiper-pagination-bullet-active",
              }}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              style={{
                background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)",
                borderRadius: "20px",
                height: "100%",
                width: "100%",
                boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
              }}
            >
              {slides.map((slide, index) => (
                <SwiperSlide key={index}>
                  <Grid
                    container
                    alignItems="center"
                    justifyContent="space-between"
                    sx={{ height: "100%", px: { xs: 4, md: 8 } }}
                  >
                    {/* TEXT */}
                    <Grid size={{ xs: 12, md: 6 }}>
                      {/* Brand with Apple Logo */}
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                          mb: 1.5,
                        }}
                      >
                        {slide.hasAppleLogo && (
                          <AppleIcon
                            sx={{
                              color: "#fff",
                              fontSize: { xs: "1.2rem", md: "1.5rem" },
                            }}
                          />
                        )}
                        <Typography
                          sx={{
                            color: "rgba(255,255,255,0.8)",
                            fontWeight: 500,
                            fontSize: { xs: "0.8rem", md: "0.95rem" },
                          }}
                        >
                          {slide.brand}
                        </Typography>
                      </Box>

                      <Typography
                        variant="h3"
                        sx={{
                          color: "#fff",
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontWeight: 700,
                          mb: { xs: 2, md: 3 },
                          lineHeight: 1.2,
                          letterSpacing: "-0.02em",
                          fontSize: { xs: "1.5rem", sm: "2rem", md: "3rem" },
                        }}
                      >
                        {slide.heading}
                      </Typography>

                      <Box
                        display="flex"
                        alignItems="center"
                        sx={{
                          color: "#fff",
                          cursor: "pointer",
                          gap: 1,
                          width: "fit-content",
                          pb: 0.5,
                          borderBottom: "2px solid transparent",
                          transition: "all 0.3s ease",
                          "&:hover": {
                            borderBottomColor: "#DB4444",
                            color: "#DB4444",
                          },
                          "&:hover .arrow-icon": {
                            transform: "translateX(4px)",
                          },
                        }}
                      >
                        <Typography
                          sx={{
                            fontWeight: 500,
                            fontSize: "0.95rem",
                          }}
                        >
                          Shop Now
                        </Typography>
                        <ArrowRightAlt
                          className="arrow-icon"
                          sx={{ transition: "transform 0.3s ease" }}
                        />
                      </Box>
                    </Grid>

                    {/* IMAGE - Enhanced with glow effect for transparent bg look */}
                    <Grid
                      size={{ xs: 12, md: 6 }}
                      display="flex"
                      justifyContent="flex-end"
                      alignItems="center"
                    >
                      <Box
                        sx={{
                          position: "relative",
                          width: "100%",
                          height: "100%",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          overflow: "hidden",
                        }}
                      >
                        {/* Animated glow effect behind image */}
                        <Box
                          sx={{
                            position: "absolute",
                            width: "70%",
                            height: "70%",
                            background: "radial-gradient(ellipse, rgba(219,68,68,0.2) 0%, rgba(219,68,68,0.1) 40%, transparent 70%)",
                            filter: "blur(50px)",
                            zIndex: 0,
                            animation: "pulse 3s ease-in-out infinite",
                            "@keyframes pulse": {
                              "0%, 100%": { opacity: 0.6, transform: "scale(1)" },
                              "50%": { opacity: 1, transform: "scale(1.1)" },
                            },
                          }}
                        />
                        {/* Secondary subtle white glow */}
                        <Box
                          sx={{
                            position: "absolute",
                            width: "50%",
                            height: "50%",
                            background: "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 60%)",
                            filter: "blur(30px)",
                            zIndex: 0,
                          }}
                        />
                        <Box
                          component="img"
                          src={slide.image}
                          alt={slide.brand}
                          sx={{
                            position: "relative",
                            zIndex: 1,
                            width: "85%",
                            maxHeight: 320,
                            objectFit: "contain",
                            filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.5)) brightness(1.02) contrast(1.05)",
                            transition: "all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                            "&:hover": {
                              transform: "scale(1.08) translateY(-8px) rotateY(5deg)",
                              filter: "drop-shadow(0 30px 60px rgba(0,0,0,0.6)) brightness(1.05) contrast(1.08)",
                            },
                          }}
                        />
                      </Box>
                    </Grid>
                  </Grid>
                </SwiperSlide>
              ))}
            </Swiper>
          </Grid>
        </Grid>
      </Container>

      {/* Custom Swiper Pagination Styles */}
      <style>
        {`
          .swiper-pagination-bullet {
            width: 10px;
            height: 10px;
            background: rgba(255,255,255,0.4);
            opacity: 1;
            transition: all 0.3s ease;
          }
          .swiper-pagination-bullet-active {
            background: #DB4444;
            width: 24px;
            border-radius: 5px;
          }
        `}
      </style>
    </Box>
  );
};

export default HeroSection;
