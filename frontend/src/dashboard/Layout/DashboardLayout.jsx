import { Box } from "@mui/material";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./Sidebar";
import Home from "../DashboardPages/Home";
import Products from "../DashboardPages/Products";
import Order from "../DashboardPages/Order";
import Navbar from "./Navbar";
import Profile from "../DashboardPages/Profile";
import SupportTickets from "../DashboardPages/SupportTickets";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { getUser } from "../../app/slices/userSlice";

const DashboardLayout = () => {
  const dispatch = useDispatch();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleSidebar = () => {
    // On mobile, toggle mobile drawer; on desktop, toggle desktop sidebar
    if (window.innerWidth < 900) {
      setMobileOpen((prev) => !prev);
    } else {
      setSidebarOpen((prev) => !prev);
    }
  };

  const handleMobileClose = () => {
    setMobileOpen(false);
  };

  useEffect(() => {
    dispatch(getUser());
  }, [dispatch]);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        bgcolor: "#F7F6F4",
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
    >
      {/* Top Navbar */}
      <Navbar toggleSidebar={toggleSidebar} />

      {/* Main Content Area */}
      <Box sx={{ display: "flex", flex: 1 }}>
        {/* Sidebar */}
        <Sidebar open={sidebarOpen} mobileOpen={mobileOpen} onMobileClose={handleMobileClose} />

        {/* Page Content */}
        <Box
          component="main"
          sx={{
            flex: 1,
            minWidth: 0,
            minHeight: "calc(100vh - 72px)",
            p: { xs: "24px 20px 48px", md: "36px 40px 48px" },
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: "28px",
            ml: { xs: 0, md: sidebarOpen ? "272px" : 0 },
            transition: "margin-left 0.3s ease",
          }}
        >
          <Routes>
            <Route index element={<Home />} />
            <Route path="products" element={<Products />} />
            <Route path="orders" element={<Order />} />
            <Route path="profile" element={<Profile />} />
              <Route path="tickets" element={<SupportTickets />} />
          </Routes>
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardLayout;
