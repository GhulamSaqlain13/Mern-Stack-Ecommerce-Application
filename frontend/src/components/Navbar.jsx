import {
  Avatar,
  Badge,
  Box,
  CssBaseline,
  InputBase,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Container,
  Toolbar,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Divider,
} from "@mui/material";
import AppBar from "@mui/material/AppBar";
import { styled } from "@mui/material/styles";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logOutUser } from "../app/slices/userSlice";

// Styled components with new design
const StyledToolbar = styled(Toolbar)({
  display: "flex",
  justifyContent: "space-between",
  padding: "12px 0",
});

const Search = styled("div")(({ theme }) => ({
  backgroundColor: "#ffffff",
  padding: "8px 16px",
  borderRadius: "10px",
  display: "flex",
  alignItems: "center",
  gap: "10px",
  width: "280px",
  border: "1px solid rgba(0,0,0,0.08)",
  transition: "all 0.2s ease",
  "&:hover": {
    borderColor: "rgba(0,0,0,0.15)",
  },
  "&:focus-within": {
    borderColor: "#DB4444",
    boxShadow: "0 0 0 3px rgba(219,68,68,0.1)",
  },
}));

const NavLink = styled(Typography)(({ theme }) => ({
  textDecoration: "none",
  color: "#1a1a1a",
  fontSize: "0.95rem",
  fontWeight: 500,
  position: "relative",
  padding: "4px 0",
  transition: "color 0.2s ease",
  "&:hover": {
    color: "#DB4444",
  },
  "&::after": {
    content: '""',
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "0%",
    height: "2px",
    backgroundColor: "#DB4444",
    transition: "width 0.3s ease",
  },
  "&:hover::after": {
    width: "100%",
  },
}));

const IconWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "40px",
  height: "40px",
  borderRadius: "10px",
  transition: "all 0.2s ease",
  cursor: "pointer",
  "&:hover": {
    backgroundColor: "rgba(219,68,68,0.08)",
  },
}));

const Navbar = () => {
  const { user } = useSelector((state) => state.user);
  const { cartItems } = useSelector((state) => state.cart);
  const [anchorEl, setAnchorEl] = useState(null);
  const [openLogoutDialog, setOpenLogoutDialog] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Mobile drawer handlers
  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  // Menu handlers
  const handleAvatarClick = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  // Logout handlers
  const handleLogoutClick = () => {
    handleMenuClose();
    setOpenLogoutDialog(true);
  };
  const handleCancelLogout = () => setOpenLogoutDialog(false);
  const handleConfirmLogout = () => {
    dispatch(logOutUser());
    setOpenLogoutDialog(false);
    navigate("/login");
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backgroundColor: "#faf9f5",
          borderBottom: "1px solid rgba(0,0,0,0.06)",
        }}
      >
        <CssBaseline />
        <Container maxWidth="xl">
          <StyledToolbar disableGutters>
            {/* Mobile Menu Icon */}
            <IconButton
              sx={{ display: { xs: "flex", md: "none" }, mr: 1 }}
              onClick={handleDrawerToggle}
            >
              <MenuIcon />
            </IconButton>

            {/* Logo */}
            <Typography
              variant="h5"
              component={Link}
              to="/"
              sx={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                color: "#1a1a1a",
                textDecoration: "none",
                letterSpacing: "-0.02em",
                fontSize: { xs: "1.2rem", md: "1.5rem" },
              }}
            >
              Exclusive
            </Typography>

            {/* Menu Links + Search (desktop only) */}
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                gap: "48px",
              }}
            >
              <NavLink component={Link} to="/">
                Home
              </NavLink>
              <NavLink component={Link} to="/about">
                About
              </NavLink>
              <NavLink component={Link} to="/shop">
                Shop
              </NavLink>
              <NavLink component={Link} to="/contact">
                Contact
              </NavLink>

              <Search>
                <InputBase
                  placeholder="What are you looking for?"
                  sx={{
                    width: "100%",
                    fontSize: "0.875rem",
                    color: "#1a1a1a",
                    "& ::placeholder": {
                      color: "#999",
                      opacity: 1,
                    },
                  }}
                />
                <SearchIcon sx={{ color: "#666", fontSize: "20px" }} />
              </Search>
            </Box>

            {/* Right icons */}
            <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <IconWrapper>
                <FavoriteBorderOutlinedIcon
                  sx={{
                    color: "#1a1a1a",
                    fontSize: "22px",
                    transition: "color 0.2s ease",
                    "&:hover": { color: "#DB4444" },
                  }}
                />
              </IconWrapper>

              <IconWrapper component={Link} to="/cart">
                <Badge
                  badgeContent={cartItems?.length}
                  sx={{
                    "& .MuiBadge-badge": {
                      backgroundColor: "#DB4444",
                      color: "#fff",
                      fontSize: "11px",
                      minWidth: "18px",
                      height: "18px",
                    },
                  }}
                >
                  <ShoppingCartOutlinedIcon
                    sx={{
                      color: "#1a1a1a",
                      fontSize: "22px",
                    }}
                  />
                </Badge>
              </IconWrapper>

              {/* Avatar */}
              <Avatar
                sx={{
                  bgcolor: "#1a1a1a",
                  height: "36px",
                  width: "36px",
                  fontSize: "14px",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    bgcolor: "#DB4444",
                    transform: "scale(1.05)",
                  },
                }}
                src="/broken-image.jpg"
                onClick={handleAvatarClick}
              >
                {user?.name?.charAt(0) || "U"}
              </Avatar>
            </Box>

            {/* Menu */}
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              transformOrigin={{ vertical: "top", horizontal: "right" }}
              PaperProps={{
                sx: {
                  mt: 1,
                  borderRadius: "12px",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                  border: "1px solid rgba(0,0,0,0.06)",
                  minWidth: "180px",
                },
              }}
            >
              <MenuItem
                component={Link}
                to="/profile"
                onClick={handleMenuClose}
                sx={{
                  py: 1.5,
                  px: 2.5,
                  fontSize: "0.9rem",
                  "&:hover": { backgroundColor: "rgba(219,68,68,0.06)" },
                }}
              >
                Profile
              </MenuItem>
              <MenuItem
                component={Link}
                to="/account"
                onClick={handleMenuClose}
                sx={{
                  py: 1.5,
                  px: 2.5,
                  fontSize: "0.9rem",
                  "&:hover": { backgroundColor: "rgba(219,68,68,0.06)" },
                }}
              >
                My Account
              </MenuItem>
              <MenuItem
                onClick={handleLogoutClick}
                sx={{
                  py: 1.5,
                  px: 2.5,
                  fontSize: "0.9rem",
                  color: "#DB4444",
                  "&:hover": { backgroundColor: "rgba(219,68,68,0.06)" },
                }}
              >
                Logout
              </MenuItem>
              {user?.isAdmin && (
                <MenuItem
                  component={Link}
                  to="/dashboard"
                  onClick={handleMenuClose}
                  sx={{
                    py: 1.5,
                    px: 2.5,
                    fontSize: "0.9rem",
                    "&:hover": { backgroundColor: "rgba(219,68,68,0.06)" },
                  }}
                >
                  Dashboard
                </MenuItem>
              )}
            </Menu>
          </StyledToolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        PaperProps={{
          sx: {
            width: "280px",
            bgcolor: "#faf9f5",
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
            <Typography
              variant="h6"
              component={Link}
              to="/"
              onClick={handleDrawerToggle}
              sx={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                textDecoration: "none",
                color: "#1a1a1a",
              }}
            >
              Exclusive
            </Typography>
            <IconButton onClick={handleDrawerToggle}>
              <CloseIcon />
            </IconButton>
          </Box>
          <Divider sx={{ mb: 2 }} />

          {/* Mobile Search */}
          <Search sx={{ width: "100%", mb: 2 }}>
            <InputBase
              placeholder="Search..."
              sx={{ width: "100%", fontSize: "0.875rem" }}
            />
            <SearchIcon sx={{ color: "#666", fontSize: "20px" }} />
          </Search>

          <List>
            {[
              { name: "Home", path: "/" },
              { name: "Shop", path: "/shop" },
              { name: "About", path: "/about" },
              { name: "Contact", path: "/contact" },
            ].map((item) => (
              <ListItem
                key={item.name}
                component={Link}
                to={item.path}
                onClick={handleDrawerToggle}
                sx={{
                  borderRadius: "10px",
                  mb: 0.5,
                  color: "#1a1a1a",
                  textDecoration: "none",
                  "&:hover": {
                    bgcolor: "rgba(219,68,68,0.08)",
                    color: "#DB4444",
                  },
                }}
              >
                <ListItemText primary={item.name} />
              </ListItem>
            ))}
            {user?.isAdmin && (
              <ListItem
                component={Link}
                to="/dashboard"
                onClick={handleDrawerToggle}
                sx={{
                  borderRadius: "10px",
                  mb: 0.5,
                  color: "#1a1a1a",
                  textDecoration: "none",
                  "&:hover": {
                    bgcolor: "rgba(219,68,68,0.08)",
                    color: "#DB4444",
                  },
                }}
              >
                <ListItemText primary="Dashboard" />
              </ListItem>
            )}
          </List>
        </Box>
      </Drawer>

      {/* Logout Confirmation Dialog */}
      <Dialog
        open={openLogoutDialog}
        onClose={handleCancelLogout}
        PaperProps={{
          sx: {
            borderRadius: "16px",
            padding: "8px",
            minWidth: { xs: "90%", sm: "320px" },
          },
        }}
      >
        <DialogTitle
          sx={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 600,
            fontSize: "1.25rem",
          }}
        >
          Confirm Logout
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "#666" }}>
            Are you sure you want to log out?
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button
            onClick={handleCancelLogout}
            sx={{
              color: "#666",
              "&:hover": { backgroundColor: "rgba(0,0,0,0.04)" },
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleConfirmLogout}
            variant="contained"
            sx={{
              bgcolor: "#DB4444",
              "&:hover": { bgcolor: "#c23b3b" },
            }}
          >
            Logout
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default Navbar;
