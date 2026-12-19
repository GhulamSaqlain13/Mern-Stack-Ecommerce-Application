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

//  Initial State
const initialState = {
  isAuthenticated: false,
  loading: false,
  user: null,
  error: null,
  message: null,
  authChecked: false,
};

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
    });
    builder.addCase(getUser.rejected, (state) => {
      state.loading = false;
      state.user = null;
      state.isAuthenticated = false;
      state.authChecked = true;
    });
  },
});

export const { clearError, clearMessage } = userSlice.actions;
export default userSlice.reducer;
