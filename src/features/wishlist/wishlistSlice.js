import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  addToWishlistApi,
  getAllWishlistApi,
  removeFromWishlistApi,
} from "../../services/apiWishlist";
export const addToWishlist = createAsyncThunk(
  "wishlist/addToWishlist",
  async (productId, thunkAPI) => {
    try {
      const data = await addToWishlistApi(productId);

      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
export const getAllWishlist = createAsyncThunk(
  "wishlist/getAllWishlist",
  async function (_, thunkAPI) {
    try {
      const data = await getAllWishlistApi();
      // console.log(data);

      return data;
    } catch (error) {
      console.log(error);
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
export const removeFromWishlist = createAsyncThunk(
  "wishlist/removeFromWishlist",
  async function (productId, thunkAPI) {
    try {
      await removeFromWishlistApi(productId);
      return productId;
    } catch (error) {
      console.log(error);
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
const initialState = {
  data: JSON.parse(localStorage.getItem("wishlist")) || [],
  status: "idle",
  error: null,
  message: "",
};
const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  extraReducers: function (builder) {
    builder.addCase(addToWishlist.pending, function (state) {
      state.status = "loading";

      state.error = null;
      state.message = "";
    });
    builder.addCase(addToWishlist.rejected, function (state, action) {
      state.status = "failed";
      state.data = [];
      state.error = action.payload?.message;
      state.message = action.payload?.message;
    });
    builder.addCase(addToWishlist.fulfilled, function (state, action) {
      state.status = "succeeded";
      // state.data = action.payload?.data;
      state.error = null;
      state.message = action.payload?.message;
      const productId = action.meta.arg;
      if (!state.data.includes(productId)) {
        state.data.push(productId);
      }
      localStorage.setItem("wishlist", JSON.stringify(state.data));
    });
    builder.addCase(getAllWishlist.pending, function (state) {
      state.status = "loading";
      // state.data = [];
      state.error = null;
      state.message = "";
    });
    builder.addCase(getAllWishlist.rejected, function (state, action) {
      state.status = "failed";
      state.data = [];
      state.error = action.payload?.message;
      state.message = action.payload?.message;
    });
    builder.addCase(getAllWishlist.fulfilled, function (state, action) {
      state.status = "succeeded";
      state.data = action.payload?.data;
      state.error = null;
      state.message = action.payload?.message;
      localStorage.setItem("wishlist", JSON.stringify(state.data));
    });
    builder.addCase(removeFromWishlist.pending, function (state) {
      state.status = "loading";
      // state.data = [];
      state.error = null;
      state.message = "";
    });
    builder.addCase(removeFromWishlist.rejected, function (state, action) {
      state.status = "failed";
      state.data = [];
      state.error = action.payload?.message;
      state.message = action.payload?.message;
    });
    builder.addCase(removeFromWishlist.fulfilled, function (state, action) {
      state.status = "succeeded";
      state.data = state.data.filter((item) => item.id !== action.payload);
      state.error = null;
      state.message = action.payload?.message;
      // state.data = state.data.filter((id) => id !== action.meta.arg);
      localStorage.setItem("wishlist", JSON.stringify(state.data));
    });
  },
});
export default wishlistSlice.reducer;
