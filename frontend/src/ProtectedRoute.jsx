import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";
import { Box, CircularProgress, Typography } from "@mui/material";

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { isAuthenticated, loading, authChecked, user } = useSelector(
    (state) => state.user
  );
  const location = useLocation();

  // Show loading spinner only while initial auth check is pending
  if (!authChecked) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "60vh",
          gap: 2,
          bgcolor: "#faf9f5",
        }}
      >
        <CircularProgress sx={{ color: "#DB4444" }} />
        <Typography sx={{ color: "#666" }}>Checking authentication...</Typography>
      </Box>
    );
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check for admin routes
  if (adminOnly && !user?.isAdmin) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
