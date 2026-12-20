import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Avatar,
  InputBase,
  Badge,
} from "@mui/material";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const MenuIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <path d="M4 7h16M4 12h16M4 17h10" />
  </svg>
);

const SearchIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#57534E"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.5-3.5" />
  </svg>
);

const NotificationIcon = () => (
  <svg
    width="21"
    height="21"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0" />
  </svg>
);

const SettingsIcon = () => (
  <svg
    width="21"
    height="21"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#57534E"
    strokeWidth="2"
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
);

const UserIcon = () => (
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

const Navbar = ({ toggleSidebar }) => {
  const { user } = useSelector((state) => state.user);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "#FFFFFF",
        borderBottom: "1px solid #E7E5E4",
        color: "#0F0F10",
        zIndex: 1400, // Above sidebar
      }}
    >
      <Toolbar
        sx={{
          px: { xs: 2, md: "28px" },
          py: "14px",
          minHeight: "auto !important",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "20px",
        }}
      >
        {/* Hamburger Menu */}
        <IconButton
          onClick={toggleSidebar}
          sx={{
            width: 44,
            height: 44,
            borderRadius: "12px",
            color: "#0F0F10",
            transition: "background 0.15s",
            "&:hover": { bgcolor: "#F5F5F4" },
          }}
        >
          <MenuIcon />
        </IconButton>

        {/* Logo - Links to main website home */}
        <Typography
          component={Link}
          to="/"
          sx={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "24px",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            textDecoration: "none",
            color: "#0F0F10",
          }}
        >
          Exclusive
          <Box component="span" sx={{ color: "#C8312F" }}>
            .
          </Box>
        </Typography>

        {/* Search Bar */}
        <Box
          sx={{
            display: { xs: "none", sm: "flex" },
            alignItems: "center",
            gap: "10px",
            bgcolor: "#F5F5F4",
            borderRadius: "999px",
            px: "18px",
            height: "44px",
            flex: "0 1 360px",
            minWidth: "200px",
            ml: "24px",
          }}
        >
          <SearchIcon />
          <InputBase
            placeholder="Search anything…"
            sx={{
              flex: 1,
              fontSize: "14px",
              color: "#0F0F10",
              "& input::placeholder": {
                color: "#57534E",
                opacity: 1,
              },
            }}
          />
        </Box>

        {/* Spacer */}
        <Box sx={{ flex: 1 }} />

        {/* Right Section */}
        <Box sx={{ display: "flex", alignItems: "center", gap: "6px" }}>
          {/* Notifications */}
          <IconButton
            sx={{
              position: "relative",
              width: 44,
              height: 44,
              borderRadius: "999px",
              color: "#0F0F10",
              transition: "background 0.15s",
              "&:hover": { bgcolor: "#F5F5F4" },
            }}
          >
            <Badge
              variant="dot"
              sx={{
                "& .MuiBadge-badge": {
                  bgcolor: "#DB4444",
                  border: "2px solid #FFFFFF",
                  width: 8,
                  height: 8,
                  minWidth: 8,
                  top: 4,
                  right: 4,
                },
              }}
            >
              <NotificationIcon />
            </Badge>
          </IconButton>

          {/* Settings */}
          <IconButton
            sx={{
              width: 44,
              height: 44,
              borderRadius: "999px",
              color: "#0F0F10",
              transition: "background 0.15s",
              "&:hover": { bgcolor: "#F5F5F4" },
            }}
          >
            <SettingsIcon />
          </IconButton>

          {/* Divider */}
          <Box
            sx={{
              width: "1px",
              height: "32px",
              bgcolor: "#E7E5E4",
              mx: "10px",
            }}
          />

          {/* User Profile */}
          <Box
            component="button"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              height: "44px",
              px: "6px",
              pl: "4px",
              border: "none",
              bgcolor: "transparent",
              cursor: "pointer",
              fontFamily: "inherit",
              color: "#0F0F10",
            }}
          >
            <Avatar
              src={user?.avatar?.url}
              sx={{
                width: 40,
                height: 40,
                bgcolor: "#C8312F",
                color: "#FFFFFF",
              }}
            >
              {user?.name ? (
                user.name.charAt(0).toUpperCase()
              ) : (
                <UserIcon />
              )}
            </Avatar>
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                flexDirection: "column",
                alignItems: "flex-start",
                lineHeight: 1.25,
              }}
            >
              <Typography
                sx={{
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "#0F0F10",
                }}
              >
                {user?.name || "Admin"}
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  color: "#57534E",
                }}
              >
                {user?.isAdmin ? "Store owner" : "Member"}
              </Typography>
            </Box>
            <ChevronDownIcon />
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
