import { Box, Container, IconButton, Paper, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";

import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";
import ComputerIcon from "@mui/icons-material/Computer";
import WatchIcon from "@mui/icons-material/Watch";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import HeadphonesIcon from "@mui/icons-material/Headphones";
import SportsEsportsIcon from "@mui/icons-material/SportsEsports";
import LaptopIcon from "@mui/icons-material/Laptop";
import TabletIcon from "@mui/icons-material/Tablet";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const categories = [
  { name: "Phones", icon: <PhoneIphoneIcon sx={{ fontSize: 36 }} /> },
  { name: "Computers", icon: <ComputerIcon sx={{ fontSize: 36 }} /> },
  { name: "SmartWatch", icon: <WatchIcon sx={{ fontSize: 36 }} /> },
  { name: "Camera", icon: <CameraAltIcon sx={{ fontSize: 36 }} /> },
  { name: "HeadPhones", icon: <HeadphonesIcon sx={{ fontSize: 36 }} /> },
  { name: "Gaming", icon: <SportsEsportsIcon sx={{ fontSize: 36 }} /> },
  { name: "Laptops", icon: <LaptopIcon sx={{ fontSize: 36 }} /> },
  { name: "Tablets", icon: <TabletIcon sx={{ fontSize: 36 }} /> },
];

const CategoryBrowse = () => {
  const navigate = useNavigate();

  const handleCategoryClick = (categoryName) => {
    navigate(`/shop?category=${encodeURIComponent(categoryName)}`);
  };

  return (
    <Box sx={{ py: 8, backgroundColor: "#faf9f5" }}>
      <Container maxWidth="xl">
        <Box sx={{ maxWidth: "1200px", mx: "auto" }}>
          {/* Header */}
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
              Categories
            </Typography>
          </Box>

          {/* Title + Arrows */}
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
              Browse By Category
            </Typography>

            <Box sx={{ display: "flex", gap: 1 }}>
              <IconButton
                className="category-prev"
                sx={{
                  bgcolor: "#ffffff",
                  border: "1px solid rgba(0,0,0,0.08)",
                  width: 44,
                  height: 44,
                  transition: "all 0.2s ease",
                  "&:hover": {
                    bgcolor: "#1a1a1a",
                    color: "#fff",
                    borderColor: "#1a1a1a",
                  },
                }}
              >
                <ArrowBackIosNewIcon sx={{ fontSize: 16 }} />
              </IconButton>

              <IconButton
                className="category-next"
                sx={{
                  bgcolor: "#ffffff",
                  border: "1px solid rgba(0,0,0,0.08)",
                  width: 44,
                  height: 44,
                  transition: "all 0.2s ease",
                  "&:hover": {
                    bgcolor: "#1a1a1a",
                    color: "#fff",
                    borderColor: "#1a1a1a",
                  },
                }}
              >
                <ArrowForwardIosIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Box>
          </Box>

          {/* Slider */}
          <Box>
            <Swiper
              modules={[Navigation]}
              navigation={{
                nextEl: ".category-next",
                prevEl: ".category-prev",
              }}
              spaceBetween={16}
              breakpoints={{
                0: { slidesPerView: 2 },
                480: { slidesPerView: 3 },
                768: { slidesPerView: 4 },
                1024: { slidesPerView: 6 },
              }}
            >
              {categories.map((item, index) => (
                <SwiperSlide key={index}>
                  <Paper
                    elevation={0}
                    onClick={() => handleCategoryClick(item.name)}
                    sx={{
                      width: "100%",
                      aspectRatio: "1/1",
                      maxWidth: 160,
                      borderRadius: "16px",
                      border: "1px solid rgba(0,0,0,0.06)",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 1.5,
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      bgcolor: "#ffffff",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.04)",

                      "&:hover": {
                        bgcolor: "#DB4444",
                        color: "#fff",
                        transform: "translateY(-6px)",
                        boxShadow: "0 12px 32px rgba(219,68,68,0.25)",
                        border: "1px solid #DB4444",
                        "& .category-icon": {
                          transform: "scale(1.1)",
                        },
                      },
                    }}
                  >
                    <Box
                      className="category-icon"
                      sx={{
                        transition: "transform 0.3s ease",
                      }}
                    >
                      {item.icon}
                    </Box>
                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontSize: "0.9rem",
                      }}
                    >
                      {item.name}
                    </Typography>
                  </Paper>
                </SwiperSlide>
              ))}
            </Swiper>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default CategoryBrowse;
