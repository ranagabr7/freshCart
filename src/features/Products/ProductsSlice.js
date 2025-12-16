import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchAllProducts } from "../../services/apiProducts";
export const getAllProducts = createAsyncThunk(
  "products/getAllProducts",
  fetchAllProducts
);
const initialState = {
  products: [],
  status: "idle", // 'idle' | 'loading' | 'succeeded' | 'rejected'
  error: null,
};
const productsSlice = createSlice({
  name: "products",
  initialState,
  // reducers: {},
  extraReducers: function (builder) {
    builder.addCase(getAllProducts.pending, function (state) {
      state.status = "loading";
      state.products = [];
      state.error = null;
    });
    builder.addCase(getAllProducts.rejected, function (state, action) {
      state.status = "rejected";
      state.products = [];
      state.error = action.payload;
    });
    builder.addCase(getAllProducts.fulfilled, function (state, action) {
      state.status = "fulfilled";
      state.products = action.payload;
      state.error = null;
    });
  },
});
export default productsSlice.reducer;
