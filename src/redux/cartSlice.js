import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../lib/api";
import API_ENDPOINTS from "../lib/lib";

// Fetch cart from backend
export const fetchCartFromBackend = createAsyncThunk(
  "cart/fetchCart",
  async (_, { rejectWithValue }) => {
    try {
      const response = await API.post(API_ENDPOINTS.USER.CARTVIEW);
      return response.data.cart;
    } catch (error) {
      return rejectWithValue("Failed to fetch cart");
    }
  }
);

// Add item to cart
export const addToCartBackend = createAsyncThunk(
  "cart/addToCart",
  async (cartItem, { rejectWithValue, dispatch }) => {
    try {
      await API.post(API_ENDPOINTS.USER.CARTADD, cartItem);
      return dispatch(fetchCartFromBackend()).unwrap(); // Fetch updated cart
    } catch (error) {
      return rejectWithValue(error.response?.data || "Failed to add item to cart");
    }
  }
);

// Remove item from cart
export const removeFromCartBackend = createAsyncThunk(
  "cart/removeFromCart",
  async (id, { rejectWithValue, dispatch }) => {
    try {
      const requestBody = { cart_id: id };
      await API.post(API_ENDPOINTS.USER.CARTDELETE, requestBody);

      // Fetch updated cart, but handle empty cart gracefully
      const response = await API.post(API_ENDPOINTS.USER.CARTVIEW);

      // If the cart is empty (API sends 404), return an empty array instead of rejecting
      if (!response.data.status) {
        return [];
      }

      return response.data.cart;
    } catch (error) {
      // Handle empty cart case specifically
      if (error.response?.status === 404) {
        return []; // Return an empty array instead of rejecting
      }
      return rejectWithValue(error.response?.data || "Failed to remove item(s)");
    }
  }
);


const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartItems: [],
    cartCount: 0,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCartFromBackend.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCartFromBackend.fulfilled, (state, action) => {
        state.loading = false;
        state.cartItems = action.payload;
        state.cartCount = action.payload.length;
      })
      .addCase(fetchCartFromBackend.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addToCartBackend.fulfilled, (state, action) => {
        state.cartItems = action.payload;
        state.cartCount = action.payload.length;
      })
      .addCase(removeFromCartBackend.fulfilled, (state, action) => {
        state.cartItems = action.payload || []; // If empty, set it to []
        state.cartCount = state.cartItems.length;
      })
  },
});

export default cartSlice.reducer;
