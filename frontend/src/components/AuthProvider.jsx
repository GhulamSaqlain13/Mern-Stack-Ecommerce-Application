import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUser } from "../app/slices/userSlice";
import { Box, Typography } from "@mui/material";

const AuthProvider = ({ children }) => {
  const dispatch = useDispatch();
  const { authChecked, loading, isAuthenticated } = useSelector((state) => state.user);
  const hasCheckedAuth = useRef(false);

  useEffect(() => {
    // Only call getUser once on initial mount
    if (!hasCheckedAuth.current) {
      hasCheckedAuth.current = true;
      dispatch(getUser());
    }
  }, [dispatch]);

  // If we have auth from localStorage, render immediately while verifying
  // This prevents flickering for logged-in users
  if (isAuthenticated && !authChecked) {
    return children;
  }

  // Show branded loading screen only for first-time visitors
  if (!authChecked && loading) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          bgcolor: "#faf9f5",
          gap: 2,
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            color: "#1a1a1a",
          }}
        >
          Exclusive
        </Typography>
        <Box
          sx={{
            width: 40,
            height: 40,
            border: "3px solid #f0f0f0",
            borderTop: "3px solid #DB4444",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
            "@keyframes spin": {
              "0%": { transform: "rotate(0deg)" },
              "100%": { transform: "rotate(360deg)" },
            },
          }}
        />
      </Box>
    );
  }

  // If not loading and not checked and not authenticated from localStorage, wait
  if (!authChecked && !isAuthenticated) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          bgcolor: "#faf9f5",
          gap: 2,
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            color: "#1a1a1a",
          }}
        >
          Exclusive
        </Typography>
        <Box
          sx={{
            width: 40,
            height: 40,
            border: "3px solid #f0f0f0",
            borderTop: "3px solid #DB4444",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
            "@keyframes spin": {
              "0%": { transform: "rotate(0deg)" },
              "100%": { transform: "rotate(360deg)" },
            },
          }}
        />
      </Box>
    );
  }

  return children;
};

export default AuthProvider;
