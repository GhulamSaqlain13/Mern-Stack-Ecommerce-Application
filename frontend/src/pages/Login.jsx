import React from "react";
import { Box, Grid, TextField, Button, Typography, CircularProgress } from "@mui/material";
import { Link, useNavigate, Navigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../app/slices/userSlice";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { isAuthenticated, authChecked } = useSelector(
    (state) => state.user,
  );
  const dispatch = useDispatch();
  const navigateTo = useNavigate();
  const location = useLocation();

  // Get the redirect path from state or default to home
  const from = location.state?.from?.pathname || "/";

  const handleLogin = (e) => {
    e.preventDefault();

    const formData = {
      email,
      password,
    };
    console.log(formData);

    dispatch(loginUser(formData));
  };

  useEffect(() => {
    if (isAuthenticated && authChecked) {
      navigateTo(from, { replace: true });
    }
  }, [isAuthenticated, authChecked, navigateTo, from]);

  // Show loading while checking auth status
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

  // Redirect if already authenticated
  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  return (
    <Grid container sx={{ minHeight: "100vh" }}>
      {/* LEFT SIDE IMAGE */}
      <Grid
        size={{
          xs: 12,
          md: 6,
        }}
        sx={{
          display: { xs: "none", md: "flex" },
          justifyContent: "center",
          alignItems: "center",
          // marginTop: "5px",
          // p: 4,
        }}
      >
        <Box
          component="img"
          src="/Auth page.png"
          alt="Shopping"
          sx={{
            width: "100%",
            height: "100%",
            // maxWidth: 500,
          }}
        />
      </Grid>

      {/* RIGHT SIDE FORM */}
      <Grid
        size={{
          xs: 12,
          md: 6,
        }}
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: { xs: 3, md: 4 },
        }}
      >
        <Box sx={{ width: "100%", maxWidth: 400 }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ fontSize: { xs: "1.75rem", md: "2.125rem" } }}>
            Log in
          </Typography>
          <Typography variant="body2" sx={{ mb: 3, color: "gray" }}>
            Enter your details below
          </Typography>

          <form onSubmit={handleLogin}>
            <TextField
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              fullWidth
              label="Email "
              variant="standard"
              margin="normal"
            />

            <TextField
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              fullWidth
              label="Password"
              type="password"
              variant="standard"
              margin="normal"
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                mt: 3,
                py: 1.2,
                backgroundColor: "secondary.main",
                "&:hover": {
                  backgroundColor: "secondary.light",
                },
              }}
            >
              Login
            </Button>

            <Typography variant="body2" align="center" sx={{ mt: 3 }}>
              Don't have account?
              <span style={{ cursor: "pointer", fontWeight: "bold" }}>
                <Link to={"/register"}>Register</Link>
              </span>
            </Typography>
          </form>
        </Box>
      </Grid>
    </Grid>
  );
};

export default Login;
