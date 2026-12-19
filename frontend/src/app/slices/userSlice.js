import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../api";

// Register User
export const registerUser = createAsyncThunk(
  "user/register",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await API.post("/user/register", formData, {
        headers: { "Content-Type": "application/json" },
      });
      console.log(res);
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || error.message);
    }
  },
);

// Login User
export const loginUser = createAsyncThunk(
  "user/login",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await API.post("/user/login", formData, {
        headers: { "Content-Type": "application/json" },
      });
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || error.message);
    }
  },
);

// Logout User
export const logOutUser = createAsyncThunk(
  "user/logout",
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.get("/user/logout");
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || error.message);
    }
  },
);

// Get User
export const getUser = createAsyncThunk(
  "user/getUser",
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.get("/user/profile", {
        timeout: 5000,
      });
      return res.data;
    } catch (error) {
      if (error.code === "ECONNABORTED" || error.code === "ERR_NETWORK") {
        return rejectWithValue(null);
      }
      if (error.response?.status === 401) {
        return rejectWithValue(null);
      }
      return rejectWithValue(error.response?.data?.error || error.message);
    }
  },
);

// Check localStorage for persisted auth state
const getInitialState = () => {
  try {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      const user = JSON.parse(savedUser);
      return {
        isAuthenticated: true,
        loading: false,
        user,
        error: null,
        message: null,
        authChecked: false, // Still verify with server
      };
    }
  } catch (e) {
    localStorage.removeItem("user");
  }
  return {
    isAuthenticated: false,
    loading: false,
    user: null,
    error: null,
    message: null,
    authChecked: false,
  };
};

//  Initial State
const initialState = getInitialState();

// Slice
export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearMessage: (state) => {
      state.message = null;
    },
  },
  extraReducers: (builder) => {
    // Register
    builder.addCase(registerUser.pending, (state) => {
      state.loading = true;
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      state.message = null;
    });
    builder.addCase(registerUser.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload.user;
      state.isAuthenticated = true;
      state.authChecked = true;
      state.error = null;
      state.message = "Registration successful! Welcome!";
      // Persist user to localStorage
      localStorage.setItem("user", JSON.stringify(action.payload.user));
    });
    builder.addCase(registerUser.rejected, (state, action) => {
      state.loading = false;
      state.user = null;
      state.isAuthenticated = false;
      state.error = action.payload;
      state.message = null;
    });

    // Login
    builder.addCase(loginUser.pending, (state) => {
      state.loading = true;
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      state.message = null;
    });
    builder.addCase(loginUser.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload.user;
      state.isAuthenticated = true;
      state.authChecked = true;
      state.error = null;
      state.message = "Login successful!";
      // Persist user to localStorage
      localStorage.setItem("user", JSON.stringify(action.payload.user));
    });
    builder.addCase(loginUser.rejected, (state, action) => {
      state.loading = false;
      state.user = null;
      state.isAuthenticated = false;
      state.error = action.payload;
      state.message = null;
    });

    //  Logout
    builder.addCase(logOutUser.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(logOutUser.fulfilled, (state) => {
      state.loading = false;
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      state.message = "Logged out successfully!";
      // Clear localStorage
      localStorage.removeItem("user");
    });
    builder.addCase(logOutUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // get User
    builder.addCase(getUser.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getUser.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload.user;
      state.isAuthenticated = true;
      state.error = null;
      state.authChecked = true;
      // Persist user to localStorage
      localStorage.setItem("user", JSON.stringify(action.payload.user));
    });
    builder.addCase(getUser.rejected, (state) => {
      state.loading = false;
      state.user = null;
      state.isAuthenticated = false;
      state.authChecked = true;
      // Clear localStorage on auth failure
      localStorage.removeItem("user");
    });
  },
});

export const { clearError, clearMessage } = userSlice.actions;
export default userSlice.reducer;
