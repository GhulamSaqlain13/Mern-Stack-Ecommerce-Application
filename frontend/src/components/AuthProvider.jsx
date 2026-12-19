import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUser } from "../app/slices/userSlice";
import { Box, CircularProgress } from "@mui/material";

const AuthProvider = ({ children }) => {
  const dispatch = useDispatch();
  const { authChecked } = useSelector((state) => state.user);

  useEffect(() => {
    dispatch(getUser());
  }, [dispatch]);

  // Show loading screen until initial auth check completes
  if (!authChecked) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          bgcolor: "#faf9f5",
        }}
      >
        <CircularProgress sx={{ color: "#DB4444" }} />
      </Box>
    );
  }

  return children;
};

export default AuthProvider;
