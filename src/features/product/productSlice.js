import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchSpecificProduct } from "../../services/apiProducts";
export const getProductById = createAsyncThunk(
  "product/getProductById",
  async (id, thinkApi) => {
    try {
      const { data } = await fetchSpecificProduct(id);
      return data;
    } catch (error) {
      thinkApi.rejectWithValue(error.message);
    }
  }
);
const initialState = {
  product: null,
  status: "idle",
  error: null,
};
const productSlice = createSlice({
  name: "product",
  initialState,
  extraReducers: function (builder) {
    builder.addCase(getProductById.pending, function (state) {
      state.status = "loading";
      state.product = null;
      state.error = null;
    });
    builder.addCase(getProductById.rejected, function (state, action) {
      state.status = "rejected";
      state.product = null;
      state.error = action.payload;
    });
    builder.addCase(getProductById.fulfilled, function (state, action) {
      state.status = "fulfilled";
      state.product = action.payload;
      state.error = null;
    });
  },
});
export default productSlice.reducer;
