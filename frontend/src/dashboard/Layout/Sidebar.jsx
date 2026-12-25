import { NavLink, useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Dialog,
  DialogTitle,
  DialogActions,
  Button,
  Drawer,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { logOutUser } from "../../app/slices/userSlice";

const DashboardIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinejoin="round"
  >
    <path d="M4 11l8-6.5 8 6.5V20h-5.5v-5.5h-5V20H4z" />
  </svg>
);

const ProductsIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinejoin="round"
  >
    <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
    <path d="M4 7.5l8 4.5 8-4.5M12 12v9" />
  </svg>
);

const OrdersIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 7h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8z" />
    <path d="M9 7a3 3 0 0 1 6 0" />
  </svg>
);

const ProfileIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
  >
    <circle cx="12" cy="8.5" r="3.5" />
    <path d="M5 20a7 7 0 0 1 14 0" />
  </svg>
);

const LogoutIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M9 8l-4 4 4 4M5 12h11" />
  </svg>
);

const TicketsIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 5v2M15 11v2M15 17v2M5 5h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 0 0-4V7a2 2 0 0 1 2-2z" />
  </svg>
);

const navItems = [
  { label: "Dashboard", path: "/dashboard", icon: <DashboardIcon />, end: true },
  { label: "Products", path: "/dashboard/products", icon: <ProductsIcon /> },
  { label: "Orders", path: "/dashboard/orders", icon: <OrdersIcon /> },
  { label: "Support Tickets", path: "/dashboard/tickets", icon: <TicketsIcon /> },
  { label: "Profile", path: "/dashboard/profile", icon: <ProfileIcon /> },
];

const Sidebar = ({ open, mobileOpen, onMobileClose }) => {
  const [logoutOpen, setLogoutOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    setLogoutOpen(true);
  };

  const handleCancel = () => {
    setLogoutOpen(false);
  };

  const handleConfirmLogout = () => {
    dispatch(logOutUser());
    setLogoutOpen(false);
    navigate("/login");
  };

  // Shared sidebar content
  const SidebarContent = ({ isMobile = false }) => (
    <>
      {/* Mobile Close Button */}
      {isMobile && (
        <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 1 }}>
          <IconButton onClick={onMobileClose} sx={{ color: "#fff" }}>
            <CloseIcon />
          </IconButton>
        </Box>
      )}

      {/* Main Menu Label */}
      <Typography
        sx={{
          fontSize: "11px",
          fontWeight: 600,
          letterSpacing: "0.12em",
          color: "#78716C",
          px: "14px",
          textTransform: "uppercase",
        }}
      >
        Main Menu
      </Typography>

      {/* Navigation */}
      <Box component="nav" sx={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            onClick={isMobile ? onMobileClose : undefined}
            style={({ isActive }) => ({
              display: "flex",
              alignItems: "center",
              gap: "14px",
              height: "50px",
              padding: "0 14px",
              borderRadius: "14px",
              textDecoration: "none",
              color: isActive ? "#FFFFFF" : "#D6D3D1",
              fontSize: "15px",
              fontWeight: 500,
              background: isActive ? "#C8312F" : "transparent",
              boxShadow: isActive ? "0 10px 24px -10px rgba(200,49,47,.7)" : "none",
              transition: "background 0.15s, color 0.15s",
            })}
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </Box>

      {/* Spacer */}
      <Box sx={{ flex: 1 }} />

      {/* Logout Section */}
      <Box sx={{ borderTop: "1px solid #292524", pt: "18px" }}>
        <Button
          onClick={handleLogoutClick}
          startIcon={<LogoutIcon />}
          fullWidth
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            gap: "10px",
            height: "50px",
            padding: "0 14px",
            borderRadius: "14px",
            color: "#D6D3D1",
            fontSize: "15px",
            fontWeight: 500,
            textTransform: "none",
            "&:hover": { background: "#1F1E1D", color: "#FFFFFF" },
          }}
        >
          Logout
        </Button>
      </Box>
    </>
  );

  return (
    <>
      {/* Mobile Drawer */}
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={onMobileClose}
        PaperProps={{
          sx: {
            width: "272px",
            bgcolor: "#0F0F10",
            color: "#FFFFFF",
            p: "20px 18px",
          },
        }}
        sx={{ display: { xs: "block", md: "none" } }}
      >
        <SidebarContent isMobile />
      </Drawer>

      {/* Desktop Sidebar */}
      {open && (
        <Box
          component="aside"
          sx={{
            position: "fixed",
            top: "72px",
            left: 0,
            width: "272px",
            height: "calc(100vh - 72px)",
            bgcolor: "#0F0F10",
            color: "#FFFFFF",
            p: "20px 18px",
            boxSizing: "border-box",
            display: { xs: "none", md: "flex" },
            flexDirection: "column",
            gap: "16px",
            zIndex: 1200,
            overflowY: "auto",
          }}
        >
          <SidebarContent />
        </Box>
      )}

      {/* Logout Confirmation Dialog */}
      <Dialog
        open={logoutOpen}
        onClose={handleCancel}
        PaperProps={{
          sx: {
            borderRadius: "16px",
            p: 1,
          },
        }}
      >
        <DialogTitle sx={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          Are you sure you want to logout?
        </DialogTitle>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button
            onClick={handleCancel}
            sx={{
              borderRadius: "999px",
              px: 3,
              textTransform: "none",
              fontWeight: 500,
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleConfirmLogout}
            variant="contained"
            sx={{
              bgcolor: "#C8312F",
              borderRadius: "999px",
              px: 3,
              textTransform: "none",
              fontWeight: 600,
              "&:hover": { bgcolor: "#a82826" },
            }}
          >
            Logout
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default Sidebar;
