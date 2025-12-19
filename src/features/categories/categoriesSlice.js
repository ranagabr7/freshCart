import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchAllGategories } from "../../services/apiCategories";

export const getAllCategories = createAsyncThunk(
  "categories/getAllCategories",
  fetchAllGategories
);
const initialState = {
  categories: [],
  status: "idle",
  error: null,
};

const categoriesSlice = createSlice({
  name: "categories",
  initialState,
  extraReducers: function (builder) {
    builder.addCase(getAllCategories.pending, function (state) {
      state.status = "loading";
      state.categories = [];
      state.error = null;
    });
    builder.addCase(getAllCategories.rejected, function (state, action) {
      state.status = "rejected";
      state.categories = [];
      state.error = action.payload;
    });
    builder.addCase(getAllCategories.fulfilled, function (state, action) {
      state.status = "fulfilled";
      state.categories = action.payload;
      state.error = null;
    });
  },
});
export default categoriesSlice.reducer;

