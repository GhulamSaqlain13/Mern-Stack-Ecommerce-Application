import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../api";

// Fetch Cart
export const fetchCart = createAsyncThunk(
  "cart/fetchCart",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await API.get("/cart/get-cart");
      return data.cart;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || error.message);
    }
  },
);

// Add to Cart
export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async ({ productId, quantity }, { rejectWithValue }) => {
    try {
      const res = await API.post("/cart/add-to-cart", { productId, quantity });
      return res.data.cart;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || error.message);
    }
  },
);

// Update Cart Item
export const updateCart = createAsyncThunk(
  "cart/updateCartItem",
  async ({ productId, quantity }, { rejectWithValue }) => {
    try {
      const res = await API.put(`/cart/update-cart/${productId}`, { quantity });
      return res.data.updatedCart;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || error.message);
    }
  },
);

// Remove From Cart
export const removeFromCart = createAsyncThunk(
  "cart/removeFromCart",
  async (productId, { rejectWithValue }) => {
    try {
      const res = await API.delete(`/cart/remove-from-cart/${productId}`);
      return res.data.cart;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || error.message);
    }
  },
);

// Clear Cart
export const clearCart = createAsyncThunk(
  "cart/clearCart",
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.delete("/cart/clear-cart");
      return res.data.cart;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || error.message);
    }
  },
);

// INITIAL STATE //
const initialState = {
  cartItems: [],
  totalPrice: 0,
  loading: false,
  error: null,
  message: null,
};

//  SLICE  //
export const cartSlice = createSlice({
  name: "cart",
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
    builder
      //  FETCH CART  //
      .addCase(fetchCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cartItems = action.payload?.cartItems || [];
        state.totalPrice = action.payload?.totalPrice || 0;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ADD TO CART  //
      .addCase(addToCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cartItems = action.payload?.cartItems || [];
        state.totalPrice = action.payload?.totalPrice || 0;
        state.message = "Item added to cart!";
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //  UPDATE CART  //
      .addCase(updateCart.fulfilled, (state, action) => {
        state.cartItems = action.payload?.cartItems || [];
        state.totalPrice = action.payload?.totalPrice || 0;
      })

      // REMOVE CART ITEM //
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.cartItems = action.payload?.cartItems || [];
        state.totalPrice = action.payload?.totalPrice || 0;
      })

      // CLEAR CART  //
      .addCase(clearCart.fulfilled, (state) => {
        state.cartItems = [];
        state.totalPrice = 0;
      });
  },
});

export const { clearError, clearMessage } = cartSlice.actions;
export default cartSlice.reducer;
